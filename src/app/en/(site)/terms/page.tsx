import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — Rules for Using Our Tools",
  description:
    "The terms that govern Adwatak: what the tools provide, what is allowed and prohibited, ownership of the content you upload, and the limits of liability for finance, health, Islamic and AI tools.",
  alternates: {
    canonical: "https://adwatak.cloud/en/terms",
    languages: {
      "ar": "https://adwatak.cloud/terms",
      "en": "https://adwatak.cloud/en/terms",
      "x-default": "https://adwatak.cloud/en/terms"
    },
  },
};

export default function TermsPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://adwatak.cloud/en" },
      { "@type": "ListItem", "position": 2, "name": "Terms of Service", "item": "https://adwatak.cloud/en/terms" },
    ],
  };
  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">Terms of Service</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-gray-400 text-sm mb-6">Last updated: November 2026</p>

        <div className="text-gray-600 leading-relaxed space-y-4">
          <p>
            This page explains the rules that govern your use of <strong>Adwatak</strong>{" "}
            (adwatak.cloud). Read it before using a tool — using the site means you accept it. It is
            written in plain language because it is meant to be understood, not to be a legal wall.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">1. Accepting these terms</h2>
          <p>
            By using the site or any tool on it, you agree to these terms and to the{" "}
            <Link href="/en/privacy" className="text-blue-600 underline">privacy policy</Link>. If you
            disagree with any clause, please do not use the site. The terms apply to every visitor,
            whether they run tools or only read articles.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">2. The service</h2>
          <p>
            Adwatak is a free collection of browser-based tools that need no sign-up: text utilities,
            file converters, finance and health calculators, Islamic tools (prayer times, qibla,
            tasbeeh), image and video utilities, and a section of written guides. The service is
            provided &quot;as is&quot;; we may add, change or retire a tool at any time without prior
            notice, and we do not guarantee that any specific tool stays available or unchanged.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">3. Permitted use</h2>
          <p>
            You may use the tools for personal, professional or educational purposes, an unlimited
            number of times, at no cost. You may share page links, print results, or save them for
            your own use.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">4. Prohibited use</h2>
          <p>
            Specifically prohibited: attempting to disrupt or flood the site with automated requests,
            bypassing usage limits or the technical protection of paid services, using the tools to
            process unlawful content or content that infringes others&apos; rights, selling or
            redistributing the service as your own product, copying article content for republication
            without permission, or producing misleading material attributed to real people.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">5. Content you upload</h2>
          <p>
            Files, images and documents you open inside a tool remain yours and, for most tools, stay
            on your device. You are responsible for having the right to process that content and for
            not including other people&apos;s personal data without their consent. We claim no rights
            over your content and do not reuse it.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">6. Finance and health calculators</h2>
          <p>
            Loan, savings, zakat, inheritance, healthy-weight and similar calculators are educational
            estimates. Their output is not financial, medical or legal advice, and it can differ from
            reality because of inputs you did not supply (fees, taxes, a specific medical condition).
            Money or treatment decisions should rest on advice from a qualified professional, not on a
            tool result.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">7. Islamic tools</h2>
          <p>
            Prayer times are computed astronomically from your location and the selected calculation
            method, and may differ by a few minutes from your local mosque or another authority&apos;s
            calendar. The qibla direction depends on your compass or coordinates and is only as
            accurate as your device and the absence of nearby metal. Verify locally when it matters.
            Tasbeeh and dua content is a convenience, not a substitute for the primary sources.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">8. AI tools</h2>
          <p>
            Paraphrasing, summarising and generation tools use language models and can produce
            incorrect, inaccurate or biased sentences. Do not rely on their output for a contract, a
            diagnosis, or a religious ruling without human review. We may cap the number of requests
            to prevent abuse, and the service may pause under heavy load.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">9. Intellectual property</h2>
          <p>
            The site name, design, code and articles belong to Adwatak and are protected by copyright.
            You are free to use the outputs that tools generate for you, but you may not copy the
            site&apos;s templates or content for republication on another site, or use them to train
            models, without written permission.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">10. Advertising and external links</h2>
          <p>
            The site relies on advertising to cover its costs. Links to external websites may appear;
            we do not control their content or policies and are not responsible for them. Treat any
            external site according to its own terms.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">11. Limitation of liability</h2>
          <p>
            The service is provided &quot;as is&quot; without express or implied warranties of
            accuracy, fitness for a particular purpose, or uninterrupted availability. To the extent
            permitted by law, we are not liable for any direct or indirect loss arising from use of
            the results or from inability to use the site, including loss of your files — always keep
            an original copy before any conversion or compression.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">12. Termination</h2>
          <p>
            We may restrict access from a given source if we detect automated abuse or an attempt to
            disrupt the service. Because there are no accounts, there is nothing to delete when you
            stop using the site.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">13. Changes to these terms</h2>
          <p>
            We may update these terms when we add tools or change how they operate. The &quot;last
            updated&quot; date at the top changes, and continuing to use the site after an update
            means you accept the new version.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">14. Contact</h2>
          <p>
            For any question about these terms, reach us via the{" "}
            <Link href="/en/contact" className="text-blue-600 underline">contact page</Link> or at{" "}
            <a href="mailto:contact@adwatak.cloud" className="text-blue-600 underline">
              contact@adwatak.cloud
            </a>
            .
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
