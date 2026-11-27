/**
 * Realistic tattoo gun needle buzzing / hum audio synthesis.
 */

export function startNeedleSound(ctx: AudioContext, masterGain: GainNode, volume = 0.25): () => void {
  try {
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    // Tattoo machine solenoid frequency ~110Hz - 130Hz
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(118, ctx.currentTime);

    // Motor vibration harmonics
    subOsc.type = "square";
    subOsc.frequency.setValueAtTime(236, ctx.currentTime);

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(950, ctx.currentTime);
    filter.Q.setValueAtTime(2.2, ctx.currentTime);

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume * 0.28, ctx.currentTime + 0.3);

    osc.connect(filter);
    subOsc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc.start();
    subOsc.start();

    return () => {
      try {
        gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        setTimeout(() => {
          try {
            osc.stop();
            subOsc.stop();
          } catch {}
        }, 350);
      } catch {}
    };
  } catch {
    return () => {};
  }
}
