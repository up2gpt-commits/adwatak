"use client";

import { useEffect } from "react";

/**
 * Third-party ad iframes are injected without a title. Give them an accessible
 * name so screen readers and Lighthouse can identify the frame.
 */
export default function IframeTitleFix() {
  useEffect(() => {
    const labelFrames = () => {
      document.querySelectorAll("iframe").forEach((frame) => {
        if (!frame.title) frame.title = "Advertisement";
      });
    };

    labelFrames();
    const observer = new MutationObserver(labelFrames);
    // Ad scripts may append their iframe to <html> rather than <body>.
    observer.observe(document.documentElement, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
