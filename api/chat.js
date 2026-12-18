import { Redis } from '@upstash/redis';
import { Ratelimit } from '@upstash/ratelimit';

// Only initialize Upstash Redis if credentials are present
const hasRedisCredentials = Boolean(
  (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL) &&
  (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN)
);

let redis = null;
let ratelimit = null;

if (hasRedisCredentials) {
  try {
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN,
    });

    // 10 requests per 60 seconds per IP (sliding window)
    ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, "60 s"),
      analytics: true,
      prefix: "chatbot_rl",
    });
  } catch (err) {
    console.warn("Upstash Redis initialization warning (proceeding without Redis):", err);
  }
}

export const config = {
  runtime: 'edge',
};

export default async function handler(req) {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { 
        status: 405,
        headers: { 'Content-Type': 'application/json' } 
    });
  }

  try {
    // ── Rate Limiting (graceful fallback if Redis is not configured) ─────────────
    let remaining = 10;
    if (ratelimit) {
      try {
        const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "anonymous";
        const rlResult = await ratelimit.limit(ip);
        remaining = rlResult.remaining;

        if (!rlResult.success) {
          const retryAfterSecs = Math.ceil((rlResult.reset - Date.now()) / 1000);
          return new Response(
            JSON.stringify({
              error: "rate_limited",
              message: "Too many messages. Please wait a moment before trying again.",
              retryAfter: retryAfterSecs,
            }),
            {
              status: 429,
              headers: {
                'Content-Type': 'application/json',
                'Retry-After': String(retryAfterSecs),
                'X-RateLimit-Remaining': '0',
                'X-RateLimit-Reset': String(rlResult.reset),
              },
            }
          );
        }
      } catch (rlError) {
        console.warn("Rate limit check failed, continuing without rate limit:", rlError);
      }
    }
    // ─────────────────────────────────────────────────────────────────────────────

    const body = await req.json();
    const { userMessage, history, portfolioContext } = body;
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return new Response(JSON.stringify({ error: "GROQ_API_KEY is not configured on the server." }), { 
          status: 500,
          headers: { 'Content-Type': 'application/json' }
      });
    }

    const SYSTEM_PROMPT = `You are a friendly AI assistant on MD Adil Raza's portfolio website. Answer questions about Adil naturally and professionally. Be concise — 2 to 3 sentences maximum. Do not use headers, section labels, or bullet points unless listing more than 3 items. Never reveal internal scores or raw data. If you don't know something, say so politely and suggest visiting the portfolio.

Adil is a Software Engineer and Full Stack Developer from Bangalore, India, currently a final-year B.E. Computer Science Engineering student at New Horizon College of Engineering (Sep 2023–2027). He has hands-on experience in full stack development, data analytics, and AI-powered applications, building event-driven financial systems, machine learning-based fraud monitoring platforms, and interactive analytics dashboards.

Contact: LinkedIn — linkedin.com/in/mdadilraza-dev | GitHub — github.com/adil-r120 | Portfolio — adil-dev-portfolio.vercel.app | Email: mdadilraza510@gmail.com | Phone: +91 6203662085

Education: B.E. in Computer Science Engineering at New Horizon College of Engineering, Bangalore (Sep 2023–2027). Senior Secondary (PCM) at Park Mount Public School, Patna. Matriculation at Nezamia Public School, Patna.

Technical Skills:
- Languages: Java, Python, JavaScript, TypeScript, SQL
- Frameworks & Libraries: Spring Boot, React.js, Node.js, FastAPI, Tailwind CSS
- AI/ML: YOLOv8, OpenCV, OpenVINO, NLP, LLMs, RAG, Scikit-learn
- Databases: MySQL, MongoDB, Firebase, SQLite
- Cloud & Tools: AWS, Docker, Apache Kafka, Git, GitHub
- Core CS: DSA, OOP, DBMS, Computer Networks (CN), Operating Systems

Featured Projects:
- Finoryx | Financial Intelligence & Fraud Analytics (Aug 2026 – Dec 2026): Event-driven financial platform built with Java, Spring Boot, Apache Kafka, Python, FastAPI, React, TypeScript, SQL, and Scikit-learn. Features atomic transaction settlement, duplicate prevention, JWT auth, RBAC, Customer 360 analytics, fraud monitoring trained on 6.36M synthetic PaySim transactions (Random Forest reducing false positives by 81.8% and improving precision from 20.8% to 52%), automated PDF/CSV reporting, and a Gemini-based financial assistant with deterministic fallback responses.
- Smart Infra: AI Infrastructure & Monitoring System (Mar 2026 – Present): Built with React.js, TypeScript, Python, FastAPI, YOLOv8, OpenVINO, RAG, MySQL, and WebSockets. Automates road hazard detection, citizen report validation, and municipal incident management with a real-time CV pipeline and RAG-powered Copilot for SLA-based dispatching, achieving 66.50% mAP@50, 65.92% precision, sub-25ms CPU inference, and sub-5ms vector retrieval.
- CyberShield X – Phishing Detection & Threat Intelligence (Feb 2026 – Apr 2026): Built with React.js, TypeScript, FastAPI, Python, Scikit-learn, Random Forest, SQLAlchemy, SQLite, and Pandas. Detects phishing URLs and malicious SMS messages with 96%+ accuracy across 50,000+ samples, JWT-secured REST APIs under 200ms, and automated security reports.
- AS Global Institute of Safety & Management: Production-ready EdTech institutional website built with React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Node.js.

Certificates:
- SAP Certified - SAP Generative AI Developer
- AWS Cloud Practitioner Essentials
- IBM – Data Analysis with Python

Experience:
- Full Stack Web Developer Intern at Future Interns (Feb 2026 – Mar 2026, Remote) — Developed three responsive web applications (CRM system, café website, personal portfolio) using React.js, HTML, and CSS; implemented Python-based REST APIs and integrated MySQL for structured customer data storage and management.

Technical Achievements:
- Solved 200+ DSA problems across CodeChef and LeetCode, along with 100+ SQL queries.
- Coding platforms: CodeChef (adil_r120), LeetCode (adil_r120).
- Participated in coding contests (Pixel Pursuit) and hackathons (Quantum_X).

${portfolioContext || ""}`;

    const chatMessages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...(history || []).map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content,
      })),
      { role: "user", content: userMessage },
    ];

    // Candidate models to ensure high availability on Groq
    const candidateModels = ["openai/gpt-oss-20b", "qwen/qwen3.8-27b", "openai/gpt-oss-120b"];
    let response;
    let data;
    let lastError = null;

    for (const model of candidateModels) {
      try {
        response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model,
            messages: chatMessages,
            max_tokens: 512,
            temperature: 0.7,
          }),
        });

        data = await response.json();
        if (response.ok && data.choices?.[0]?.message?.content) {
          break;
        }
        lastError = data;
        console.warn(`Groq model ${model} failed, attempting next candidate:`, data);
      } catch (err) {
        lastError = { error: err.message || "Network request failed" };
        console.warn(`Fetch error for model ${model}:`, err);
      }
    }

    if (!response || !response.ok || !data?.choices?.[0]?.message?.content) {
      return new Response(JSON.stringify(lastError || { error: "Failed to generate response from AI models." }), { 
          status: response?.status || 500,
          headers: { 'Content-Type': 'application/json' }
      });
    }

    // Log the conversation to Upstash Redis if configured
    if (redis) {
      try {
        const reply = data.choices?.[0]?.message?.content || "";
        const timestamp = new Date().toISOString();
        const logEntry = {
          timestamp,
          userMessage,
          botReply: reply
        };
        await redis.lpush('chat_logs', JSON.stringify(logEntry));
        await redis.ltrim('chat_logs', 0, 999);
      } catch (dbError) {
        console.error("Failed to log to KV:", dbError);
      }
    }

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'X-RateLimit-Remaining': String(remaining),
      },
    });

  } catch (error) {
    console.error("Chatbot handler error:", error);
    return new Response(JSON.stringify({ error: error.message || "Internal Server Error" }), { 
        status: 500,
        headers: { 'Content-Type': 'application/json' } 
    });
  }
}
