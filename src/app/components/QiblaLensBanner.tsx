"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Tool pages that carry their own partner banner instead of the Qibla Lens ad.
const QIBLA_BANNER_HIDDEN_PATHS = new Set([
  "/tools/egyptian-audio-stickers",
]);

const BANNER_CSS = `
  .ql-banner-wrap {
    --ql-navy-deep: #0b1222;
    --ql-navy-mid: #142038;
    --ql-navy-soft: #1b2a47;
    --ql-gold-bright: #f2d27a;
    --ql-gold: #e0b85c;
    --ql-gold-deep: #b88c38;
    --ql-ivory: #f9f5ec;
    font-family: var(--font-arabic), 'Cairo', system-ui, -apple-system, sans-serif;
    direction: rtl;
    width: 100%;
    max-width: 970px;
    margin: 22px auto;
    box-sizing: border-box;
  }

  .ql-banner {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 22px;
    padding: 18px 26px;
    background:
      radial-gradient(ellipse 55% 120% at 88% 50%, rgba(242, 210, 122, 0.14), transparent 65%),
      radial-gradient(ellipse 40% 90% at 14% 50%, rgba(224, 184, 92, 0.08), transparent 70%),
      linear-gradient(125deg, var(--ql-navy-deep) 0%, var(--ql-navy-mid) 55%, var(--ql-navy-soft) 100%);
    border: 1px solid rgba(242, 210, 122, 0.34);
    border-radius: 16px;
    color: var(--ql-ivory);
    overflow: hidden;
    isolation: isolate;
    box-shadow: 0 14px 36px rgba(9, 15, 29, 0.34), inset 0 1px 0 rgba(242, 210, 122, 0.28);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease, box-shadow 0.35s ease;
  }

  .ql-banner:hover {
    transform: translateY(-3px);
    border-color: rgba(242, 210, 122, 0.72);
    box-shadow: 0 20px 44px rgba(9, 15, 29, 0.44), 0 0 28px rgba(224, 184, 92, 0.14), inset 0 1px 0 rgba(242, 210, 122, 0.48);
  }

  .ql-banner::before {
    content: "";
    position: absolute;
    top: 0;
    right: 12%;
    left: 12%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(242, 210, 122, 0.85), transparent);
    opacity: 0.7;
    animation: qlLineGlow 5s ease-in-out infinite;
    pointer-events: none;
  }

  .ql-bg-motion {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    overflow: hidden;
  }

  .ql-mandala {
    position: absolute;
    right: -46px;
    top: 50%;
    width: 220px;
    height: 220px;
    margin-top: -110px;
    opacity: 0.14;
    animation: qlSlowSpin 56s linear infinite;
    transform-origin: center;
  }

  .ql-mandala-left {
    position: absolute;
    left: -60px;
    top: 50%;
    width: 170px;
    height: 170px;
    margin-top: -85px;
    opacity: 0.07;
    animation: qlSlowSpinReverse 70s linear infinite;
    transform-origin: center;
  }

  .ql-noor-orb {
    position: absolute;
    right: 40px;
    top: -30px;
    width: 240px;
    height: 180px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(242, 210, 122, 0.22) 0%, rgba(242, 210, 122, 0) 70%);
    filter: blur(10px);
    animation: qlAuraBreathe 7s ease-in-out infinite alternate;
  }

  .ql-mote {
    position: absolute;
    bottom: -8px;
    border-radius: 50%;
    background: radial-gradient(circle, #fff6d6 0%, #e0b85c 55%, transparent 100%);
    opacity: 0;
    animation: qlFloatNoor var(--d, 8s) ease-in-out var(--delay, 0s) infinite;
  }

  .ql-mote.m1 { right: 16%; width: 4px; height: 4px; --d: 7.5s; --delay: 0s; }
  .ql-mote.m2 { right: 34%; width: 3px; height: 3px; --d: 9.2s; --delay: 1.8s; }
  .ql-mote.m3 { right: 54%; width: 5px; height: 5px; --d: 8.4s; --delay: 3.1s; }
  .ql-mote.m4 { right: 71%; width: 3px; height: 3px; --d: 10s;  --delay: 0.9s; }
  .ql-mote.m5 { right: 84%; width: 4px; height: 4px; --d: 7.8s; --delay: 4.2s; }

  .ql-brand, .ql-content, .ql-cta {
    position: relative;
    z-index: 2;
  }

  .ql-brand {
    display: flex;
    align-items: center;
    gap: 15px;
    flex-shrink: 0;
  }

  .ql-icon-shell {
    position: relative;
    width: 66px;
    height: 66px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .ql-icon-ring {
    position: absolute;
    inset: -4px;
    border-radius: 18px;
    border: 1px solid rgba(242, 210, 122, 0.55);
    opacity: 0;
    animation: qlCompassPulse 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    pointer-events: none;
  }

  .ql-icon-ring.r2 {
    animation-delay: 1.9s;
  }

  .ql-icon {
    width: 64px;
    height: 64px;
    border-radius: 15px;
    object-fit: cover;
    border: 1.5px solid rgba(242, 210, 122, 0.5);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45), 0 0 18px rgba(242, 210, 122, 0.2);
    background-color: var(--ql-navy-deep);
    animation: qlIconFloat 5.5s ease-in-out infinite;
    display: block;
  }

  .ql-app-name {
    font-size: 17px;
    font-weight: 800;
    color: var(--ql-ivory);
    line-height: 1.25;
  }

  .ql-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    margin-top: 5px;
    font-size: 11px;
    font-weight: 700;
    color: var(--ql-gold-bright);
    background: rgba(242, 210, 122, 0.11);
    border: 1px solid rgba(242, 210, 122, 0.32);
    padding: 2px 9px;
    border-radius: 99px;
  }

  .ql-badge-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--ql-gold-bright);
    box-shadow: 0 0 8px var(--ql-gold-bright);
    animation: qlDotPulse 2.4s ease-in-out infinite;
  }

  .ql-content {
    flex: 1;
    min-width: 0;
  }

  .ql-title {
    margin: 0 0 7px;
    font-size: 18.5px;
    font-weight: 800;
    color: var(--ql-ivory);
    line-height: 1.4;
  }

  .ql-features {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 10px;
    font-size: 13px;
    font-weight: 600;
    color: var(--ql-gold-bright);
  }

  .ql-dot { opacity: 0.45; }

  .ql-cta {
    position: static;
    display: inline-flex;
    flex-shrink: 0;
    text-decoration: none;
  }

  .ql-cta-face {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    padding: 12px 22px;
    background: linear-gradient(135deg, var(--ql-gold-bright) 0%, var(--ql-gold) 52%, var(--ql-gold-deep) 100%);
    color: #0b1222;
    font-size: 14.5px;
    font-weight: 800;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 6px 20px rgba(224, 184, 92, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.5);
    transition: filter 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
    white-space: nowrap;
    text-align: right;
  }

  .ql-cta-face::before {
    content: "";
    position: absolute;
    top: -20%;
    bottom: -20%;
    width: 48%;
    left: -65%;
    background: linear-gradient(105deg, transparent 10%, rgba(255, 255, 255, 0.58) 50%, transparent 90%);
    transform: skewX(-20deg);
    animation: qlCtaSheen 4.6s ease-in-out infinite;
    pointer-events: none;
  }

  .ql-banner:hover .ql-cta-face {
    filter: brightness(1.06);
    transform: scale(1.03);
  }

  .ql-play-icon {
    width: 19px;
    height: 19px;
    fill: currentColor;
    flex-shrink: 0;
  }

  .ql-cta-sub {
    display: block;
    font-size: 10.5px;
    font-weight: 700;
    opacity: 0.82;
    line-height: 1.15;
  }

  .ql-stretched-link::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 3;
  }

  @keyframes qlSlowSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes qlSlowSpinReverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
  @keyframes qlAuraBreathe { 0% { opacity: 0.45; transform: scale(0.95); } 100% { opacity: 0.95; transform: scale(1.12) translate(-12px, 6px); } }
  @keyframes qlFloatNoor { 0% { transform: translateY(0) scale(0.7); opacity: 0; } 20% { opacity: 0.75; } 80% { opacity: 0.45; } 100% { transform: translateY(-115px) scale(1.25); opacity: 0; } }
  @keyframes qlCompassPulse { 0% { transform: scale(0.96); opacity: 0.65; } 70%, 100% { transform: scale(1.22); opacity: 0; } }
  @keyframes qlIconFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
  @keyframes qlCtaSheen { 0%, 62% { left: -65%; } 100% { left: 135%; } }
  @keyframes qlLineGlow { 0%, 100% { opacity: 0.35; } 50% { opacity: 0.95; } }
  @keyframes qlDotPulse { 0%, 100% { opacity: 0.55; transform: scale(0.9); } 50% { opacity: 1; transform: scale(1.2); } }

  @media (prefers-reduced-motion: reduce) {
    .ql-mandala, .ql-mandala-left, .ql-noor-orb, .ql-mote,
    .ql-icon-ring, .ql-icon, .ql-cta-face::before, .ql-banner::before, .ql-badge-dot {
      animation: none !important;
    }
  }

  @media (max-width: 768px) {
    .ql-banner {
      flex-direction: column;
      align-items: stretch;
      text-align: center;
      padding: 18px 16px;
      gap: 14px;
    }
    .ql-brand { justify-content: center; }
    .ql-title { font-size: 16.5px; }
    .ql-features { justify-content: center; font-size: 12.5px; }
    .ql-cta { width: 100%; }
    .ql-cta-face { justify-content: center; text-align: center; }
  }
`;

