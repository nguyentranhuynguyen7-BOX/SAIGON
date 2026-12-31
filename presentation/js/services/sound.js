/**
 * Bộ tổng hợp âm thanh bằng Web Audio API (không cần file MP3 ngoài).
 * Tự mở khóa AudioContext ở lần tương tác đầu tiên của người dùng.
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, { duration = 0.18, type = 'sine', volume = 0.14, delay = 0, endFreq = null } = {}) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playCorrect() {
    this.playTone(523.25, { duration: 0.12, type: 'triangle', volume: 0.16, delay: 0 });
    this.playTone(659.25, { duration: 0.14, type: 'triangle', volume: 0.16, delay: 0.08 });
    this.playTone(783.99, { duration: 0.28, type: 'triangle', volume: 0.18, delay: 0.16 });
  }

  playWrong() {
    this.playTone(220, { duration: 0.2, type: 'sawtooth', volume: 0.12, endFreq: 165 });
    this.playTone(165, { duration: 0.3, type: 'sawtooth', volume: 0.12, delay: 0.14, endFreq: 110 });
  }

  playTrade() {
    this.playTone(440, { duration: 0.08, type: 'sine', volume: 0.12 });
    this.playTone(880, { duration: 0.16, type: 'triangle', volume: 0.13, delay: 0.06 });
  }

  playMarketSettle(isUp) {
    if (isUp) {
      this.playTone(392, { duration: 0.12, type: 'triangle', volume: 0.14 });
      this.playTone(587.33, { duration: 0.24, type: 'triangle', volume: 0.15, delay: 0.09 });
    } else {
      this.playTone(392, { duration: 0.14, type: 'sawtooth', volume: 0.1, endFreq: 261.6 });
    }
  }

  playBankrupt() {
    this.playTone(140, { duration: 0.65, type: 'sawtooth', volume: 0.2, endFreq: 42 });
    this.playTone(95, { duration: 0.75, type: 'triangle', volume: 0.22, delay: 0.1, endFreq: 28 });
  }

  playChampion() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, { duration: idx === notes.length - 1 ? 0.55 : 0.18, type: 'triangle', volume: 0.16, delay: idx * 0.12 });
    });
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }
}

export const soundEngine = new SoundEngine();
