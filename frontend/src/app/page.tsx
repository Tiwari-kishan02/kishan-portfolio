import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import LearningJourney from "@/components/sections/LearningJourney";
import Certifications from "@/components/sections/Certifications";
import Timeline from "@/components/sections/Timeline";
import Contact from "@/components/sections/Contact";
import Terminal from "@/components/ui/Terminal";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | ${SITE_CONFIG.title}`,
  description: SITE_CONFIG.description,
};

export default function Home() {
  return (
    <>
      {/* 1. HERO */}
      <Hero />

      {/* 2. ABOUT & EDUCATION */}
      <About />

      {/* 3. SKILLS */}
      <Skills />

      {/* 4. PROJECTS (3D Tilt Cards) */}
      <Projects />

      {/* 5. LEARNING JOURNEY (DSA + AWS + DevOps) */}
      <LearningJourney />

      {/* 6. CERTIFICATIONS */}
      <Certifications />

      {/* 7. EXPERIENCE */}
      <Timeline />

      {/* 8. CONTACT */}
      <Contact />

      {/* EASTER EGG TERMINAL (Ctrl+` or ~) */}
      <Terminal />
    </>
  );
}
