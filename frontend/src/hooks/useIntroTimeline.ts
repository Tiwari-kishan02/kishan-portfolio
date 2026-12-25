"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export type IntroPhase =
  | "idle"       // 0. Pre-screen: Tap to awaken
  | "thunder"    // 1. Thunder strike, lightning, rain, storm
  | "blackout"   // 2. Blackout -> Blood red pulse, veins & embers
  | "tattoo"     // 3. Tattoo ink reveal "Kishan Tiwari"
  | "stats"      // 4. Tattoo-frame stat cards count-up
  | "gate"       // 5. Massive 3D iron gates swing open
  | "done";      // 6. Complete -> Main site

const INTRO_STORAGE_KEY = "kt_intro_seen_v2";

export interface IntroTimelineOptions {
  forceReplay?: boolean;
}

export function useIntroTimeline(options?: IntroTimelineOptions) {
  const [phase, setPhase] = useState<IntroPhase>("idle");
  const [reduceFlashing, setReduceFlashing] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cameraShake, setCameraShake] = useState(false);

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  const skip = useCallback(() => {
    clearAllTimers();
    setCameraShake(false);
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
      document.documentElement.classList.add("intro-skipped");
    } catch {}
    setPhase("done");
  }, [clearAllTimers]);

  // Check URL params (?intro=1) and sessionStorage
  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const forceReplay = params.get("intro") === "1" || options?.forceReplay;

    const prefersReduced =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    setReducedMotion(prefersReduced);

    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_STORAGE_KEY) === "true";
    } catch {}

    if (seen && !forceReplay) {
      document.documentElement.classList.add("intro-skipped");
      setPhase("done");
    }
  }, [options?.forceReplay]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, [clearAllTimers]);

  const toggleReduceFlashing = useCallback(() => {
    setReduceFlashing((prev) => !prev);
  }, []);

  /**
   * Start silent visual intro sequence with exact existing phase timing
   */
  const start = useCallback(() => {
    clearAllTimers();

    if (reducedMotion) {
      setPhase("tattoo");
      const t1 = setTimeout(() => setPhase("gate"), 4000);
      const t2 = setTimeout(() => {
        skip();
      }, 7500);
      timersRef.current.push(t1, t2);
      return;
    }

    // Step 1: THUNDER (0s - 4s)
    setPhase("thunder");

    if (!reduceFlashing) {
      setCameraShake(true);
      const shakeTimer = setTimeout(() => setCameraShake(false), 550);
      timersRef.current.push(shakeTimer);
    }

    // Step 2: BLACKOUT -> BLOOD RED (at 4.0s)
    const tBlackout = setTimeout(() => {
      setPhase("blackout");
    }, 4000);

    // Step 3: TATTOO NAME (at 7.5s)
    const tTattoo = setTimeout(() => {
      setPhase("tattoo");
    }, 7500);

    // Step 4: STATS (at 12.0s)
    const tStats = setTimeout(() => {
      setPhase("stats");
    }, 12000);

    // Step 5: GATE (at 15.5s)
    const tGate = setTimeout(() => {
      setPhase("gate");
    }, 15500);

    // Step 6: FINISHED (at 19.5s)
    const tDone = setTimeout(() => {
      skip();
    }, 19500);

    timersRef.current.push(tBlackout, tTattoo, tStats, tGate, tDone);
  }, [clearAllTimers, reducedMotion, reduceFlashing, skip]);

  return {
    phase,
    reduceFlashing,
    reducedMotion,
    cameraShake,
    start,
    skip,
    toggleReduceFlashing,
  };
}
