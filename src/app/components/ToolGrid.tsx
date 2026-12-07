"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearch } from "./SearchProvider";
import { TOOL_CATALOG, type ToolCategoryKey } from "@/lib/tool-catalog";
import { TOOL_SEARCH_KEYWORDS } from "@/lib/tool-search-keywords";

// الأقسام الجديدة المنظمة
const categories = [
  { key: "all", label: "كل الأدوات", icon: "🗂️" },
  { key: "calculators", label: "حاسبات مالية", icon: "🧮" },
  { key: "text", label: "أدوات نصية", icon: "📝" },
  { key: "converters", label: "محولات", icon: "🔄" },
  { key: "generators", label: "مولدات", icon: "⚡" },
  { key: "dev", label: "تطوير ويب", icon: "💻" },
  { key: "islamic", label: "أدوات إسلامية", icon: "🕌" },
  { key: "daily", label: "أدوات يومية", icon: "🌟" },
];

type GridTool = {
  title: string;
  desc: string;
  icon: string;
  href: string;
  cat: ToolCategoryKey;
  keywords: string[];
};

const tools: GridTool[] = TOOL_CATALOG.map((tool) => ({
  title: tool.ar.title,
  desc: tool.ar.desc,
  icon: tool.ar.icon,
  href: tool.hrefAr ?? `/tools/${tool.slug}`,
  cat: tool.category,
  keywords: TOOL_SEARCH_KEYWORDS[tool.slug] ?? [],
}));

// Normalize text for fuzzy matching
function normalize(s: string): string {
  return s.toLowerCase()
    .replace(/[إأآا]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ئ/g, "ي")
    .replace(/ؤ/g, "و");
}

// Fuzzy match: returns true if the query matches the tool
function fuzzyMatch(tool: typeof tools[0], query: string): boolean {
  if (!query.trim()) return true;
  const q = normalize(query.trim());
  const qWords = q.split(/\s+/).filter(Boolean);
  // Build searchable text: title + desc + keywords
  const searchable = normalize(tool.title + " " + tool.desc + " " + (tool.keywords || []).join(" "));
  // For single-word queries, just check if it's contained
  if (qWords.length === 1) {
    return searchable.includes(qWords[0]);
  }
  // For multi-word queries, ALL words must match somewhere
  return qWords.every((word) => searchable.includes(word));
}

const categoryDescriptions: Record<string, { title: string; content: string }> = {
  calculators: {
    title: "حاسبات مالية",
    content: "مجموعة شاملة من الحاسبات المالية: حاسبة القرض العقاري، القرض الشخصي، التقسيط، EMI، هامش الربح، الضريبة المضافة (VAT)، الراتب الصافي، الفائدة المركبة، الذهب، وتقسيط السيارة. كلها محدثة حسب الأنظمة السعودية والإماراتية."
  },
  text: {
    title: "أدوات النصوص والكتابة",
    content: "أدوات متكاملة للكتّاب والطلاب: عداد الكلمات والحروف، تحويل حالة النص، تحويل الأرقام لحروف، مولد النص العربي، تنظيف النص، مقارنة النصوص، كاشف المحتوى AI، مدقق الانتحال، المدقق النحوي، إعادة الصياغة، اختبار سرعة الكتابة، وعداد حروف السوشيال ميديا."
  },
  converters: {
    title: "محولات",
    content: "حوّل بين كل شيء: العملات (ريال، دولار، يورو، جنيه)، الوحدات (طول، وزن، حجم، حرارة)، الألوان (HEX ↔ RGB ↔ HSL)، والتاريخ الهجري ↔ الميلادي. كل المحولات دقيقة ومجانية."
  },
  generators: {
    title: "مولدات",
    content: "مولدات سريعة ومفيدة: QR Code (إنشاء وقراءة)، الباركود (8 أنواع)، كلمات سر قوية، فواتير احترافية، رابط واتساب مباشر، أرقام عشوائية، وأسماء."
  },
  dev: {
    title: "أدوات تطوير الويب",
    content: "أدوات أساسية للمطورين: JSON Formatter مع التحقق من الأخطاء، Base64 Encoder/Decoder، Hash Generator (MD5, SHA)، SEO Audit، CSS Minifier، محرر Markdown، والبحث عن IP."
  },
  islamic: {
    title: "الأدوات الإسلامية",
    content: "أدوات إسلامية متكاملة: حاسبة الميراث حسب الشريعة، حاسبة الزكاة للمال والذهب والأسهم، اتجاه القبلة، مواقيت الصلاة حسب موقعك، المسبحة الإلكترونية للتسبيح والذكر، حاسبة العمرة مع جدول المناسك، وحاسبة الفدية والكفارة بأنواعها الأربعة."
  },
  daily: {
    title: "أدوات يومية",
    content: "أدوات يومية متنوعة: حاسبة العمر بالهجري والميلادي، حاسبة BMI (مؤشر كتلة الجسم)، وساعة إيقاف مع مؤقت."
  },
};

