/**
 * ثوابت كاميرا القبلة — ألوان وإعدادات ثابتة
 * Qibla Camera Constants — Colors & Fixed Settings
 */

export const KAABA_LAT = 21.4224779;
export const KAABA_LNG = 39.8251832;

/** Neon Glassmorphism Color System */
export const C = {
  purple: "#7B6CF6",
  purpleGlow: "#A8A5FF",
  purpleDark: "#6C5CE7",
  teal: "#4DEEEA",
  tealDark: "#3BCECE",
  gold: "#FFC857",
  goldLight: "#FFE082",
  goldDeep: "#D4A843",
  orange: "#FFB347",
  coral: "#FF7675",
  nightDeep: "#08091A",
  nightMid: "#14102A",
  nightDark: "#0B0C1C",
  nightSoft: "#1B142C",
  nightGlass: "rgba(20,20,40,0.45)",
  emerald: "#22c55e",
  emeraldSoft: "rgba(34,197,94,0.6)",
  white: "#FFFFFF",
  whiteFaint: "rgba(255,255,255,0.7)",
  whiteGhost: "rgba(255,255,255,0.15)",
  redSoft: "rgba(239,68,68,0.7)",
  amberSoft: "rgba(255,180,70,0.7)",
} as const;

/** Windowing & calibration thresholds */
export const COMPASS_WINDOW = 30;
export const CALIBRATE_JITTER = 12;
export const CONFIDENCE_THROTTLE_MS = 500;
/** Alignment starts at ±5° (the glow) and releases at ±8° (hysteresis). */
export const ALIGNED_ON = 5;
export const ALIGNED_OFF = 8;
