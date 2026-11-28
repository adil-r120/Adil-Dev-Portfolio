import { useState } from "react";
import Navigation from "@/components/Navigation";
import {
  Calendar,
  MapPin,
  ExternalLink,
  Download,
  Briefcase,
  Star,
  CheckCircle2,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import ScrollReveal3D from "@/components/ScrollReveal3D";

type ExperienceCategory = "Internship" | "Freelance" | "Volunteer";

type Experience = {
  title: string;
  company: string;
  period: string;
  location: string;
  category: ExperienceCategory;
  type: string;
  description: string;
  highlights: string[];
  skills: string[];
  link?: string;
  githubLink?: string;
  liveLink?: string;
  badge?: string;
};

const experiences: Experience[] = [
  {
    title: "Freelance Full Stack Developer",
    company: "AS Global Institute of Safety & Management",
    period: "Jul 2026",
    location: "Remote",
    category: "Freelance",
    type: "Client Project",
    description:
      "Architected and delivered a production-ready EdTech institutional web platform using a React 19 and Node.js monorepo with full TypeScript coverage.",
    highlights: [
      "Implemented an accessibility-compliant, reduced-motion animation system and scroll-linked parallax with Framer Motion.",
      "Improved page performance with skeleton loading states and route-level lazy loading.",
      "Managed end-to-end client requirements, UI architecture, and production deployment as sole developer.",
    ],
    skills: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Framer Motion", "Node.js"],
    liveLink: "https://asglobalindia.vercel.app/",
  },
  {
    title: "Full Stack Web Developer Intern",
    company: "Future Interns",
    period: "Feb 2026 – Mar 2026",
    location: "Remote",
    category: "Internship",
    type: "Internship",
    badge: "Certificate Awarded",
    description:
      "Completed an intensive full-stack engineering internship, building and shipping multiple responsive web applications with backend API and database integration.",
    highlights: [
      "Developed 3 responsive web applications: a CRM system, a café website, and a personal portfolio using React.js, HTML, and CSS.",
      "Implemented Python-based REST APIs and MySQL integration for customer data management.",
      "Integrated frontend and backend functionality across all three projects with clean Git & GitHub workflows.",
    ],
    skills: ["React.js", "Python", "REST APIs", "MySQL", "HTML5", "CSS3", "Git", "GitHub"],
    link: "/certificates/MD ADIL RAZA Internship Certificate.pdf",
  },
  {
    title: "Technical Team Volunteer — Quantum_X26",
    company: "New Horizon College of Engineering",
    period: "Mar 2026",
    location: "Bengaluru, Karnataka, India",
    category: "Volunteer",
    type: "National Level Technical Fest",
    badge: "Volunteer Certificate",
    description:
      "Volunteered with the Department of Computer Science and Engineering at NHCE to support technical operations during Quantum_X26.",
    highlights: [
      "Collaborated with a cross-functional organizing team to coordinate technical events and participant support.",
    ],
    skills: ["Team Collaboration", "Event Operations", "Communication", "Technical Support"],
    link: "/certificates/Quantum_x.pdf",
  },
  {
    title: "Volunteer – Technical Team",
    company: "New Horizon College of Engineering",
    period: "Oct 2025",
    location: "Bengaluru, Karnataka, India",
    category: "Volunteer",
    type: "National Level 48-Hour Hackathon",
    badge: "Volunteer Certificate",
    description:
      "Served as a Technical Team Member during the National Level 48-Hour Hackathon under Silver Spectrum Techfest 2025 hosted by CSE & AIML departments.",
    highlights: [
      "Supported 20+ participant teams with live technical troubleshooting and GitHub deployment.",
      "Coordinated closely with mentors and faculty for smooth 48-hour hackathon execution.",
      "Managed system setup and project presentation logistics under tight event timelines.",
    ],
    skills: [
      "Team Collaboration",
      "Technical Event Management",
      "Troubleshooting",
      "Leadership",
    ],
    link: "/certificates/hack_v.pdf",
  },
];

const categoryColors: Record<ExperienceCategory, string> = {
  Internship: "bg-blue-500/10 text-blue-500 border border-blue-500/25",
  Freelance: "bg-emerald-500/10 text-emerald-500 border border-emerald-500/25",
  Volunteer: "bg-purple-500/10 text-purple-400 border border-purple-500/25",
};

const filters: Array<"All" | ExperienceCategory> = ["All", "Internship", "Freelance", "Volunteer"];

const Experiences = () => {
  const [activeFilter, setActiveFilter] = useState<"All" | ExperienceCategory>("All");
  const shouldReduceMotion = useReducedMotion();

  const filteredExperiences =
    activeFilter === "All"
      ? experiences
      : experiences.filter((exp) => exp.category === activeFilter);

  return (
    <div className="min-h-screen bg-background flex flex-col relative isolate overflow-x-hidden">
      <Navigation />

      {/* Subtle Ambient Glows */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-royal/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[350px] h-[350px] bg-orange-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <main className="container mx-auto px-4 pt-28 md:pt-36 pb-20 flex-grow">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.header
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center mb-10 md:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-semibold mb-4 border border-orange-500/20">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Professional Journey</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
              My <span className="text-orange-500">Experiences</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-7 leading-relaxed">
              Internships, freelance client engineering, and technical leadership roles.
            </p>
            <a
              href="/certificates/MD_ADIL_RAZA_Resume.pdf"
              download="MD_ADIL_RAZA_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-royal hover:bg-royal/90 text-white font-semibold text-sm md:text-base shadow-lg shadow-royal/25 transition-all hover:scale-[1.03]"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </motion.header>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter experience by type"
            className="flex flex-wrap justify-center gap-2 mb-10 md:mb-12"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                  activeFilter === filter
                    ? "bg-royal text-white border-royal shadow-sm shadow-royal/30"
                    : "bg-card/80 text-muted-foreground border-border/60 hover:text-foreground hover:border-royal/40"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-orange-500/60 via-royal/30 to-transparent hidden md:block" />

            <div className="space-y-8">
              {filteredExperiences.map((exp, index) => (
                <ScrollReveal3D key={`${exp.title}-${exp.period}`}>
                  <div className="relative flex gap-6 group">
                    {/* Timeline Node */}
                    <div className="hidden md:flex flex-col items-center shrink-0 pt-1">
                      <div className="w-10 h-10 rounded-full bg-card border-2 border-orange-500 flex items-center justify-center text-orange-500 font-bold text-xs z-10 shadow-sm shadow-orange-500/20 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                        {index + 1}
                      </div>
                    </div>

                    {/* Glassmorphic Experience Card */}
                    <div className="flex-1 bg-card/80 backdrop-blur-sm p-6 md:p-7 rounded-2xl border border-border/60 hover:border-royal/50 transition-all duration-300 hover:shadow-lg hover:shadow-royal/5">
                      {/* Top Row */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span
                              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${categoryColors[exp.category]}`}
                            >
                              {exp.type}
                            </span>
                            {exp.badge && (
                              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/25 inline-flex items-center gap-1">
                                <Star className="w-3 h-3" />
                                {exp.badge}
                              </span>
                            )}
                          </div>
                          <h2 className="text-xl md:text-2xl font-bold text-foreground">{exp.title}</h2>
                          <h3 className="text-sm md:text-base text-orange-500 font-semibold mt-0.5">
                            {exp.company}
                          </h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0 self-start">
                          {exp.githubLink && (
                            <a
                              href={exp.githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl border border-border/60 bg-muted/40 text-foreground hover:border-royal/50 transition-colors font-medium"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              GitHub
                            </a>
                          )}
                          {exp.liveLink && (
                            <a
                              href={exp.liveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-500 hover:bg-orange-500/20 transition-colors font-medium"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              Live Demo
                            </a>
                          )}
                          {exp.link && (
                            <a
                              href={exp.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl border border-royal/30 bg-royal/10 text-royal dark:text-blue-400 hover:bg-royal/20 transition-colors font-medium"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              Certificate
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-4 mb-4 text-xs sm:text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-royal dark:text-blue-400" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-royal dark:text-blue-400" />
                          {exp.location}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5">
                        {exp.description}
                      </p>

                      {/* Key Highlights */}
                      <div className="mb-5">
                        <p className="text-xs uppercase tracking-wider text-royal dark:text-blue-400 font-semibold mb-2.5">
                          Key Highlights
                        </p>
                        <ul className="space-y-2">
                          {exp.highlights.map((h, hi) => (
                            <li key={hi} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 bg-muted/70 text-foreground/90 text-xs rounded-lg border border-border/50 font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal3D>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Experiences;
