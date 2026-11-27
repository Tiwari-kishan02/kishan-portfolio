/**
 * Low pulsating drone + heartbeat sound for the Blood Red Scene.
 */

export function startBloodDrone(ctx: AudioContext, masterGain: GainNode, volume = 0.4): () => void {
  try {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    // Deep sub-bass drones
    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(55, ctx.currentTime); // A1 note
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(54.4, ctx.currentTime); // Detuned for slow binaural beating

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(120, ctx.currentTime);

    // Heartbeat LFO modulation
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(1.1, ctx.currentTime); // ~66 BPM heartbeat pace
    lfoGain.gain.setValueAtTime(0.2, ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume * 0.45, ctx.currentTime + 1.0);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc1.start();
    osc2.start();
    lfo.start();

    return () => {
      try {
        gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.6);
        setTimeout(() => {
          try {
            osc1.stop();
            osc2.stop();
            lfo.stop();
          } catch {}
        }, 650);
      } catch {}
    };
  } catch {
    return () => {};
  }
}
