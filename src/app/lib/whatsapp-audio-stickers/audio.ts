import type { SoundKind } from "./types";

export const SOUND_LABELS: Record<SoundKind, { ar: string; en: string }> = {
  pop: { ar: "بوب", en: "Pop" },
  sparkle: { ar: "لمعة", en: "Sparkle" },
  chime: { ar: "جرس", en: "Chime" },
  whoosh: { ar: "هوا", en: "Whoosh" },
  laugh: { ar: "ضحكة", en: "Laugh" },
  sad: { ar: "حزينة", en: "Sad" },
  tick: { ar: "تكة", en: "Tick" },
  heart: { ar: "نبض", en: "Heartbeat" },
  drum: { ar: "درام", en: "Drum" },
  applause: { ar: "تصفيق", en: "Applause" },
  fanfare: { ar: "احتفال", en: "Fanfare" },
  soft: { ar: "هادية", en: "Soft" },
};

const TAU = Math.PI * 2;

function mulberry32(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type OscWave = "sine" | "saw" | "square" | "triangle";

function addOsc(
  out: Float32Array,
  sampleRate: number,
  start: number,
  duration: number,
  freqStart: number,
  freqEnd: number,
  amplitude: number,
  wave: OscWave = "sine",
  decay = 6,
  attack = 0.01,
) {
  const startIndex = Math.max(0, Math.floor(start * sampleRate));
  const count = Math.min(
    out.length - startIndex,
    Math.max(0, Math.floor(duration * sampleRate)),
  );
  let phase = 0;
  for (let i = 0; i < count; i++) {
    const t = i / sampleRate;
    const progress = count > 1 ? i / (count - 1) : 0;
    const freq = freqStart + (freqEnd - freqStart) * progress;
    phase += (TAU * freq) / sampleRate;
    const attackEnv = Math.min(1, t / Math.max(0.001, attack));
    const env = attackEnv * Math.exp(-t * decay);
    let value = 0;
    if (wave === "sine") value = Math.sin(phase);
    else if (wave === "saw") value = 2 * ((phase / TAU) % 1) - 1;
    else if (wave === "square") value = Math.sin(phase) >= 0 ? 1 : -1;
    else value = 2 * Math.abs(2 * ((phase / TAU) % 1) - 1) - 1;
    out[startIndex + i] += value * amplitude * env;
  }
}

function addNoise(
  out: Float32Array,
  sampleRate: number,
  start: number,
  duration: number,
  amplitude: number,
  decay = 6,
  lowpass = 0.4,
  random: () => number = Math.random,
) {
  const startIndex = Math.max(0, Math.floor(start * sampleRate));
  const count = Math.min(
    out.length - startIndex,
    Math.max(0, Math.floor(duration * sampleRate)),
  );
  let smooth = 0;
  for (let i = 0; i < count; i++) {
    const t = i / sampleRate;
    const env = Math.exp(-t * decay);
    const white = random() * 2 - 1;
    smooth += (white - smooth) * lowpass;
    out[startIndex + i] += smooth * amplitude * env;
  }
}

function addBell(
  out: Float32Array,
  sampleRate: number,
  start: number,
  base: number,
  amplitude: number,
  duration: number,
) {
  const partials = [
    { ratio: 1, gain: 1 },
    { ratio: 2.01, gain: 0.45 },
    { ratio: 3.9, gain: 0.22 },
    { ratio: 5.4, gain: 0.1 },
  ];
  for (const partial of partials) {
    addOsc(
      out,
      sampleRate,
      start,
      duration,
      base * partial.ratio,
      base * partial.ratio * 0.998,
      amplitude * partial.gain,
      "sine",
      2.2,
      0.004,
    );
  }
}

function addKick(
  out: Float32Array,
  sampleRate: number,
  start: number,
  amplitude = 0.7,
) {
  addOsc(out, sampleRate, start, 0.42, 130, 46, amplitude, "sine", 9, 0.002);
  addNoise(out, sampleRate, start, 0.045, amplitude * 0.16, 35, 0.7);
}

function addClap(
  out: Float32Array,
  sampleRate: number,
  start: number,
  amplitude = 0.32,
  random: () => number = Math.random,
) {
  addNoise(out, sampleRate, start, 0.09, amplitude, 32, 0.55, random);
  addNoise(out, sampleRate, start + 0.018, 0.07, amplitude * 0.7, 38, 0.5, random);
}

function normalize(samples: Float32Array, peakTarget = 0.88): Float32Array {
  let peak = 0;
  for (let i = 0; i < samples.length; i++) {
    const abs = Math.abs(samples[i]);
    if (abs > peak) peak = abs;
  }
  if (peak < 0.0001) return samples;
  const gain = peakTarget / peak;
  for (let i = 0; i < samples.length; i++) samples[i] *= gain;
  return samples;
}

function applyFades(samples: Float32Array, sampleRate: number): Float32Array {
  const fadeIn = Math.min(samples.length, Math.floor(0.008 * sampleRate));
  const fadeOut = Math.min(samples.length, Math.floor(0.05 * sampleRate));
  for (let i = 0; i < fadeIn; i++) samples[i] *= i / fadeIn;
  for (let i = 0; i < fadeOut; i++) {
    samples[samples.length - 1 - i] *= i / fadeOut;
  }
  return samples;
}

export function renderPresetSound(
  kind: SoundKind,
  duration = 5,
  sampleRate = 48000,
): Float32Array {
  const out = new Float32Array(Math.max(1, Math.round(duration * sampleRate)));
  const random = mulberry32(20261129);

  switch (kind) {
    case "pop": {
      addOsc(out, sampleRate, 0, 0.18, 760, 120, 0.75, "sine", 18, 0.002);
      addNoise(out, sampleRate, 0, 0.03, 0.28, 40, 0.65, random);
      break;
    }
    case "sparkle": {
      const notes = [1046.5, 1318.5, 1568, 2093, 2637];
      notes.forEach((note, index) => {
        addOsc(
          out,
          sampleRate,
          index * 0.09,
          0.55,
          note,
          note * 0.999,
          0.28,
          "sine",
          7,
          0.002,
        );
      });
      addNoise(out, sampleRate, 0.02, 0.4, 0.05, 5, 0.9, random);
      break;
    }
    case "chime": {
      addBell(out, sampleRate, 0, 660, 0.55, 2.8);
      addBell(out, sampleRate, 0.22, 880, 0.3, 2.2);
      break;
    }
    case "whoosh": {
      const startIndex = 0;
      const count = Math.min(out.length, Math.floor(1.25 * sampleRate));
      let smooth = 0;
      for (let i = 0; i < count; i++) {
        const t = i / sampleRate;
        const progress = i / count;
        const env = Math.sin(Math.PI * progress) ** 1.6;
        const white = random() * 2 - 1;
        const cutoff = 0.02 + progress * 0.18;
        smooth += (white - smooth) * cutoff;
        out[startIndex + i] += smooth * 0.65 * env;
      }
      addOsc(out, sampleRate, 0.12, 0.9, 180, 620, 0.12, "sine", 2, 0.04);
      break;
    }
    case "laugh": {
      const bursts = [0, 0.15, 0.3, 0.47, 0.66, 0.86];
      bursts.forEach((start, index) => {
        const pitch = 300 - index * 12;
        addOsc(out, sampleRate, start, 0.13, pitch, pitch * 0.72, 0.48, "saw", 14, 0.004);
        addNoise(out, sampleRate, start, 0.1, 0.08, 15, 0.25, random);
      });
      addBell(out, sampleRate, 0.03, 880, 0.08, 0.5);
      break;
    }
    case "sad": {
      const notes = [392, 349.2, 293.7, 261.6];
      notes.forEach((note, index) => {
        addOsc(
          out,
          sampleRate,
          index * 0.34,
          0.6,
          note,
          note * 0.94,
          0.38,
          "saw",
          2.4,
          0.02,
        );
      });
      break;
    }
    case "tick": {
      for (let start = 0; start < 2.2; start += 0.5) {
        addNoise(out, sampleRate, start, 0.025, 0.38, 50, 0.85, random);
        addOsc(out, sampleRate, start, 0.04, 2200, 1600, 0.18, "square", 55, 0.001);
      }
      break;
    }
    case "heart": {
      [0.1, 0.38, 1.15, 1.43].forEach((start, index) => {
        addOsc(
          out,
          sampleRate,
          start,
          0.32,
          72,
          44,
          index % 2 === 0 ? 0.85 : 0.6,
          "sine",
          9,
          0.004,
        );
      });
      break;
    }
    case "drum": {
      addKick(out, sampleRate, 0, 0.8);
      addKick(out, sampleRate, 0.32, 0.55);
      addNoise(out, sampleRate, 0.62, 0.18, 0.45, 13, 0.35, random);
      addKick(out, sampleRate, 0.95, 0.7);
      break;
    }
    case "applause": {
      for (let i = 0; i < 46; i++) {
        addClap(out, sampleRate, random() * 3.4, 0.11 + random() * 0.14, random);
      }
      addNoise(out, sampleRate, 0, 3.5, 0.05, 0.6, 0.18, random);
      break;
    }
    case "fanfare": {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((note, index) => {
        addOsc(
          out,
          sampleRate,
          index * 0.14,
          0.55,
          note,
          note,
          0.32,
          "saw",
          3.4,
          0.01,
        );
      });
      addBell(out, sampleRate, 0.58, 1046.5, 0.3, 1.8);
      break;
    }
    case "soft":
    default: {
      addBell(out, sampleRate, 0, 523.25, 0.4, 3.2);
      addBell(out, sampleRate, 0.18, 659.25, 0.28, 2.8);
      break;
    }
  }

  applyFades(out, sampleRate);
  return normalize(out);
}

export function samplesToWav(samples: Float32Array, sampleRate: number): Blob {
  const bytesPerSample = 2;
  const dataSize = samples.length * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeString = (offset: number, value: string) => {
    for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i));
  };

  writeString(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * bytesPerSample, true);
  view.setUint16(32, bytesPerSample, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: "audio/wav" });
}

export function mixToMono(buffer: AudioBuffer, targetRate = 48000): Float32Array {
  const channels = buffer.numberOfChannels;
  const sourceRate = buffer.sampleRate;
  const targetLength = Math.max(1, Math.round((buffer.duration * targetRate)));
  const mono = new Float32Array(buffer.length);

  for (let channel = 0; channel < channels; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < data.length; i++) mono[i] += data[i] / channels;
  }

  if (sourceRate === targetRate) return mono;

  const resampled = new Float32Array(targetLength);
  for (let i = 0; i < targetLength; i++) {
    const sourcePosition = (i / targetRate) * sourceRate;
    const lower = Math.floor(sourcePosition);
    const upper = Math.min(mono.length - 1, lower + 1);
    const fraction = sourcePosition - lower;
    resampled[i] = mono[lower] * (1 - fraction) + mono[upper] * fraction;
  }
  return resampled;
}

export function trimOrPad(
  samples: Float32Array,
  duration: number,
  sampleRate = 48000,
): Float32Array {
  const targetLength = Math.max(1, Math.round(duration * sampleRate));
  const result = new Float32Array(targetLength);
  result.set(samples.subarray(0, Math.min(samples.length, targetLength)));
  return result;
}
