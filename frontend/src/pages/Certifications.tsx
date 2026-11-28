import { useState, useMemo } from "react";
import { certifications, hackathons } from "@/data/portfolioData";
import Navigation from "@/components/Navigation";
import {
  Calendar,
  IdCard,
  Trophy,
  Award,
  ArrowUpRight,
  Search,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion, useReducedMotion } from "framer-motion";
import ScrollReveal3D from "@/components/ScrollReveal3D";
import TiltCard from "@/components/TiltCard";

const filters = [
  "All",
  "AI/ML",
  "Cloud",
  "Data Science",
  "Data",
  "Development",
];

const categoryColor: Record<string, string> = {
  "AI/ML": "bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border-cyan-500/25",
  Cloud: "bg-sky-500/10 text-sky-500 dark:text-sky-400 border-sky-500/25",
  "Data Science": "bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border-indigo-500/25",
  Data: "bg-purple-500/10 text-purple-500 dark:text-purple-400 border-purple-500/25",
  Development: "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border-emerald-500/25",
  Programming: "bg-amber-500/10 text-amber-500 dark:text-amber-400 border-amber-500/25",
};

const Certifications = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const shouldReduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return certifications.filter((c) => {
      if (c.hidden) return false;
      const matchesCategory = activeFilter === "All" || c.category === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        c.title.toLowerCase().includes(query) ||
        c.issuer.toLowerCase().includes(query) ||
        (c.skills?.some((s) => s.toLowerCase().includes(query)) ?? false)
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-semibold mb-4 border border-orange-500/20">
            <Award className="w-3.5 h-3.5" />
            <span>Credentials &amp; Achievements</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Certifications &amp; <span className="text-orange-500">Hackathons</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Courses and certifications I&apos;ve completed across cloud, AI, and software engineering.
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
              placeholder="Search certifications, issuers, or skills (e.g. SAP, AWS)..."
              aria-label="Search certifications"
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
            aria-label="Filter certifications by category"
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

        {/* Certification Cards */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-card/60 border border-border/60 max-w-md mx-auto mb-20">
            <p className="text-base font-semibold text-foreground mb-1">No matching certifications</p>
            <p className="text-sm text-muted-foreground mb-4">
              Try clearing your search or selecting another category.
            </p>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-20">
            {filtered.map((cert) => (
              <ScrollReveal3D key={cert.title}>
                <TiltCard className="bg-card/80 backdrop-blur-sm p-5 rounded-2xl border border-border/60 hover:border-royal/50 transition-all duration-300 hover:shadow-xl hover:shadow-royal/10 group flex flex-col gap-4 h-full">
                  {/* Top Row */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
                      {cert.issuerIcon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="font-bold text-sm md:text-base leading-snug text-foreground group-hover:text-royal dark:group-hover:text-blue-400 transition-colors">
                        {cert.title}
                      </h2>
                      <p className="text-xs text-muted-foreground mt-0.5 font-medium">{cert.issuer}</p>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-foreground">
                    {cert.issued && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-orange-500" />
                        Issued {cert.issued}
                      </span>
                    )}
                    {cert.category && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                          categoryColor[cert.category] ??
                          "bg-muted/70 text-muted-foreground border-border/60"
                        }`}
                      >
                        {cert.category}
                      </span>
                    )}
                  </div>

                  {cert.credentialId && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/50 px-2.5 py-1.5 rounded-lg border border-border/40">
                      <IdCard className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">ID: {cert.credentialId}</span>
                    </div>
                  )}

                  {/* Skills */}
                  {cert.skills && cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-[11px] bg-muted/70 text-foreground/85 border border-border/50 px-2.5 py-0.5 rounded-md font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* CTA */}
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center justify-center gap-1.5 text-xs px-3.5 py-2 rounded-xl border border-royal/30 bg-royal/10 text-royal dark:text-blue-400 hover:bg-royal hover:text-white hover:border-royal transition-colors font-semibold"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </TiltCard>
              </ScrollReveal3D>
            ))}
          </div>
        )}

        {/* Hackathons Section */}
        <section>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-500 text-xs sm:text-sm font-semibold mb-4 border border-amber-500/20">
              <Trophy className="w-3.5 h-3.5" />
              <span>Competitions</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Hackathons &amp; Events</h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto">
              Hackathons and coding competitions I&apos;ve participated in.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {hackathons.map((hackathon) => (
              <ScrollReveal3D key={hackathon.title}>
                <article className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border/60 hover:border-amber-500/40 transition-all duration-300 overflow-hidden group hover:shadow-xl hover:shadow-amber-500/5 flex flex-col h-full">
                  {/* Image */}
                  <div className="relative w-full aspect-video bg-gradient-to-br from-slate-900 to-slate-950 overflow-hidden">
                    <img
                      src={hackathon.image}
                      alt={hackathon.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    />
                    {hackathon.position && (
                      <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-amber-500 text-black text-[11px] font-bold flex items-center gap-1">
                        <Trophy className="w-3 h-3" />
                        {hackathon.position}
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-5 flex flex-col gap-3 flex-1">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                        <Calendar className="w-3.5 h-3.5 text-amber-500" />
                        <span>{hackathon.date}</span>
                      </div>
                      <h3 className="text-lg font-bold leading-snug text-foreground">{hackathon.title}</h3>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {hackathon.description}
                    </p>

                    {hackathon.tags && (
                      <div className="flex flex-wrap gap-1.5">
                        {hackathon.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-[11px] bg-muted/70 text-foreground/85 border border-border/50 px-2 py-0.5 rounded-md font-medium"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {hackathon.link && (
                      <a
                        href={hackathon.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center justify-center gap-1.5 text-xs px-3.5 py-2 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-black transition-colors font-semibold"
                      >
                        <span>View Certificate</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              </ScrollReveal3D>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Certifications;
