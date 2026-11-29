import { motion } from "framer-motion";
import { ArrowRight, Workflow } from "lucide-react";

const steps = [
  {
    step: "01",
    animation: "https://res.cloudinary.com/dppiuypop/image/upload/v1795947222/work_umi1hx.svg",
    title: "Understand the Requirement",
    description:
      "We begin by thoroughly reviewing your operational goals, technical constraints, and user needs to establish a clear project scope without assumptions.",
  },
  {
    step: "02",
    animation: "https://res.cloudinary.com/dppiuypop/image/upload/v1795947222/Business_plan_g8qffm.svg",
    title: "Plan the Solution & Proposal",
    description:
      "We design the technical architecture, project roadmap, and transparent deliverables, providing a clear proposal within 2–3 working days.",
  },
  {
    step: "03",
    animation: "https://res.cloudinary.com/dppiuypop/image/upload/v1795947222/developmer_programing_rmuvov.svg",
    title: "Develop with Regular Progress Updates",
    description:
      "We build your application following modern engineering practices, maintaining open communication and sharing regular milestone demonstrations.",
  },
  {
    step: "04",
    animation: "https://res.cloudinary.com/dppiuypop/image/upload/v1795947223/Launch_your_start_ups_qzyumw.svg",
    title: "Launch & Provide Support",
    description:
      "We handle deployment to production, verify performance across devices, and offer continued post-launch support and maintenance.",
  },
];

const HowWeWorkSection = () => {
  return (
    <section id="how-we-work" className="relative overflow-hidden border-y border-border/70 bg-muted/20 py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mx-auto mb-16 max-w-3xl text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase text-primary">
              <Workflow className="h-3.5 w-3.5" />
              Delivery Process
            </div>
            <h2 className="mb-4 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              A Structured Process for{" "}
              <span className="text-primary">Predictable Success</span>
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Experience a structured, four-phase engineering journey from initial requirement discovery through to verified production rollout.
            </p>
          </motion.div>

          <div className="relative mx-auto max-w-6xl">
            <div aria-hidden="true" className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-border lg:block" />
            <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {steps.map((item, index) => (
                <motion.article
                  key={item.step}
                  className="group flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <motion.img
                    src={item.animation}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 h-40 w-40 object-contain sm:h-36 sm:w-36 lg:h-32 lg:w-32"
                    initial={{ opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.04 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
                  />
                  <p className="mt-5 font-mono text-xs font-semibold text-primary">STEP {item.step}</p>
                  <h3 className="mt-2 max-w-xs text-lg font-semibold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">{item.title}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-7 text-muted-foreground">{item.description}</p>
                </motion.article>
              ))}
            </div>
          </div>

          <motion.div
            className="mt-16 border-t border-border pt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <h3 className="text-lg font-semibold text-foreground">Have a project or technical requirement in mind?</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Tell us your goals. We will review your scope and provide a structured proposal within 2–3 working days.
                </p>
              </div>
              <a href="#contact" className="inline-flex shrink-0 items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-light hover:shadow-elegant">
                Start a Discussion
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowWeWorkSection;
