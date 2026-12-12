export default function QablPromoCard() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
  .qabl-promo-card {
    --q-bg: #0f172a;
    --q-surface: #1e293b;
    --q-accent: #10b981;
    --q-accent-2: #38bdf8;
    --q-text: #f8fafc;
    --q-muted: #94a3b8;

    position: relative;
    direction: rtl;
    font-family: var(--font-arabic), 'Cairo', system-ui, -apple-system, sans-serif;
    background: linear-gradient(135deg, var(--q-bg) 0%, #131f38 100%);
    border-radius: 20px;
    padding: 22px 24px;
    margin: 24px auto;
    max-width: 720px;
    overflow: hidden;
    border: 1px solid rgba(56, 189, 248, 0.22);
    box-shadow: 0 14px 35px -12px rgba(2, 6, 23, 0.55);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    isolation: isolate;
  }

  /* إضاءة خلفية متحركة (Ambient Motion) */
  .qabl-promo-card::before {
    content: "";
    position: absolute;
    width: 240px;
    height: 240px;
    top: -90px;
    left: -60px;
    background: radial-gradient(circle, rgba(16, 185, 129, 0.28) 0%, transparent 70%);
    z-index: -1;
    animation: qabl-orb-float 7s ease-in-out infinite alternate;
  }

  .qabl-promo-card::after {
    content: "";
    position: absolute;
    width: 220px;
    height: 220px;
    bottom: -100px;
    right: -50px;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, transparent 70%);
    z-index: -1;
    animation: qabl-orb-float 9s ease-in-out infinite alternate-reverse;
  }

  /* جزء الموشن جرافيك (SVG) */
  .qabl-motion-box {
    flex-shrink: 0;
    width: 78px;
    height: 78px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.09);
    display: grid;
    place-items: center;
    position: relative;
  }

  .qabl-svg {
    width: 56px;
    height: 56px;
    overflow: visible;
  }

  /* حركة البطاقات داخل الـ SVG */
  .q-card-back {
    transform-origin: center;
    animation: qabl-tilt-back 3.8s ease-in-out infinite;
  }
  .q-card-front {
    transform-origin: center;
    animation: qabl-float-front 3.8s ease-in-out infinite;
  }
  .q-check-ring {
    transform-origin: 42px 14px;
    animation: qabl-pulse-badge 2.4s ease-in-out infinite;
  }
  .q-bar-1 { animation: qabl-bar-grow 3.2s ease-in-out infinite; }
  .q-bar-2 { animation: qabl-bar-grow 3.2s ease-in-out 0.35s infinite; }

  /* المحتوى النصي */
  .qabl-content {
    flex: 1;
    min-width: 0;
  }

  .qabl-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11.5px;
    font-weight: 700;
    color: var(--q-accent);
    background: rgba(16, 185, 129, 0.12);
    border: 1px solid rgba(16, 185, 129, 0.28);
    padding: 3px 10px;
    border-radius: 999px;
    margin-bottom: 8px;
  }

  .qabl-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--q-accent);
    box-shadow: 0 0 8px var(--q-accent);
    animation: qabl-blink 1.6s infinite;
  }

  .qabl-title {
    margin: 0 0 6px;
    font-size: 17px;
    font-weight: 800;
    color: var(--q-text);
    line-height: 1.45;
  }

  .qabl-desc {
    margin: 0;
    font-size: 13.5px;
    font-weight: 600;
    color: var(--q-muted);
    line-height: 1.65;
  }

  /* رابط الـ dofollow على اسم البراند */
  .qabl-brand-link {
    color: #38bdf8;
    text-decoration: none;
    font-weight: 800;
    border-bottom: 1px dashed rgba(56, 189, 248, 0.55);
    transition: color 0.2s ease, border-color 0.2s ease;
  }

  .qabl-brand-link:hover {
    color: #7dd3fc;
    border-bottom-color: #7dd3fc;
  }

  /* زر الإجراء مع لمعة متحركة (Shimmer) */
  .qabl-cta {
    position: relative;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px 20px;
    border-radius: 12px;
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: #ffffff;
    font-size: 14px;
    font-weight: 800;
    text-decoration: none;
    overflow: hidden;
    box-shadow: 0 8px 20px -6px rgba(16, 185, 129, 0.55);
    transition: transform 0.22s ease, box-shadow 0.22s ease;
  }

  .qabl-cta::before {
    content: "";
    position: absolute;
    top: 0;
    left: -120%;
    width: 65%;
    height: 100%;
    background: linear-gradient(110deg, transparent, rgba(255, 255, 255, 0.35), transparent);
    animation: qabl-shimmer 3.2s infinite;
  }

  .qabl-cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 24px -6px rgba(16, 185, 129, 0.7);
  }

  .qabl-arrow {
    transition: transform 0.22s ease;
  }

  .qabl-cta:hover .qabl-arrow {
    transform: translateX(-4px);
  }

  /* Keyframes */
  @keyframes qabl-orb-float {
    0% { transform: translate(0, 0) scale(1); }
    100% { transform: translate(22px, 16px) scale(1.12); }
  }
  @keyframes qabl-float-front {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }
  @keyframes qabl-tilt-back {
    0%, 100% { transform: rotate(-6deg) translate(0, 0); }
    50% { transform: rotate(-10deg) translate(-2px, 2px); }
  }
  @keyframes qabl-pulse-badge {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.12); }
  }
  @keyframes qabl-bar-grow {
    0%, 100% { opacity: 0.65; }
    50% { opacity: 1; }
  }
  @keyframes qabl-shimmer {
    0% { left: -120%; }
    45%, 100% { left: 160%; }
  }
  @keyframes qabl-blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.35; }
  }

  /* استجابة الموبايل */
  @media (max-width: 640px) {
    .qabl-promo-card {
      flex-direction: column;
      text-align: center;
      padding: 20px 18px;
      gap: 14px;
    }
    .qabl-cta {
      width: 100%;
    }
  }

  /* احترام إعدادات تقليل الحركة */
  @media (prefers-reduced-motion: reduce) {
    .qabl-promo-card::before,
    .qabl-promo-card::after,
    .q-card-back,
    .q-card-front,
    .q-check-ring,
    .qabl-cta::before,
    .qabl-dot {
      animation: none !important;
    }
  }
