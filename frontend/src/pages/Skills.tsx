import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  Database,
  Cloud,
  Server,
  Brain,
  Cpu,
  BookOpen,
  Monitor,
  Code,
  FileText,
  ExternalLink,
  Layers,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import TagCloud3D from "@/components/TagCloud3D";
import ScrollReveal3D from "@/components/ScrollReveal3D";

type SkillCategory = {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  skills: string[];
};

type Course = {
  title: string;
  institution: string;
  icon: React.ReactNode;
  link: string;
};

const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Core programming & query languages",
    icon: Code2,
    accent: "text-orange-500 bg-orange-500/10 border-orange-500/20",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "C++"],
  },
  {
    id: "frameworks",
    title: "Frameworks & Backend",
    subtitle: "Full-stack & microservice architectures",
    icon: Server,
    accent: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    skills: [
      "Spring Boot",
      "React.js",
      "Node.js",
      "FastAPI",
      "Tailwind CSS",
      "REST APIs",
      "WebSockets",
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML & Computer Vision",
    subtitle: "Applied intelligence & inference pipelines",
    icon: Brain,
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    skills: ["YOLOv8", "OpenCV", "OpenVINO", "NLP", "LLMs", "RAG", "Scikit-Learn"],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational, NoSQL & embedded storage",
    icon: Database,
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    skills: ["MySQL", "MongoDB", "Firebase", "SQLite", "H2"],
  },
  {
    id: "cloud-tools",
    title: "Cloud & DevOps Tools",
    subtitle: "Messaging, containers & deployment",
    icon: Cloud,
    accent: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    skills: ["AWS", "Docker", "Apache Kafka", "Git", "GitHub", "Vercel"],
  },
  {
    id: "core-cs",
    title: "Core CS Fundamentals",
    subtitle: "Foundational engineering principles",
    icon: Cpu,
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    skills: ["DSA", "OOP", "DBMS", "Computer Networks", "Operating Systems"],
  },
];

const courses: Course[] = [
  {
    title: "Cloud Architecture Design and Security",
    institution: "IIT Kanpur",
    icon: <Cloud className="w-5 h-5 text-orange-500" />,
    link: "https://swayam.gov.in/mycourses",
  },
  {
    title: "Data Structure and Algorithm",
    institution: "PW Skills",
    icon: <Code2 className="w-5 h-5 text-orange-500" />,
    link: "https://youtu.be/RJ733wzbNoA?si=ew1VgCZ2d1d_sohR",
  },
];

const codingProfiles = [
  {
    name: "CodeChef",
    handle: "@adil_r120",
    note: "DSA & Competitive Coding",
    href: "https://www.codechef.com/users/adil_r120",
    icon: Code,
  },
  {
    name: "LeetCode",
    handle: "@adil_r120",
    note: "DSA & Problem Solving",
    href: "https://leetcode.com/u/adil_r120/",
    icon: FileText,
  },
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const shouldReduceMotion = useReducedMotion();

  const allSkillNames = Array.from(
    new Set(skillCategories.flatMap((category) => category.skills))
  );

  const visibleCategories =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-background relative isolate overflow-x-hidden">
      <Navigation />

      {/* Subtle Ambient Glows */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-royal/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[350px] h-[350px] bg-orange-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <main className="container mx-auto px-4 pt-28 md:pt-36 pb-20 max-w-6xl">
        {/* Header */}
        <motion.header
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-10 md:mb-14 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-semibold mb-4 border border-orange-500/20">
            <Layers className="w-3.5 h-3.5" />
            <span>Technical Toolkit</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Technical Skills &amp; <span className="text-orange-500">Expertise</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Languages, frameworks, AI/ML pipelines, and cloud-native tools I use to engineer reliable software.
          </p>
        </motion.header>

        {/* 3D Interactive Skill Sphere */}
        <section className="flex flex-col items-center justify-center mb-14 md:mb-20 overflow-visible">
          <div className="text-center max-w-xl mx-auto mb-6">
            <h2 className="text-lg md:text-xl font-bold mb-1">Interactive Skill Sphere</h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              Hover or drag across the globe to explore my core tech stack.
            </p>
          </div>
          <div className="relative z-10 w-full flex justify-center items-center py-4 min-h-[300px]">
            <TagCloud3D tags={allSkillNames} />
          </div>
        </section>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="flex flex-wrap justify-center gap-2 mb-8 md:mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
              activeCategory === "all"
                ? "bg-royal text-white border-royal shadow-sm shadow-royal/30"
                : "bg-card/80 text-muted-foreground border-border/60 hover:text-foreground hover:border-royal/40"
            }`}
          >
            All ({allSkillNames.length})
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                activeCategory === cat.id
                  ? "bg-royal text-white border-royal shadow-sm shadow-royal/30"
                  : "bg-card/80 text-muted-foreground border-border/60 hover:text-foreground hover:border-royal/40"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skill Category Cards */}
        <div
          className={`grid gap-5 md:gap-6 ${
            visibleCategories.length === 1
              ? "grid-cols-1 max-w-2xl mx-auto"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = category.icon;
            return (
              <ScrollReveal3D key={category.id}>
                <div className="h-full bg-card/80 backdrop-blur-sm p-6 rounded-2xl border border-border/60 hover:border-royal/50 transition-all duration-300 hover:shadow-lg hover:shadow-royal/5 group">
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      className={`w-11 h-11 flex items-center justify-center rounded-xl border shrink-0 transition-transform duration-300 group-hover:scale-105 ${category.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-foreground">{category.title}</h3>
                      <p className="text-xs text-muted-foreground">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-xs sm:text-sm py-1.5 px-3 rounded-lg bg-muted/70 text-foreground/90 border border-border/50 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors cursor-default font-medium"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </ScrollReveal3D>
            );
          })}
        </div>

        {/* Courses Section */}
        <section className="max-w-4xl mx-auto mt-16 md:mt-24">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-500 text-xs font-semibold mb-3 border border-orange-500/20">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Learning Path</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">Courses &amp; Training</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {courses.map((course) => (
              <a
                key={course.title}
                href={course.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card/80 backdrop-blur-sm p-5 rounded-2xl border border-border/60 hover:border-royal/50 transition-all block group shadow-sm"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                    {course.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold group-hover:text-royal dark:group-hover:text-blue-400 transition-colors truncate">
                        {course.title}
                      </h3>
                      <ExternalLink className="w-4 h-4 text-muted-foreground/50 group-hover:text-orange-500 transition-colors shrink-0" />
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground">{course.institution}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Coding Profiles Section */}
        <section className="max-w-3xl mx-auto mt-16 md:mt-20">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal/10 text-royal dark:text-blue-400 text-xs font-semibold mb-3 border border-royal/20">
              <Monitor className="w-3.5 h-3.5" />
              <span>Problem Solving</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">Coding Profiles</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {codingProfiles.map((profile) => {
              const Icon = profile.icon;
              return (
                <a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-card/80 backdrop-blur-sm p-5 rounded-2xl border border-border/60 hover:border-royal/50 transition-all group flex items-center gap-4 shadow-sm"
                >
                  <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20 shrink-0 transition-transform group-hover:scale-105">
                    <Icon className="w-5 h-5 text-orange-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-base font-bold text-foreground group-hover:text-royal dark:group-hover:text-blue-400 transition-colors">
                        {profile.name}
                      </p>
                      <ExternalLink className="w-4 h-4 text-muted-foreground/50 group-hover:text-orange-500 transition-colors shrink-0" />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {profile.handle} • {profile.note}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Skills;
