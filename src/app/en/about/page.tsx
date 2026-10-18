import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — Free Online Tools Platform",
  description:
    "Adwatak is a free online tools platform offering 80+ interactive tools in Arabic and English — calculators, Islamic tools, generators, and converters. No signup required.",
  alternates: {
    canonical: "https://adwatak.cloud/en/about",
    languages: {
      "ar": "https://adwatak.cloud/about",
      "en": "https://adwatak.cloud/en/about",
      "tr": "https://adwatak.cloud/tr/about",
      "id": "https://adwatak.cloud/id/about",
      "fr": "https://adwatak.cloud/fr/about",
      "x-default": "https://adwatak.cloud/about"
    },
  },
};

const faqs = [
  {
    q: "Are all the tools really free?",
    a: "Yes. Every tool on Adwatak is completely free, with no premium tiers and no daily usage limits. No feature is hidden behind a signup or a subscription, and our goal is to keep the calculators, converters, and text tools available to everyone at any time.",
  },
  {
    q: "Do I need an account to use the tools?",
    a: "No. You can open any tool and use it immediately without an email address or password. We do not ask for identifying details and we do not keep an account for you at all, so there is nothing to delete or manage later.",
  },
  {
    q: "Is my data and are my files safe?",
    a: "Most tools run entirely inside your browser, so the text, images, and PDF files you work with are never uploaded to our servers. Tools that need live data, such as currency rates or prayer times, send only the request itself to a public source without any personal information about you.",
  },
  {
    q: "Do the tools work on a phone?",
    a: "Yes. The site is designed to work the same way on phones, tablets, and desktops. The interface adapts to the screen size, and every tool can be used with a single tap without installing a separate app.",
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://adwatak.cloud/en" },
      { "@type": "ListItem", "position": 2, "name": "About Adwatak", "item": "https://adwatak.cloud/en/about" },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">About Adwatak</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">About Adwatak</h1>
        <div className="w-16 h-1 bg-blue-600 rounded-full mb-6" />

        <div className="text-gray-600 leading-relaxed space-y-4">
          <p>
            <strong>Adwatak</strong> (أدواتك — &quot;your tools&quot;) is a free platform that
            gathers more than eighty interactive tools in one place: financial calculators,
            converters, text utilities, generators, Islamic tools, and developer helpers. It was
            built around a simple idea — that an Arabic-speaking user should be able to find fast,
            accurate tools in their own language without creating an account, paying a fee, or
            jumping between ten different websites to finish a task that should take a minute.
          </p>
          <p>
            The platform is meant for anyone who needs a quick tool at a specific moment: a student
            calculating a GPA or compressing a file before sending it, an employee estimating a
            monthly installment or a net salary, a small shop owner preparing an invoice or a QR
            code, a traveler checking prayer times and the Qibla direction, or a developer
            formatting JSON and decoding Base64. None of these tools require technical experience,
            and they behave the same way on a phone and on a desktop.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Why Adwatak was built</h2>
          <p>
            We noticed that many tools available in Arabic are either rough machine translations
            with inaccurate terminology, or tools built for English first where the Arabic user is
            treated as an afterthought. Many also require registration before use, flood the page
            with ads that block reading, or store user files on their servers without explaining
            why. We wanted a clear alternative that understands Arabic, respects privacy, and
            finishes the job in as few steps as possible.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">What you will find here</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Calculators:</strong> mortgage, personal loan, installments, profit margin,
              VAT, net salary, compound interest, gold price, and EMI.
            </li>
            <li>
              <strong>Converters:</strong> Hijri and Gregorian dates, currencies, units, colors,
              PDF merging, and image-to-PDF conversion.
            </li>
            <li>
              <strong>Daily tools:</strong> BMI calculator, stopwatch and timer, and simple image
              utilities that run directly in the browser.
            </li>
            <li>
              <strong>Islamic tools:</strong> inheritance calculator, Zakat calculator, prayer
              times, Qibla direction, Hijri converter, and age calculator by both calendars.
            </li>
            <li>
              <strong>Text tools:</strong> word and character counter, case converter, numbers to
              words, text cleaner, text comparison, and an Arabic text generator.
            </li>
            <li>
              <strong>Generators:</strong> QR codes and barcodes, direct WhatsApp links, password
              generator, invoice generator, and random number and name generators.
            </li>
            <li>
              <strong>Developer tools:</strong> JSON formatter, Base64 encoder, hash generator, and
              helpers for encoding and inspecting text.
            </li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">How the tools work and how we protect your privacy</h2>
          <p>
            The site is built with <strong>Next.js</strong> and served as fast-loading pages that
            work well even on slow connections. Most tools are designed to do their work inside
            your own browser: when you calculate an installment, count the words in a text,
            compress an image, or merge PDF files, the content is not uploaded to our servers at
            all. Tools that need changing data — such as currency rates, gold prices, or prayer
            times — send only the necessary request to a public source and return the result, with
            no personal information attached to it.
          </p>
          <p>
            We do not ask for an email address, we do not create accounts, and we do not sell any
            data to anyone. The only things stored in your browser are your language setting and
            your light or dark theme preference, both of which are local and can be removed at any
            time by clearing your browser data. For a fuller explanation of cookies, see the
            privacy page on the site.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Reporting bugs and suggesting new tools</h2>
          <p>
            We appreciate every note that makes the site better. If you notice an incorrect number,
            a tool that stops working, or a translation that needs fixing, tell us through the{" "}
            <strong>Contact</strong> page and include the tool name, a description of the problem,
            and your browser and device. If you have an idea for a new tool, describe the task you
            want to accomplish rather than the design alone, and we will consider adding it based
            on how useful it is to other users.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        {faqs.map((f, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{f.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{f.a}</div>
          </div>
        ))}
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
