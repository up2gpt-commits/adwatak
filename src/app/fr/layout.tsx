import type { Metadata } from "next";
import "../globals.css";
import { Inter } from "next/font/google";
import { headers } from "next/headers";
import Header from "../components/Header";
import NewsletterForm from "../components/NewsletterForm";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-english",
});

const baseUrl = "https://adwatak.cloud";

export const metadata: Metadata = {
  title: {
    default: "Adwatak — Outils en Ligne Gratuits",
    template: "%s — Adwatak",
  },
  description: "Des outils en ligne gratuits pour tous — calculatrices, convertisseurs, générateurs et plus encore. 80+ outils. Sans inscription, gratuit.",
  keywords: ["outils", "calculatrices", "convertisseurs", "générateurs", "outils gratuits", "outils en ligne"],
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: `${baseUrl}/fr`,
    languages: {
      "ar": baseUrl,
      "en": `${baseUrl}/en`,
      "tr": `${baseUrl}/tr`,
      "id": `${baseUrl}/id`,
      "fr": `${baseUrl}/fr`,
      "x-default": baseUrl,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Adwatak",
    title: "Adwatak — 80+ Outils en Ligne Gratuits",
    description: "Outils en ligne gratuits — calculatrices, convertisseurs, générateurs et plus encore. Sans inscription.",
    url: `${baseUrl}/fr`,
    images: [
      {
        url: `${baseUrl}/og-fr.png`,
        width: 1200,
        height: 630,
        alt: "Adwatak — 80+ Outils Gratuits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@adawatak",
    creator: "@adawatak",
    title: "Adwatak — 80+ Outils en Ligne Gratuits",
    description: "Outils en ligne gratuits — calculatrices, convertisseurs, générateurs et plus encore. Sans inscription.",
    images: [`${baseUrl}/og-fr.png`],
  },
};

export default async function FrLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const isEmbed = headersList.get("x-is-embed") === "true";

  if (isEmbed) {
    return <div className={`${inter.variable}`} dir="ltr">{children}</div>;
  }

  return (
    <div className={`${inter.variable}`} dir="ltr">
      {/* Header */}
      <Header lang="fr" />

      <main className="container" style={{ padding: "32px 20px 48px" }}>{children}</main>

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
                Plateforme d'outils en ligne gratuits avec 80+ calculatrices, convertisseurs, générateurs et utilitaires — tout fonctionne dans votre navigateur. Sans inscription, sans téléchargement, sans pistage.
              </p>
              <div className="footer-social">
                <a href="https://twitter.com/adawatak" target="_blank" rel="noopener noreferrer" title="X Twitter">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/>
                  </svg>
                </a>
                <a href="https://www.facebook.com/people/Adwatak-Cloud-%D8%A7%D8%AF%D9%88%D8%A7%D8%AA%D9%83/61590469507527/" target="_blank" rel="noopener noreferrer" title="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                  </svg>
                </a>
                <a href="https://www.linkedin.com/company/adwatak" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect width="4" height="12" x="2" y="9"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
                <a href="https://m.youtube.com/@adwatk-cloud" target="_blank" rel="noopener noreferrer" title="YouTube">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zM10 16V8l8 4-8 4z"/>
                  </svg>
                </a>
                <a href="https://www.reddit.com/user/Silent-Network-1383/" target="_blank" rel="noopener noreferrer" title="Reddit">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2zm5.48 5.14a1.53 1.53 0 0 1 1.52 1.52 1.5 1.5 0 0 1-.64 1.22 5.76 5.76 0 0 1 .26 1.7c0 3.07-3.19 5.56-7.12 5.56S4.38 14.65 4.38 11.58a5.76 5.76 0 0 1 .25-1.7 1.5 1.5 0 0 1-.63-1.22 1.53 1.53 0 0 1 1.52-1.52c.46 0 .87.2 1.15.52a6.07 6.07 0 0 1 3.14-.99l.59-2.78a.3.3 0 0 1 .35-.24l1.96.4a1.07 1.07 0 0 1 1-.69 1.07 1.07 0 0 1 1.07 1.07 1.06 1.06 0 0 1-1.06 1.07c-.44 0-.82-.27-.97-.65l-1.76-.36-.53 2.5a6.03 6.03 0 0 1 3.02.98 1.5 1.5 0 0 1 1.14-.52zM8.88 13.13a1.2 1.2 0 0 1 1.2-1.19 1.2 1.2 0 0 1 1.2 1.2 1.2 1.2 0 0 1-1.2 1.19 1.2 1.2 0 0 1-1.2-1.2zm4.62 2.74a2.98 2.98 0 0 1-2.5.77 2.98 2.98 0 0 1-2.5-.77.36.36 0 0 1 .5-.5 2.25 2.25 0 0 0 2 .6 2.25 2.25 0 0 0 2-.6.36.36 0 0 1 .5.5zm-.22-3.93a1.2 1.2 0 0 1 0-2.4 1.2 1.2 0 0 1 0 2.4z"/>
                  </svg>
                </a>
                <a href="mailto:contact@adwatak.cloud" title="Contact">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Categories */}
            <div className="footer">
              <h3>Catégories</h3>
              <a href="/#financial">💰 Calculatrices Financières</a>
              <a href="/#islamic">🕌 Outils Islamiques</a>
              <a href="/#text">📝 Outils de Texte</a>
              <a href="/#image">🖼️ Outils d'Image</a>
              <a href="/#pdf">📄 Outils PDF</a>
              <a href="/#converters">🔄 Convertisseurs</a>
              <a href="/#generators">⚡ Générateurs</a>
              <a href="/#dev">💻 Outils de Développement</a>
            </div>

            {/* Pages */}
            <div className="footer">
              <h3>Pages Importantes</h3>
              <a href="/fr">🏠 Accueil</a>
              <a href="/fr/blog">📝 Blog</a>
              <a href="/fr/about">ℹ️ À propos</a>
              <a href="/fr/privacy">🔒 Politique de Confidentialité</a>
              <a href="/fr/terms">📜 Conditions d'Utilisation</a>
              <a href="/fr/contact">📧 Contact</a>
            </div>

            {/* Newsletter */}
            <div className="footer">
              <h3>📬 Restez Informé</h3>
              <p style={{ fontSize: "0.82rem", color: "#94a3b8", marginBottom: "12px", lineHeight: "1.7" }}>
                Recevez une notification lors de l'ajout de nouveaux outils.
              </p>
              <NewsletterForm lang="fr" />
            </div>
          </div>

          <div className="copyright scroll-fade-in">
            © {new Date().getFullYear()} Adwatak — Tous droits réservés | adwatak.cloud | Pour tout le monde, partout 🌍
            <span className="dev-credit">· Développé par <a href="https://madar-pulse.com/" target="_blank" rel="noopener">Madar Pulse</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
