import { motion } from "framer-motion";
import { BrandText } from "@/components/BrandLogo";
import {
  ArrowUpRight,
  Bot,
  Clock3,
  Code2,
  Layers3,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const challenges = [
  {
    icon: Code2,
    title: "Software that can scale",
    description:
      "Build responsive applications and maintainable systems around the way your business works.",
    image: "https://res.cloudinary.com/dppiuypop/image/upload/v1795931610/clean_1000191763_pmezlu.png",
  },
  {
    icon: Bot,
    title: "Repetitive manual workflows",
    description:
      "Automate multi-step processes, document handling, and operational bottlenecks with AI.",
    image: "https://res.cloudinary.com/dppiuypop/image/upload/v1795932647/clean_1000191764_vpa9po.png",
  },
  {
    icon: ShieldCheck,
    title: "Launch and long-term support",
    description:
      "Move from production rollout to continued maintenance with a team that stays involved.",
    image: "https://res.cloudinary.com/dppiuypop/image/upload/v1795932707/clean_1000191765_kixsah.png",
  },
];

const differentiators = [
  {
    number: "01",
    icon: Workflow,
    title: "Tailored to your requirements",
    description:
      "We shape the architecture and delivery plan around your operational goals, constraints, and users.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Built for real-world use",
    description:
      "Scalable software, connected hardware, and automation designed to work beyond the prototype.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Clear from day one",
    description:
      "A structured scope, transparent deliverables, and regular progress updates throughout delivery.",
  },
];

const faqs = [
  {
    question: "What does SPARCX build?",
    answer:
      "We build custom software, embedded digital solutions, AI agents, and business automation pipelines.",
  },
  {
    question: "How soon will I receive a proposal?",
    answer:
      "After reviewing your requirements, we aim to provide a structured proposal within 2–3 working days.",
  },
  {
    question: "Can you work with an existing product or system?",
    answer:
      "Yes. Share your current system, technical constraints, and goals so we can scope the right approach.",
  },
  {
    question: "Do you work with clients outside Hyderabad?",
    answer:
      "Yes. SPARCX is based in Hyderabad, India and works with clients remotely worldwide.",
  },
  {
    question: "Can we request an NDA?",
    answer:
      "Yes. A non-disclosure agreement is available on request before you share sensitive project details.",
  },
];

const enter = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

export const BusinessChallengesSection = () => (
  <section className="relative overflow-hidden border-y border-border/70 bg-muted/30 py-20 sm:py-24">
    <div className="container mx-auto px-4">
      <motion.div {...enter} transition={{ duration: 0.55 }} className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
        <p className="mb-3 text-xs font-semibold uppercase text-primary"><BrandText>SPARCX / WHO WE ARE</BrandText></p>
        <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl">About Us</h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          <BrandText>SPARCX Solutions is a technology-driven company focused on software development, digital innovation, and building scalable products. We combine technology, creativity, and problem-solving to deliver practical solutions for businesses and communities.</BrandText>
        </p>
      </motion.div>

      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {challenges.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              {...enter}
              transition={{ duration: 0.55, delay: index * 0.09 }}
              whileHover={{ y: -4 }}
              className="group"
            >
              <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <span className="font-mono text-xs font-medium text-muted-foreground/70">0{index + 1}</span>
              </div>
              <h3 className="text-lg font-semibold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
              {item.image && (
                <motion.img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-5 h-auto w-full rounded-[50px] border border-white/90 shadow-[0_0_20px_rgba(255,255,255,0.55)]"
                />
              )}
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);

export const DifferentiatorsSection = () => (
  <section className="py-20 sm:py-24">
    <div className="container mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <motion.div {...enter} transition={{ duration: 0.55 }} className="self-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary"><BrandText>Why SPARCX</BrandText></p>
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">A technology partner from first idea to launch.</h2>
        <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
          We turn business requirements into reliable, scalable, and meaningful technology solutions, with a clear path from discovery to delivery.
        </p>
        <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
          Talk through your project <ArrowUpRight className="h-4 w-4" />
        </a>
      </motion.div>

      <div className="relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7">
        <div className="codedale-dot-pattern pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom_right,#000,transparent_75%)]" />
        <div className="relative mb-6 flex items-center justify-between border-b border-border pb-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Delivery framework</p>
            <p className="mt-1 text-sm font-semibold">From first idea to launch</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-foreground/70">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-primary"
              animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.15, 0.9] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <BrandText>SPARCX process</BrandText>
          </span>
        </div>

        <div className="relative">
          <div className="absolute bottom-8 left-[1.125rem] top-8 w-px bg-border sm:left-[1.25rem]" />
          <motion.div
            className="absolute left-[1.125rem] top-8 h-[calc(100%-4rem)] w-px origin-top bg-primary/60 sm:left-[1.25rem]"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
          <div className="relative space-y-2">
            {differentiators.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.number}
                  {...enter}
                  transition={{ duration: 0.45, delay: index * 0.12 }}
                  className="group grid grid-cols-[2.5rem_1fr] gap-3 rounded-lg p-2.5 transition-colors hover:bg-muted/70 sm:grid-cols-[3rem_1fr] sm:gap-4 sm:p-3"
                >
                  <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-primary/25 bg-background text-primary shadow-sm transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:h-10 sm:w-10">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="py-0.5">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="font-mono text-[10px] font-semibold text-primary">{item.number}</span>
                      <h3 className="text-sm font-semibold leading-snug sm:text-base">{item.title}</h3>
                    </div>
                    <p className="mt-1.5 max-w-xl text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">{item.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const AchievementsSection = () => {
  const facts = [
    { value: "2024", label: "Founded" },
    { value: "03", label: "Core engineering domains" },
    { value: "04", label: "Delivery phases" },
    { value: "2–3 days", label: "Proposal turnaround" },
  ];

  return (
    <section id="achievements" className="relative overflow-hidden border-y border-white/10 bg-neutral-950 py-16 text-white sm:py-20">
      <div className="codedale-dot-pattern pointer-events-none absolute inset-0 opacity-20 [filter:brightness(0)_invert(1)] [mask-image:linear-gradient(to_right,black,transparent)]" />
      <div className="container mx-auto max-w-6xl px-4">
        <motion.div {...enter} transition={{ duration: 0.5 }} className="relative mb-9 flex items-end justify-between gap-6 max-sm:flex-col max-sm:items-start">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary"><BrandText>SPARCX at a glance</BrandText></p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Our foundation.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-white/60">A Hyderabad-based technology solutions and product innovation company, serving clients remotely worldwide.</p>
        </motion.div>
        <div className="relative grid grid-cols-2 border-l border-t border-white/15 sm:grid-cols-4">
          {facts.map((fact, index) => (
            <motion.div
              key={fact.label}
              {...enter}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group min-h-32 border-b border-r border-white/15 bg-white/[0.025] p-4 transition-colors hover:bg-white/[0.06] sm:min-h-40 sm:p-6"
            >
              <p className="text-3xl font-bold tabular-nums text-primary sm:text-4xl">{fact.value}</p>
              <p className="mt-3 text-xs leading-5 text-white/60 sm:text-sm">{fact.label}</p>
            </motion.div>
          ))}
        </div>
        <p className="relative mt-4 flex items-center gap-2 text-xs text-white/50"><Clock3 className="h-3.5 w-3.5 text-primary" />Proposal timing begins after requirements review.</p>
      </div>
    </section>
  );
};

export const FaqSection = () => (
  <section id="faq" className="border-y border-border/70 bg-muted/20 py-20 sm:py-24">
    <div className="container mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <motion.div {...enter} transition={{ duration: 0.55 }}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Frequently asked questions</p>
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Good questions. Clear answers.</h2>
        <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">Have a question about scope, timing, or the right kind of solution? Start here or get in touch with our team.</p>
        <a href="#contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-light">
          <BrandText>Ask SPARCX</BrandText> <ArrowUpRight className="h-4 w-4" />
        </a>
      </motion.div>
      <motion.div {...enter} transition={{ duration: 0.55, delay: 0.1 }}>
        <Accordion type="single" collapsible className="border-t border-border/80">
          {faqs.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`} className="border-border/80">
              <AccordionTrigger className="py-5 text-left text-sm font-semibold transition-colors hover:text-primary hover:no-underline sm:text-base"><BrandText>{item.question}</BrandText></AccordionTrigger>
              <AccordionContent className="max-w-2xl text-sm leading-6 text-muted-foreground"><BrandText>{item.answer}</BrandText></AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export const ClosingCtaSection = () => (
  <section className="px-4 pb-20 sm:pb-24">
    <motion.div
      {...enter}
      transition={{ duration: 0.55 }}
      className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 overflow-hidden rounded-xl border border-white/10 bg-neutral-950 p-6 text-white shadow-xl shadow-black/10 sm:flex-row sm:items-center sm:p-10"
    >
      <div className="codedale-dot-pattern pointer-events-none absolute inset-0 opacity-15 [filter:brightness(0)_invert(1)] [mask-image:linear-gradient(to_right,black,transparent)]" />
      <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Start a conversation</p>
        <h2 className="max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl">You have reached the end. Let’s build what comes next.</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/65"><BrandText logoClassName="h-[1.05em] brightness-0 invert">Share your goals with SPARCX. We will review the scope and provide a structured proposal within 2–3 working days.</BrandText></p>
      </div>
      <a href="#contact" className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-light hover:shadow-elegant">
        Let’s talk <ArrowUpRight className="h-4 w-4" />
      </a>
    </motion.div>
  </section>
);