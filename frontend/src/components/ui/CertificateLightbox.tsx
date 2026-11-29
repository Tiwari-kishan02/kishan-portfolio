"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Award } from "lucide-react";
import type { ProofImageItem } from "@/data/profile";

export interface CertificateLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  items: ProofImageItem[];
  title?: string;
  initialIndex?: number;
}

export default function CertificateLightbox({
  isOpen,
  onClose,
  items,
  title = "Certification Proof",
  initialIndex = 0,
}: CertificateLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const total = items.length;
  const currentItem = items[currentIndex] || items[0];

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
  }, [total]);

  // Focus trap, Escape key, arrow keys, and background scroll lock
  useEffect(() => {
    if (!isOpen) return;

    // Save triggering element to restore focus on close
    previousActiveElementRef.current = document.activeElement as HTMLElement | null;

    // Prevent background scrolling while modal is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button on mount
    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Esc") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      clearTimeout(timer);

      // Restore focus to previous element
      if (previousActiveElementRef.current) {
        previousActiveElementRef.current.focus();
      }
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !currentItem) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-lightbox-title"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-4xl w-full bg-[#0a0a0f] border border-crimson-900/60 rounded-2xl p-4 sm:p-6 shadow-2xl overflow-hidden flex flex-col gap-4 max-h-[95vh]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-crimson-950/80 border border-crimson-700/60 text-crimson-400 flex items-center justify-center shrink-0">
                <Award size={16} />
              </div>
              <div>
                <h3
                  id="certificate-lightbox-title"
                  className="text-sm sm:text-base font-bold text-slate-100"
                >
                  {title}
                </h3>
                <p className="text-xs text-crimson-400 font-mono">
                  Official Verification Proof ({currentIndex + 1} of {total})
                </p>
              </div>
            </div>

            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close certificate lightbox"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors border border-transparent hover:border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500"
            >
              <X size={20} />
            </button>
          </div>

          {/* Segmented Switcher / Selector Tabs */}
          {total > 1 && (
            <div className="flex items-center justify-center gap-2 bg-surface-950/80 p-1.5 rounded-xl border border-white/5 w-fit mx-auto" role="tablist">
              {items.map((item, idx) => {
                const isActive = currentIndex === idx;
                return (
                  <button
                    key={item.label}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setCurrentIndex(idx)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all min-h-[36px] flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500 ${
                      isActive
                        ? "bg-crimson-600 text-white font-semibold shadow-glow-crimson"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Image Display Area with Prev/Next Navigation Controls */}
          <div className="relative flex-1 min-h-[240px] sm:min-h-[380px] max-h-[68vh] rounded-xl border border-white/10 bg-black/60 flex items-center justify-center p-2 sm:p-4 overflow-hidden group">
            {/* Prev Button */}
            {total > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous item"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 border border-white/15 text-slate-300 hover:text-white hover:border-crimson-500 hover:bg-crimson-950/70 transition-all flex items-center justify-center shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500"
              >
                <ChevronLeft size={20} />
              </button>
            )}

            {/* Current Image */}
            <div className="relative max-w-full max-h-[64vh] flex items-center justify-center">
              <Image
                key={currentItem.src}
                src={currentItem.src}
                alt={currentItem.alt}
                width={currentItem.width}
                height={currentItem.height}
                loading="lazy"
                className="w-auto h-auto max-w-full max-h-[64vh] object-contain rounded-lg shadow-2xl"
              />
            </div>

            {/* Next Button */}
            {total > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next item"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 border border-white/15 text-slate-300 hover:text-white hover:border-crimson-500 hover:bg-crimson-950/70 transition-all flex items-center justify-center shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>

          {/* Footer Caption & Instructions */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 pt-1 border-t border-white/5">
            <span className="text-slate-300 truncate max-w-md">
              {currentItem.label}: <span className="text-slate-400">{currentItem.alt}</span>
            </span>
            <span className="text-slate-500 hidden sm:inline">
              Use arrow keys or Prev/Next buttons · Esc to close
            </span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