const BANNER_HTML = `
<aside id="qibla-lens-banner" class="ql-banner-wrap" aria-label="إعلان تطبيق عدسة القبلة" itemscope itemtype="https://schema.org/MobileApplication">
  <meta itemprop="operatingSystem" content="Android" />
  <meta itemprop="applicationCategory" content="LifestyleApplication" />
  <span itemprop="offers" itemscope itemtype="https://schema.org/Offer">
    <meta itemprop="price" content="0" />
    <meta itemprop="priceCurrency" content="USD" />
  </span>

  <div class="ql-banner">
    <div class="ql-bg-motion" aria-hidden="true">
      <div class="ql-noor-orb"></div>
      <svg class="ql-mandala" viewBox="0 0 200 200" fill="none">
        <g stroke="#f2d27a" stroke-width="0.9">
          <circle cx="100" cy="100" r="88" stroke-dasharray="3 5"/>
          <circle cx="100" cy="100" r="68"/>
          <circle cx="100" cy="100" r="46" stroke-dasharray="2 4"/>
          <rect x="44" y="44" width="112" height="112"/>
          <rect x="44" y="44" width="112" height="112" transform="rotate(45 100 100)"/>
          <polygon points="100,12 114,86 188,100 114,114 100,188 86,114 12,100 86,86" opacity="0.65"/>
        </g>
      </svg>
      <svg class="ql-mandala-left" viewBox="0 0 200 200" fill="none">
        <g stroke="#f2d27a" stroke-width="0.8">
          <circle cx="100" cy="100" r="78" stroke-dasharray="2 6"/>
          <rect x="52" y="52" width="96" height="96"/>
          <rect x="52" y="52" width="96" height="96" transform="rotate(45 100 100)"/>
        </g>
      </svg>
      <span class="ql-mote m1"></span>
      <span class="ql-mote m2"></span>
      <span class="ql-mote m3"></span>
      <span class="ql-mote m4"></span>
      <span class="ql-mote m5"></span>
    </div>

    <div class="ql-brand">
      <div class="ql-icon-shell">
        <span class="ql-icon-ring" aria-hidden="true"></span>
        <span class="ql-icon-ring r2" aria-hidden="true"></span>
        <img src="/images/blog/qibla-lens/icon.webp"
             alt="أيقونة تطبيق عدسة القبلة لتحديد اتجاه القبلة بالكاميرا ومواقيت الصلاة"
             class="ql-icon"
             width="64"
             height="64"
             loading="eager"
             decoding="async"
             itemprop="image" />
      </div>
      <div>
        <div class="ql-app-name" itemprop="name">عدسة القبلة</div>
        <span class="ql-badge">
          <span class="ql-badge-dot" aria-hidden="true"></span>
          <span>مجاني 100% • أندرويد</span>
        </span>
      </div>
    </div>

    <div class="ql-content">
      <p class="ql-title" itemprop="description">تحديد اتجاه القبلة بالكاميرا، مواقيت الصلاة، والقرآن في تطبيق واحد</p>
      <div class="ql-features">
        <span>بدون إعلانات</span>
        <span class="ql-dot">•</span>
        <span>يعمل بدون إنترنت</span>
        <span class="ql-dot">•</span>
        <span>بدون تسجيل</span>
      </div>
    </div>

    <a href="https://play.google.com/store/apps/details?id=com.sacredpath.qiblalens&hl=ar"
       target="_blank"
       rel="noopener"
       class="ql-cta ql-stretched-link"
       itemprop="installUrl"
       title="تحميل تطبيق عدسة القبلة لتحديد القبلة بالكاميرا ومواقيت الصلاة من Google Play">
      <span class="ql-cta-face">
        <svg class="ql-play-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5M16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12M20.16 10.81C20.5 11.08 20.75 11.5 20.75 12C20.75 12.5 20.53 12.9 20.18 13.18L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81M6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z"/>
        </svg>
        <span>
          تحميل التطبيق
          <span class="ql-cta-sub">مجاناً من Google Play</span>
        </span>
      </span>
    </a>
  </div>
</aside>
`;

