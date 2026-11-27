/**
 * Procedural gate creak and heavy stone sliding sound.
 */

export function playGateOpenAudio(ctx: AudioContext, masterGain: GainNode, volume = 0.5): void {
  try {
    const now = ctx.currentTime;

    // Low rumble
    const rumbleOsc = ctx.createOscillator();
    const rumbleGain = ctx.createGain();
    const rumbleFilter = ctx.createBiquadFilter();

    rumbleOsc.type = "sine";
    rumbleOsc.frequency.setValueAtTime(65, now);
    rumbleOsc.frequency.exponentialRampToValueAtTime(38, now + 2.2);

    rumbleFilter.type = "lowpass";
    rumbleFilter.frequency.setValueAtTime(160, now);

    rumbleGain.gain.setValueAtTime(0, now);
    rumbleGain.gain.linearRampToValueAtTime(0.5 * volume, now + 0.15);
    rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

    rumbleOsc.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(masterGain);
    rumbleOsc.start(now);
    rumbleOsc.stop(now + 2.5);

    // Creak
    const creakOsc = ctx.createOscillator();
    const creakGain = ctx.createGain();
    creakOsc.type = "sawtooth";
    creakOsc.frequency.setValueAtTime(320, now + 0.1);
    creakOsc.frequency.exponentialRampToValueAtTime(75, now + 1.4);

    creakGain.gain.setValueAtTime(0, now + 0.1);
    creakGain.gain.linearRampToValueAtTime(0.08 * volume, now + 0.25);
    creakGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

    creakOsc.connect(creakGain);
    creakGain.connect(masterGain);
    creakOsc.start(now + 0.1);
    creakOsc.stop(now + 1.6);
  } catch {}
}
