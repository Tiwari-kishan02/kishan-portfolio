"use client";

import { motion } from "framer-motion";
import { Mail, ChevronDown, ArrowRight, ExternalLink } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/Icons";
import ParticleCanvas from "@/components/ui/ParticleCanvas";
import TypewriterText from "@/components/ui/TypewriterText";
import DownloadCvButton from "@/components/ui/DownloadCvButton";
import { PROFILE } from "@/data/profile";

const stagger = (i: number) => ({
  initial: { opacity: 0, y: 25 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const liveDemos = PROFILE.projects
    .filter((p) => Boolean(p.liveUrl && p.liveUrl.trim().length > 0))
    .map((p) => ({
      name: p.title,
      url: p.liveUrl!,
      label: p.tagline,
    }));

  return (
    <section id="hero" className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden pt-24 sm:pt-28 pb-10">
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

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center my-auto flex flex-col items-center">
        {/* Available badge with crimson pulse */}
        <motion.div
          {...stagger(0)}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass glow-border-crimson mb-6 text-xs font-medium text-slate-300"
        >
          <span className="w-2 h-2 rounded-full bg-crimson-500 animate-pulse shadow-glow-crimson" />
          <span>Available for Software Engineering Roles &amp; Internships</span>
        </motion.div>

        {/* Full Name — Bold display font, tight tracking, staggered letter rise + subtle shine */}
        <h1
          aria-label="Kishan Tiwari"
          className="relative inline-block overflow-hidden font-display font-extrabold text-[clamp(2.85rem,9vw,5.5rem)] tracking-[-0.04em] mb-4 leading-[1.05] py-1"
        >
          <span className="inline-block whitespace-nowrap">
            {Array.from("Kishan").map((char, idx) => (
              <motion.span
                key={`k-${idx}`}
                aria-hidden="true"
                className="inline-block text-[#f5f5f7]"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.1 + idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
          <span className="inline-block w-[0.22em]" aria-hidden="true">&nbsp;</span>
          <span className="inline-block whitespace-nowrap">
            {Array.from("Tiwari").map((char, idx) => (
              <motion.span
                key={`t-${idx}`}
                aria-hidden="true"
                className="inline-block text-[#c1121f]"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.34 + idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
          {/* Occasional subtle diagonal shine */}
          <span className="hero-shine-sweep" aria-hidden="true" />
        </h1>

        {/* One-Sentence Pitch under Hero Name */}
        <motion.p
          {...stagger(1.5)}
          className="text-base sm:text-lg text-slate-200 font-normal max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          {PROFILE.pitch}
        </motion.p>

        {/* Typewriter role */}
        <motion.div
          {...stagger(2)}
          className="text-lg sm:text-xl font-mono text-crimson-400 mb-2 h-8 flex items-center justify-center"
        >
          <TypewriterText phrases={PROFILE.headlineRoles} />
        </motion.div>

        {/* Subline */}
        <motion.p
          {...stagger(2.5)}
          className="text-xs sm:text-sm font-mono tracking-widest text-slate-400 uppercase mb-5"
        >
          {PROFILE.subline}
        </motion.p>

        {/* Academic context summary */}
        <motion.p
          {...stagger(3)}
          className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mb-8 font-light"
        >
          B.Sc. IT at Rajiv Gandhi College, Vashi (University of Mumbai) · Graduating June 2027 · {PROFILE.location}
        </motion.p>

        {/* Action Area: Primary, Secondary, Tertiary Buttons */}
        <motion.div
          {...stagger(3.5)}
          className="flex flex-wrap items-center justify-center gap-3.5 mb-6"
        >
          {/* Primary: View Projects with sliding arrow */}
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-crimson-600 hover:bg-crimson-500 text-white font-semibold text-sm shadow-glow-crimson transition-all min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950"
          >
            <span>View Projects</span>
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>

          {/* Secondary: Download CV with PDF badge */}
          <DownloadCvButton variant="hero" />

          {/* Tertiary: Contact (ghost) */}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 text-sm font-medium transition-all min-h-[44px] border border-transparent hover:border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950"
          >
            Contact
          </motion.a>
        </motion.div>

        {/* Live Demos Quick Chips */}
        <motion.div
          {...stagger(4)}
          className="flex flex-wrap items-center justify-center gap-2 mb-8"
        >
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mr-1">
            Live Demos:
          </span>
          {liveDemos.map((demo) => (
            <a
              key={demo.name}
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo of ${demo.name} (${demo.label}) in new tab`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-surface-900/80 border border-crimson-900/40 text-slate-300 hover:text-white hover:border-crimson-600/70 hover:bg-crimson-950/40 transition-all shadow-sm min-h-[36px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-crimson-500 group-hover:shadow-[0_0_8px_#c1121f]" />
              <span className="font-semibold text-slate-200">{demo.name}</span>
              <ExternalLink size={11} className="text-slate-500 group-hover:text-crimson-400 transition-colors" />
            </a>
          ))}
        </motion.div>

        {/* Round Social Icon Buttons with Tooltips & 44px min touch targets */}
        <motion.div {...stagger(4.5)} className="flex items-center justify-center gap-3">
          {[
            { href: PROFILE.github, icon: <Github size={18} />, label: "GitHub Profile", tooltip: "GitHub" },
            { href: PROFILE.linkedin, icon: <Linkedin size={18} />, label: "LinkedIn Profile", tooltip: "LinkedIn" },
            { href: `mailto:${PROFILE.email}`, icon: <Mail size={18} />, label: "Send Email", tooltip: "Email" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              title={s.tooltip}
              className="w-11 h-11 rounded-full flex items-center justify-center text-slate-400 hover:text-crimson-400 bg-surface-900/80 border border-white/10 hover:border-crimson-700/60 hover:bg-crimson-950/40 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 active:scale-95"
            >
              {s.icon}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Skills Marquee Bar */}
      <div className="relative z-10 w-full mt-10 mb-8 py-3 border-y border-crimson-900/40 bg-surface-950/70 backdrop-blur-sm overflow-hidden">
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

      {/* Icon-Only Scroll Indicator (fixed stray link text) */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="relative z-10 text-slate-500 hover:text-crimson-400 transition-colors p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500 rounded-full"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={22} />
      </motion.a>
    </section>
  );
}
