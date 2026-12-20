import type { Metadata } from "next";
import Header from "../components/Header";
import NewsletterForm from "../components/NewsletterForm";
import FooterSocialLinks from "../components/FooterSocialLinks";
import StructuredData, { orgSchema, websiteSchema } from "../components/StructuredData";

export const metadata: Metadata = {
  title: {
    default: "أدواتك — حاسبات مالية ومحولات وأدوات مجانية بدون تسجيل",
    template: "%s — أدواتك",
  },
  description:
    "أدوات مجانية أونلاين بالعربية: حاسبات مالية وزكاة وميراث، محولات PDF وصور ونصوص — 95 أداة بدون تسجيل.",
  alternates: {
    canonical: "https://adwatak.cloud",
    languages: {
      "ar": "https://adwatak.cloud",
      "en": "https://adwatak.cloud/en",
      "x-default": "https://adwatak.cloud/en",
    },
  },
};

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="ar-content" dir="rtl">
      {/* Header (Client Component — hamburger + nav) */}
      <Header lang="ar" />

      <main className="container" style={{ padding: "32px 20px 48px" }}>
        {/* Advergic ad units */}
        <div id="Adwatak_Cloud_Sidebar_Top" className="ad-slot" />
        <div id="Adwatak_Cloud_Leaderboard" className="ad-slot" />
        {children}
        <div id="Adwatak_Cloud_In_Content" className="ad-slot" />
      </main>

      <div id="Adwatak_Cloud_Bottom_BTF" className="ad-slot" />

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid scroll-fade-in">
            {/* Brand */}
            <div className="footer footer-brand">
              <div className="footer-logo">
                <span>🔧</span>
                <span>أدواتك</span>
              </div>
              <p className="footer-desc">
                منصة عربية مجانية تجمع 95 أداة في مكان واحد. حاسبات مالية، أدوات إسلامية، محولات، مولدات والمزيد — كلها تعمل في المتصفح بدون تسجيل.
              </p>
              <FooterSocialLinks lang="ar" />
            </div>

            {/* Categories */}
            <div className="footer">
              <h3>الأقسام</h3>
              <a href="/category/calculators">💰 حاسبات مالية</a>
              <a href="/category/islamic">🕌 الأدوات الإسلامية</a>
              <a href="/category/text">📝 أدوات نصية</a>
              <a href="/category/converters">🔄 محولات</a>
              <a href="/category/generators">⚡ مولدات</a>
              <a href="/category/dev">💻 تطوير ويب</a>
              <a href="/category/daily">🌟 أدوات يومية</a>
            </div>

            {/* Pages */}
            <div className="footer">
              <h3>صفحات مهمة</h3>
              <a href="/">🏠 الرئيسية</a>
              <a href="/gold-price">🥇 أسعار الذهب اليوم</a>
              <a href="/gold-price/egypt">🇪🇬 سعر الذهب اليوم في مصر</a>
              <a href="/gold-price/saudi-arabia">🇸🇦 سعر الذهب اليوم في السعودية</a>
              <a href="/gold-price/uae">🇦🇪 سعر الذهب اليوم في الإمارات</a>
              <a href="/analysis">📈 تحليل الذهب اليوم</a>
              <a href="/hijri-date/today">🌙 التاريخ الهجري اليوم</a>
              <a href="/prayer-times">🕌 مواقيت الصلاة اليوم</a>
              <a href="/hajj">🕋 موسم الحج 1448</a>
              <a href="/blog">📝 المدونة</a>
              <a href="/about">ℹ️ عن الموقع</a>
              <a href="/privacy">🔒 سياسة الخصوصية</a>
              <a href="/terms">📜 شروط الخدمة</a>
              <a href="/contact">📧 تواصل معنا</a>
            </div>

            {/* Newsletter */}
            <div className="footer">
              <h3>📬 ابق على تواصل</h3>
              <p style={{ fontSize: "0.82rem", color: "#94a3b8", marginBottom: "12px", lineHeight: "1.7" }}>
                ليصلك الجديد في أدواتنا أول ما ينشر.
              </p>
              <NewsletterForm lang="ar" />
            </div>
          </div>

          <div className="copyright scroll-fade-in">
            © {new Date().getFullYear()} أدواتك — جميع الحقوق محفوظة | adwatak.cloud | لكل العرب والعالم 🌍
            <span className="dev-credit">· تطوير <a href="https://madar-pulse.com/" target="_blank" rel="noopener">Madar Pulse</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
