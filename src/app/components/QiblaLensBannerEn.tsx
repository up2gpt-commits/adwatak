"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const BANNER_CSS_EN = `
  .ql-en-banner-wrap {
    --ql-navy-dark: #0d1628;
    --ql-navy-light: #182744;
    --ql-gold: #e6c164;
    --ql-gold-dark: #c99d3b;
    --ql-ivory: #f8f5ee;
    font-family: var(--font-english), 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    direction: ltr;
    width: 100%;
    max-width: 970px;
    margin: 20px auto;
    box-sizing: border-box;
  }

  .ql-en-banner {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 16px 24px;
    background: radial-gradient(circle at 15% 50%, rgba(230, 193, 100, 0.14), transparent 45%),
                linear-gradient(135deg, var(--ql-navy-dark) 0%, var(--ql-navy-light) 100%);
    border: 1px solid rgba(230, 193, 100, 0.45);
    border-radius: 14px;
    text-decoration: none;
    color: var(--ql-ivory);
    overflow: hidden;
    box-shadow: 0 10px 28px rgba(13, 22, 40, 0.28);
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .ql-en-banner:hover {
    transform: translateY(-2px);
    border-color: var(--ql-gold);
    box-shadow: 0 14px 34px rgba(13, 22, 40, 0.38);
  }

  .ql-en-brand {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
  }

  .ql-en-icon {
    width: 60px;
    height: 60px;
    border-radius: 14px;
    object-fit: cover;
    border: 1px solid rgba(230, 193, 100, 0.35);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
    background-color: var(--ql-navy-dark);
  }

  .ql-en-app-name {
    font-size: 16px;
    font-weight: 800;
    color: var(--ql-ivory);
    line-height: 1.3;
    letter-spacing: -0.01em;
  }

  .ql-en-badge {
    display: inline-block;
    margin-top: 4px;
    font-size: 11px;
    font-weight: 700;
    color: var(--ql-gold);
    background: rgba(230, 193, 100, 0.12);
    border: 1px solid rgba(230, 193, 100, 0.3);
    padding: 2px 8px;
    border-radius: 99px;
  }

  .ql-en-content {
    flex: 1;
    min-width: 0;
  }

  .ql-en-title {
    margin: 0 0 6px;
    font-size: 18px;
    font-weight: 800;
    color: var(--ql-ivory);
    line-height: 1.35;
    letter-spacing: -0.01em;
  }

  .ql-en-features {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 10px;
    font-size: 13px;
    font-weight: 600;
    color: var(--ql-gold);
  }

  .ql-en-dot {
    opacity: 0.55;
  }

  .ql-en-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    flex-shrink: 0;
    padding: 12px 22px;
    background: linear-gradient(135deg, var(--ql-gold) 0%, var(--ql-gold-dark) 100%);
    color: var(--ql-navy-dark);
    font-size: 14.5px;
    font-weight: 800;
    border-radius: 10px;
    box-shadow: 0 4px 16px rgba(230, 193, 100, 0.28);
    transition: filter 0.2s ease, transform 0.2s ease;
    white-space: nowrap;
  }

  .ql-en-banner:hover .ql-en-cta {
    filter: brightness(1.06);
    transform: scale(1.03);
  }

  .ql-en-play-icon {
    width: 17px;
    height: 17px;
    fill: currentColor;
  }

  @media (max-width: 768px) {
    .ql-en-banner {
      flex-direction: column;
      align-items: stretch;
      text-align: center;
      padding: 18px 16px;
      gap: 14px;
    }

    .ql-en-brand {
      justify-content: center;
    }

    .ql-en-title {
      font-size: 16.5px;
    }

    .ql-en-features {
      justify-content: center;
      font-size: 12.5px;
    }

    .ql-en-cta {
      width: 100%;
      box-sizing: border-box;
      padding: 13px 20px;
    }
  }
`;

const BANNER_HTML_EN = `
<div id="qibla-lens-banner-en" class="ql-en-banner-wrap" itemscope itemtype="https://schema.org/MobileApplication">
  <meta itemprop="operatingSystem" content="Android" />
  <meta itemprop="applicationCategory" content="LifestyleApplication" />
  <span itemprop="offers" itemscope itemtype="https://schema.org/Offer">
    <meta itemprop="price" content="0" />
    <meta itemprop="priceCurrency" content="USD" />
  </span>

  <a href="https://play.google.com/store/apps/details?id=com.sacredpath.qiblalens"
     target="_blank"
     rel="noopener noreferrer"
     class="ql-en-banner"
     itemprop="installUrl">

    <div class="ql-en-brand">
      <img src="/images/blog/qibla-lens/icon.webp"
           alt="Qibla Lens App Icon"
           class="ql-en-icon"
           width="60"
           height="60"
           loading="eager"
           decoding="async"
           itemprop="image" />
      <div>
        <div class="ql-en-app-name" itemprop="name">Qibla Lens</div>
        <span class="ql-en-badge">100% Free</span>
      </div>
    </div>

    <div class="ql-en-content">
      <p class="ql-en-title" itemprop="description">Camera Qibla, Prayer Times &amp; Quran — All in One App</p>
      <div class="ql-en-features">
        <span>No Ads</span>
        <span class="ql-en-dot">•</span>
        <span>Works Offline</span>
        <span class="ql-en-dot">•</span>
        <span>No Account Needed</span>
      </div>
    </div>

    <div class="ql-en-cta">
      <svg class="ql-en-play-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
      </svg>
      <span>Get it Free</span>
    </div>

  </a>
</div>
`;

export default function QiblaLensBannerEn() {
  const pathname = usePathname();

  useIsomorphicLayoutEffect(() => {
    if (!/^\/en\/tools\/[^/]+\/?$/.test(pathname)) {
      document.getElementById("qibla-lens-banner-en")?.remove();
      return;
    }

    let banner = document.getElementById("qibla-lens-banner-en") as HTMLElement | null;

    if (!banner) {
      const host = document.createElement("div");
      host.innerHTML = BANNER_HTML_EN;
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
      document.getElementById("qibla-lens-banner-en")?.remove();
    };
  }, []);

  return <style dangerouslySetInnerHTML={{ __html: BANNER_CSS_EN }} />;
}
