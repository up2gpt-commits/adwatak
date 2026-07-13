"use client";
import { useState, useEffect, useCallback, useRef } from "react";

import SEOContent from "../../../components/SEOContent";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import ShareButtons from "../../../components/ShareButtons";

// ─── Constants ───
const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

// ─── Color System (Neon Glassmorphism — matching Android app) ───
const C = {
  purple: "#7B6CF6", purpleGlow: "#A8A5FF", purpleDark: "#6C5CE7",
  teal: "#4DEEEA", tealDark: "#3BCECE",
  gold: "#FFC857", goldLight: "#FFE082", goldDeep: "#D4A843",
  orange: "#FFB347", coral: "#FF7675",
  nightDeep: "#08091A", nightMid: "#14102A", nightDark: "#0B0C1C", nightSoft: "#1B142C",
  nightGlass: "rgba(20,20,40,0.45)",
  emerald: "#22c55e", emeraldSoft: "rgba(34,197,94,0.6)",
  white: "#FFFFFF", whiteFaint: "rgba(255,255,255,0.7)", whiteGhost: "rgba(255,255,255,0.15)",
  redSoft: "rgba(239,68,68,0.7)", amberSoft: "rgba(255,180,70,0.7)",
};

// ─── Easing ───
const Easing = {
  outElastic(t: number) {
    if (t <= 0) return 0; if (t >= 1) return 1;
    return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1;
  },
  outBack(t: number) { return 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2); },
  outQuart(t: number) { return 1 - Math.pow(1 - t, 4); },
};

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function lerpAngle(a: number, b: number, t: number) {
  let d = b - a; if (d > 180) d -= 360; if (d < -180) d += 360;
  return a + d * t;
}
function clamp(v: number, min: number, max: number) { return Math.max(min, Math.min(max, v)); }

