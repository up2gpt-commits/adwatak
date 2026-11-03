import { categoryTools } from "@/lib/tool-catalog-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/en/category/text",
    languages: {
      "ar": "https://adwatak.cloud/category/text",
      "en": "https://adwatak.cloud/en/category/text",
      "x-default": "https://adwatak.cloud/en/category/text"
    },
  },
  title: "Text Tools — Word Counter & Case",
  description: "Text tools for word counting, case conversion, numbers to words, Arabic Lorem Ipsum, text cleaning, comparison, plagiarism and grammar checks, and paraphrasing.",
};

const tools = categoryTools("text", "en");

export default function TextCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://adwatak.cloud/en" },
      { "@type": "ListItem", "position": 2, "name": "Text Tools", "item": "https://adwatak.cloud/en/category/text" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Text Tools",
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: tool.title,
      url: `https://adwatak.cloud${tool.href}`,
    })),
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How does the word counter handle Arabic and English text?",
        acceptedAnswer: { "@type": "Answer", text: "It counts words separated by spaces, characters with and without spaces, sentences, paragraphs, and reading time at 200 words/minute. The input limit is typically 100,000 characters. Arabic text is counted by actual spaces, with diacritics included as characters unless you strip them first." },
      },
      {
        "@type": "Question",
        name: "What is the difference between the case conversion modes?",
        acceptedAnswer: { "@type": "Answer", text: "UPPERCASE makes all letters capitals, lowercase makes them small, Title Case capitalizes each word, and Sentence case capitalizes sentence starts only. Developer modes like camelCase, snake_case, and kebab-case help with variable and file naming, applied instantly to pasted text." },
      },
      {
        "@type": "Question",
        name: "How does the Numbers to Words converter work?",
        acceptedAnswer: { "@type": "Answer", text: "It converts digits into written words, e.g., 1250 becomes one thousand two hundred fifty, supporting masculine/feminine forms in Arabic and decimal fractions. It typically handles numbers up to trillions and is used on checks and official documents to prevent numeric tampering." },
      },
      {
        "@type": "Question",
        name: "How accurate are the AI Content Detector and Plagiarism Checker?",
        acceptedAnswer: { "@type": "Answer", text: "AI detectors return a probability score, not a verdict, and often misjudge short or human-edited text. The free plagiarism checker compares against limited databases, so treat results as a first indicator and verify citations manually before relying on them academically." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">Text Tools</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>📝 Text Tools</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Edit, format, compare, and analyze text with our free text tools.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
        {tools.map((t, i) => (
          <a key={i} href={t.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}>
            <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
              <span style={{ fontSize: "2rem" }}>{t.icon}</span>
              <div><div style={{ fontWeight: 700, fontSize: "1rem" }}>{t.title}</div><div style={{ fontSize: "0.875rem", color: "#64748b" }}>{t.desc}</div></div>
            </div>
          </a>
        ))}
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>All text processing is done in your browser. Nothing is uploaded to any server. Privacy guaranteed. <a href="/en" style={{ color: "#2563eb" }}>← Back to Home</a></p>
      </div>
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Choosing the right text tool for the job"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Text work splits into three broad tasks: measuring, transforming, and generating. Counters and character limit checkers measure an existing string, so you can fit a post, a meta description, or a title within a platform limit. Converters change case, encoding, or format without altering the meaning. Generators create new text from a prompt or a template, and their output always needs a human pass before it is used."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Picking well starts with the output you need. If a task must be exact and reversible, use a transform tool; if it must fit a hard limit, reach for a counter; if it must be original, use a generator and then edit. Mixing these up wastes time, because a generator cannot guarantee a character count and a counter cannot rewrite a clumsy sentence for you."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Working with Arabic and mixed-direction text"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Arabic introduces issues that tools built only for English often mishandle. Counting by spaces is a rough guide at best, since the count changes when diacritics are present, and punctuation attached to a word can be read as part of it. Mixed Arabic and Latin lines also move the caret in ways that surprise editors, so check the result visually rather than trusting the cursor position alone."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"When you copy text between tools, watch for characters that look identical but are encoded differently, such as the Arabic and Latin forms of a comma or the two kinds of hyphen. These hidden differences can break a duplicate check or a search. Paste into a plain-text field first when in doubt, and keep a copy of the original in case a transformation is not what you wanted."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Frequently Asked Questions</h2>
        {[
          { q: "How does the word counter handle Arabic and English text?", a: "It counts words separated by spaces, characters with and without spaces, sentences, paragraphs, and reading time at 200 words/minute. The input limit is typically 100,000 characters. Arabic text is counted by actual spaces, with diacritics included as characters unless you strip them first." },
          { q: "What is the difference between the case conversion modes?", a: "UPPERCASE makes all letters capitals, lowercase makes them small, Title Case capitalizes each word, and Sentence case capitalizes sentence starts only. Developer modes like camelCase, snake_case, and kebab-case help with variable and file naming, applied instantly to pasted text." },
          { q: "How does the Numbers to Words converter work?", a: "It converts digits into written words, e.g., 1250 becomes one thousand two hundred fifty, supporting masculine/feminine forms in Arabic and decimal fractions. It typically handles numbers up to trillions and is used on checks and official documents to prevent numeric tampering." },
          { q: "How accurate are the AI Content Detector and Plagiarism Checker?", a: "AI detectors return a probability score, not a verdict, and often misjudge short or human-edited text. The free plagiarism checker compares against limited databases, so treat results as a first indicator and verify citations manually before relying on them academically." },
        ].map((f, i) => (
          <div key={i} style={{ border: "1px solid #f1f5f9", borderRadius: "12px", marginBottom: "8px", overflow: "hidden" }}>
            <div style={{ padding: "12px 14px", background: "#f8fafc", fontWeight: 600, fontSize: "0.95rem" }}>{f.q}</div>
            <div style={{ padding: "12px 14px", fontSize: "0.9rem", color: "#475569", lineHeight: 1.6 }}>{f.a}</div>
          </div>
        ))}
      </div>

    </div>
  );
}
