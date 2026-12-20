import type { Metadata } from "next";
import "../../globals.css";
import { Inter } from "next/font/google";
import Header from "../../components/Header";
import NewsletterForm from "../../components/NewsletterForm";
import FooterSocialLinks from "../../components/FooterSocialLinks";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-english",
});

const baseUrl = "https://adwatak.cloud";

export const metadata: Metadata = {
  title: {
    default: "Adwatak — Free Calculators, Converters & Online Tools",
    template: "%s — Adwatak",
  },
  description: "Free online tools for everyone — calculators, converters, generators, and more. No signup required. 95 tools available.",
  keywords: ["tools", "calculators", "converters", "generators", "free tools", "online tools"],
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: `${baseUrl}/en`,
    languages: {
      "ar": baseUrl,
      "en": `${baseUrl}/en`,
      "x-default": `${baseUrl}/en`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Adwatak",
    title: "Adwatak — Free Calculators, Converters & Online Tools",
    description: "Adwatak is the #1 free online tools platform. 95 tools: calculators, converters, QR generators, PDF tools, text tools, image tools, Islamic tools, and AI tools. 100% free, no signup.",
    url: `${baseUrl}/en`,
    images: [
      {
        url: `${baseUrl}/og-en.png`,
        width: 1200,
        height: 630,
        alt: "Adwatak — Free Calculators, Converters & Online Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adwatak — Free Calculators, Converters & Online Tools",
    description: "Adwatak: 95 free online tools. Calculators, converters, generators, PDF, text, image & Islamic tools. No signup. Free forever.",
    images: [`${baseUrl}/og-en.png`],
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {

  return (
    <div className={`${inter.variable}`} dir="ltr">
      {/* Header */}
      <Header lang="en" />

      <main className="container" style={{ padding: "32px 20px 48px" }}>
        {/* Advergic ad units */}
        <div id="Adwatak_Cloud_Sidebar_Top" className="ad-slot" />
        <div id="Adwatak_Cloud_Leaderboard" className="ad-slot" />
        {children}
        <div id="Adwatak_Cloud_In_Content" className="ad-slot" />
      </main>

      <div id="Adwatak_Cloud_Bottom_BTF" className="ad-slot" />

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid scroll-fade-in">
            {/* Brand */}
            <div className="footer footer-brand">
              <div className="footer-logo">
                <span>🔧</span>
                <span>Adwatak</span>
              </div>
              <p className="footer-desc">
                Free online tools platform with 95 free tools — calculators, converters, generators, and utilities — all running in your browser. No signup, no uploads, no tracking.
              </p>
              <FooterSocialLinks lang="en" />
            </div>

            {/* Categories */}
            <div className="footer">
              <h3>Categories</h3>
              <a href="/en/category/calculators">💰 Financial Calculators</a>
              <a href="/en/category/islamic">🕌 Islamic Tools</a>
              <a href="/en/category/text">📝 Text Tools</a>
              <a href="/en/category/converters">🔄 Converters</a>
              <a href="/en/category/generators">⚡ Generators</a>
              <a href="/en/category/dev">💻 Dev Tools</a>
              <a href="/en/category/daily">🌟 Daily Tools</a>
            </div>

            {/* Pages */}
            <div className="footer">
              <h3>Important Pages</h3>
              <a href="/en">🏠 Home</a>
              <a href="/en/analysis">📈 Daily Gold Analysis</a>
              <a href="/en/hajj">🕋 Hajj 2027</a>
              <a href="/en/blog">📝 Blog</a>
              <a href="/en/about">ℹ️ About</a>
              <a href="/en/privacy">🔒 Privacy Policy</a>
              <a href="/en/terms">📜 Terms of Service</a>
              <a href="/en/contact">📧 Contact</a>
            </div>

            {/* Newsletter */}
            <div className="footer">
              <h3>📬 Stay Updated</h3>
              <p style={{ fontSize: "0.82rem", color: "#94a3b8", marginBottom: "12px", lineHeight: "1.7" }}>
                Get notified when we add new tools.
              </p>
              <NewsletterForm lang="en" />
            </div>
          </div>

          <div className="copyright scroll-fade-in">
            © {new Date().getFullYear()} Adwatak — All rights reserved | adwatak.cloud | For everyone, everywhere 🌍
            <span className="dev-credit">· Developed by <a href="https://madar-pulse.com/" target="_blank" rel="noopener">Madar Pulse</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
