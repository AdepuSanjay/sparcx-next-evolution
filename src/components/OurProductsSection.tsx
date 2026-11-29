import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { BrandText } from "@/components/BrandLogo";

const OurProductsSection = () => {
  return (
    <section id="work" className="relative overflow-hidden border-y border-border/70 bg-muted/35 py-20 sm:py-24">
      <span id="products" className="absolute -top-20" />
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="mx-auto grid max-w-6xl overflow-hidden rounded-xl border border-border/80 bg-card shadow-lg shadow-black/5 lg:grid-cols-[1fr_1fr]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="group relative min-h-[280px] overflow-hidden bg-neutral-950 sm:min-h-[380px] lg:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000"
              alt="SPARCX Product Innovation Lab"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
              <div className="text-white">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/65"><BrandText logoClassName="h-[1.2em] brightness-0 invert">SPARCX / product lab</BrandText></p>
                <p className="mt-2 text-lg font-semibold sm:text-xl">Ideas in development</p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white backdrop-blur-sm">
                <Sparkles className="h-5 w-5" />
              </span>
            </div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
            <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> In development
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
              Our Products — <span className="text-primary">Coming Soon</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              We are actively designing and engineering proprietary digital products, intelligent tools, and business automation platforms. We will officially introduce our products here as they launch.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-light">
                <Sparkles className="h-4 w-4" /> Collaborate on a Product Idea
              </a>
              <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted">
                Explore Core Services <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurProductsSection;
