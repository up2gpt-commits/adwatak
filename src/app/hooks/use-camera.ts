"use client";
/**
 * useCamera — manages camera/stream lifecycle with error classification
 */

import { useRef, useState, useCallback, useEffect } from "react";

export type CamErrorKind =
  | ""
  | "insecure"
  | "denied"
  | "notfound"
  | "inuse"
  | "other";

const ErrorMap: Record<CamErrorKind, string> = {
  "": "",
  insecure: "الكاميرا تحتاج اتصالاً آمناً (HTTPS).",
  denied: "تم رفض الوصول للكاميرا. اسمح بها من إعدادات الموقع.",
  notfound: "لم يتم العثور على كاميرا خلفية.",
  inuse: "الكاميرا مستخدمة من تطبيق آخر.",
  other: "تعذر تشغيل الكاميرا.",
};

function classify(err: any): CamErrorKind {
  const n = err?.name || "";
  if (n === "NotAllowedError" || n === "SecurityError") return "denied";
  if (n === "NotFoundError" || n === "OverconstrainedError") return "notfound";
  if (n === "NotReadableError" || n === "TrackStartError") return "inuse";
  return "other";
}

export function useCamera(
  videoRef: React.RefObject<HTMLVideoElement | null>
) {
  const streamRef = useRef<MediaStream | null>(null);
  const [state, setState] = useState<{
    ready: boolean;
    error: string;
    kind: CamErrorKind;
  }>({
    ready: false,
    error: "",
    kind: "",
  });

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    const v = videoRef.current;
    if (v) {
      try {
        v.pause();
        v.srcObject = null;
      } catch {
        /* ok */
      }
    }
    setState((s) => ({ ...s, ready: false }));
  }, [videoRef]);

  const start = useCallback(async () => {
    setState({ ready: false, error: "", kind: "" });
    if (typeof window !== "undefined" && !window.isSecureContext) {
      setState({
        ready: false,
        error: ErrorMap.insecure,
        kind: "insecure",
      });
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setState({
        ready: false,
        error: ErrorMap.notfound,
        kind: "notfound",
      });
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      });
      streamRef.current = stream;
      const v = videoRef.current;
      if (!v) return;
      v.srcObject = stream;
      await v.play();
      setState({ ready: true, error: "", kind: "" });
    } catch (err: any) {
      const kind = classify(err);
      setState({ ready: false, error: ErrorMap[kind], kind });
    }
  }, [videoRef]);

  useEffect(() => stop, [stop]);

  return [state, start, stop] as const;
}
