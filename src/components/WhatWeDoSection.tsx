import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Bot,
  ArrowRight,
  CheckCircle2,
  Layers,
} from "lucide-react";

const serviceImages = {
  software:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85",
  automation:
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=85",
};

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  badge: string;
  tagline: string;
  summary: string;
  description: string;
  icon: React.ElementType;
  capabilities: { title: string; desc: string }[];
  image: string;
  imageAlt: string;
  highlights: { label: string; value: string; icon: React.ElementType }[];
  technologies: string[];
  deliverables: string[];
}

const services: ServiceItem[] = [
  {
    id: "software-development",
    number: "01",
    title: "Software Development",
    badge: "Full-Cycle Engineering",
    tagline: "High-Performance Web Platforms, Portals & Distributed Systems",
    summary: "Custom web platforms, portals, and APIs designed around your workflows and built to scale.",
    description:
      "We design and engineer bespoke software architectures tailored to your operational workflows. From high-availability web applications to complex multi-tenant backend systems, we build scalable, secure, and maintainable software products.",
    icon: Code2,
    capabilities: [
      {
        title: "Tailored Web Applications",
        desc: "Modern responsive web applications built with clean architecture, high speed, and intuitive user experiences.",
      },
      {
        title: "Mobile App Solutions",
        desc: "Cross-platform mobile apps for iOS and Android, built with React Native or Flutter for seamless user experiences.",
      },
      {
        title: "API Architecture & Microservices",
        desc: "Robust REST and GraphQL backend services designed for high throughput, data integrity, and low latency.",
      },
      {
        title: "Enterprise Dashboards & Portals",
        desc: "Role-based administrative dashboards, real-time analytics, and operational management portals.",
      },
      {
        title: "Database Design & Optimization",
        desc: "Structured relational and NoSQL data modeling with optimized caching and query performance.",
      },
    ],
    image: serviceImages.software,
    imageAlt: "Software Development Image",
    highlights: [
      { label: "Clients", value: "100+", icon: CheckCircle2 },
      { label: "Projects", value: "250+", icon: CheckCircle2 },
      { label: "Years of Experience", value: "10+", icon: CheckCircle2 },
    ],
    technologies: ["React", "Node.js", "GraphQL", "MongoDB", "Docker"],
    deliverables: [
      "Custom Software Solutions",
      "API Integrations",
      "Cloud Infrastructure Setup",
      "Ongoing Support & Maintenance",
    ],
  },
  {
    id: "ai-agents-automation",
    number: "02",
    title: "AI Agents & Automations",
    badge: "Intelligent Operations",
    tagline: "Autonomous Agent Workflows, Intelligent Parsing & Process Automation",
    summary: "AI agents and connected workflows that handle repetitive tasks and reduce manual bottlenecks.",
    description:
      "We develop task-oriented AI agents and business automation pipelines that execute complex multi-step processes, analyze data, and eliminate manual bottlenecks across your organization.",
    icon: Bot,
    capabilities: [
      {
        title: "Autonomous Task Agents",
        desc: "Context-aware AI agents capable of reasoning, calling tools, querying databases, and executing end-to-end workflows.",
      },
      {
        title: "Business Process Automation",
        desc: "End-to-end workflow automation connecting your CRM, communication channels, internal databases, and document pipelines.",
      },
      {
        title: "Intelligent Document & Data Parsing",
        desc: "AI pipelines that extract, categorize, and validate information from unstructured documents, emails, and invoices.",
      },
      {
        title: "Conversational Knowledge Engines",
        desc: "Domain-specific AI assistants grounded in your proprietary organizational knowledge base.",
      },
    ],
    image: serviceImages.automation,
    imageAlt: "AI Agents & Automations Image",
    highlights: [
      { label: "AI Models Deployed", value: "500+", icon: CheckCircle2 },
      { label: "Processes Automated", value: "1,000+", icon: CheckCircle2 },
      { label: "Data Parsed Daily", value: "10M+", icon: CheckCircle2 },
    ],
    technologies: ["Python", "TensorFlow", "Node.js", "AWS", "Zapier"],
    deliverables: [
      "AI Model Training",
      "Automation Workflow Design",
      "Integration with Existing Systems",
      "Performance Monitoring & Optimization",
    ],
  },
];

