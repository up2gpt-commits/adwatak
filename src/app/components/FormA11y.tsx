"use client";

import { useEffect } from "react";

function nearestLabel(el: HTMLElement): string {
  const parentLabel = el.parentElement?.querySelector("label");
  if (parentLabel?.textContent?.trim()) {
    return parentLabel.textContent.replace(/\s+/g, " ").trim();
  }
  let prev = el.previousElementSibling;
  while (prev) {
    if (prev.tagName === "LABEL" && prev.textContent?.trim()) {
      return prev.textContent.replace(/\s+/g, " ").trim();
    }
    prev = prev.previousElementSibling;
  }
  return "";
}

function applyLabels() {
  const controls = document.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
    "input, select, textarea"
  );
  const isArabic = document.documentElement.lang === "ar";
  controls.forEach((el) => {
    const type = (el.getAttribute("type") || "").toLowerCase();
    if (["hidden", "submit", "button", "reset", "image"].includes(type)) return;
    if (
      el.getAttribute("aria-label") ||
      el.getAttribute("aria-labelledby") ||
      el.getAttribute("title") ||
      el.getAttribute("placeholder")
    ) {
      return;
    }
    if (el.id) {
      const explicit = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
      if (explicit?.textContent?.trim()) return;
    }
    const wrapping = el.closest("label");
    if (wrapping?.textContent?.trim()) return;

    const label = nearestLabel(el);
    if (label) {
      el.setAttribute("aria-label", label.slice(0, 120));
    } else if (type === "file") {
      el.setAttribute("aria-label", isArabic ? "رفع ملف" : "Upload file");
    }
  });
}

/**
 * Last-resort accessible-name pass for legacy tool forms. New controls should
 * still get a proper <label for> / aria-label at the source; this keeps older
 * pages usable and prevents unlabeled controls from reaching screen readers.
 */
export default function FormA11y() {
  useEffect(() => {
    let scheduled = false;
    const schedule = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        applyLabels();
      });
    };
    applyLabels();
    schedule();
    const timers = [
      window.setTimeout(applyLabels, 250),
      window.setTimeout(applyLabels, 1000),
    ];
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);
  return null;
}
