import { useState, useMemo } from "react";
import { projects } from "@/data/portfolioData";
import Navigation from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import ScrollReveal3D from "@/components/ScrollReveal3D";
import { motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  ExternalLink,
  Github,
  Layers,
  BookOpen,
  ScrollText,
  Search,
  X,
} from "lucide-react";

type Paper = {
  title: string;
  projectRef: string;
  description: string;
  date: string;
  link: string;
  tags: string[];
};

const papers: Paper[] = [
  {
    title: "Research Paper: Work in Progress",
    projectRef: "Smart-Infra: AI Infrastructure & Monitoring System",
    description:
      "I am currently writing a comprehensive research paper based on this project. It will detail the core methodologies, architecture, and findings. Check back soon for the published version!",
    date: "In Progress",
    link: "#",
    tags: ["Research", "Drafting", "Coming Soon"],
  },
];

const filters = ["All", "Full Stack", "AI/ML", "Cyber Security", "Frontend", "Design"];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const shouldReduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = activeFilter === "All" || p.category === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-background flex flex-col relative isolate overflow-x-hidden">
      <Navigation />

      {/* Subtle Ambient Glows */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-royal/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[350px] h-[350px] bg-orange-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <main className="container mx-auto px-4 pt-28 md:pt-36 pb-20 flex-grow max-w-7xl">
        {/* Header */}
        <motion.header
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-10 md:mb-12 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-royal/10 text-royal dark:text-blue-400 text-xs sm:text-sm font-semibold mb-4 border border-royal/25">
            <Layers className="w-3.5 h-3.5" />
            <span>Featured Work</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Projects &amp; <span className="text-orange-500">Research</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Things I&apos;ve built — from backend systems and web apps to AI tools and research.
          </p>
        </motion.header>

        {/* Search & Filter Controls */}
        <div className="flex flex-col items-center gap-4 mb-10 md:mb-12">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or tech (e.g. Kafka, YOLOv8, React)..."
              aria-label="Search projects"
              className="w-full pl-10 pr-9 py-2.5 text-sm rounded-full bg-card/80 backdrop-blur-sm border border-border/60 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20 transition-all placeholder:text-muted-foreground"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap justify-center gap-2"
          >
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={activeFilter === f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                  activeFilter === f
                    ? "bg-royal text-white border-royal shadow-sm shadow-royal/30"
                    : "bg-card/80 text-muted-foreground border-border/60 hover:text-foreground hover:border-royal/40"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-card/60 border border-border/60 max-w-md mx-auto">
            <p className="text-base font-semibold text-foreground mb-1">No matching projects</p>
            <p className="text-sm text-muted-foreground mb-4">Try clearing your search or selecting another category.</p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("All");
                setSearchQuery("");
              }}
              className="px-4 py-2 rounded-full bg-royal text-white text-xs font-semibold hover:bg-royal/90 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            {filtered.map((project) => {
              const isLinkGithub = project.link?.includes("github.com");
              const liveUrl = project.link && !isLinkGithub ? project.link : null;
              const repoUrl = project.github || (isLinkGithub ? project.link : null);

              return (
                <ScrollReveal3D key={project.title}>
                  <article className="group bg-card/80 backdrop-blur-sm rounded-2xl border border-border/60 hover:border-royal/50 overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:shadow-royal/10">
                    {/* Image */}
                    <div className="relative w-full aspect-video bg-gradient-to-br from-slate-900 to-slate-950 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-background/85 backdrop-blur-md text-[11px] font-semibold text-foreground border border-border/60">
                        {project.category}
                      </span>
                    </div>

                    {/* Body */}
                    <div className="p-5 flex flex-col flex-1 gap-3">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1.5">
                          <Calendar className="w-3.5 h-3.5 text-orange-500" />
                          <span>{project.date}</span>
                        </div>
                        <h2 className="text-base md:text-lg font-bold leading-snug text-foreground group-hover:text-royal dark:group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h2>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-[11px] bg-muted/70 text-foreground/85 border border-border/50 px-2 py-0.5 rounded-md font-medium"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      {(liveUrl || repoUrl) && (
                        <div className="flex items-center gap-2 pt-3 mt-1 border-t border-border/40">
                          {liveUrl && (
                            <a
                              href={liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-xl bg-royal hover:bg-royal/90 text-white font-semibold transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              Live Demo
                            </a>
                          )}
                          {repoUrl && (
                            <a
                              href={repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-xl border border-border/60 bg-muted/40 hover:border-royal/50 text-foreground font-medium transition-colors"
                            >
                              <Github className="w-3.5 h-3.5" />
                              Source Code
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </ScrollReveal3D>
              );
            })}
          </div>
        )}

        {/* Research Papers Section */}
        <section className="mt-20 md:mt-28 max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-royal/10 flex items-center justify-center border border-royal/25">
              <ScrollText className="w-5 h-5 text-royal dark:text-blue-400" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">Research &amp; Publications</h2>
          </div>

          <div className="flex flex-col gap-6">
            {papers.map((paper) => (
              <ScrollReveal3D key={paper.title}>
                <div className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border/60 hover:border-royal/50 transition-all duration-300 p-6 md:p-8 flex flex-col md:flex-row gap-6 hover:shadow-xl hover:shadow-royal/10 group">
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-royal dark:group-hover:text-blue-400 transition-colors">
                        {paper.title}
                      </h3>
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-orange-500/10 text-orange-500 border border-orange-500/20">
                        Based on: {paper.projectRef}
                      </span>
                    </div>

                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {paper.description}
                    </p>

                    <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                      <Calendar className="w-4 h-4 text-royal dark:text-blue-400" />
                      <span>Status: {paper.date}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {paper.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs bg-muted/70 text-foreground/85 border border-border/50 px-2.5 py-0.5 rounded-md"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex md:flex-col items-center justify-center md:border-l border-border/50 md:pl-8 mt-2 md:mt-0">
                    {paper.link !== "#" ? (
                      <a
                        href={paper.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-royal hover:bg-royal/90 text-white font-semibold transition-all w-full md:w-auto justify-center"
                      >
                        <BookOpen className="w-4 h-4" />
                        Read Paper
                      </a>
                    ) : (
                      <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-muted/60 border border-border/60 text-muted-foreground text-sm font-medium w-full md:w-auto justify-center">
                        <BookOpen className="w-4 h-4 opacity-60" />
                        <span>Coming Soon</span>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal3D>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Projects;
