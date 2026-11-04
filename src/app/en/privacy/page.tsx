import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — How We Protect Your Data",
  description:
    "Read our privacy policy to learn what data our 91 free online tools collect, how calculators, converters, PDF and AI tools handle it, and your user rights.",
  alternates: {
    canonical: "https://adwatak.cloud/en/privacy",
    languages: {
      "ar": "https://adwatak.cloud/privacy",
      "en": "https://adwatak.cloud/en/privacy",
      "x-default": "https://adwatak.cloud/en/privacy"
    },
  },
};

export default function PrivacyPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://adwatak.cloud/en" },
      { "@type": "ListItem", "position": 2, "name": "Privacy Policy", "item": "https://adwatak.cloud/en/privacy" },
    ],
  };
  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">Privacy Policy</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-gray-400 text-sm mb-6">Last updated: May 2026</p>

        <div className="text-gray-600 leading-relaxed space-y-4">
          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Our Commitment to Privacy</h2>
          <p>
            At <strong>Adwatak</strong>, your privacy is our priority. All tools run locally in
            your browser — your data is never sent to any server. We do not collect personal
            information when you use our tools.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Information We Collect</h2>
          <p>
            When you visit our website, we may collect limited technical information such as:
            browser type, operating system, and IP address. This information is used to improve
            site performance and analyze usage through services like Google Analytics.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Cookies</h2>
          <p>
            We use cookies to enhance your experience. This includes a language-preference cookie
            that remembers your chosen language. We may also use third-party services such as
            Google AdSense. Third-party vendors, including Google, use cookies to serve ads based
            on your prior visits to this and other websites. You can opt out of personalized
            advertising at{" "}
            <a
              href="https://www.google.com/settings/ads"
              className="text-blue-600 hover:text-blue-700 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ads Settings
            </a>.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Third-Party Services</h2>
          <p>
            We may use services such as Google Analytics and Google AdSense. These services have
            their own independent privacy policies. We recommend reviewing their privacy policies
            for more information.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Data Protection</h2>
          <p>
            Since all tools run in your browser, your financial and personal data is never stored
            on any server. We do not sell or share your personal information with third parties.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Contact</h2>
          <p>
            For any questions about this privacy policy, please contact us at:
            <a
              href="mailto:contact@adwatak.cloud"
              className="text-blue-600 hover:text-blue-700 no-underline ml-1"
            >
              contact@adwatak.cloud
            </a>
          </p>
        </div>
      </div>

      <div className="text-center mt-8">
        <Link
          href="/en"
          className="text-blue-600 hover:text-blue-700 font-semibold no-underline"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
