"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export type IntroPhase =
  | "idle"       // 0. Pre-screen: Tap to awaken
  | "thunder"    // 1. Thunder strike, lightning, rain, storm
  | "blackout"   // 2. Blackout -> Blood red heartbeat drone, veins & embers
  | "tattoo"     // 3. Tattoo needle inking "Kishan Tiwari"
  | "stats"      // 4. Tattoo-frame stat cards count-up
  | "gate"       // 5. Massive 3D iron gates swing open
  | "done";      // 6. Complete -> Main site

const INTRO_STORAGE_KEY = "kt_intro_seen_v2";

export interface IntroTimelineOptions {
  forceReplay?: boolean;
}

export function useIntroTimeline(options?: IntroTimelineOptions) {
  const [phase, setPhase] = useState<IntroPhase>("idle");
  const [muted, setMuted] = useState(false);
  const [reduceFlashing, setReduceFlashing] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cameraShake, setCameraShake] = useState(false);

  // Audio Context references
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const stopRainRef = useRef<(() => void) | null>(null);
  const stopDroneRef = useRef<(() => void) | null>(null);
  const stopNeedleRef = useRef<(() => void) | null>(null);
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  const stopAllAudio = useCallback(() => {
    if (stopRainRef.current) {
      stopRainRef.current();
      stopRainRef.current = null;
    }
    if (stopDroneRef.current) {
      stopDroneRef.current();
      stopDroneRef.current = null;
    }
    if (stopNeedleRef.current) {
      stopNeedleRef.current();
      stopNeedleRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  }, []);

  const skip = useCallback(() => {
    clearAllTimers();
    stopAllAudio();
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
      document.documentElement.classList.add("intro-skipped");
    } catch {}
    setPhase("done");
  }, [stopAllAudio]);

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

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearAllTimers();
      stopAllAudio();
    };
  }, [stopAllAudio]);

  const initAudio = useCallback(() => {
    if (typeof window === "undefined" || audioCtxRef.current) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(muted ? 0 : 1, ctx.currentTime);
      master.connect(ctx.destination);

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    } catch {}
  }, [muted]);

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.setValueAtTime(
          next ? 0 : 1,
          audioCtxRef.current.currentTime
        );
      }
      return next;
    });
  };

  const toggleReduceFlashing = () => {
    setReduceFlashing((prev) => !prev);
  };

  /**
   * Start sequence upon first interaction: dynamically loads audio synthesizers only when triggered
   */
  const start = useCallback(async () => {
    initAudio();

    if (reducedMotion) {
      setPhase("tattoo");
      const t1 = setTimeout(() => setPhase("gate"), 4000);
      const t2 = setTimeout(() => {
        skip();
      }, 7500);
      timersRef.current.push(t1, t2);
      return;
    }

    // Lazy load audio synthesizers on demand
    const [
      { playThunderSound },
      { startRainSound },
      { startBloodDrone },
      { startNeedleSound },
      { playGateOpenAudio },
    ] = await Promise.all([
      import("@/lib/audio/thunder"),
      import("@/lib/audio/rain"),
      import("@/lib/audio/drone"),
      import("@/lib/audio/needle"),
      import("@/lib/audio/gate"),
    ]);

    // Step 1: THUNDER (0s - 4s)
    setPhase("thunder");
    if (audioCtxRef.current && masterGainRef.current && !muted) {
      playThunderSound(audioCtxRef.current, masterGainRef.current, {
        reducedVolume: reduceFlashing,
      });
      stopRainRef.current = startRainSound(audioCtxRef.current, masterGainRef.current);
    }

    if (!reduceFlashing) {
      setCameraShake(true);
      const shakeTimer = setTimeout(() => setCameraShake(false), 550);
      timersRef.current.push(shakeTimer);
    }

    // Step 2: BLACKOUT -> BLOOD RED (at 4.0s)
    const tBlackout = setTimeout(() => {
      setPhase("blackout");
      if (audioCtxRef.current && masterGainRef.current && !muted) {
        stopDroneRef.current = startBloodDrone(audioCtxRef.current, masterGainRef.current);
      }
    }, 4000);

    // Step 3: TATTOO NAME (at 7.5s)
    const tTattoo = setTimeout(() => {
      setPhase("tattoo");
      if (audioCtxRef.current && masterGainRef.current && !muted) {
        stopNeedleRef.current = startNeedleSound(audioCtxRef.current, masterGainRef.current);
      }
    }, 7500);

    // Step 4: STATS (at 12.0s)
    const tStats = setTimeout(() => {
      setPhase("stats");
      if (stopNeedleRef.current) {
        stopNeedleRef.current();
        stopNeedleRef.current = null;
      }
    }, 12000);

    // Step 5: GATE (at 15.5s)
    const tGate = setTimeout(() => {
      setPhase("gate");
      if (stopDroneRef.current) {
        stopDroneRef.current();
        stopDroneRef.current = null;
      }
      if (stopRainRef.current) {
        stopRainRef.current();
        stopRainRef.current = null;
      }
      if (audioCtxRef.current && masterGainRef.current && !muted) {
        playGateOpenAudio(audioCtxRef.current, masterGainRef.current);
      }
    }, 15500);

    // Step 6: FINISHED (at 19.5s)
    const tDone = setTimeout(() => {
      skip();
    }, 19500);

    timersRef.current.push(tBlackout, tTattoo, tStats, tGate, tDone);
  }, [initAudio, reducedMotion, reduceFlashing, muted, skip]);

  return {
    phase,
    muted,
    reduceFlashing,
    reducedMotion,
    cameraShake,
    start,
    skip,
    toggleMute,
    toggleReduceFlashing,
  };
}
