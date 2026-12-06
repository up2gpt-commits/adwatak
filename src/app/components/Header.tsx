"use client";
import { useState, useEffect } from "react";

interface HeaderProps {
  lang?: string;
}

// 🌍 Language config — just add a new entry for any future language
const LANGUAGES = [
  { code: "ar", label: "عربي", labelEn: "Arabic", home: "/", homeLabel: "الرئيسية" },
  { code: "en", label: "English", labelEn: "English", home: "/en", homeLabel: "Home" },
];

// Category labels per language (same category keys for all)
const CATEGORY_LABELS: Record<string, { key: string; label: string }[]> = {
  ar: [
    { key: "calculators", label: "حاسبات مالية" },
    { key: "converters", label: "محولات" },
    { key: "daily", label: "أدوات يومية" },
    { key: "dev", label: "تطوير ويب" },
    { key: "generators", label: "مولدات" },
    { key: "islamic", label: "أدوات إسلامية" },
    { key: "text", label: "أدوات نصية" },
  ],
  en: [
    { key: "calculators", label: "Calculators" },
    { key: "converters", label: "Converters" },
    { key: "daily", label: "Daily Tools" },
    { key: "dev", label: "Dev Tools" },
    { key: "generators", label: "Generators" },
    { key: "islamic", label: "Islamic Tools" },
    { key: "text", label: "Text Tools" },
  ],
  tr: [
    { key: "financial", label: "Finansal" },
    { key: "text", label: "Metin" },
    { key: "image", label: "Görsel" },
    { key: "pdf", label: "PDF" },
    { key: "converters", label: "Dönüştürücüler" },
    { key: "generators", label: "Oluşturucular" },
    { key: "dev", label: "Geliştirici" },
    { key: "islamic", label: "İslami" },
    { key: "daily", label: "Diğer" },
  ],
  id: [
    { key: "financial", label: "Keuangan" },
    { key: "text", label: "Teks" },
    { key: "image", label: "Gambar" },
    { key: "pdf", label: "PDF" },
    { key: "converters", label: "Konverter" },
    { key: "generators", label: "Generator" },
    { key: "dev", label: "Pengembang" },
    { key: "islamic", label: "Islami" },
    { key: "daily", label: "Lainnya" },
  ],
  fr: [
    { key: "financial", label: "Finance" },
    { key: "text", label: "Texte" },
    { key: "image", label: "Image" },
    { key: "pdf", label: "PDF" },
    { key: "converters", label: "Convertisseurs" },
    { key: "generators", label: "Générateurs" },
    { key: "dev", label: "Développement" },
    { key: "islamic", label: "Islamique" },
    { key: "daily", label: "Autres" },
  ],
};

