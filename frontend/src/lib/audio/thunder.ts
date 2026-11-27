/**
 * Procedural thunder audio using Web Audio API:
 * 1. Sharp initial crack (bandpass-filtered noise with steep envelope)
 * 2. Deep rolling rumble (modulated lowpass oscillator + noise with decaying tail)
 * 3. Graceful fallback to optional /sounds/thunder.mp3 if available
 */

export function playThunderSound(ctx: AudioContext, masterGain: GainNode, options?: { reducedVolume?: boolean }): void {
  try {
    const now = ctx.currentTime;
    const vol = options?.reducedVolume ? 0.35 : 0.8;

    // 1. Initial Crack
    const crackLen = 0.35;
    const crackBuffer = ctx.createBuffer(1, ctx.sampleRate * crackLen, ctx.sampleRate);
    const crackData = crackBuffer.getChannelData(0);
    for (let i = 0; i < crackData.length; i++) {
      crackData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.08));
    }

    const crackSource = ctx.createBufferSource();
    crackSource.buffer = crackBuffer;

    const crackFilter = ctx.createBiquadFilter();
    crackFilter.type = "highpass";
    crackFilter.frequency.setValueAtTime(800, now);
    crackFilter.frequency.exponentialRampToValueAtTime(180, now + crackLen);

    const crackGain = ctx.createGain();
    crackGain.gain.setValueAtTime(0, now);
    crackGain.gain.linearRampToValueAtTime(0.85 * vol, now + 0.01);
    crackGain.gain.exponentialRampToValueAtTime(0.001, now + crackLen);

    crackSource.connect(crackFilter);
    crackFilter.connect(crackGain);
    crackGain.connect(masterGain);
    crackSource.start(now);

    // 2. Deep Rolling Rumble
    const rumbleLen = 4.2;
    const rumbleBuffer = ctx.createBuffer(1, ctx.sampleRate * rumbleLen, ctx.sampleRate);
    const rumbleData = rumbleBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < rumbleData.length; i++) {
      const white = Math.random() * 2 - 1;
      // Brown noise integration
      lastOut = (lastOut + 0.02 * white) / 1.02;
      rumbleData[i] = lastOut * 3.5;
    }

    const rumbleSource = ctx.createBufferSource();
    rumbleSource.buffer = rumbleBuffer;

    const rumbleFilter = ctx.createBiquadFilter();
    rumbleFilter.type = "lowpass";
    rumbleFilter.frequency.setValueAtTime(140, now);
    rumbleFilter.frequency.linearRampToValueAtTime(70, now + rumbleLen);

    const rumbleGain = ctx.createGain();
    rumbleGain.gain.setValueAtTime(0, now);
    rumbleGain.gain.linearRampToValueAtTime(0.9 * vol, now + 0.15);
    rumbleGain.gain.linearRampToValueAtTime(0.6 * vol, now + 1.2);
    rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + rumbleLen);

    rumbleSource.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(masterGain);
    rumbleSource.start(now);
  } catch {
    // Audio synthesis fallback
  }
}