export default function QiblaLensBanner() {
  const pathname = usePathname();

  useIsomorphicLayoutEffect(() => {
    if (
      !/^\/tools\/[^/]+\/?$/.test(pathname) ||
      QIBLA_BANNER_HIDDEN_PATHS.has(pathname.replace(/\/+$/, ""))
    ) {
      document.getElementById("qibla-lens-banner")?.remove();
      return;
    }

    let banner = document.getElementById("qibla-lens-banner") as HTMLElement | null;

    if (!banner) {
      const host = document.createElement("div");
      host.innerHTML = BANNER_HTML;
      banner = host.firstElementChild as HTMLElement | null;
      if (!banner) return;
      banner.style.display = "none";
      document.body.appendChild(banner);
    }

    const h1 = document.querySelector("main h1") || document.querySelector("h1");
    if (!h1) return;

    let target: Element = h1.closest("header") || h1;
    if (!h1.closest("header")) {
      const next = h1.nextElementSibling;
      if (next && next.tagName === "P" && (next.textContent?.trim().length ?? 0) > 20) {
        target = next;
      }
    }
    if (!target.parentNode) return;

    target.parentNode.insertBefore(banner, target.nextSibling);
    banner.style.display = "block";
  }, [pathname]);

  useEffect(() => {
    return () => {
      document.getElementById("qibla-lens-banner")?.remove();
    };
  }, []);

  return <style dangerouslySetInnerHTML={{ __html: BANNER_CSS }} />;
}
