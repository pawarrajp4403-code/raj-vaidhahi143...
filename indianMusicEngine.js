/**
 * Traditional Indian Wedding Ambience Engine (Raga Bhupali — Mangal Vadya)
 * Synthesizes an expressive Bansuri flute / soft Shehnai lead with classical Meend slides,
 * gentle Santoor plucked double-string chords, and a warm acoustic Tanpura drone.
 * Uses dynamics compression and soft palace-courtyard reverb so it sounds pleasant and soothing.
 */

// Raga Bhupali (D Major pentatonic: Sa, Re, Ga, Pa, Dha, Sa', Re', Ga')
const RAGA_SCALE = [
  293.66, // 0: Sa  (D4)
  329.63, // 1: Re  (E4)
  369.99, // 2: Ga  (F#4)
  440.00, // 3: Pa  (A4)
  493.88, // 4: Dha (B4)
  587.33, // 5: Sa' (D5)
  659.25, // 6: Re' (E5)
  739.99, // 7: Ga' (F#5)
];

// Auspicious traditional Indian wedding melodic patterns (note index, durationMs, slideFromIdx)
const BANSURI_PHRASES = [
  [
    { n: 2, d: 1100, from: 1 },
    { n: 3, d: 950, from: 2 },
    { n: 4, d: 1200, from: 3 },
    { n: 5, d: 1700, from: 4 },
    { n: 4, d: 900, from: 5 },
    { n: 3, d: 1000, from: 4 },
    { n: 2, d: 1100, from: 3 },
    { n: 0, d: 1900, from: 1 },
  ],
  [
    { n: 0, d: 900, from: 0 },
    { n: 1, d: 850, from: 0 },
    { n: 2, d: 1150, from: 1 },
    { n: 4, d: 1100, from: 3 },
    { n: 5, d: 1450, from: 4 },
    { n: 6, d: 1000, from: 5 },
    { n: 5, d: 1500, from: 6 },
    { n: 3, d: 1850, from: 4 },
  ],
  [
    { n: 5, d: 1100, from: 4 },
    { n: 6, d: 950, from: 5 },
    { n: 7, d: 1400, from: 6 },
    { n: 5, d: 1100, from: 6 },
    { n: 4, d: 1050, from: 5 },
    { n: 3, d: 1250, from: 4 },
    { n: 2, d: 1150, from: 3 },
    { n: 1, d: 950, from: 2 },
    { n: 0, d: 2100, from: 1 },
  ],
];

const SANTOOR_ARPEGGIO = [0, 2, 3, 5, 4, 3, 2, 0];

class IndianMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.wetBus = null;
    this.droneNodes = [];
    this.melodyTimer = null;
    this.santoorTimer = null;
    this.phraseIdx = 0;
    this.noteIdx = 0;
    this.santoorIdx = 0;
    this.lastFreq = RAGA_SCALE[0];
    this.isPlaying = false;
    this.audioEl = null;
    this.customUrl = '';
  }

  ensureAudioContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    // Smooth compressor & high-frequency warmth filter
    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value = 24;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.02;
    compressor.release.value = 0.25;

    const warmthFilter = this.ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.value = 3400;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    // Palace courtyard dual-tap reverb delay
    const delayA = this.ctx.createDelay(1.0);
    delayA.delayTime.value = 0.34;
    const delayB = this.ctx.createDelay(1.0);
    delayB.delayTime.value = 0.51;

    const fbA = this.ctx.createGain();
    fbA.gain.value = 0.28;
    const fbB = this.ctx.createGain();
    fbB.gain.value = 0.24;

    const dampFilter = this.ctx.createBiquadFilter();
    dampFilter.type = 'lowpass';
    dampFilter.frequency.value = 1400;

    this.wetBus = this.ctx.createGain();
    this.wetBus.gain.value = 0.42;

    this.wetBus.connect(delayA);
    this.wetBus.connect(delayB);
    delayA.connect(dampFilter);
    delayB.connect(dampFilter);
    dampFilter.connect(fbA);
    fbA.connect(delayA);
    dampFilter.connect(fbB);
    fbB.connect(delayB);
    dampFilter.connect(this.masterGain);

    this.masterGain.connect(warmthFilter);
    warmthFilter.connect(compressor);
    compressor.connect(this.ctx.destination);
  }

  startTanpuraDrone() {
    if (this.droneNodes.length > 0 || !this.ctx) return;

    // Traditional D Tanpura: Pa (A2), Sa (D3), Sa (D3 slightly warm detune), Sa (D4)
    const freqs = [110.0, 146.83, 147.28, 293.66];
    const baseGains = [0.095, 0.125, 0.11, 0.045];

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.value = freq;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 390;
      filter.Q.value = 1.1;

      const gain = this.ctx.createGain();
      gain.gain.value = baseGains[idx];

      // Slow organic cyclic pluck shimmer of 4 Tanpura strings
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.22 + idx * 0.04;
      lfoGain.gain.value = baseGains[idx] * 0.42;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      lfo.start();
      this.droneNodes.push(osc, lfo, gain, filter, lfoGain);
    });
  }

  stopTanpuraDrone() {
    this.droneNodes.forEach((node) => {
      try {
        if (typeof node.stop === 'function') node.stop();
        node.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    this.droneNodes = [];
  }

  playBansuriNote(freq, fromFreq, durationMs) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const durSec = durationMs / 1000;

    // Warm bamboo flute fundamental + soft 2nd harmonic
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc2.type = 'triangle';

    // Classical Meend glide from previous note
    const startFreq = fromFreq || this.lastFreq || freq;
    osc1.frequency.setValueAtTime(startFreq, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.16);

    osc2.frequency.setValueAtTime(startFreq * 2, now);
    osc2.frequency.exponentialRampToValueAtTime(freq * 2, now + 0.16);

    // Gentle classical breath vibrato arriving smoothly after initial sustain
    const vibOsc = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    vibOsc.frequency.value = 5.1;
    vibGain.gain.setValueAtTime(0, now);
    vibGain.gain.linearRampToValueAtTime(2.8, now + 0.35);
    vibOsc.connect(vibGain);
    vibGain.connect(osc1.frequency);

    const toneFilter = this.ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.frequency.setValueAtTime(1450, now);
    toneFilter.frequency.linearRampToValueAtTime(1750, now + durSec * 0.4);
    toneFilter.frequency.linearRampToValueAtTime(1100, now + durSec);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.16;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.18);
    env.gain.setValueAtTime(0.21, Math.max(now + 0.2, now + durSec - 0.25));
    env.gain.exponentialRampToValueAtTime(0.0008, now + durSec + 0.15);

    osc1.connect(toneFilter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(toneFilter);
    toneFilter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.wetBus);

    osc1.start(now);
    osc2.start(now);
    vibOsc.start(now);
    osc1.stop(now + durSec + 0.2);
    osc2.stop(now + durSec + 0.2);
    vibOsc.stop(now + durSec + 0.2);

    this.lastFreq = freq;
  }

  playSantoorPluck(freq) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    // Double-string Santoor shimmer
    const s1 = this.ctx.createOscillator();
    const s2 = this.ctx.createOscillator();
    s1.type = 'triangle';
    s2.type = 'sine';
    s1.frequency.setValueAtTime(freq, now);
    s2.frequency.setValueAtTime(freq * 1.0025, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2100, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + 1.4);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.11, now + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0006, now + 1.85);

    s1.connect(filter);
    s2.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.wetBus);

    s1.start(now);
    s2.start(now);
    s1.stop(now + 1.95);
    s2.stop(now + 1.95);
  }

  playTempleChime(freq) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 2, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.045, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0005, now + 2.4);

    osc.connect(env);
    env.connect(this.wetBus);
    osc.start(now);
    osc.stop(now + 2.5);
  }

  scheduleNextBansuri() {
    if (!this.isPlaying) return;
    const phrase = BANSURI_PHRASES[this.phraseIdx % BANSURI_PHRASES.length];
    const step = phrase[this.noteIdx];
    const freq = RAGA_SCALE[step.n];
    const fromFreq = RAGA_SCALE[step.from];

    this.playBansuriNote(freq, fromFreq, step.d);

    const isEndOfPhrase = this.noteIdx === phrase.length - 1;
    if (isEndOfPhrase) {
      this.playTempleChime(freq);
      this.noteIdx = 0;
      this.phraseIdx += 1;
    } else {
      this.noteIdx += 1;
    }

    const gapMs = isEndOfPhrase ? 750 : 90;
    this.melodyTimer = window.setTimeout(() => this.scheduleNextBansuri(), step.d + gapMs);
  }

  scheduleNextSantoor() {
    if (!this.isPlaying) return;
    const noteIndex = SANTOOR_ARPEGGIO[this.santoorIdx % SANTOOR_ARPEGGIO.length];
    this.playSantoorPluck(RAGA_SCALE[noteIndex]);
    this.santoorIdx += 1;

    const delayMs = this.santoorIdx % 4 === 0 ? 1150 : 620;
    this.santoorTimer = window.setTimeout(() => this.scheduleNextSantoor(), delayMs);
  }

  async play(customUrl = '') {
    this.customUrl = customUrl?.trim() || '';

    if (this.customUrl) {
      try {
        const resolvedUrl = new URL(this.customUrl, window.location.href).href;
        if (!this.audioEl || this.audioEl.src !== resolvedUrl) {
          if (this.audioEl) {
            this.audioEl.pause();
          }
          this.audioEl = new Audio(resolvedUrl);
          this.audioEl.loop = true;
          this.audioEl.preload = 'auto';
          this.audioEl.volume = 0.72;
        }
        await this.audioEl.play();
        this.isPlaying = true;
        return true;
      } catch {
        // Fallback to traditional Raga soundscape if custom URL fails
      }
    }

    this.ensureAudioContext();
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    this.isPlaying = true;
    this.startTanpuraDrone();

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.86, now + 1.25);

    if (!this.melodyTimer) {
      this.scheduleNextBansuri();
    }
    if (!this.santoorTimer) {
      this.santoorTimer = window.setTimeout(() => this.scheduleNextSantoor(), 450);
    }
    return true;
  }

  pause() {
    this.isPlaying = false;
    if (this.melodyTimer) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.santoorTimer) {
      window.clearTimeout(this.santoorTimer);
      this.santoorTimer = null;
    }

    if (this.audioEl) {
      this.audioEl.pause();
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.55);
      window.setTimeout(() => {
        if (!this.isPlaying) {
          this.stopTanpuraDrone();
        }
      }, 600);
    }
  }
}

export const musicEngine = new IndianMusicEngine();
