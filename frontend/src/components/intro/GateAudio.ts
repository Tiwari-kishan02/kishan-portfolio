/**
 * GateAudio — procedural gate-opening sound via Web Audio API.
 * Falls back gracefully when AudioContext is unavailable.
 * Also attempts to load /sounds/gate-open.mp3 if present.
 */

export function playGateSound(muted: boolean): void {
  if (muted) return;
  if (typeof window === "undefined") return;

  // Try optional MP3 first (silent fail if missing)
  const tryMp3 = () => {
    const audio = new Audio("/sounds/gate-open.mp3");
    audio.volume = 0.6;
    audio.play().catch(() => {/* file not found — expected */});
  };
  tryMp3();

  // Procedural Web Audio synthesis
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const now = ctx.currentTime;

    // ── Low rumble ────────────────────────────────────────────────────────
    const rumbleOsc = ctx.createOscillator();
    const rumbleGain = ctx.createGain();
    const rumbleFilter = ctx.createBiquadFilter();

    rumbleOsc.type = "sine";
    rumbleOsc.frequency.setValueAtTime(60, now);
    rumbleOsc.frequency.exponentialRampToValueAtTime(40, now + 1.5);

    rumbleFilter.type = "lowpass";
    rumbleFilter.frequency.value = 200;

    rumbleGain.gain.setValueAtTime(0, now);
    rumbleGain.gain.linearRampToValueAtTime(0.4, now + 0.1);
    rumbleGain.gain.linearRampToValueAtTime(0.3, now + 0.4);
    rumbleGain.gain.linearRampToValueAtTime(0, now + 1.8);

    rumbleOsc.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(ctx.destination);
    rumbleOsc.start(now);
    rumbleOsc.stop(now + 1.8);

    // ── Creak ─────────────────────────────────────────────────────────────
    const creakOsc = ctx.createOscillator();
    const creakGain = ctx.createGain();

    creakOsc.type = "sawtooth";
    creakOsc.frequency.setValueAtTime(300, now + 0.1);
    creakOsc.frequency.exponentialRampToValueAtTime(80, now + 0.9);

    creakGain.gain.setValueAtTime(0, now + 0.1);
    creakGain.gain.linearRampToValueAtTime(0.06, now + 0.2);
    creakGain.gain.linearRampToValueAtTime(0.04, now + 0.7);
    creakGain.gain.linearRampToValueAtTime(0, now + 1.0);

    creakOsc.connect(creakGain);
    creakGain.connect(ctx.destination);
    creakOsc.start(now + 0.1);
    creakOsc.stop(now + 1.0);

    // ── Whoosh ────────────────────────────────────────────────────────────
    const whooshBuffer = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate);
    const data = whooshBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    const whooshSource = ctx.createBufferSource();
    whooshSource.buffer = whooshBuffer;

    const whooshFilter = ctx.createBiquadFilter();
    whooshFilter.type = "bandpass";
    whooshFilter.frequency.setValueAtTime(400, now + 0.3);
    whooshFilter.frequency.exponentialRampToValueAtTime(2000, now + 1.0);
    whooshFilter.Q.value = 0.5;

    const whooshGain = ctx.createGain();
    whooshGain.gain.setValueAtTime(0, now + 0.3);
    whooshGain.gain.linearRampToValueAtTime(0.25, now + 0.65);
    whooshGain.gain.linearRampToValueAtTime(0, now + 1.3);

    whooshSource.connect(whooshFilter);
    whooshFilter.connect(whooshGain);
    whooshGain.connect(ctx.destination);
    whooshSource.start(now + 0.3);
    whooshSource.stop(now + 1.4);

    // Close context after sounds finish
    setTimeout(() => ctx.close().catch(() => {}), 2000);
  } catch {
    // AudioContext unavailable — silent fail
  }
}
