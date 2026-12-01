import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — How We Protect Your Data",
  description:
    "Read the full privacy policy for Adwatak: the limited technical data we collect, how browser-only tools keep your files on your device, cookie types, Google AdSense advertising, consent in the EU/UK, retention, and your rights.",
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
        <p className="text-gray-400 text-sm mb-6">Last updated: November 2026</p>

        <div className="text-gray-600 leading-relaxed space-y-4">
          <p>
            <strong>Adwatak</strong> is a free collection of everyday web tools: text utilities,
            file converters, finance and health calculators, Islamic tools such as prayer times and
            the qibla finder, plus written guides explaining how each tool works. This page explains
            what data passes through the site, why we need it, and what we never collect. We keep it
            in short paragraphs with practical examples instead of legal jargon.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Privacy by design</h2>
          <p>
            Most tools run entirely in your browser. When you crop an image, split a PDF, run a
            calculation or generate a password, the work happens on your device and the content of
            your file is not uploaded anywhere. This is not a marketing promise: open your
            browser&apos;s developer tools, watch the network panel while you use a tool, and you will
            not see your content being sent.
          </p>
          <p>
            A small number of tools need a server because they call a shared model or perform heavy
            conversion (for example the text-based AI tools). Where that is the case, the tool page
            says so explicitly, and we keep the submitted text only for as long as the request needs
            it.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">What we do not collect</h2>
          <p>
            You do not need an account to use any tool. We do not ask for an email address or a phone
            number. We do not sell data, share it with data brokers, or build a profile about you.
            Files you process — images, PDFs, audio, video — are never stored on our servers and are
            not kept after the operation finishes.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Limited technical data</h2>
          <p>
            When pages load, generic technical data may be logged by the hosting provider or an
            analytics service: browser type and version, operating system, language, the page you
            arrived from, visit duration, and IP address in aggregate. The purpose is operational
            only — finding broken pages, measuring load speed, improving usability. We do not use it
            to identify you personally.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Cookies</h2>
          <p>
            We use a small number of cookies. The first type is <strong>strictly necessary</strong>{" "}
            and remembers your preferences, such as the language you selected or dark mode, so you do
            not reset them on every visit. The second is <strong>analytics</strong>, which measures
            page usage in aggregate. The third is <strong>advertising</strong>, set by our ad provider
            to serve relevant ads. You can delete or block these cookies in your browser settings at
            any time; the tools keep working, you simply lose remembered preferences.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Google AdSense advertising</h2>
          <p>
            We display ads through Google AdSense to cover hosting and development costs. Google and
            its partners use cookies to serve ads based on your prior visits to this site or to other
            sites on the web. This is what allows an ad network to avoid repeating the same ad and to
            show what is more likely to interest you.
          </p>
          <p>
            You can opt out of personalised advertising through{" "}
            <a
              href="https://www.google.com/settings/ads"
              className="text-blue-600 hover:text-blue-700 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ads Settings
            </a>{" "}
            or the{" "}
            <a
              href="https://www.aboutads.info/choices/"
              className="text-blue-600 hover:text-blue-700 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Digital Advertising Alliance choices page
            </a>
            . See also Google&apos;s{" "}
            <a
              href="https://policies.google.com/technologies/ads"
              className="text-blue-600 hover:text-blue-700 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              advertising technologies policy
            </a>
            . Opting out does not remove ads; it makes them non-personalised.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Consent in the EU and UK</h2>
          <p>
            If you browse from the European Economic Area or the United Kingdom, a consent message
            appears before advertising cookies load. You can choose personalised ads,
            non-personalised ads, or refuse entirely. Advertising measurement tags do not load before
            your choice, and you can change it later from the privacy settings link in the site
            footer.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Third-party services</h2>
          <p>
            We rely on a limited set of external services: a hosting provider to serve the site,
            Google Analytics for aggregate measurement, Google AdSense for advertising, and language
            model providers for the text-based AI tools. Each has its own privacy policy, and we
            recommend reviewing it. None of them receives the file content you process locally in your
            browser.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">How long we keep data</h2>
          <p>
            Aggregated analytics data is typically retained for up to 14 months and then deleted or
            further aggregated. Text submitted to AI tools is not stored after the result is returned.
            We keep no user database because we have no accounts.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Your rights</h2>
          <p>
            Because we do not collect personally identifying data, there are no user profiles to
            export or delete. Even so, you may at any time request information about technical data
            that could be linked to your visit, object to advertising processing through the tools
            above, and lodge a complaint with the data protection authority in your country. Contact
            us through the{" "}
            <Link href="/en/contact" className="text-blue-600 hover:text-blue-700 underline">
              contact page
            </Link>{" "}
            for any such request.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Children&apos;s privacy</h2>
          <p>
            The site is intended for general audiences and is not directed at children under 13. We do
            not knowingly collect data from children. If you notice that a child submitted personal
            data through a form, tell us and we will delete it promptly.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Security</h2>
          <p>
            All pages are served over HTTPS and we do not store your file content on the server. No
            system is 100% secure, however: keep backups of important files, and do not upload
            documents containing sensitive data — passwords, card numbers, identity documents — to any
            online tool, including ours.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Changes to this policy</h2>
          <p>
            We may update this policy when we add a tool or change a service provider. The
            &quot;last updated&quot; date at the top changes, and material changes are announced on
            the{" "}
            <Link href="/en/blog" className="text-blue-600 hover:text-blue-700 underline">
              blog
            </Link>
            . Continuing to use the site after an update means you accept the version in force.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Contact</h2>
          <p>
            For any privacy question or data request, reach us through the{" "}
            <Link href="/en/contact" className="text-blue-600 hover:text-blue-700 underline">
              contact page
            </Link>{" "}
            or by email at{" "}
            <a
              href="mailto:contact@adwatak.cloud"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              contact@adwatak.cloud
            </a>
            , and we will reply within a few business days. Also read our{" "}
            <Link href="/en/terms" className="text-blue-600 hover:text-blue-700 underline">
              terms of use
            </Link>{" "}
            for the limits of liability and fair-use rules.
          </p>
        </div>
      </div>

      <div className="text-center mt-8">
        <Link href="/en" className="text-blue-600 hover:text-blue-700 font-semibold no-underline">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
