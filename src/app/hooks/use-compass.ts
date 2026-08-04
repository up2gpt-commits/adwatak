"use client";
/**
 * useCompass — bussole hook optimized: refs for loop, throttled React state for UI
 * Key audit fix: NO setState inside the sensor callback loop
 */

import { useRef, useEffect, useState, useCallback } from "react";
import { clamp, computeConfidence, angleDiff } from "@/app/lib/qibla-camera/math";
import { COMPASS_WINDOW, CALIBRATE_JITTER, CONFIDENCE_THROTTLE_MS } from "@/app/lib/qibla-camera/constants";

export interface CompassState {
  heading: number;
  isAbsolute: boolean;
  calibrating: boolean;
  confidence: number;
  needsPermission: boolean;
  hasSensor: boolean;
}

export function useCompass(
  declination: number,
  opts?: {
    onReading?: (r: {
      heading: number;
      isAbsolute: boolean;
      confidence: number;
      calibrating: boolean;
    }) => void;
    throttleMs?: number;
  }
) {
  const declRef = useRef(declination);
  useEffect(() => {
    declRef.current = declination;
  }, [declination]);

  const screenAngleRef = useRef(0);
  const readingsRef = useRef<number[]>([]);
  const everFired = useRef(false);
  const lastReactUpdate = useRef(0);

  const [s, setS] = useState<CompassState>({
    heading: -1,
    isAbsolute: false,
    calibrating: false,
    confidence: 0.5,
    needsPermission: false,
    hasSensor: true,
  });

  // Screen orientation tracking
  useEffect(() => {
    const update = () => {
      const so = (screen as any).orientation;
      const ang = so?.angle ?? (window as any).orientation ?? 0;
      screenAngleRef.current = typeof ang === "number" ? ang : 0;
    };
    update();
    window.addEventListener("orientationchange", update);
    const so = (screen as any).orientation;
    so?.addEventListener?.("change", update);
    return () => {
      window.removeEventListener("orientationchange", update);
      so?.removeEventListener?.("change", update);
    };
  }, []);

  // iOS permission detection
  useEffect(() => {
    const ev = (window as any).DeviceOrientationEvent;
    if (ev && typeof ev.requestPermission === "function") {
      setS((prev) => ({ ...prev, needsPermission: true }));
    }
  }, []);

  const requestIOSPermission = useCallback(async () => {
    try {
      const ev = (window as any).DeviceOrientationEvent;
      const res = await ev.requestPermission();
      setS((p) => ({ ...p, needsPermission: false }));
      if (res !== "granted") setS((p) => ({ ...p, hasSensor: false }));
    } catch {
      setS((p) => ({ ...p, needsPermission: false, hasSensor: false }));
    }
  }, []);

  // Main compass logic — refs for loop, throttled React state
  useEffect(() => {
    if (s.needsPermission) return;

    const timeout = setTimeout(() => {
      if (!everFired.current) setS((p) => ({ ...p, hasSensor: false }));
    }, 4000);

    const toTrue = (h: number) => (h + screenAngleRef.current + 360) % 360;

    const pushReading = (raw: number, abs: boolean, acc?: number) => {
      if (isNaN(raw)) return;
      const corrected = abs ? raw : (raw + declRef.current + 360) % 360;
      const heading = toTrue(corrected);
      everFired.current = true;

      const arr = readingsRef.current;
      arr.push(heading);
      if (arr.length > COMPASS_WINDOW) arr.shift();

      const conf = arr.length >= 8 ? computeConfidence(arr, acc) : 0.5;
      const avgJ = calcAvgJitter(arr);
      const noisy = avgJ > CALIBRATE_JITTER;

      opts?.onReading?.({ heading, isAbsolute: abs, confidence: conf, calibrating: noisy });

      // Throttled React update for UI only
      const now = performance.now();
      const throttle = opts?.throttleMs ?? CONFIDENCE_THROTTLE_MS;
      if (now - lastReactUpdate.current > throttle) {
        lastReactUpdate.current = now;
        setS({
          heading,
          isAbsolute: abs,
          calibrating: noisy,
          confidence: conf,
          needsPermission: false,
          hasSensor: true,
        });
      }
    };

    let usingAbsolute = false;
    let fbReg = false;

    // iOS webkitCompassHeading first
    const ios = (e: any) => {
      const h = e.webkitCompassHeading;
      if (typeof h !== "number") return;
      usingAbsolute = true;
      const acc = e.webkitCompassAccuracy;
      pushReading(h, true, typeof acc === "number" ? acc : undefined);
    };

    // deviceorientationabsolute
    const abs = (e: DeviceOrientationEvent) => {
      if (usingAbsolute) return;
      if ((e as any).absolute && e.alpha != null) {
        usingAbsolute = true;
        pushReading((360 - e.alpha) % 360, true);
      }
    };

    // Fallback: deviceorientation (non-absolute)
    const fb = (e: DeviceOrientationEvent) => {
      if (usingAbsolute || e.alpha == null) return;
      pushReading((360 - e.alpha) % 360, false);
    };

    window.addEventListener("deviceorientation", ios);
    window.addEventListener("deviceorientationabsolute" as any, abs);

    const fbTimer = setTimeout(() => {
      if (!usingAbsolute && !fbReg) {
        window.addEventListener("deviceorientation", fb);
        fbReg = true;
      }
    }, 1500);

    return () => {
      clearTimeout(timeout);
      clearTimeout(fbTimer);
      window.removeEventListener("deviceorientation", ios);
      window.removeEventListener("deviceorientationabsolute" as any, abs);
      if (fbReg) window.removeEventListener("deviceorientation", fb);
    };
  }, [s.needsPermission, opts?.onReading, opts?.throttleMs]);

  return [s, { requestIOSPermission }] as const;
}

function calcAvgJitter(arr: number[]): number {
  if (arr.length < 2) return 100;
  let sum = 0;
  for (let i = 1; i < arr.length; i++)
    sum += Math.abs(angleDiff(arr[i], arr[i - 1]));
  return sum / (arr.length - 1);
}
