import { useState } from "react";
import Navigation from "@/components/Navigation";
import {
  Mail,
  MessageCircle,
  Linkedin,
  Github,
  Download,
  Copy,
  Check,
  MapPin,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import Footer from "@/components/Footer";
import ContactForm from "../components/ContactForm";

const EMAIL = "mdadilraza510@gmail.com";

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    label: EMAIL,
    href: `mailto:${EMAIL}`,
    accent: "text-orange-500 bg-orange-500/10 border-orange-500/20",
    copyable: true,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    label: "+91 6203662085",
    href: "https://wa.me/916203662085",
    accent: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    label: "in/mdadilraza-dev",
    href: "https://www.linkedin.com/in/mdadilraza-dev/",
    accent: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: Github,
    title: "GitHub",
    label: "@adil-r120",
    href: "https://github.com/adil-r120",
    accent: "text-foreground bg-muted/70 border-border/60",
  },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col relative isolate overflow-x-hidden">
      <Navigation />

      {/* Subtle Ambient Glows */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-royal/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[350px] h-[350px] bg-orange-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <main className="container mx-auto px-4 pt-28 md:pt-36 pb-20 flex-grow max-w-6xl">
        {/* Header */}
        <motion.header
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-12 md:mb-14 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-royal/10 text-royal dark:text-blue-400 text-xs sm:text-sm font-semibold mb-4 border border-royal/25">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>Get In Touch</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Let&apos;s work <span className="text-orange-500">together</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Open to Software Engineer, Full Stack, and Backend opportunities — or collaborating on interesting builds.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-start">
          {/* Left Column: Contact Methods & Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <a
                    key={method.title}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3.5 p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/60 hover:border-royal/50 transition-all duration-300 hover:shadow-lg hover:shadow-royal/5"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${method.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-muted-foreground">{method.title}</p>
                      <p className="text-sm font-semibold text-foreground truncate">{method.label}</p>
                    </div>
                    {method.copyable ? (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="p-2 rounded-lg border border-border/60 bg-muted/50 text-muted-foreground hover:text-foreground hover:border-royal/40 transition-colors shrink-0"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    ) : (
                      <ExternalLink className="w-4 h-4 text-muted-foreground/50 group-hover:text-orange-500 transition-colors shrink-0" />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Summary & Resume Card */}
            <div className="bg-card/80 backdrop-blur-sm p-6 rounded-2xl border border-border/60 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="text-lg font-bold text-foreground">Professional Summary</h2>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Available
                </span>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                Final-year Computer Science Engineering student with hands-on experience in full stack development, data
                analytics, and AI-powered applications — building event-driven financial systems, ML-based fraud
                monitoring platforms, and interactive dashboards with Java, Python, Kafka, SQL, and React.
              </p>

              <div className="flex items-center gap-1.5 text-xs text-muted-foreground pt-1">
                <MapPin className="w-3.5 h-3.5 text-royal dark:text-blue-400" />
                <span>Bangalore, India • Open to Remote &amp; On-site</span>
              </div>

              <div className="pt-2">
                <a
                  href="/certificates/MD_ADIL_RAZA_Resume.pdf"
                  download="MD_ADIL_RAZA_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-royal hover:bg-royal/90 text-white rounded-xl transition-all font-semibold text-sm w-full shadow-md shadow-royal/20"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