export default function ToolGrid() {
  const { search } = useSearch();
  const [filter, setFilter] = useState("all");

  // Read URL hash on mount → activate that category
  const applyHashFilter = () => {
    const hash = window.location.hash.replace("#", "");
    if (hash && categories.some((c) => c.key === hash)) {
      setFilter(hash);
    }
  };

  const scrollToTools = () => {
    const hash = window.location.hash.replace("#", "");
    if (hash && categories.some((c) => c.key === hash)) {
      setTimeout(() => {
        const el = document.querySelector("[data-tools-section]");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  };

  useEffect(() => {
    applyHashFilter();
    // Don't scroll on mount — only on hash changes
    const onHash = () => { applyHashFilter(); scrollToTools(); };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
    };
  }, []);

  // Clear filter if search is active (show results from all categories)
  const displayFilter = search.trim() ? "all" : filter;

  const filtered = tools.filter((t) => {
    const matchCat = displayFilter === "all" || t.cat === displayFilter;
    const matchSearch = search === "" || fuzzyMatch(t, search);
    return matchCat && matchSearch;
  });

  const currentCat = displayFilter !== "all" ? categoryDescriptions[displayFilter] : null;

  return (
    <div data-tools-section id="tools">
      {/* Category descriptions for SEO */}
      {currentCat && (
        <div className="max-w-[800px] mx-auto mb-6 p-6 bg-white rounded-2xl border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-2">{currentCat.title}</h2>
          <p className="text-base text-gray-600 leading-relaxed">{currentCat.content}</p>
        </div>
      )}

      {/* Search results header */}
      {search.trim() && (
        <div className="search-results-header">
          <span className="srh-icon">🔍</span>
          <span>نتائج البحث عن: <strong>"{search}"</strong></span>
          <span className="srh-count">{filtered.length} أداة</span>
        </div>
      )}

      {/* Categories — hidden when searching */}
      {!search.trim() && (
        <div className="cats">
          {categories.map((c) => (
            <button key={c.key} id={c.key} onClick={() => { window.location.hash = c.key === "all" ? "" : c.key; }}
              className={`cat-btn ${displayFilter === c.key ? "active" : ""}`}>
              {c.icon} {c.label}
            </button>
          ))}
        </div>
      )}

      {/* Tools Grid */}
      {filtered.length > 0 ? (
        <div className="tools-grid">
          {filtered.map((tool) => (
            <Link key={tool.href} href={tool.href} className="tool-card card-shine">
              <div className="tool-card-inner">
                <span className="tool-icon">{tool.icon}</span>
                <div>
                  <h3 className="tool-title">{tool.title}</h3>
                  <p className="tool-desc">{tool.desc}</p>
                  <span className="tool-open-cue">
                    افتح الأداة
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty">
          <p className="emoji">🔍</p>
          <p>مفيش نتائج</p>
          <p className="text-xs text-gray-400 mt-1">جرّب بحث تاني أو اختار قسم مختلف</p>
          <button onClick={() => { setFilter("all"); }}
            className="mt-4 cat-btn">
            عرض كل الأدوات
          </button>
        </div>
      )}
    </div>
  );
}
