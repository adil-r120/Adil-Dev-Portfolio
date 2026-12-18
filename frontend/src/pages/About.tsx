import Navigation from "@/components/Navigation";
import {
  Code2,
  Server,
  Cloud,
  Brain,
  BookOpen,
  MapPin,
  Calendar,
  Sparkles,
} from "lucide-react";
import ScrollReveal3D from "@/components/ScrollReveal3D";
import { motion, useReducedMotion } from "framer-motion";

const pillars = [
  {
    icon: Server,
    title: "Backend & Event-Driven Systems",
    description:
      "Architecting resilient services with Java, Spring Boot, Apache Kafka, FastAPI, and REST APIs with transactional reliability.",
    accent: "text-orange-500 bg-orange-500/10 border-orange-500/20",
  },
  {
    icon: Code2,
    title: "Full Stack Web Engineering",
    description:
      "Building responsive, type-safe interfaces and dashboards using React.js, TypeScript, Node.js, and Tailwind CSS.",
    accent: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: Brain,
    title: "AI, Computer Vision & RAG",
    description:
      "Developing real-time detection and intelligent assistants using YOLOv8, Intel OpenVINO, LLMs, RAG, and Scikit-learn.",
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  },
  {
    icon: Cloud,
    title: "Cloud, Databases & Core CS",
    description:
      "Deploying containerized apps with AWS and Docker alongside MySQL, MongoDB, SQLite, and strong DSA & DBMS foundations.",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
];

type Education = {
  degree: string;
  institution: string;
  period: string;
  location: string;
  board?: string;
  activities?: string;
  current?: boolean;
};

const education: Education[] = [
  {
    degree: "B.E. in Computer Science Engineering",
    institution: "New Horizon College of Engineering",
    period: "Sep 2023 – 2027",
    location: "Bangalore, India",
    current: true,
  },
  {
    degree: "Senior Secondary (XII), PCM",
    institution: "Park Mount Public School",
    board: "Central Board of Secondary Education",
    period: "Mar 2020 – Apr 2022",
    location: "Patna, India",
    activities: "Captain of Cricket team",
  },
  {
    degree: "Matriculation (X)",
    institution: "Nezamia Public School",
    board: "Central Board of Secondary Education",
    period: "Mar 2020",
    location: "Patna, India",
    activities: "Drawing",
  },
];

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-background relative isolate overflow-x-hidden">
      <Navigation />

      {/* Subtle Ambient Glows */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-royal/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[350px] h-[350px] bg-orange-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <main className="container mx-auto px-4 pt-28 md:pt-36 pb-20 max-w-6xl">
        {/* Page Header */}
        <motion.header
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal/10 border border-royal/25 text-xs font-semibold text-royal dark:text-blue-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>About Me</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-5 text-foreground leading-tight">
            Engineering scalable systems &amp;{" "}
            <span className="text-orange-500">AI-powered products</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            I'm <span className="text-foreground font-semibold">MD Adil Raza</span>, a final-year Computer Science
            Engineering student at New Horizon College of Engineering, Bangalore. I have hands-on experience in full stack
            development, data analytics, and AI-powered applications — having built event-driven financial systems,
            machine learning-based fraud monitoring platforms, and interactive analytics dashboards.
          </p>
        </motion.header>

        {/* Two-Column Core Pillars & Education Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Left Column: Engineering Focus Pillars */}
          <section aria-labelledby="pillars-heading" className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-9 h-9 rounded-xl bg-royal/10 border border-royal/25 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-royal dark:text-blue-400" />
              </div>
              <h2 id="pillars-heading" className="text-xl md:text-2xl font-bold">
                What I Build
              </h2>
            </div>

            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <ScrollReveal3D key={item.title}>
                  <div className="group flex gap-4 p-5 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/60 hover:border-royal/50 transition-all duration-300 hover:shadow-lg hover:shadow-royal/5">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${item.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg font-bold mb-1 text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </ScrollReveal3D>
              );
            })}
          </section>

          {/* Right Column: Education Timeline */}
          <section aria-labelledby="education-heading" className="lg:col-span-6">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-orange-500" />
              </div>
              <h2 id="education-heading" className="text-xl md:text-2xl font-bold">
                Education
              </h2>
            </div>

            <div className="relative pl-6 border-l border-border/70 space-y-6">
              {education.map((edu) => (
                <ScrollReveal3D key={edu.degree}>
                  <div className="relative bg-card/80 backdrop-blur-sm p-5 rounded-2xl border border-border/60 hover:border-royal/50 transition-all duration-300 shadow-sm">
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full border-2 border-background ${
                        edu.current
                          ? "bg-orange-500 ring-4 ring-orange-500/20"
                          : "bg-royal/70"
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-muted/70 text-muted-foreground border border-border/50">
                        <Calendar className="w-3 h-3 text-orange-500" />
                        {edu.period}
                      </span>
                      {edu.current && (
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          Final Year
                        </span>
                      )}
                    </div>

                    <h3 className="text-base md:text-lg font-bold text-foreground mb-1">{edu.degree}</h3>
                    <p className="text-sm font-medium text-foreground/90 mb-1">{edu.institution}</p>
                    {edu.board && <p className="text-xs text-muted-foreground mb-2">{edu.board}</p>}

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground mt-2">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-royal dark:text-blue-400" />
                        {edu.location}
                      </span>
                      {edu.activities && (
                        <span>
                          <span className="font-semibold text-foreground/80">Activities:</span> {edu.activities}
                        </span>
                      )}
                    </div>
                  </div>
                </ScrollReveal3D>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default About;
