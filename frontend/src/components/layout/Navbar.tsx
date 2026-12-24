"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, ArrowRight } from "lucide-react";
import DownloadCvButton from "@/components/ui/DownloadCvButton";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Journey", href: "/#learning" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Handle Escape key, hash change, and body scroll locking
  useEffect(() => {
    if (!menuOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }

      // Simple focus trap
      if (e.key === "Tab" && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button, input, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length > 0) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    const onHashChange = () => setMenuOpen(false);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-300 ${
          scrolled
            ? "bg-surface-950/85 backdrop-blur-md shadow-card border-b border-crimson-900/30"
            : "bg-transparent"
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="Kishan Tiwari — Home">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-crimson-600 to-crimson-900 flex items-center justify-center font-bold font-mono text-white text-sm shadow-glow-crimson group-hover:scale-105 transition-all border border-crimson-500/40">
              KT
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base tracking-[-0.02em] text-[#f5f5f7] group-hover:text-crimson-400 transition-colors leading-tight">
                {PROFILE.name}
              </span>
              <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">
                {PROFILE.headline}
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-[13px] font-display font-semibold tracking-wide text-slate-300 hover:text-white hover:bg-white/5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Resume download */}
            <div className="hidden sm:block">
              <DownloadCvButton variant="nav" />
            </div>

            {/* Theme toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            )}

            {/* Mobile hamburger button */}
            <button
              className="lg:hidden p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-crimson-950/40 border border-crimson-900/40 min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Mobile Menu Overlay (STAGE D) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            key="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[600] bg-surface-950/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-8 min-h-[100dvh] pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
          >
            {/* Top Bar inside Overlay */}
            <div className="flex items-center justify-between pb-6 border-b border-crimson-900/40">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-crimson-600 to-crimson-900 flex items-center justify-center font-bold font-mono text-white text-sm shadow-glow-crimson border border-crimson-500/40">
                  KT
                </div>
                <div>
                  <span className="font-bold text-sm text-white block">{PROFILE.name}</span>
                  <span className="text-[10px] font-mono text-crimson-400 block">{PROFILE.headline}</span>
                </div>
              </Link>

              <button
                onClick={() => setMenuOpen(false)}
                className="w-11 h-11 rounded-xl bg-surface-900 border border-crimson-900/50 flex items-center justify-center text-slate-300 hover:text-white hover:border-crimson-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500"
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation Links list */}
            <div className="py-6 space-y-1 my-auto">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.2 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-3 px-4 rounded-xl text-base font-mono font-medium text-slate-200 hover:text-white hover:bg-crimson-950/40 hover:border hover:border-crimson-800/40 transition-all min-h-[48px] group"
                  >
                    <span>{link.label}</span>
                    <ArrowRight size={15} className="text-crimson-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom Actions inside Overlay */}
            <div className="pt-6 border-t border-crimson-900/40 space-y-4">
              <DownloadCvButton variant="hero" className="w-full justify-center min-h-[48px]" />

              <div className="text-center">
                <p className="text-[11px] font-mono text-slate-500">
                  {PROFILE.domain} · {PROFILE.email}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
