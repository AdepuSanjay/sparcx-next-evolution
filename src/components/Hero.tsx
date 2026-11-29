import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import heroPoster from "@/assets/hero-team.jpg";
import { BrandText } from "@/components/BrandLogo";

const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-neutral-950 pb-10 pt-24 text-white sm:pt-32 lg:min-h-[820px] lg:pb-12 lg:pt-36">
      <motion.video
        className="absolute inset-0 h-full w-full object-cover object-[58%_center] sm:object-center"
        autoPlay={!reduceMotion}
        muted
        loop
        playsInline
        preload="metadata"
        poster={heroPoster}
        aria-hidden="true"
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <source
          src="https://videos.pexels.com/video-files/3141208/3141208-hd_1920_1080_25fps.mp4"
          type="video/mp4"
        />
      </motion.video>
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
      <div className="codedale-dot-pattern pointer-events-none absolute inset-0 opacity-25 [filter:brightness(0)_invert(1)] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />

      <div className="container relative mx-auto px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid items-center">
          <motion.div
            className="max-w-4xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/25 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md sm:text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Technology solutions · Hyderabad
            </div>

            <h1 className="max-w-4xl text-4xl font-bold leading-[1.04] text-white sm:text-6xl md:text-7xl lg:text-8xl">
              Building Technology.
              <br />
              Creating <span className="text-primary">Impact.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:mt-7 sm:text-base sm:leading-8">
              <BrandText logoClassName="h-[1.05em] brightness-0 invert">SPARCX Solutions develops innovative software, intelligent digital solutions, and scalable products that solve real-world problems.</BrandText>
            </p>

            <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href="#products" className="w-full sm:w-auto">
                <span className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-black/20 transition-all duration-300 hover:bg-primary-light sm:w-auto">
                  Explore Our Products
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
              <a href="#contact" className="inline-flex w-full items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:w-auto">
                Work With Us
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-xs font-medium text-white/70 sm:mt-12">
              <span>Hyderabad, India</span>
              <span className="h-1 w-1 rounded-full bg-primary" />
              <span>Working with clients worldwide</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
