// Hybrid Audio Engine: uses verified CC0 Kenney WAV files (/assets/audio/*.wav)
// with zero-byte procedural Web Audio API fallback if decoding/fetch fails.

const SFX_URLS = {
  click: '/assets/audio/ui_click_001.wav',
  confirm: '/assets/audio/ui_confirm_001.wav',
  open: '/assets/audio/ui_open_001.wav',
  select: '/assets/audio/ui_select_001.wav',
} as const;

type SfxName = keyof typeof SFX_URLS;

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private buffers = new Map<SfxName, AudioBuffer>();
  private loading = new Set<SfxName>();
  private muted = false;
  private volume = 0.35;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : this.volume;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private async loadBuffer(name: SfxName): Promise<AudioBuffer | null> {
    if (this.buffers.has(name)) return this.buffers.get(name)!;
    if (this.loading.has(name)) return null;
    const ctx = this.ensureContext();
    if (!ctx) return null;
    this.loading.add(name);
    try {
      const resp = await fetch(SFX_URLS[name]);
      if (!resp.ok) return null;
      const arr = await resp.arrayBuffer();
      const buf = await ctx.decodeAudioData(arr);
      this.buffers.set(name, buf);
      return buf;
    } catch {
      return null;
    } finally {
      this.loading.delete(name);
    }
  }

  private playBuffer(name: SfxName, fallback: () => void, gainScale = 0.65) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const cached = this.buffers.get(name);
    if (cached) {
      const src = ctx.createBufferSource();
      src.buffer = cached;
      const g = ctx.createGain();
      g.gain.value = gainScale;
      src.connect(g);
      g.connect(this.masterGain);
      src.start();
      return;
    }
    // Kick off lazy load and use procedural fallback immediately so interaction never delays
    void this.loadBuffer(name);
    fallback();
  }

  public preloadAll() {
    (Object.keys(SFX_URLS) as SfxName[]).forEach((name) => {
      void this.loadBuffer(name);
    });
  }

  public setMuted(m: boolean) {
    this.muted = m;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx && !this.muted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public playTone(freq: number, duration = 0.16, type: OscillatorType = 'sine', gainVal = 0.18) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(gainVal, ctx.currentTime + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
  }

  public playCountdownTick(step: number) {
    this.playBuffer('click', () => this.playTone(220 + (5 - step) * 75, 0.18, 'triangle', 0.22), 0.7);
  }

  public playGlassShatter() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const bufferSize = ctx.sampleRate * 0.45;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.12));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1800;
    const g = ctx.createGain();
    g.gain.value = 0.42;
    noise.connect(hp);
    hp.connect(g);
    g.connect(this.masterGain);
    noise.start();
    [1320, 1760, 2240, 2860].forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 0.28, 'sine', 0.11), idx * 25);
    });
  }

  public playPortalEnter() {
    this.playBuffer('confirm', () => {
      this.playTone(180, 0.45, 'sine', 0.2);
      setTimeout(() => this.playTone(360, 0.35, 'triangle', 0.15), 90);
      setTimeout(() => this.playTone(540, 0.3, 'sine', 0.12), 180);
    }, 0.75);
  }

  public playInteract() {
    this.playBuffer('open', () => this.playTone(520, 0.09, 'sine', 0.14), 0.65);
  }

  public playSelect() {
    this.playBuffer('select', () => this.playTone(440, 0.06, 'sine', 0.12), 0.55);
  }

  private ambientOscs: OscillatorNode[] = [];
  private ambientGain: GainNode | null = null;
  private activeAmbientRealm: string | null = null;

  /**
   * Optional subtle procedural twilight ambient pad per realm.
   * Zero external audio downloads, zero licensing risk, strictly muted-friendly,
   * and safe against browser autoplay blocks (silently skips if context is locked).
   */
  public setAmbientRealm(realm: string | null) {
    if (realm === this.activeAmbientRealm) return;
    this.stopAmbient();
    if (!realm || this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;

    const chordMap: Record<string, number[]> = {
      hub: [110, 164.81, 220],          // Warm A minor-fifth sanctuary pad
      'ai-realm': [123.47, 185.0, 246.94], // Cool B cathedral pad
      origin: [130.81, 196.0, 261.63],  // Golden C open fifth
      workshop: [98.0, 146.83, 196.0],  // Grounded G tech hum
      'business-district': [116.54, 174.61, 233.08],
      'creative-realm': [138.59, 207.65, 277.18],
      archives: [103.83, 155.56, 207.65],
      contact: [146.83, 220.0, 293.66],
    };

    const freqs = chordMap[realm] ?? chordMap.hub;
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.8);
    filter.connect(gain);
    gain.connect(this.masterGain);

    this.ambientOscs = freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, ctx.currentTime);
      osc.detune.setValueAtTime(idx === 1 ? 3 : idx === 2 ? -3 : 0, ctx.currentTime);
      osc.connect(filter);
      osc.start();
      return osc;
    });
    this.ambientGain = gain;
    this.activeAmbientRealm = realm;
  }

  public stopAmbient() {
    const gain = this.ambientGain;
    const oscs = this.ambientOscs;
    this.ambientGain = null;
    this.ambientOscs = [];
    this.activeAmbientRealm = null;
    if (!this.ctx || !gain || oscs.length === 0) return;
    const now = this.ctx.currentTime;
    try {
      gain.gain.setTargetAtTime(0.0001, now, 0.25);
    } catch {
      // Ignore already-stopped nodes
    }
    setTimeout(() => {
      oscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore stop errors
        }
      });
      try {
        gain.disconnect();
      } catch {
        // Ignore disconnect errors
      }
    }, 650);
  }
}

export const soundEngine = new SoundEngine();