`,
        }}
      />

      <aside className="qabl-promo-card" aria-label="ترشيح موقع قبل ما تشتري">
        {/* أيقونة موشن جرافيك لمقارنة المنتجات */}
        <div className="qabl-motion-box" aria-hidden="true">
          <svg
            className="qabl-svg"
            viewBox="0 0 56 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* بطاقة خلفية */}
            <rect
              className="q-card-back"
              x="8"
              y="14"
              width="28"
              height="34"
              rx="7"
              fill="#1e293b"
              stroke="#38bdf8"
              strokeWidth="1.6"
              strokeOpacity="0.7"
            />
            {/* بطاقة أمامية */}
            <g className="q-card-front">
              <rect
                x="16"
                y="10"
                width="30"
                height="36"
                rx="8"
                fill="#0f172a"
                stroke="#10b981"
                strokeWidth="1.8"
              />
              <rect
                className="q-bar-1"
                x="22"
                y="20"
                width="18"
                height="4"
                rx="2"
                fill="#38bdf8"
              />
              <rect
                className="q-bar-2"
                x="22"
                y="28"
                width="13"
                height="4"
                rx="2"
                fill="#94a3b8"
              />
              <rect x="22" y="36" width="9" height="4" rx="2" fill="#10b981" />
            </g>
            {/* علامة الصح المتحركة */}
            <g className="q-check-ring">
              <circle cx="42" cy="14" r="9" fill="#10b981" />
              <path
                d="M38.2 14.2L40.8 16.8L46 11.6"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>

        {/* النص + رابط الـ dofollow */}
        <div className="qabl-content">
          <span className="qabl-badge">
            <span className="qabl-dot" />
            دليل الشراء في مصر 2026
          </span>
          <h3 className="qabl-title">
            ناوي تشتري موبايل أو إكسسوار قريب؟ استنى لحظة!
          </h3>
          <p className="qabl-desc">
            قبل ما تدفع فلوسك وتندم، شوف مقارنات حقيقية للأسعار والعيوب في
            السوق المصري على{" "}
            <a
              className="qabl-brand-link"
              href="https://ablmatishtri.com/"
              target="_blank"
              rel="noopener"
            >
              موقع قبل ما تشتري
            </a>
            .
          </p>
        </div>

        {/* زر الدخول */}
        <a
          className="qabl-cta"
          href="https://ablmatishtri.com/"
          target="_blank"
          rel="noopener"
        >
          <span>شوف الترشيحات</span>
          <svg
            className="qabl-arrow"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </a>
      </aside>
    </>
  );
}