// Nav links per language
const NAV_LINKS: Record<string, { href: string; label: string; icon: string; mobileIcon: string }[]> = {
  ar: [
    { href: "/", label: "الرئيسية", icon: "", mobileIcon: "🏠" },
    { href: "/blog", label: "المدونة", icon: "📝", mobileIcon: "📝" },
    { href: "/about", label: "عن الموقع", icon: "", mobileIcon: "ℹ️" },
    { href: "/privacy", label: "الخصوصية", icon: "", mobileIcon: "🔒" },
    { href: "mailto:contact@adwatak.cloud", label: "تواصل معنا", icon: "", mobileIcon: "📧" },
  ],
  en: [
    { href: "/en", label: "Home", icon: "", mobileIcon: "🏠" },
    { href: "/en/blog", label: "Blog", icon: "📝", mobileIcon: "📝" },
    { href: "/en/about", label: "About", icon: "", mobileIcon: "ℹ️" },
    { href: "/en/privacy", label: "Privacy", icon: "", mobileIcon: "🔒" },
    { href: "mailto:contact@adwatak.cloud", label: "Contact", icon: "", mobileIcon: "📧" },
  ],
  tr: [
    { href: "/tr", label: "Ana Sayfa", icon: "", mobileIcon: "🏠" },
    { href: "/tr/blog", label: "Blog", icon: "📝", mobileIcon: "📝" },
    { href: "/tr/about", label: "Hakkında", icon: "", mobileIcon: "ℹ️" },
    { href: "/tr/privacy", label: "Gizlilik", icon: "", mobileIcon: "🔒" },
    { href: "mailto:contact@adwatak.cloud", label: "İletişim", icon: "", mobileIcon: "📧" },
  ],
  id: [
    { href: "/id", label: "Beranda", icon: "", mobileIcon: "🏠" },
    { href: "/id/blog", label: "Blog", icon: "📝", mobileIcon: "📝" },
    { href: "/id/about", label: "Tentang", icon: "", mobileIcon: "ℹ️" },
    { href: "/id/privacy", label: "Privasi", icon: "", mobileIcon: "🔒" },
    { href: "mailto:contact@adwatak.cloud", label: "Kontak", icon: "", mobileIcon: "📧" },
  ],
  fr: [
    { href: "/fr", label: "Accueil", icon: "", mobileIcon: "🏠" },
    { href: "/fr/blog", label: "Blog", icon: "📝", mobileIcon: "📝" },
    { href: "/fr/about", label: "À propos", icon: "", mobileIcon: "ℹ️" },
    { href: "/fr/privacy", label: "Confidentialité", icon: "", mobileIcon: "🔒" },
    { href: "mailto:contact@adwatak.cloud", label: "Contact", icon: "", mobileIcon: "📧" },
  ],
};

// Dropdown labels per language
const DD_LABELS: Record<string, string> = {
  ar: "كل الأدوات",
  en: "All Tools",
  tr: "Tüm Araçlar",
  id: "Semua Alat",
  fr: "Tous les Outils",
};

const VIEW_ALL_LABELS: Record<string, string> = {
  ar: "عرض كل الأدوات",
  en: "View all tools",
  tr: "Tüm araçları gör",
  id: "Lihat semua alat",
  fr: "Voir tous les outils",
};

// Brand names
const BRAND_NAMES: Record<string, string> = {
  ar: "أدواتك",
  en: "Adwatak",
  tr: "Adwatak",
  id: "Adwatak",
  fr: "Adwatak",
};

// Clean category icons (outline style)
const CATEGORY_ICONS: Record<string, string> = {
  calculators: "🧮",
  converters: "🔄",
  daily: "🌟",
  dev: "💻",
  generators: "⚡",
  islamic: "🕌",
  text: "📝",
};