const WhatWeDoSection = () => {
  const [activeTab, setActiveTab] = useState<string>(services[0].id);
  const activeService = services.find((s) => s.id === activeTab) || services[0];
  const IconComponent = activeService.icon;

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setActiveTab((currentTab) => {
        const currentIndex = services.findIndex((service) => service.id === currentTab);
        return services[(currentIndex + 1) % services.length].id;
      });
    }, 8000);

    return () => window.clearTimeout(timeoutId);
  }, [activeTab]);

  return (
    <section id="services" className="relative overflow-hidden border-y border-border/70 bg-muted/20 py-20 sm:py-24">
      {/* Anchor alias */}
      <span id="what-we-do" className="block relative -top-24 invisible" />

      <div className="container mx-auto px-4">
        <motion.div
          className="mx-auto mb-10 grid max-w-6xl gap-5 sm:mb-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <Layers className="h-4 w-4" strokeWidth={1.8} />
              Service Index
            </div>
            <h2 className="max-w-2xl text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              Software and AI, built for{" "}
              <span className="text-primary">real-world impact</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base lg:justify-self-end">
            We build bespoke software and intelligent AI automation to help organizations solve meaningful problems and scale with confidence.
          </p>
        </motion.div>

        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 border-y border-border/80" role="tablist" aria-label="Services">
            {services.map((service) => {
              const isActive = activeTab === service.id;

              return (
                <button
                  key={service.id}
                  onClick={() => setActiveTab(service.id)}
                  id={`service-tab-${service.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="service-panel"
                  className={`group relative flex min-h-[76px] items-center gap-3 border-b-2 px-3 text-left transition-colors sm:min-h-[88px] sm:gap-5 sm:px-5 ${
                    isActive ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className={`font-mono text-lg sm:text-xl ${isActive ? "text-primary" : "text-muted-foreground/50 group-hover:text-primary/70"}`}>{service.number}</span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:text-[10px]">Service {service.number}</span>
                    <span className="mt-1 block text-xs font-semibold leading-5 sm:text-sm">{service.title}</span>
                  </span>
                  <span className={`ml-auto hidden h-px w-8 bg-primary transition-all sm:block ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"}`} />
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              id="service-panel"
              role="tabpanel"
              aria-labelledby={`service-tab-${activeService.id}`}
              className="relative mt-7 grid overflow-hidden rounded-[20px] bg-neutral-950 text-white sm:mt-9 lg:grid-cols-[0.9fr_1.1fr]"
              style={{
                backgroundImage: `linear-gradient(110deg, rgba(10, 10, 10, 0.94), rgba(10, 10, 10, 0.83)), url(${activeService.image})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
            >
              <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden px-6 py-7 sm:px-9 sm:py-9 lg:min-h-[470px] lg:px-11 lg:py-11">
                <div className="codedale-dot-pattern pointer-events-none absolute inset-0 opacity-20 [filter:brightness(0)_invert(1)] [mask-image:linear-gradient(to_bottom_right,#000,transparent_75%)]" />
                <span aria-hidden="true" className="pointer-events-none absolute right-3 top-2 font-mono text-[120px] leading-none text-white/[0.045] sm:right-6 sm:top-4 sm:text-[180px]">{activeService.number}</span>
                <div className="relative flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">SPARCX / Service {activeService.number}</span>
                  <span className="flex h-9 w-9 items-center justify-center border border-primary/70 text-primary">
                    <IconComponent className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                </div>
                <div className="relative mt-12">
                  <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">{activeService.badge}</p>
                  <h3 className="max-w-md text-3xl font-bold leading-tight text-white sm:text-4xl">{activeService.title}</h3>
                  <p className="mt-4 max-w-md text-sm leading-6 text-white/65 sm:text-base">{activeService.tagline}</p>
                </div>
              </div>

              <div className="relative border-t border-white/15 px-6 py-7 sm:px-9 sm:py-9 lg:border-l lg:border-t-0 lg:px-10 lg:py-11">
                <div className="mb-7 flex items-center gap-3">
                  <span className="h-px w-8 bg-primary" />
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">Service overview</p>
                </div>
                <p className="mb-7 max-w-xl text-sm leading-7 text-white/75 sm:text-base">{activeService.description}</p>
                <div className="border-t border-white/15">
                  {activeService.capabilities.map((cap, index) => (
                    <motion.div
                      key={cap.title}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="grid gap-2 border-b border-white/15 py-4 last:border-b-0 sm:grid-cols-[2.5rem_1fr] sm:gap-3 sm:py-5"
                    >
                      <span className="font-mono text-xs font-semibold text-primary">0{index + 1}</span>
                      <div>
                        <h4 className="text-sm font-semibold text-white">{cap.title}</h4>
                        <p className="mt-1.5 text-xs leading-6 text-white/55 sm:text-sm">{cap.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <a href="#contact" className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-white">
                  Discuss this service
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
