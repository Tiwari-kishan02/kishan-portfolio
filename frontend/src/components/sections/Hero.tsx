"use client";

import { motion } from "framer-motion";
import { Mail, ChevronDown, FileDown, ArrowRight } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/Icons";
import ParticleCanvas from "@/components/ui/ParticleCanvas";
import TypewriterText from "@/components/ui/TypewriterText";
import Button from "@/components/ui/Button";
import DownloadCvButton from "@/components/ui/DownloadCvButton";
import { PROFILE } from "@/data/profile";

const stagger = (i: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Particle canvas background with subtle red tint */}
      <div className="absolute inset-0 z-0">
        <ParticleCanvas className="w-full h-full" />
      </div>

      {/* Grid + radial crimson glow */}
      <div className="absolute inset-0 bg-grid z-0 pointer-events-none opacity-40" />
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(193, 18, 31, 0.22), transparent 70%), radial-gradient(ellipse 60% 40% at 50% 100%, rgba(102, 7, 8, 0.25), transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center my-auto">
        {/* Available badge with crimson pulse */}
        <motion.div
          {...stagger(0)}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass glow-border-crimson mb-8 text-xs font-medium text-slate-300"
        >
          <span className="w-2 h-2 rounded-full bg-crimson-500 animate-pulse shadow-glow-crimson" />
          <span>Available for Software Engineering Roles &amp; Internships</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          {...stagger(1)}
          className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-4 leading-[1.1]"
        >
          <span className="text-slate-100 font-extrabold tracking-tight">Kishan</span>{" "}
          <span className="text-gradient-crimson font-extrabold">Tiwari</span>
        </motion.h1>

        {/* Typewriter role */}
        <motion.div
          {...stagger(2)}
          className="text-xl sm:text-2xl font-mono text-crimson-400 mb-2 h-8 flex items-center justify-center"
        >
          <TypewriterText phrases={PROFILE.headlineRoles} />
        </motion.div>

        {/* Subline */}
        <motion.p
          {...stagger(2.5)}
          className="text-sm font-mono tracking-widest text-slate-400 uppercase mb-6"
        >
          {PROFILE.subline}
        </motion.p>

        {/* Bio Summary */}
        <motion.p
          {...stagger(3)}
          className="text-slate-300/80 text-sm sm:text-base max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          B.Sc. IT student at Rajiv Gandhi College, Vashi (University of Mumbai) · Graduating June 2027 · {PROFILE.location}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          {...stagger(4)}
          className="flex flex-wrap items-center justify-center gap-3.5 mb-10"
        >
          <Button href="/#projects" size="lg" className="shadow-glow-crimson flex items-center gap-2">
            View Projects
            <ArrowRight size={16} />
          </Button>
          <DownloadCvButton variant="hero" />
          <Button
            href="/#contact"
            variant="ghost"
            size="lg"
            className="text-slate-300 hover:text-white hover:bg-white/5"
          >
            Contact
          </Button>
        </motion.div>

        {/* Social links */}
        <motion.div {...stagger(5)} className="flex items-center justify-center gap-5">
          {[
            { href: PROFILE.github, icon: <Github size={20} />, label: "GitHub" },
            { href: PROFILE.linkedin, icon: <Linkedin size={20} />, label: "LinkedIn" },
            { href: `mailto:${PROFILE.email}`, icon: <Mail size={20} />, label: "Email" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              className="p-2.5 rounded-lg text-slate-400 hover:text-crimson-400 hover:bg-crimson-950/40 border border-transparent hover:border-crimson-800/40 transition-all"
            >
              {s.icon}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Skills Marquee Bar */}
      <div className="relative z-10 w-full mt-10 mb-16 py-3 border-y border-crimson-900/40 bg-surface-950/70 backdrop-blur-sm overflow-hidden">
        <div className="flex w-[200%] animate-marquee select-none">
          <div className="flex shrink-0 items-center gap-8 px-4 text-xs font-mono uppercase tracking-widest text-slate-400">
            {PROFILE.skills.map((s) => s.name).concat(PROFILE.skills.map((s) => s.name)).map((skill, idx) => (
              <span key={idx} className="flex items-center gap-3">
                <span className="text-slate-300 font-semibold">{skill}</span>
                <span className="text-crimson-500 font-black">♦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="/#about"
        aria-label="Scroll to About"
        className="relative z-10 text-slate-500 hover:text-crimson-400 transition-colors pb-6"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ChevronDown size={24} />
      </motion.a>
    </section>
  );
}