export default function Header({ lang = "ar" }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false); // categories dropdown
  const [langOpen, setLangOpen] = useState(false); // language selector
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Init theme on mount — only use saved preference, not system
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      setTheme("dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      setTheme("light");
    }
  }, []);

  // Close open menus when clicking outside. We intentionally do not open the
  // language/category menus on hover: hover + click toggling made a single
  // click close the menu the user was trying to use.
  useEffect(() => {
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (!target.closest(".lang-wrap") && !target.closest(".lang-mobile-wrap")) {
        setLangOpen(false);
      }
      if (!target.closest(".dd-desktop") && !target.closest(".dd-mobile-wrap")) {
        setDdOpen(false);
      }
      if (!target.closest(".hamburger") && !target.closest(".mobile-menu")) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  // Resolve language (fallback to 'en' for unknown codes)
  const activeLang = LANGUAGES.find(l => l.code === lang) || LANGUAGES[1];
  const isRtl = activeLang.code === "ar";

  const categories = CATEGORY_LABELS[activeLang.code] || CATEGORY_LABELS.en;
  const toolsIndex = activeLang.code === "ar" ? "/tools" : "/en/tools";
  const navLinks = NAV_LINKS[activeLang.code] || NAV_LINKS.en;
  const ddLabel = DD_LABELS[activeLang.code] || DD_LABELS.en;
  const viewAllLabel = VIEW_ALL_LABELS[activeLang.code] || VIEW_ALL_LABELS.en;
  const brandName = BRAND_NAMES[activeLang.code] || BRAND_NAMES.en;

  // Desktop nav: show first 3 links (home, blog, about)
  const desktopLinks = navLinks.slice(0, 3);

  const switchLang = (code: string) => {
    const target = LANGUAGES.find(l => l.code === code);
    if (!target) return;
    if (target.code === activeLang.code) return;

    // Try to preserve current page context
    // Arabic uses no prefix; other langs use /<code>/ prefix
    const currentPath = window.location.pathname;
    const langPrefixes = LANGUAGES.map(l => `/${l.code}`).filter(p => p !== "/");

    // Strip any existing lang prefix to get a "base" path
    let basePath = currentPath;
    for (const p of langPrefixes) {
      if (basePath === p || basePath.startsWith(p + "/")) {
        basePath = basePath.slice(p.length) || "/";
        break;
      }
    }

    // Build target URL
    let targetUrl: string;
    if (target.code === "ar") {
      targetUrl = basePath; // Arabic has no prefix
    } else {
      targetUrl = `${target.home.replace(/\/$/, "")}${basePath === "/" ? "" : basePath}`;
    }

    // Use SPA navigation if same path, hard nav otherwise
    if (targetUrl === currentPath) return;
    window.location.href = targetUrl;
  };

  return (
    <header className="site-header scroll-shadow-header">
      <div className="container">
        <div className="header-inner">
          {/* Logo — premium SVG mark */}
          <a href={activeLang.home} className="logo" aria-label={brandName}>
            <span className="logo-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            </span>
            <span className="logo-text">{brandName}</span>
          </a>

          {/* ===== DESKTOP ===== */}
          <nav className="nav nav-desktop">
            {desktopLinks.map((link, i) => (
              <a key={i} href={link.href}>
                {link.icon && <>{link.icon} </>}{link.label}
              </a>
            ))}

            {/* Categories dropdown */}
            <div className="dd-desktop">
              <button className="dd-btn" onClick={() => { setDdOpen(!ddOpen); setLangOpen(false); }}
                aria-label={ddLabel} aria-expanded={ddOpen} aria-haspopup="menu">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="7" height="7" x="3" y="3" rx="1.5" />
                  <rect width="7" height="7" x="14" y="3" rx="1.5" />
                  <rect width="7" height="7" x="14" y="14" rx="1.5" />
                  <rect width="7" height="7" x="3" y="14" rx="1.5" />
                </svg>
                {ddLabel}
                <span className="dd-arrow">▾</span>
              </button>
              {ddOpen && (
                <div className="dd-menu">
                  {categories.map((cat) => (
                    <a key={cat.key} href={`${toolsIndex}#${cat.key}`}
                      className="dd-item" onClick={() => setDdOpen(false)}>
                      <span style={{ fontSize: "1rem", flexShrink: 0 }}>{CATEGORY_ICONS[cat.key] || "•"}</span>
                      {cat.label}
                    </a>
                  ))}
                  <a href={toolsIndex} className="dd-item" onClick={() => setDdOpen(false)}
                    style={{ borderTop: "1px solid #e5e7eb", marginTop: 4, paddingTop: 8, fontWeight: 700 }}>
                    <span style={{ fontSize: "1rem", flexShrink: 0 }}>🗂️</span>
                    {viewAllLabel}
                  </a>
                </div>
              )}
            </div>

            {/* ===== LANGUAGE SELECTOR (DESKTOP) ===== */}
            <div className="lang-wrap">
              <button className="lang-btn"
                onClick={() => { setLangOpen(!langOpen); setDdOpen(false); }}
                title="Switch language" aria-expanded={langOpen} aria-haspopup="menu">
                <span className="lang-globe" aria-hidden="true">🌐</span> <span className="lang-label-desktop">{activeLang.label}</span>
                <span className="dd-arrow" aria-hidden="true">▾</span>
              </button>
              {langOpen && (
                <div className="lang-menu">
                  {LANGUAGES.map((l) => (
                    <button key={l.code}
                      className={`lang-item ${l.code === activeLang.code ? "active" : ""}`}
                      onClick={() => { setLangOpen(false); switchLang(l.code); }}>
                      <span className="lang-item-label">{l.label}</span>
                      <span className="lang-item-sublabel">{l.labelEn}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ===== THEME TOGGLE (DESKTOP) ===== */}
            <button className="theme-toggle" onClick={toggleTheme}
              aria-label={theme === "light" ? "Dark mode" : "Light mode"}
              title={theme === "light" ? "الوضع الليلي" : "الوضع النهاري"}>
              <span className="theme-toggle-icon">{theme === "light" ? "🌙" : "☀️"}</span>
            </button>
          </nav>

          {/* ===== MOBILE HEADER ===== */}
          <div className="mobile-header-actions">
            {/* Language Dropdown (Mobile) */}
            <div className="lang-mobile-wrap">
              <button className="lang-btn-mobile"
                onClick={() => { setLangOpen(!langOpen); setDdOpen(false); }}
                title="Switch language" aria-expanded={langOpen} aria-haspopup="menu">
                {activeLang.code.toUpperCase()}
                <span className="dd-arrow" aria-hidden="true">{langOpen ? "▴" : "▾"}</span>
              </button>
              {langOpen && (
                <div className="lang-menu-mobile">
                  {LANGUAGES.map((l) => (
                    <button key={l.code}
                      className={`lang-item ${l.code === activeLang.code ? "active" : ""}`}
                      onClick={() => { setLangOpen(false); switchLang(l.code); }}>
                      <span className="lang-item-label">{l.label}</span>
                      <span className="lang-item-sublabel">{l.labelEn}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Categories dropdown (Mobile) */}
            <div className="dd-mobile-wrap">
              <button className="dd-btn-mobile" onClick={() => { setDdOpen(!ddOpen); setLangOpen(false); }}
                aria-label={ddLabel} aria-expanded={ddOpen} aria-haspopup="menu"
                title={ddLabel}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="7" height="7" x="3" y="3" rx="1.5" />
                  <rect width="7" height="7" x="14" y="3" rx="1.5" />
                  <rect width="7" height="7" x="14" y="14" rx="1.5" />
                  <rect width="7" height="7" x="3" y="14" rx="1.5" />
                </svg>
              </button>
              {ddOpen && (
                <div className="dd-menu-mobile">
                  {categories.map((cat) => (
                    <a key={cat.key} href={`${toolsIndex}#${cat.key}`} onClick={() => setDdOpen(false)}
                      className="dd-mobile-item">
                      <span style={{ fontSize: "1rem", flexShrink: 0 }}>{CATEGORY_ICONS[cat.key] || "•"}</span>
                      {cat.label}
                    </a>
                  ))}
                  <a href={toolsIndex} onClick={() => setDdOpen(false)} className="dd-mobile-item"
                    style={{ borderTop: "1px solid #e5e7eb", marginTop: 4, paddingTop: 8, fontWeight: 700 }}>
                    <span style={{ fontSize: "1rem", flexShrink: 0 }}>🗂️</span>
                    {viewAllLabel}
                  </a>
                </div>
              )}
            </div>

            {/* ===== THEME TOGGLE (MOBILE) ===== */}
            <button className="theme-toggle-btn-mobile" onClick={toggleTheme}
              aria-label={theme === "light" ? "Dark mode" : "Light mode"}>
              {theme === "light" ? "🌙" : "☀️"}
            </button>

            {/* Hamburger */}
            <button className={`hamburger ${menuOpen ? "open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={activeLang.code === "ar" ? "القائمة" : "Menu"}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>

        {/* ===== MOBILE MENU (FULL OVERLAY) ===== */}
        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          {navLinks.map((link, i) => (
            <a key={i} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.mobileIcon} {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
