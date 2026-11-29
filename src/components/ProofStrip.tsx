import { motion } from "framer-motion";
import { Compass, Target } from "lucide-react";

const ProofStrip = () => {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-neutral-950 py-12 text-white sm:py-16">
      <div className="codedale-dot-pattern pointer-events-none absolute inset-0 opacity-20 [filter:brightness(0)_invert(1)] [mask-image:linear-gradient(to_right,black,transparent)]" />
      <div className="container mx-auto px-4">
        <div className="relative mx-auto grid max-w-6xl divide-y divide-white/15 md:grid-cols-2 md:divide-x md:divide-y-0">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="group relative flex items-start gap-5 px-2 py-7 sm:px-8 md:py-3 md:pr-10"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <Compass className="h-5 w-5" strokeWidth={1.7} />
            </div>
            <div>
              <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                <span className="font-mono text-white/40">01</span> Our Vision
              </div>
              <p className="max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                To build impactful technology products that shape a smarter, more sustainable future for businesses and communities.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="group relative flex items-start gap-5 px-2 py-7 sm:px-8 md:py-3 md:pl-10"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <Target className="h-5 w-5" strokeWidth={1.7} />
            </div>
            <div>
              <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                <span className="font-mono text-white/40">02</span> Our Mission
              </div>
              <p className="max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                To transform ideas and business requirements into reliable, scalable, and meaningful technology solutions.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProofStrip;
