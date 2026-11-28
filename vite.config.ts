import react from "@vitejs/plugin-react-swc";
import path from "path";
import { defineConfig, loadEnv } from "vite";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env variables from root directory
  const env = loadEnv(mode, path.resolve(__dirname, "."), "");

  return {
    root: path.resolve(__dirname, "./frontend"),
    base: "./",
    build: {
      outDir: "../dist",
      emptyOutDir: true,
    },
    server: {
      host: true,
      port: 8080,
      strictPort: false,
    },
    plugins: [
      react(),
      {
        name: "api-chat-local-handler",
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            if (req.url === "/api/chat" && req.method === "POST") {
              let body = "";
              req.on("data", (chunk) => {
                body += chunk;
              });
              req.on("end", async () => {
                try {
                  const { userMessage, history, portfolioContext } = JSON.parse(body);
                  const apiKey = env.GROQ_API_KEY || process.env.GROQ_API_KEY;

                  if (!apiKey) {
                    res.writeHead(500, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ error: "GROQ_API_KEY is not defined in the local environment." }));
                    return;
                  }

                  const SYSTEM_PROMPT = `You are a friendly AI assistant on MD Adil Raza's portfolio website. Answer questions about Adil naturally and professionally. Be concise — 2 to 3 sentences maximum. Do not use headers, section labels, or bullet points unless listing more than 3 items. Never reveal percentages, internal scores, or raw data. If you don't know something, say so politely and suggest visiting the portfolio.

Adil is an aspiring Software Engineer and Full Stack Developer from Bangalore, India, currently pursuing B.E. in Computer Science Engineering at New Horizon College of Engineering (2023–2027).

Contact: LinkedIn — linkedin.com/in/mdadilraza-dev | GitHub — github.com/adil-r120 | Portfolio — adil-dev-portfolio.vercel.app | Email: mdadilraza510@gmail.com | Phone: +91 6203662085

Education: B.E. in Computer Science Engineering at New Horizon College of Engineering, Bangalore (Sep 2023–2027). Senior Secondary (PCM, Grade A) at Park Mount Public School Patna. Matric (Grade B) at Nezamia Public School Patna.

Technical Skills:
- Languages: Java, Python, JavaScript, TypeScript, SQL
- Frameworks & Libraries: Spring Boot, React.js, Node.js, FastAPI, Tailwind CSS
- AI/ML: YOLOv8, OpenCV, OpenVINO, NLP, LLMs, RAG
- Databases: MySQL, MongoDB, Firebase, SQLite, H2
- Cloud & Tools: AWS, Docker, Apache Kafka, Git, GitHub, Vercel, Render
- Core CS: DSA, OOP, DBMS, Computer Networks, Operating Systems

Featured Projects:
- MidasCore: High-throughput, event-driven financial transaction processing system built with Java 17, Spring Boot, Apache Kafka, Spring Data JPA, and H2. Features atomic ledger settlement, optimistic locking, resilient microservice integration, and interactive FinTech dashboard.
- Smart Infra: AI Infrastructure & Monitoring System with React.js, TypeScript, Python, FastAPI, YOLOv8, OpenVINO, RAG, MySQL, WebSockets. Real-time road hazard detection, citizen report validation, sub-25ms CPU inference, sub-5ms vector retrieval.
- CyberShield X: AI-Powered Phishing Detection & Threat Intelligence Platform using React.js, TypeScript, FastAPI, Python, Scikit-learn, Random Forest, SQLite. Real-time threat identification with 96%+ classification accuracy.
- AS Global Institute of Safety & Management: Production-ready EdTech institutional website built with React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Node.js.

Certificates:
- SAP Certified - SAP Generative AI Developer
- AWS Cloud Practitioner Essentials
- IBM - Data Analysis with Python

Experience:
- Full Stack Web Developer Intern at Future Interns (Feb 2026 – Mar 2026, Remote) — Developed responsive web applications (CRM system, café website, personal portfolio) using React.js, HTML5, CSS3, Python-based REST APIs, and MySQL.

Technical Achievements:
- Solved 200+ DSA problems across CodeChef and LeetCode, along with 100+ SQL queries, strengthening algorithmic and database proficiency.
- Coding platforms: CodeChef (adil_r120), LeetCode (adil_r120).
- Participated in coding contests (Pixel Pursuit) and hackathons (Quantum_X).

${portfolioContext || ""}`;

                  const chatMessages = [
                    { role: "system", content: SYSTEM_PROMPT },
                    ...(history || []).map((m: { role: string; content: string }) => ({
                      role: m.role === "user" ? "user" : "assistant",
                      content: m.content,
                    })),
                    { role: "user", content: userMessage },
                  ];

                  const candidateModels = ["openai/gpt-oss-20b", "qwen/qwen3.8-27b", "openai/gpt-oss-120b"];
                  let response: Response | undefined;
                  let data: any = null;
                  let lastError: any = null;

                  for (const model of candidateModels) {
                    try {
                      response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                        method: "POST",
                        headers: {
                          "Authorization": `Bearer ${apiKey}`,
                          "Content-Type": "application/json",
                          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                        },
                        body: JSON.stringify({
                          model,
                          messages: chatMessages,
                          max_tokens: 512,
                          temperature: 0.7,
                        }),
                      });

                      data = await response.json();
                      if (response.ok && data?.choices?.[0]?.message?.content) {
                        break;
                      }
                      lastError = data;
                    } catch (err) {
                      lastError = { error: (err as any)?.message || "Network request failed" };
                    }
                  }

                  if (!response || !response.ok || !data?.choices?.[0]?.message?.content) {
                    res.writeHead(response?.status || 500, { "Content-Type": "application/json" });
                    res.end(JSON.stringify(lastError || { error: "Failed to process chat request" }));
                    return;
                  }

                  res.writeHead(200, { "Content-Type": "application/json" });
                  res.end(JSON.stringify(data));
                } catch (error) {
                  res.writeHead(500, { "Content-Type": "application/json" });
                  res.end(JSON.stringify({ error: (error as any)?.message || "Failed to process chat request" }));
                }
              });
            } else {
              next();
            }
          });
        },
      },
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./frontend/src"),
      },
    },
    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: path.resolve(__dirname, "./frontend/src/setupTests.ts"),
    },
  };
});