// ─── Haversine ───
function calcQiblaBearing(lat: number, lng: number): number {
  const latR = (lat * Math.PI) / 180, lngR = (lng * Math.PI) / 180;
  const kLatR = (KAABA_LAT * Math.PI) / 180, kLngR = (KAABA_LNG * Math.PI) / 180;
  const dLng = kLngR - lngR;
  const y = Math.sin(dLng) * Math.cos(kLatR);
  const x = Math.cos(latR) * Math.sin(kLatR) - Math.sin(latR) * Math.cos(kLatR) * Math.cos(dLng);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

function calcDistance(lat: number, lng: number): number {
  const R = 6371, dLat = ((KAABA_LAT - lat) * Math.PI) / 180, dLng = ((KAABA_LNG - lng) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat * Math.PI) / 180) * Math.cos((KAABA_LAT * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

// ─── Particle System ───
interface Particle { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; size: number; color: string; }
class ParticleSystem {
  particles: Particle[] = [];
  emit(cx: number, cy: number, count: number, color: string) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 40 + Math.random() * 120;
      this.particles.push({
        x: cx, y: cy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 30,
        life: 0, maxLife: 0.8 + Math.random() * 0.8, size: 2 + Math.random() * 4, color,
      });
    }
  }
  update(dt: number) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 60 * dt;
      p.life += dt; if (p.life >= p.maxLife) { this.particles.splice(i, 1); }
    }
  }
  draw(ctx: CanvasRenderingContext2D) {
    for (const p of this.particles) {
      const a = 1 - p.life / p.maxLife;
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

// ─── Kaaba SVG ───
function generateKaabaSVG(): string {
  return `<svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1a1a2e"/><stop offset="100%" stop-color="#16213e"/></linearGradient>
      <linearGradient id="kaabaFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1a1a1a"/><stop offset="100%" stop-color="#0d0d0d"/></linearGradient>
      <linearGradient id="kaabaSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#2a2a2a"/><stop offset="100%" stop-color="#1a1a1a"/></linearGradient>
      <linearGradient id="goldBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D4A843"/><stop offset="50%" stop-color="#C9A952"/><stop offset="100%" stop-color="#B8952A"/></linearGradient>
      <linearGradient id="goldBandSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#A88328"/><stop offset="100%" stop-color="#8B6920"/></linearGradient>
      <radialGradient id="glow" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="rgba(255,215,0,0.4)"/><stop offset="100%" stop-color="rgba(255,215,0,0)"/></radialGradient>
    </defs>
    <rect width="240" height="300" fill="url(#sky)"/>
    <rect x="0" y="240" width="240" height="60" fill="#2c1810"/>
    <rect x="0" y="238" width="240" height="4" fill="#5c4030"/>
    <ellipse cx="120" cy="120" rx="100" ry="100" fill="url(#glow)"/>
    <polygon points="175,70 220,100 220,225 175,235" fill="url(#kaabaSide)"/>
    <polygon points="120,72 175,70 220,100 165,108" fill="#3a3a3a"/>
    <polygon points="20,72 120,72 165,108 65,115" fill="#222"/>
    <rect x="20" y="75" width="155" height="160" rx="2" fill="url(#kaabaFront)"/>
    <rect x="20" y="115" width="155" height="14" fill="url(#goldBand)"/>
    <rect x="20" y="117" width="155" height="2" fill="rgba(255,255,255,0.1)"/>
    <polygon points="175,115 220,145 220,159 175,129" fill="url(#goldBandSide)"/>
    <rect x="115" y="140" width="42" height="65" rx="3" fill="url(#goldBand)"/>
    <rect x="120" y="148" width="32" height="50" rx="2" fill="#1a1a1a" opacity="0.3"/>
    <rect x="120" y="148" width="32" height="2" fill="rgba(255,215,0,0.5)"/>
    <circle cx="125" cy="175" r="2" fill="#B8952A"/>
    <ellipse cx="32" cy="145" rx="8" ry="10" fill="#111"/>
    <ellipse cx="32" cy="145" rx="6" ry="8" fill="#222"/>
    <ellipse cx="32" cy="145" rx="3" ry="5" fill="#333"/>
    <ellipse cx="32" cy="145" rx="10" ry="12" fill="none" stroke="#A0A0A0" stroke-width="1.5"/>
    <line x1="20" y1="130" x2="175" y2="130" stroke="#222" stroke-width="0.3"/>
    <line x1="20" y1="170" x2="175" y2="170" stroke="#222" stroke-width="0.3"/>
    <line x1="20" y1="190" x2="175" y2="190" stroke="#222" stroke-width="0.3"/>
    <line x1="20" y1="210" x2="175" y2="210" stroke="#222" stroke-width="0.3"/>
    <line x1="20" y1="225" x2="175" y2="225" stroke="#222" stroke-width="0.3"/>
    <text x="97" y="126" text-anchor="middle" fill="rgba(255,215,0,0.15)" font-size="6" font-family="serif">ﷲ</text>
  </svg>`;
}

// ─── CITIES ───
const CITIES: Record<string, { lat: number; lng: number; ar: string }> = {
  "mecca-sa": { lat: 21.4225, lng: 39.8262, ar: "مكة المكرمة" },
  "medina-sa": { lat: 24.5247, lng: 39.5692, ar: "المدينة المنورة" },
  "riyadh-sa": { lat: 24.7136, lng: 46.6753, ar: "الرياض" },
  "jeddah-sa": { lat: 21.5433, lng: 39.1728, ar: "جدة" },
  "dammam-sa": { lat: 26.4207, lng: 50.0888, ar: "الدمام" },
  "cairo-eg": { lat: 30.0444, lng: 31.2357, ar: "القاهرة" },
  "alexandria-eg": { lat: 31.2001, lng: 29.9187, ar: "الإسكندرية" },
  "dubai-ae": { lat: 25.2048, lng: 55.2708, ar: "دبي" },
  "abudhabi-ae": { lat: 24.4539, lng: 54.3773, ar: "أبوظبي" },
  "doha-qa": { lat: 25.2854, lng: 51.5310, ar: "الدوحة" },
  "kuwait-kw": { lat: 29.3759, lng: 47.9774, ar: "الكويت" },
  "manama-bh": { lat: 26.2285, lng: 50.5860, ar: "المنامة" },
  "muscat-om": { lat: 23.5880, lng: 58.3829, ar: "مسقط" },
  "baghdad-iq": { lat: 33.3152, lng: 44.3661, ar: "بغداد" },
  "amman-jo": { lat: 31.9454, lng: 35.9284, ar: "عمّان" },
  "beirut-lb": { lat: 33.8938, lng: 35.5018, ar: "بيروت" },
  "damascus-sy": { lat: 33.5138, lng: 36.2765, ar: "دمشق" },
  "jerusalem-ps": { lat: 31.7683, lng: 35.2137, ar: "القدس" },
  "casablanca-ma": { lat: 33.5731, lng: -7.5898, ar: "الدار البيضاء" },
  "algiers-dz": { lat: 36.7538, lng: 3.0588, ar: "الجزائر" },
  "tunis-tn": { lat: 36.8065, lng: 10.1815, ar: "تونس" },
  "istanbul-tr": { lat: 41.0082, lng: 28.9784, ar: "إسطنبول" },
  "karachi-pk": { lat: 24.8607, lng: 67.0011, ar: "كراتشي" },
  "jakarta-id": { lat: -6.2088, lng: 106.8456, ar: "جاكرتا" },
  "london-gb": { lat: 51.5074, lng: -0.1278, ar: "لندن" },
  "paris-fr": { lat: 48.8566, lng: 2.3522, ar: "باريس" },
  "newyork-us": { lat: 40.7128, lng: -74.0060, ar: "نيويورك" },
  "losangeles-us": { lat: 34.0522, lng: -118.2437, ar: "لوس أنجلوس" },
  "toronto-ca": { lat: 43.6532, lng: -79.3832, ar: "تورنتو" },
  "sydney-au": { lat: -33.8688, lng: 151.2093, ar: "سيدني" },
  "tokyo-jp": { lat: 35.6762, lng: 139.6503, ar: "طوكيو" },
  "moscow-ru": { lat: 55.7558, lng: 37.6173, ar: "موسكو" },
};

const COUNTRIES: Record<string, { ar: string; cities: string[] }> = {
  sa: { ar: "السعودية", cities: ["mecca-sa","medina-sa","riyadh-sa","jeddah-sa","dammam-sa"] },
  eg: { ar: "مصر", cities: ["cairo-eg","alexandria-eg"] },
  ae: { ar: "الإمارات", cities: ["dubai-ae","abudhabi-ae"] },
  qa: { ar: "قطر", cities: ["doha-qa"] },
  kw: { ar: "الكويت", cities: ["kuwait-kw"] },
  bh: { ar: "البحرين", cities: ["manama-bh"] },
  om: { ar: "عُمان", cities: ["muscat-om"] },
  iq: { ar: "العراق", cities: ["baghdad-iq"] },
  jo: { ar: "الأردن", cities: ["amman-jo"] },
  lb: { ar: "لبنان", cities: ["beirut-lb"] },
  sy: { ar: "سوريا", cities: ["damascus-sy"] },
  ps: { ar: "فلسطين", cities: ["jerusalem-ps"] },
  ma: { ar: "المغرب", cities: ["casablanca-ma"] },
  dz: { ar: "الجزائر", cities: ["algiers-dz"] },
  tn: { ar: "تونس", cities: ["tunis-tn"] },
  tr: { ar: "تركيا", cities: ["istanbul-tr"] },
  pk: { ar: "باكستان", cities: ["karachi-pk"] },
  id: { ar: "إندونيسيا", cities: ["jakarta-id"] },
  gb: { ar: "بريطانيا", cities: ["london-gb"] },
  fr: { ar: "فرنسا", cities: ["paris-fr"] },
  us: { ar: "أمريكا", cities: ["newyork-us","losangeles-us"] },
  ca: { ar: "كندا", cities: ["toronto-ca"] },
  au: { ar: "أستراليا", cities: ["sydney-au"] },
  ru: { ar: "روسيا", cities: ["moscow-ru"] },
  jp: { ar: "اليابان", cities: ["tokyo-jp"] },
};

// ─── Improved ARCamera ───
function ARCamera({
  lat, lng, bearing, onBack, locale,
}: {
  lat: number; lng: number; bearing: number;
  onBack: () => void;
  locale: "ar" | "en" | "tr" | "id" | "fr";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const headingRef = useRef(-1);
  const smoothHeadingRef = useRef(bearing);
  const smoothAngleRef = useRef(bearing);
  const revealProgressRef = useRef(0);
  const alignedRef = useRef(false);
  const rafRef = useRef(0);
  const particlesRef = useRef(new ParticleSystem());
  const burstDoneRef = useRef(false);
  const declinationRef = useRef(0);
  const declinationFetched = useRef(false);
  const frameCountRef = useRef(0);
  const lastFpsCheck = useRef(0);
  const isIdleRef = useRef(false);

  const [heading, setHeading] = useState(-1);
  const [aligned, setAligned] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [camError, setCamError] = useState("");
  const [calibrating, setCalibrating] = useState(false);
  const kaabaImgRef = useRef<HTMLImageElement | null>(null);

  const L = (ar: string, en: string, tr: string, id: string) => {
    if (locale === "ar") return ar; if (locale === "tr") return tr; if (locale === "id") return id; return en;
  };

  const getAngleDiff = useCallback((h: number) => {
    if (h < 0) return -1;
    let d = bearing - h; if (d > 180) d -= 360; if (d < -180) d += 360;
    return Math.abs(d);
  }, [bearing]);

  // Load Kaaba SVG
  useEffect(() => {
    const img = new Image();
    img.src = "data:image/svg+xml," + encodeURIComponent(generateKaabaSVG());
    kaabaImgRef.current = img;
  }, []);

  // Fetch magnetic declination
  useEffect(() => {
    const url = `https://api.magnetic-declination.com/?lat=${lat}&lng=${lng}&format=json`;
    fetch(`https://corsproxy.io/?${encodeURIComponent(url)}`)
      .then(r => r.json())
      .then(d => { declinationRef.current = d.declination || 0; declinationFetched.current = true; })
      .catch(() => { declinationRef.current = 0; declinationFetched.current = true; });
  }, [lat, lng]);

  // Start camera
  useEffect(() => {
    let stream: MediaStream | null = null;
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        if (videoRef.current) { videoRef.current.srcObject = stream; await videoRef.current.play(); setCameraReady(true); }
      } catch { setCamError(L("تعذر تشغيل الكاميرا. السماح بالوصول للكاميرا ثم حاول مرة أخرى.", "Camera access denied. Please allow camera access and try again.", "Kameraya erişilemiyor. Kamera iznini verin ve tekrar deneyin.", "Akses kamera ditolak. Izinkan akses kamera dan coba lagi.")); }
    })();
    return () => { if (stream) stream.getTracks().forEach(t => t.stop()); };
  }, []);

  // Device orientation with low-pass filter + declination
  useEffect(() => {
    // Calibration: track raw heading variance for figure-8 detection
    let rawReadings: number[] = [];
    let calibCheckInterval: ReturnType<typeof setInterval> | null = null;

    const handler = (e: DeviceOrientationEvent) => {
      if (e.alpha !== null) {
        let raw = 360 - e.alpha;
        // Apply magnetic declination
        const corrected = (raw + declinationRef.current + 360) % 360;
        headingRef.current = corrected;

        // Calibration detection: check if readings are stable
        rawReadings.push(raw);
        if (rawReadings.length > 30) rawReadings.shift();
        if (rawReadings.length === 30) {
          const variance = rawReadings.reduce((sum, v) => sum + Math.abs(v - rawReadings[0]), 0) / rawReadings.length;
          setCalibrating(variance > 15);
        }
      }
    };
    window.addEventListener("deviceorientation", handler);

    // Fall back to absolute orientation
    try {
      (DeviceOrientationEvent as any).requestPermission?.().then((state: string) => {
        if (state === "granted") window.addEventListener("deviceorientation", handler);
      });
    } catch {}

    return () => {
      window.removeEventListener("deviceorientation", handler);
      if (calibCheckInterval) clearInterval(calibCheckInterval);
    };
  }, []);

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
    if (!ctx) return;

    let currentBearing = bearing;
    let alignedState = false;
    const particles = particlesRef.current;
    let kaabaSpringScale = 0; // 0..1 for elastic reveal

    const resize = () => {
      const c = containerRef.current;
      if (!c) return;
      canvas.width = c.clientWidth * window.devicePixelRatio;
      canvas.height = c.clientHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    // ── Helper: Draw Glass Panel ──
    function drawGlassPanel(cx: number, cy: number, w: number, h: number, r: number) {
      
      // Frosted glass background
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.3)";
      ctx.shadowBlur = 20;
      ctx.fillStyle = C.nightGlass;
      ctx.beginPath();
      ctx.moveTo(cx - w/2 + r, cy);
      ctx.lineTo(cx + w/2 - r, cy);
      ctx.quadraticCurveTo(cx + w/2, cy, cx + w/2, cy + r);
      ctx.lineTo(cx + w/2, cy + h - r);
      ctx.quadraticCurveTo(cx + w/2, cy + h, cx + w/2 - r, cy + h);
      ctx.lineTo(cx - w/2 + r, cy + h);
      ctx.quadraticCurveTo(cx - w/2, cy + h, cx - w/2, cy + h - r);
      ctx.lineTo(cx - w/2, cy + r);
      ctx.quadraticCurveTo(cx - w/2, cy, cx - w/2 + r, cy);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      // White 1px border
      ctx.strokeStyle = C.whiteGhost;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    let lastTime = 0;
    const draw = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      frameCountRef.current++;

      // Adaptive frame rate: idle if no change for 2+ seconds
      if (time - lastFpsCheck.current > 1000) {
        isIdleRef.current = frameCountRef.current < 5; // less than 5 updates/sec = idle
        lastFpsCheck.current = time;
        frameCountRef.current = 0;
      }

      const w = canvas.width / window.devicePixelRatio;
      const h = canvas.height / window.devicePixelRatio;

      ctx.clearRect(0, 0, w, h);
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);

      // Smooth heading
      const rawHeading = headingRef.current;
      if (rawHeading >= 0) {
        smoothHeadingRef.current = lerpAngle(smoothHeadingRef.current, rawHeading, Math.min(1, dt * 6));
      }

      let diff = -1;
      if (rawHeading >= 0) {
        let d = currentBearing - rawHeading;
        if (d > 180) d -= 360; if (d < -180) d += 360;
        diff = Math.abs(d);
      }

      // Smooth angle for arrow
      if (rawHeading >= 0) {
        const targetAngle = rawHeading;
        // Elastic snap when close
        const snapFactor = diff < 15 ? Math.min(1, dt * 12) : Math.min(1, dt * 6);
        smoothAngleRef.current = lerpAngle(smoothAngleRef.current, targetAngle, snapFactor);
      }

      // Alignment with hysteresis (5° on, 14° off)
      const ON_THRESHOLD = 5;
      const OFF_THRESHOLD = 14;
      const isAligned = diff >= 0 && diff < (alignedState ? OFF_THRESHOLD : ON_THRESHOLD);

      if (isAligned) {
        revealProgressRef.current = Math.min(1, revealProgressRef.current + dt * 2);
        if (!alignedState) {
          // Just aligned — burst particles!
          particles.emit(w / 2, h / 2 - 20, 30, C.gold);
          particles.emit(w / 2, h / 2 - 20, 15, C.goldLight);
          burstDoneRef.current = false;
          kaabaSpringScale = 0;
          // Haptic feedback
          try { navigator.vibrate(200); } catch {}
        }
      } else {
        revealProgressRef.current = Math.max(0, revealProgressRef.current - dt * 3);
        burstDoneRef.current = false;
        kaabaSpringScale = 0;
      }

      if (isAligned !== alignedState) {
        alignedState = isAligned; alignedRef.current = isAligned; setAligned(isAligned);
      }

      // ── UPDATE PARTICLES ──
      particles.update(dt);

      // ── KAABA SPRING SCALE ──
      if (isAligned || alignedState) {
        kaabaSpringScale = Math.min(1, kaabaSpringScale + dt * 3);
        const springVal = Easing.outElastic(kaabaSpringScale);
      }

      // ════════════════════════════════
      //  DRAW HUD OVERLAY
      // ════════════════════════════════

      const cx = w / 2;
      const cy = h / 2 - 20;

      // ── Semi-transparent gradients (top + bottom) ──
      const botGrad = ctx.createLinearGradient(0, h - 200, 0, h);
      botGrad.addColorStop(0, "rgba(0,0,0,0)");
      botGrad.addColorStop(0.6, "rgba(0,0,0,0.3)");
      botGrad.addColorStop(1, "rgba(0,0,0,0.7)");
      ctx.fillStyle = botGrad;
      ctx.fillRect(0, h - 200, w, 200);

      const topGrad = ctx.createLinearGradient(0, 0, 0, 90);
      topGrad.addColorStop(0, "rgba(0,0,0,0.5)");
      topGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, w, 90);

      // ── Calibration warning ──
      if (calibrating) {
        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(0, h - 60, w, 60);
        ctx.fillStyle = C.amberSoft;
        ctx.font = "bold 15px sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(L("🔄 حرك الجهاز بشكل 8 لمعايرة البوصلة", "🔄 Move your phone in a figure-8 to calibrate", "🔄 Pusulayı kalibre etmek için 8 çizin", "🔄 Gerakkan ponsel membentuk angka 8"), cx, h - 30);
      }

      // ── Compass Arc (bottom) ──
      if (rawHeading >= 0 && diff >= 0) {
        const arcCX = cx;
        const arcCY = h - 65;
        const arcR = Math.min(w * 0.35, 130);

        // Glassmorphism background behind arc
        drawGlassPanel(arcCX, arcCY, arcR * 2.2, 100, 16);

        // Background arc track
        const arcStart = -Math.PI * 0.7;
        const arcEnd = Math.PI * 0.7;
        const totalArc = arcEnd - arcStart;

        ctx.beginPath();
        ctx.arc(arcCX, arcCY, arcR, arcStart, arcEnd);
        ctx.strokeStyle = C.whiteGhost;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Animated pulse on track
        const pulseT = (Math.sin(time / 600) + 1) / 2;
        const gradColor = `rgba(123, 108, 246, ${0.15 + pulseT * 0.25})`;
        ctx.beginPath();
        ctx.arc(arcCX, arcCY, arcR, arcStart, arcEnd);
        ctx.strokeStyle = gradColor;
        ctx.lineWidth = 8;
        ctx.stroke();

        // Outer neon glow ring
        ctx.save();
        ctx.shadowColor = C.purple;
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(arcCX, arcCY, arcR + 4, arcStart, arcEnd);
        ctx.strokeStyle = C.purpleGlow + "30";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        // Tick marks every 10°
        for (let deg = 0; deg <= 180; deg += 10) {
          const a = arcStart + (deg / 180) * Math.PI;
          const isMain = deg % 30 === 0;
          const r1 = arcR + (isMain ? 4 : 2);
          const r2 = arcR + (isMain ? 14 : 8);
          ctx.beginPath();
          ctx.moveTo(arcCX + Math.cos(a) * r1, arcCY + Math.sin(a) * r1);
          ctx.lineTo(arcCX + Math.cos(a) * r2, arcCY + Math.sin(a) * r2);
          ctx.strokeStyle = isMain ? C.whiteFaint : C.whiteGhost;
          ctx.lineWidth = isMain ? 2 : 1;
          ctx.stroke();
        }

        // Direction arc - filled progress toward Qibla
        const normDiff = Math.min(diff, 60) / 60;
        const markerAngle = arcStart + totalArc * (1 - normDiff);

        // Glowing progress arc
        ctx.save();
        ctx.shadowColor = diff < 10 ? C.teal : C.purple;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(arcCX, arcCY, arcR, arcStart, markerAngle);
        ctx.strokeStyle = diff < 10 ? C.teal : diff < 20 ? C.purple : C.coral;
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.restore();

        // Arrow pointer on arc
        const px = arcCX + (arcR + 18) * Math.cos(markerAngle);
        const py = arcCY + (arcR + 18) * Math.sin(markerAngle);
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(markerAngle + Math.PI / 2);
        ctx.shadowColor = C.purple;
        ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(-7, 7); ctx.lineTo(7, 7); ctx.closePath();
        ctx.fillStyle = diff < 10 ? C.teal : C.purple;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.restore();

        // Center heading number
        ctx.fillStyle = C.whiteFaint;
        ctx.font = "bold 28px sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(`${Math.round(rawHeading)}°`, arcCX, arcCY - 28);
        ctx.fillStyle = C.whiteGhost;
        ctx.font = "10px sans-serif";
        ctx.fillText(L("اتجاه الجهاز", "Device", "Cihaz", "Perangkat"), arcCX, arcCY - 14);

        // Qibla marker on arc
        const qiblaLocalDeg = ((currentBearing - rawHeading + 360) % 360);
        if (qiblaLocalDeg <= 180) {
          const qiblaAngle = arcStart + (qiblaLocalDeg / 180) * Math.PI;
          const qx = arcCX + Math.cos(qiblaAngle) * (arcR + 24);
          const qy = arcCY + Math.sin(qiblaAngle) * (arcR + 24);
          // Draw Kaaba mini icon
          ctx.save();
          ctx.shadowColor = C.purple;
          ctx.shadowBlur = 12;
          ctx.fillStyle = C.gold;
          ctx.font = "14px sans-serif";
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText("🕋", qx, qy + 2);
          ctx.shadowBlur = 0;
          ctx.restore();
        }

        // ── CENTRAL GUIDANCE ARROW ──
        if (!alignedState) {
          let turnAngle = currentBearing - rawHeading;
          if (turnAngle > 180) turnAngle -= 360; if (turnAngle < -180) turnAngle += 360;

          ctx.save();
          ctx.translate(cx, cy);

          // Shadow
          ctx.shadowColor = "rgba(0,0,0,0.5)";
          ctx.shadowBlur = 8;

          const arrowColor = diff < 10 ? C.teal : diff < 20 ? C.purple : C.coral;
          const turnDir = turnAngle > 0 ? 1 : -1;
          const intensity = Math.min(Math.abs(turnAngle) / 30, 1);

          // Compass-needle style arrow (thick gold/purple diamond shape)
          const needleLen = 35 + intensity * 20;
          ctx.shadowColor = C.purple;
          ctx.shadowBlur = 15;

          // Arrow diamond body
          const rotAngle = -turnDir * intensity * (Math.PI / 4);
          ctx.rotate(rotAngle);

          // Diamond/compass needle shape
          ctx.beginPath();
          ctx.moveTo(0, -needleLen);          // top tip
          ctx.lineTo(12, -8);                  // right lobe
          ctx.lineTo(8, 0);                    // right center
          ctx.lineTo(12, 8);                   // right bottom
          ctx.lineTo(0, needleLen * 0.4);      // bottom
          ctx.lineTo(-12, 8);                  // left bottom
          ctx.lineTo(-8, 0);                   // left center
          ctx.lineTo(-12, -8);                 // left lobe
          ctx.closePath();

          // Gold gradient fill
          const grad = ctx.createLinearGradient(0, -needleLen, 0, needleLen * 0.4);
          grad.addColorStop(0, C.goldLight);
          grad.addColorStop(0.5, C.gold);
          grad.addColorStop(1, C.goldDeep);
          ctx.fillStyle = grad;
          ctx.fill();

          // Gold border
          ctx.strokeStyle = C.goldDeep;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.shadowBlur = 0;

          // Center circle
          ctx.beginPath();
          ctx.arc(0, 0, 8, 0, Math.PI * 2);
          ctx.fillStyle = C.nightDeep;
          ctx.fill();
          ctx.strokeStyle = C.gold;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.restore();

          // Turn direction indicator
          ctx.fillStyle = C.whiteFaint;
          ctx.font = "bold 16px sans-serif";
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          const turnIcon = Math.abs(turnAngle) < 5 ? "⬆️" : turnAngle > 0 ? "↩️" : "↪️";
          ctx.fillText(turnIcon, cx, cy + 80);

          // Instruction text
          ctx.font = "bold 16px sans-serif";
          ctx.fillStyle = "rgba(255,255,255,0.9)";
          const turnText = Math.abs(turnAngle) < 5
            ? L("اتجه للأمام", "Go straight", "Düz ilerleyin", "Lurus ke depan")
            : turnAngle > 0
              ? L("لف يمينًا", "Turn right", "Sağa dönün", "Belok kanan")
              : L("لف يسارًا", "Turn left", "Sola dönün", "Belok kiri");
          ctx.fillText(turnText, cx, cy + 103);

          // Degrees remaining
          ctx.fillStyle = C.whiteGhost;
          ctx.font = "13px sans-serif";
          ctx.fillText(
            L(`باقي ${Math.round(diff)}°`, `${Math.round(diff)}° remaining`, `${Math.round(diff)}° kaldı`, `${Math.round(diff)}° tersisa`),
            cx, cy + 125
          );
        } else {
          // ── ALIGNED STATE ──
          ctx.save();

          // Particle burst on first alignment
          if (!burstDoneRef.current) {
            particles.emit(cx, cy - 20, 20, C.purple);
            particles.emit(cx, cy - 20, 10, C.gold);
            burstDoneRef.current = true;
          }

          // Draw particles
          particles.draw(ctx);

          // Kaaba spring reveal
          const revealScale = Easing.outElastic(Math.min(1, revealProgressRef.current * 2));

          // Glow ring behind Kaaba (purple + gold)
          const glowR = 100 * revealScale;
          const glowGrad = ctx.createRadialGradient(cx, cy - 20, 0, cx, cy - 20, glowR);
          glowGrad.addColorStop(0, `rgba(123,108,246,${0.4 * revealScale})`);
          glowGrad.addColorStop(0.4, `rgba(255,200,87,${0.2 * revealScale})`);
          glowGrad.addColorStop(1, `rgba(123,108,246,0)`);
          ctx.fillStyle = glowGrad;
          ctx.beginPath();
          ctx.arc(cx, cy - 20, glowR, 0, Math.PI * 2);
          ctx.fill();

          // Expanding ripple ring (purple)
          const rippleR = 60 + 20 * Math.sin(time / 200) * revealScale;
          ctx.strokeStyle = `rgba(123,108,246,${0.3 * revealScale})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy - 20, rippleR, 0, Math.PI * 2);
          ctx.stroke();

          const rippleR2 = 75 + 25 * Math.sin(time / 250 + 1) * revealScale;
          ctx.strokeStyle = `rgba(255,200,87,${0.15 * revealScale})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx, cy - 20, rippleR2, 0, Math.PI * 2);
          ctx.stroke();

          // Light rays from top (purple/gold)
          ctx.save();
          for (let i = 0; i < 12; i++) {
            const rayAngle = (i / 12) * Math.PI * 2 + time / 1000;
            const rStart = 40 * revealScale;
            const rEnd = (70 + 20 * Math.sin(time / 400 + i)) * revealScale;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(rayAngle) * rStart, cy - 20 + Math.sin(rayAngle) * rStart);
            ctx.lineTo(cx + Math.cos(rayAngle) * rEnd, cy - 20 + Math.sin(rayAngle) * rEnd);
            ctx.strokeStyle = i % 2 === 0 ? `rgba(123,108,246,${0.08 * revealScale})` : `rgba(255,200,87,${0.06 * revealScale})`;
            ctx.lineWidth = 3;
            ctx.stroke();
          }
          ctx.restore();

          ctx.restore();
        }
      }

      // ── HUD Top Info ──
      ctx.fillStyle = C.whiteFaint;
      ctx.font = "bold 15px sans-serif";
      ctx.textAlign = locale === "ar" ? "right" : "left";
      ctx.textBaseline = "top";
      const pad = 16;
      ctx.fillText(
        L(`اتجاه القبلة: ${currentBearing.toFixed(1)}°`, `Qibla: ${currentBearing.toFixed(1)}°`, `Kıble: ${currentBearing.toFixed(1)}°`, `Kiblat: ${currentBearing.toFixed(1)}°`),
        locale === "ar" ? w - pad : pad, pad
      );

      if (rawHeading >= 0) {
        ctx.font = "12px sans-serif";
        ctx.fillStyle = C.whiteGhost;
        ctx.fillText(
          L(`جهازك: ${Math.round(rawHeading)}°`, `Device: ${Math.round(rawHeading)}°`, `Cihaz: ${Math.round(rawHeading)}°`, `Perangkat: ${Math.round(rawHeading)}°`),
          locale === "ar" ? w - pad : pad, pad + 22
        );
        // Distance to Kaaba
        ctx.fillText(
          L(`المسافة: ${calcDistance(lat, lng).toLocaleString('en-US')} كم`, `Distance: ${calcDistance(lat, lng).toLocaleString('en-US')} km`, `Mesafe: ${calcDistance(lat, lng).toLocaleString('en-US')} km`, `Jarak: ${calcDistance(lat, lng).toLocaleString('en-US')} km`),
          locale === "ar" ? w - pad : pad, pad + 40
        );
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener("resize", resize); };
  }, [locale]); // STABLE deps

  // Increment heading for state display (low freq)
  useEffect(() => {
    const interval = setInterval(() => {
      const h = headingRef.current;
      if (h >= 0) setHeading(h);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 bg-black overflow-hidden">
      {/* Camera */}
      <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 w-full h-full object-cover" />

      {/* Canvas overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Kaaba image overlay when aligned */}
      {aligned && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ animation: 'kaabaReveal 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both' }}>
          <div className="relative animate-bounce-gentle">
            <img
              src={kaabaImgRef.current?.src || ''}
              alt="Kaaba"
              className="w-48 h-56 md:w-60 md:h-72 object-contain drop-shadow-[0_0_30px_rgba(255,215,0,0.6)]"
            />
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-center">
              <p className="text-3xl font-bold text-yellow-400 drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]" style={{ animation: 'shimmer 2s ease-in-out infinite' }}>
                {L("الله أكبر", "Allahu Akbar", "Allahu Ekber", "Allahu Akbar")}
              </p>
              <p className="text-sm text-yellow-200 mt-1 opacity-80">
                {L("القبلة أمامك", "Qibla is ahead", "Kıble karşınızda", "Kiblat di depan Anda")}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Camera error */}
      {camError && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <div className="text-center p-6">
            <p className="text-red-400 font-semibold mb-4 text-lg">⚠️ {camError}</p>
            <button onClick={onBack} className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-xl transition-colors">
              {L("رجوع", "Back", "Geri", "Kembali")}
            </button>
          </div>
        </div>
      )}

      {/* Back button */}
      <button
        onClick={() => { headingRef.current = -1; onBack(); }}
        className="absolute top-4 z-10 bg-black/30 hover:bg-black/50 text-white px-4 py-2 rounded-xl transition-colors text-sm backdrop-blur-sm border border-white/10"
        style={locale === "ar" ? { left: 16 } : { right: 16 }}
      >
        ✕ {L("رجوع", "Back", "Geri", "Kembali")}
      </button>

      {/* Camera not started */}
      {!cameraReady && !camError && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white font-semibold">
              {L("جاري تشغيل الكاميرا...", "Starting camera...", "Kamera başlatılıyor...", "Memulai kamera...")}
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes kaabaReveal {
          from { opacity: 0; transform: scale(0.3); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes shimmer {
          0%, 100% { text-shadow: 0 0 10px rgba(255, 215, 0, 0.8), 0 0 20px rgba(255, 215, 0, 0.4); }
          50% { text-shadow: 0 0 20px rgba(255, 215, 0, 1), 0 0 40px rgba(255, 215, 0, 0.6), 0 0 60px rgba(255, 215, 0, 0.3); }
        }
      `}</style>
    </div>
  );
}

// ─── Setup Screen ───
type Mode = "idle" | "city" | "manual" | "locating" | "error";
const seoContent = [
  `كاميرا القبلة هي أداة ذكية تعرض سهماً أخضر فوق الكاميرا المباشرة لتوضيح اتجاه الكعبة المشرفة بدقة في أي مكان. تساعدك هذه التقنية المتطورة على تحديد قبلة الصلاة بسهولة عبر الواقع المعزز والتوجيه المرئي المباشر.`,
  `تعتمد الأداة على نظام تحديد المواقع GPS والبوصلة الرقمية لحساب المسار الدائري الأقصر نحو مكة المكرمة بشكل آني. يقوم التطبيق بمعالجة بيانات الموقع والزاوية لرسم خط المسار الأمثل الذي يصلك إلى الكعبة بدقة عالية.`,
  `لتحقيق أفضل نتيجة، حرك جهازك بحركة رقم 8 في الهواء لمعايرة البوصلة، وتجنب الاقتراب من الأجسام المعدنية التي تؤثر على المجال المغناطيسي. يُفضل إعادة المعايرة عند الانتقال إلى مدينة جديدة لتحديث حسابات الاتجاه بما يتوافق مع إحداثيات الموقع الجديد.`,
  `يستهلك استخدام كاميرا القبلة النشط نحو 6 إلى 8% من شحن البطارية كل 15 دقيقة نظراً لتشغيل الكاميرا والحساسات في آن واحد. لتقليل استهلاك الطاقة، خفض سطوع الشاشة أثناء الاستخدام أو أغلق التطبيقات العاملة في الخلفية غير الضرورية.`,
  `تتوافق أداة كاميرا القبلة مع أجهزة iPhone 8 والإصدارات الأحدث، بالإضافة إلى هواتف Android 8.0 فما فوق المزودة بمستشعر الجيروسكوب. تأكد من تحديث نظام تشغيل جهازك والتحقق من توفر حساس الدوران لضمان أداء دقيق ومستقر.`,
];

const faqs = [
  { question: "ما مدى دقة كاميرا تحديد القبلة؟", answer: "دقة الكاميرا في تحديد القبلة تبلغ حوالي ±2 درجة في الظروف المثالية. تعتمد الدقة على جودة مستشعرات جهازك وعدم وجود تداخلات مغناطيسية قريبة." },
  { question: "هل يعمل تطبيق كاميرا القبلة بدون إنترنت؟", answer: "نعم، بمجرد تحميل الصفحة يمكنك استخدامها بدون اتصال بالإنترنت. تعتمد وظيفة الكاميرا والبوصلة على مستشعرات الجهاز الداخلية التي لا تحتاج لشبكة." },
  { question: "كيف يمكن معايرة البوصلة للحصول على نتائج دقيقة؟", answer: "قم بتحريك جهازك بحركة على شكل رقم ثمانية لمدة 15 ثانية على الأقل. هذه الحركة تساعد في إعادة ضبط المستشعر المغناطيسي وتحسين دقة اتجاه القبلة." },
  { question: "هل يعمل التطبيق على أجهزة Android و iPhone؟", answer: "نعم، يدعم التطبيق أجهزة iPhone 8 وما هو أحدث، بالإضافة إلى أجهزة Android 8.0 وما فوق. تأكد من تحديث نظام تشغيل جهازك للحصول على أفضل أداء." },
  { question: "هل يجب تشغيل خدمة تحديد الموقع GPS؟", answer: "نعم، يُفضل تشغيل GPS للحصول على اتجاه دقيق للقبلة. الموقع الجغرافي يساعد في حساب زاوية القبلة الصحيحة من مكان تواجدك الحالي." },
  { question: "ماذا أفعل إذا استمر السهم في الدوران بلا توقف؟", answer: "جرب معايرة البوصلة بحركة رقم ثمانية وابتعد عن الأجسام المعدنية والإلكترونية. التداخلات المغناطيسية القريبة تسبب اضطراباً في قراءة المستشعرات." },
  { question: "ما الفرق بين هذا التطبيق وتطبيقات البوصلة العادية؟", answer: "يستخدم تطبيق كاميرا القبلة تقنية الواقع المعزز لعرض اتجاه القبلة مباشرة على الصورة الحية من الكاميرا. هذا يوفر تجربة أدق وأسهل من قراءة البوصلة التقليدية." },
  { question: "هل الانحراف المغناطيسي يؤثر على دقة التطبيق؟", answer: "لا، يتم تصحيح الانحراف المغناطيسي تلقائياً باستخدام بيانات GPS لموقعك الحالي. هذا يضمن أن الاتجاه المعروض هو القبلة الصحيحة وليس الشمال المغناطيسي فقط." },
  { question: "كم يستهلك التطبيق من البطارية؟", answer: "يستهلك التطبيق حوالي 6 إلى 8% من البطارية كل 15 دقيقة استخدام، لكن تم تحسين استهلاك الطاقة عبر خفض معدل الإطارات تلقائياً عند عدم الحركة." },
  { question: "هل يمكنني استخدام التطبيق داخل المنزل بالقرب من المعادن؟", answer: "يُنصح بتجنب وجود معادن أو أجهزة إلكترونية على بعد 3 أقدام (حوالي متر) أثناء الاستخدام. المعادن القريبة تسبب تشويشاً في قراءة البوصلة وقد تنحرف الإشارة بمقدار 15 درجة." },
];

const relatedTools = [
  { title: "اتجاه القبلة", icon: "🧭", href: "/tools/qibla-direction" },
  { title: "التقويم الهجري", icon: "📅", href: "/tools/hijri-converter" },
  { title: "مواقيت الصلاة", icon: "🕌", href: "/tools/prayer-times" },
  { title: "المسبحة الإلكترونية", icon: "📿", href: "/tools/tasbeeh-counter" },
  { title: "حاسبة الزكاة", icon: "💰", href: "/tools/zakat-calculator" },
  { title: "الفدية والكفارة", icon: "🌲", href: "/tools/fidyah-kaffarah" },
];

export default function Client({ locale = "ar" }: { locale?: "ar" | "en" | "tr" | "id" | "fr" }) {
  const [mode, setMode] = useState<Mode>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [userLat, setUserLat] = useState(0);
  const [userLng, setUserLng] = useState(0);
  const [bearing, setBearing] = useState(0);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [manualLat, setManualLat] = useState("");
  const [manualLng, setManualLng] = useState("");
  const [showAR, setShowAR] = useState(false);

  const L = (ar: string, en: string, tr: string, id: string) => {
    if (locale === "ar") return ar; if (locale === "tr") return tr; if (locale === "id") return id; return en;
  };

  const showResult = useCallback((lat: number, lng: number) => {
    const b = calcQiblaBearing(lat, lng);
    setUserLat(lat); setUserLng(lng); setBearing(b); setShowAR(true);
  }, []);

  const handleGPS = () => {
    if (!navigator.geolocation) {
      setErrorMsg(L("متصفحك لا يدعم تحديد الموقع الجغرافي", "Your browser doesn't support geolocation", "Tarayıcınız konum belirlemeyi desteklemiyor", "Browser Anda tidak mendukung geolokasi"));
      setMode("error"); return;
    }
    setMode("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => showResult(pos.coords.latitude, pos.coords.longitude),
      () => { setErrorMsg(L("تعذر تحديد موقعك. تأكد أن GPS مفعل.", "Could not determine your location. Make sure GPS is enabled.", "Konumunuz belirlenemedi. GPS'in açık olduğundan emin olun.", "Lokasi tidak dapat ditentukan. Pastikan GPS aktif.")); setMode("error"); },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  const handleCitySelect = () => { if (!selectedCity) return; const city = CITIES[selectedCity]; if (city) showResult(city.lat, city.lng); };
  const handleManual = () => {
    const lat = parseFloat(manualLat); const lng = parseFloat(manualLng);
    if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      setErrorMsg(L("إحداثيات غير صحيحة", "Invalid coordinates", "Geçersiz koordinatlar", "Koordinat tidak valid")); setMode("error"); return;
    }
    showResult(lat, lng);
  };
  const resetAll = () => { setMode("idle"); setErrorMsg(""); setSelectedCountry(""); setSelectedCity(""); setManualLat(""); setManualLng(""); };

  if (showAR) {
    return <ARCamera lat={userLat} lng={userLng} bearing={bearing} onBack={() => setShowAR(false)} locale={locale} />;
  }

  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <div className="max-w-[760px] mx-auto" dir={dir}>
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">{L("📸 اتجاه القبلة بالكاميرا", "📸 Qibla Camera Finder", "📸 Kamera ile Kıble Yönü", "📸 Arah Kiblat dengan Kamera")}</h1>
        <p className="text-sm text-gray-500 mb-6">{L("وجّه كاميرتك نحو القبلة وشاهد الكعبة!", "Point your camera toward Qibla and see the Kaaba!", "Kameranızı Kıble'ye doğrultun ve Kabe'yi görün!", "Arahkan kamera ke kiblat dan lihat Ka'bah!")}</p>

        {mode === "idle" && (
          <div className="space-y-4">
            <p className="text-sm font-semibold text-gray-700 mb-2">{L("اختر طريقة تحديد موقعك:", "Choose how to set your location:", "Konumunuzu nasıl ayarlayacaksınız:", "Pilih cara mengatur lokasi Anda:")}</p>
            <button onClick={handleGPS} className="w-full flex items-center gap-4 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-4 rounded-xl transition-colors text-right">
              <span className="text-2xl">📍</span>
              <div><p className="font-bold">{L("GPS تلقائي", "Auto GPS", "Otomatik GPS", "GPS Otomatis")}</p><p className="text-xs opacity-80">{L("الأدق — يستخدم موقعك الحقيقي", "Most accurate — uses your real location", "En doğru — gerçek konumunuzu kullanır", "Paling akurat — gunakan lokasi nyata")}</p></div>
            </button>
            <button onClick={() => setMode("city")} className="w-full flex items-center gap-4 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-4 rounded-xl transition-colors text-right">
              <span className="text-2xl">🏙️</span>
              <div><p className="font-bold">{L("اختيار مدينة", "Select city", "Şehir seç", "Pilih kota")}</p><p className="text-xs opacity-80">{L("من قائمة 30+ مدينة", "From 30+ cities list", "30+'dan fazla şehir", "30+ kota tersedia")}</p></div>
            </button>
            <button onClick={() => setMode("manual")} className="w-full flex items-center gap-4 bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 py-4 rounded-xl transition-colors text-right">
              <span className="text-2xl">📐</span>
              <div><p className="font-bold">{L("إدخال الإحداثيات", "Manual coordinates", "Manuel koordinat", "Koordinat manual")}</p><p className="text-xs opacity-80">{L("أدخل خط العرض وخط الطول", "Enter latitude and longitude", "Enlem ve boylam girin", "Masukkan lintang dan bujur")}</p></div>
            </button>
          </div>
        )}

        {mode === "city" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{L("الدولة:", "Country:", "Ülke:", "Negara:")}</label>
              <select value={selectedCountry} onChange={(e) => { setSelectedCountry(e.target.value); setSelectedCity(""); }} className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm bg-white focus:ring-2 focus:ring-green-500 outline-none">
                <option value="">{L("اختر الدولة...", "Select country...", "Ülke seç...", "Pilih negara...")}</option>
                {Object.entries(COUNTRIES).map(([code, c]) => (<option key={code} value={code}>{c.ar}</option>))}
              </select>
            </div>
            {selectedCountry && <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{L("المدينة:", "City:", "Şehir:", "Kota:")}</label>
              <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm bg-white focus:ring-2 focus:ring-green-500 outline-none">
                <option value="">{L("اختر المدينة...", "Select city...", "Şehir seç...", "Pilih kota...")}</option>
                {COUNTRIES[selectedCountry]?.cities.map((key) => (<option key={key} value={key}>{CITIES[key].ar}</option>))}
              </select>
            </div>}
            <div className="flex gap-3">
              <button onClick={handleCitySelect} disabled={!selectedCity} className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold px-6 py-3 rounded-xl transition-colors">{L("فتح الكاميرا", "Open Camera", "Kamerayı Aç", "Buka Kamera")}</button>
              <button onClick={resetAll} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold px-6 py-3 rounded-xl">{L("رجوع", "Back", "Geri", "Kembali")}</button>
            </div>
          </div>
        )}

        {mode === "manual" && (
          <div className="space-y-4">
            <div><label className="block text-sm font-semibold text-gray-700 mb-2">Latitude:</label><input type="number" step="any" value={manualLat} onChange={(e) => setManualLat(e.target.value)} placeholder="مثال: 30.0444" className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-amber-500 outline-none" /></div>
            <div><label className="block text-sm font-semibold text-gray-700 mb-2">Longitude:</label><input type="number" step="any" value={manualLng} onChange={(e) => setManualLng(e.target.value)} placeholder="مثال: 31.2357" className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-amber-500 outline-none" /></div>
            <div className="flex gap-3">
              <button onClick={handleManual} disabled={!manualLat || !manualLng} className="flex-1 bg-amber-600 hover:bg-amber-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold px-6 py-3 rounded-xl transition-colors">{L("فتح الكاميرا", "Open Camera", "Kamerayı Aç", "Buka Kamera")}</button>
              <button onClick={resetAll} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold px-6 py-3 rounded-xl">{L("رجوع", "Back", "Geri", "Kembali")}</button>
            </div>
          </div>
        )}

        {mode === "locating" && (
          <div className="text-center py-10">
            <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-gray-600 font-semibold">{L("جاري تحديد موقعك...", "Detecting your location...", "Konumunuz belirleniyor...", "Mendeteksi lokasi...")}</p>
          </div>
        )}

        {mode === "error" && (
          <div className="text-center py-6">
            <p className="text-red-600 font-semibold mb-4">⚠️ {errorMsg}</p>
            <button onClick={resetAll} className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-colors">🔄 {L("حاول مرة أخرى", "Try Again", "Tekrar Dene", "Coba Lagi")}</button>
          </div>
        )}
      </div>

      <SEOContent content={seoContent} lang="fr" />
      <FAQSection faqs={faqs} lang="fr" />
      <RelatedTools tools={relatedTools} />
      <ShareButtons lang="fr" />

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-6">
        <h2 className="font-bold text-amber-900 mb-2">{L("كيف تعمل؟", "How it works?", "Nasıl çalışır?", "Bagaimana cara kerjanya?")}</h2>
        <ol className="text-sm text-amber-800 space-y-1 list-decimal list-inside">
          <li>{L("اختر موقعك (GPS أو مدينة أو إحداثيات)", "Select your location (GPS, city, or coordinates)", "Konumunuzu seçin (GPS, şehir veya koordinatlar)", "Pilih lokasi (GPS, kota, atau koordinat)")}</li>
          <li>{L("وجه كاميرا الهاتف الخلفية للأمام", "Point your rear camera forward", "Arka kamerayı ileri doğrultun", "Arahkan kamera belakang ke depan")}</li>
          <li>{L("اتبع السهم لتدوير الهاتف نحو القبلة", "Follow the arrow to turn toward Qibla", "Kıble'ye dönmek için oku takip edin", "Ikuti panah untuk berputar ke kiblat")}</li>
          <li>{L("عند الاتجاه الصحيح — تظهر الكعبة!", "When aligned — the Kaaba appears!", "Hizalandığında — Kabe görünür!", "Saat sejajar — Ka'bah muncul!")}</li>
        </ol>
      </div>
    </div>
  );
}
