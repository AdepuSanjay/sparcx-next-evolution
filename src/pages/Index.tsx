import { useReducedMotion, motion } from "framer-motion";
import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import {
  AchievementsSection,
  BusinessChallengesSection,
  ClosingCtaSection,
  DifferentiatorsSection,
  FaqSection,
} from "@/components/ReferenceExperienceSections";
import ProofStrip from "@/components/ProofStrip";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import OurProductsSection from "@/components/OurProductsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const sectionEntrances = [
  { opacity: 0, y: 22 },
  { opacity: 0, x: -20 },
  { opacity: 0, y: 14, scale: 0.99 },
  { opacity: 0, x: 20 },
];

const SectionReveal = ({ children, index }: { children: ReactNode; index: number }) => {
  const reduceMotion = useReducedMotion();
  const initial = sectionEntrances[index % sectionEntrances.length];

  return (
    <motion.div
      initial={reduceMotion ? false : initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <SectionReveal index={0}><Hero /></SectionReveal>
      <SectionReveal index={1}><BusinessChallengesSection /></SectionReveal>
      <SectionReveal index={2}><ProofStrip /></SectionReveal>
      <SectionReveal index={3}><HowWeWorkSection /></SectionReveal>
      <SectionReveal index={4}><WhatWeDoSection /></SectionReveal>
      <SectionReveal index={5}><OurProductsSection /></SectionReveal>
      <SectionReveal index={6}><TestimonialsSection /></SectionReveal>
      <SectionReveal index={7}><DifferentiatorsSection /></SectionReveal>
      <SectionReveal index={8}><AchievementsSection /></SectionReveal>
      <SectionReveal index={9}><FaqSection /></SectionReveal>
      <SectionReveal index={10}><ClosingCtaSection /></SectionReveal>
      <SectionReveal index={11}><ContactSection /></SectionReveal>
      <SectionReveal index={12}><Footer /></SectionReveal>
      <WhatsAppButton />
    </div>
  );
};

export default Index;
