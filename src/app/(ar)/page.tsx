import ToolGrid from "../components/ToolGrid";
import { SearchProvider } from "../components/SearchProvider";
import SearchBar from "../components/SearchBar";
import FeaturedTools from "../components/FeaturedTools";
import AllToolsHeader from "../components/AllToolsHeader";
import HajjSeasonBanner from "../components/hajj/HajjSeasonBanner";

const visualIcons = [
  { icon: "🏠", label: "قرض عقاري", href: "/tools/mortgage-calculator" },
  { icon: "💰", label: "تمويل", href: "/category/calculators" },
  { icon: "🧮", label: "تقسيط", href: "/tools/installment-calculator" },
  { icon: "🔄", label: "تحويل", href: "/category/converters" },
  { icon: "🔳", label: "QR كود", href: "/tools/qr-generator" },
  { icon: "🕌", label: "إسلامي", href: "/category/islamic" },
];

export default function Home() {
  return (
    <SearchProvider>
      {/* Hero — premium two-column layout */}
      <section className="hero scroll-fade-in">
        <div className="hero-grid"></div>
        <div className="hero-orb-2"></div>
        <div className="hero-inner">
          {/* Right column: text content (renders first in RTL as right side) */}
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              <span>المنصة العربية الأولى للأدوات المجانية — 95 أداة</span>
            </div>
            <h1><span className="hero-gradient-text">كل الأدوات اللي محتاجها</span><br />في مكان واحد</h1>
            <p>
              حاسبات مالية، أدوات إسلامية، محولات نصوص، مولدات، أدوات PDF والمزيد — كلها مجانية ١٠٠٪، بالعربي، وبدون أي تسجيل
            </p>

            {/* CTA buttons */}
            <div className="hero-cta">
              <a href="#tools" className="btn-hero btn-hero-primary">
                استكشف كل الأدوات
                <svg className="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a href="/blog" className="btn-hero btn-hero-secondary">
                تصفح المدونة
              </a>
            </div>

            {/* Trust Badges */}
            <div className="hero-badges">
              <div className="hero-badge-item">
                <span className="b-icon">🔒</span>
                <span>خصوصية تامة</span>
              </div>
              <div className="hero-badge-item">
                <span className="b-icon">🆓</span>
                <span>بدون تسجيل</span>
              </div>
              <div className="hero-badge-item">
                <span className="b-icon">⚡</span>
                <span>نتائج فورية</span>
              </div>
              <div className="hero-badge-item">
                <span className="b-icon">🌐</span>
                <span>يعمل أونلاين</span>
              </div>
            </div>
          </div>

          {/* Left column: visual icon grid in RTL */}
          <div className="hero-visual">
            <div className="hero-icon-grid">
              {visualIcons.map((item, i) => (
                <a key={i} href={item.href} className="hero-icon-item" aria-label={item.label} style={{ "--i": i } as React.CSSProperties}>
                  <span className="hi-icon" aria-hidden="true">{item.icon}</span>
                  <span className="hi-label">{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Premium Search — inside hero, full width */}
        <div className="mt-10 mb-2" data-scroll-target>
          <SearchBar />
        </div>
      </section>

      <HajjSeasonBanner lang="ar" />

      {/* Daily pages — gold, Hijri, prayer */}
      <section className="mt-10 scroll-fade-in" aria-labelledby="daily-pages-title">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="daily-pages-title" className="text-2xl font-extrabold text-gray-900">
              🌅 اليوم في أدواتك
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              أسعار الذهب والتاريخ الهجري ومواقيت الصلاة — صفحات تتحدث تلقائيًا كل يوم.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/analysis" className="text-sm font-bold text-[#0C5A46] underline underline-offset-4">
              تحليل الذهب اليوم
            </a>
            <a href="/prayer-times" className="text-sm font-bold text-[#0C5A46] underline underline-offset-4">
              كل المدن
            </a>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              icon: "🥇",
              title: "سعر الذهب في السعودية",
              desc: "عيار 21 و24 بالريال، مع حركة آخر 30 يومًا.",
              href: "/gold-price/saudi-arabia",
            },
            {
              icon: "🥇",
              title: "سعر الذهب في مصر",
              desc: "سعر الجرام بالجنيه المصري وسعر الأونصة.",
              href: "/gold-price/egypt",
            },
            {
              icon: "🥇",
              title: "سعر الذهب في الإمارات",
              desc: "سعر الجرام بالدرهم وعيار 22 و21 في دبي.",
              href: "/gold-price/uae",
            },
            {
              icon: "🌙",
              title: "التاريخ الهجري اليوم",
              desc: "التاريخ الهجري وما يوافقه بالميلادي وتقويم الشهر.",
              href: "/hijri-date/today",
            },
            {
              icon: "🕌",
              title: "مواقيت الصلاة اليوم",
              desc: "الرياض ومكة والقاهرة ودبي، مع جدول الشهر والقبلة.",
              href: "/prayer-times/riyadh",
            },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-[#E3D8C0] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#C89B3C] hover:shadow-md"
            >
              <span className="text-2xl" aria-hidden="true">{item.icon}</span>
              <h3 className="mt-2 text-base font-extrabold text-[#083B2E] group-hover:text-[#0C5A46]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-6 text-[#5E6B66]">{item.desc}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-black text-[#8A5A12]">
                اعرض الآن
                <span aria-hidden="true">←</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Featured / Popular Tools — hides automatically when search is active */}
      <FeaturedTools />

      {/* All Tools header — hides when search is active */}
      <AllToolsHeader />

      {/* Interactive ToolGrid (Client Component) */}
      <ToolGrid />

      {/* Stats */}
      <div className="stats scroll-fade-in">
        {[
          { num: "95", label: "أداة مجانية", icon: "🔧" },
          { num: "100%", label: "بدون تسجيل", icon: "🔓" },
          { num: "0$", label: "مجاني للأبد", icon: "💚" },
          { num: "24/7", label: "متاح دائماً", icon: "🌐" },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="icon">{s.icon}</div>
            <div className="num">{s.num}</div>
            <div className="lbl">{s.label}</div>
          </div>
        ))}
      </div>

      {/* SEO Content Section */}
      <div className="mt-16 p-8 scroll-fade-in bg-white rounded-2xl border border-gray-200" style={{ marginTop: "56px" }}>
        <h2 className="text-xl font-extrabold text-gray-900 mb-4">
          🔧 أدواتك — منصة الأدوات العربية الشاملة
        </h2>
        <div className="text-base text-gray-600 leading-8">
          <p className="mb-3">
            أدواتك هي منصة عربية مجانية تجمع 95 أداة في مكان واحد. نوفر حاسبات مالية متقدمة
            (قرض عقاري، قرض شخصي، تقسيط، EMI، هامش ربح، ضريبة مضافة)، أدوات إسلامية فريدة
            (ميراث، زكاة، تحويل هجري، مواقيت صلاة، اتجاه قبلة)، أدوات نصية للكتّاب والطلاب،
            محولات ملفات وألوان، وأدوات تطوير ويب، ومولدات متنوعة.
          </p>
          <p className="mb-3">
            كل الأدوات تعمل مباشرة في المتصفح بدون تسجيل أو رفع ملفات — خصوصيتك مهمة لنا.
            الحاسبات المالية محدثة حسب الأنظمة السعودية والإماراتية والمصرية.
          </p>
          <p>
            هل لديك اقتراح لأداة جديدة؟ <a href="mailto:contact@adwatak.cloud" className="text-blue-600 font-semibold no-underline hover:underline">تواصل معنا</a> وسنضيفها قريباً.
          </p>
        </div>
      </div>

      {/* Blog CTA */}
      <div className="blog-cta scroll-fade-in">
        <h2>📝 المدونة</h2>
        <p>
          مقالات وشروحات تساعدك تفهم وتستفيد من أدواتنا
        </p>
        <a href="/blog" className="cta-btn">
          تصفح المدونة ←
        </a>
      </div>
    </SearchProvider>
  );
}
