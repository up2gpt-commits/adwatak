import type { Metadata } from "next";
import { categoryAlternates } from "@/lib/category-alternates";

export const metadata: Metadata = {
  title: "Developer Tools — Web & Coding",
  description: "Free developer tools: JSON Formatter, Base64 Encoder, Hash Generator, CSS Minifier, Markdown Editor, IP Lookup, URL Encoder, SEO Audit, Keyword Research, and SEO Content Generator.",
  alternates: { canonical: "https://adwatak.cloud/en/category/dev", languages: categoryAlternates("dev") },
};

const tools = [
  { title: "JSON Formatter", icon: "📋", href: "/en/tools/json-formatter", desc: "Format, beautify, and validate JSON with syntax highlighting" },
  { title: "Base64 Encoder", icon: "🔄", href: "/en/tools/base64-encoder", desc: "Encode and decode Base64 for text and images" },
  { title: "Hash Generator", icon: "#️⃣", href: "/en/tools/hash-generator", desc: "MD5, SHA-1, SHA-256, SHA-512 instant hashes" },
  { title: "CSS Minifier", icon: "🗜️", href: "/en/tools/css-minifier", desc: "Minify and format CSS code in one click" },
  { title: "Markdown Editor", icon: "✏️", href: "/en/tools/markdown-editor", desc: "Write Markdown with live preview" },
  { title: "IP Lookup", icon: "🌐", href: "/en/tools/ip-lookup", desc: "Look up any IP address geographic info" },
  { title: "URL Encoder", icon: "🔗", href: "/en/tools/encoder", desc: "Instant URL encode, decode, and escape" },
  { title: "SEO Audit", icon: "🔍", href: "/en/tools/seo-audit", desc: "Complete SEO analysis and error report" },
  { title: "Keyword Research", icon: "🎯", href: "/en/tools/keyword-research", desc: "Find suggested keywords for SEO growth" },
  { title: "SEO Content Generator", icon: "✨", href: "/en/tools/seo-content-generator", desc: "Generate SEO-optimized content with AI" },
  { title: "UUID Generator", icon: "🔑", href: "/en/tools/uuid-generator", desc: "Unique v4/v7 IDs for databases and APIs" },
];

export default function DevCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://adwatak.cloud/en" },
      { "@type": "ListItem", position: 2, name: "Developer Tools", item: "https://adwatak.cloud/en/category/dev" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Developer Tools",
    numberOfItems: 11,
    itemListElement: tools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.title,
      url: `https://adwatak.cloud${t.href}`,
    })),
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I use the JSON Formatter in Developer Tools?",
        acceptedAnswer: { "@type": "Answer", text: "Paste or upload JSON and the tool validates syntax then pretty-prints it with 2- or 4-space indentation. Size limits are typically a few megabytes. Errors report the exact line and column, catching trailing commas or missing quotes before the data reaches your application." },
      },
      {
        "@type": "Question",
        name: "What is the difference between Base64 and a Hash Generator?",
        acceptedAnswer: { "@type": "Answer", text: "Base64 is reversible encoding that converts text to transport-safe ASCII, inflating size by about 33%. A Hash Generator produces a one-way MD5, SHA-1, or SHA-256 digest that cannot be reversed, so use hashing to verify file integrity or store passwords, never Base64 for security." },
      },
      {
        "@type": "Question",
        name: "How does a CSS Minifier reduce stylesheet size?",
        acceptedAnswer: { "@type": "Answer", text: "It strips comments, whitespace, and line breaks and shortens values, typically cutting 20–40% of file size. After minifying, verify rules still parse, since removing a required space can break calc() expressions or descendant selectors. Always keep the unminified source for editing." },
      },
      {
        "@type": "Question",
        name: "How do IP Lookup and SEO Audit help my website?",
        acceptedAnswer: { "@type": "Answer", text: "IP Lookup returns country, ISP, and approximate coordinates for any IPv4 or IPv6 address, useful for diagnosing geo-blocking. SEO Audit checks title, meta description, H1 tags, robots.txt, and links, then lists concrete fixes to improve crawlability and search rankings." },
      },
    ],
  };
  return (
    <div className="max-w-[900px] mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">Developer Tools</span>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <nav className="text-xs text-gray-400 mb-5 flex items-center gap-2">
        <a href="/en" className="text-blue-600 no-underline">Home</a>
        <span>›</span>
        <span className="text-gray-500">Developer</span>
      </nav>
      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">💻 Developer Tools</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          Professional free tools for web developers and engineers. JSON Formatter to beautify and validate your API responses, Base64 Encoder/Decoder for encoding text and images, Hash Generator for file integrity checks with MD5 and SHA-256. CSS Minifier compresses stylesheets for production, while Markdown Editor offers real-time preview. IP Lookup reveals geographic and ISP details for any address, and URL Encoder handles encoding and decoding. Also included: SEO Audit for site analysis, Keyword Research for content strategy, SEO Content Generator with AI, and UUID Generator for unique identifiers in databases and APIs.
        </p>
      </div>
      <div className="tools-grid">
        {tools.map((tool) => (
          <a key={tool.href} href={tool.href} className="tool-card">
            <div className="tool-card-inner">
              <span className="tool-icon">{tool.icon}</span>
              <div>
                <h3 className="tool-title">{tool.title}</h3>
                <p className="tool-desc">{tool.desc}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        {[
          { q: "What is the difference between JSON Formatter and JSON Validator?", a: "A JSON Formatter beautifies and indents your code for readability. A JSON Validator checks whether your JSON syntax is correct and pinpoints errors. Our tool combines both features in one interface." },
          { q: "Are these tools safe for sensitive data?", a: "Yes — all tools run entirely in your browser. No data is uploaded to any server, so your information stays private and secure at all times." },
          { q: "How do I generate a hash for a large file?", a: "Use the Hash Generator: paste your text or upload a file, and it will instantly produce MD5, SHA-1, SHA-256, or SHA-512 hashes. Useful for verifying downloads and comparing files." },
          { q: "What does an SEO Audit check?", a: "An SEO Audit scans your page for issues with titles, meta descriptions, headings structure, and links. The report highlights strengths, weaknesses, and actionable recommendations to improve search rankings." },
        ].map((faq, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{faq.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{faq.a}</div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href="/en" className="text-blue-600 no-underline font-semibold">← Back to all tools</a>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Frequently Asked Questions</h2>
        {[
          { q: "How do I use the JSON Formatter in Developer Tools?", a: "Paste or upload JSON and the tool validates syntax then pretty-prints it with 2- or 4-space indentation. Size limits are typically a few megabytes. Errors report the exact line and column, catching trailing commas or missing quotes before the data reaches your application." },
          { q: "What is the difference between Base64 and a Hash Generator?", a: "Base64 is reversible encoding that converts text to transport-safe ASCII, inflating size by about 33%. A Hash Generator produces a one-way MD5, SHA-1, or SHA-256 digest that cannot be reversed, so use hashing to verify file integrity or store passwords, never Base64 for security." },
          { q: "How does a CSS Minifier reduce stylesheet size?", a: "It strips comments, whitespace, and line breaks and shortens values, typically cutting 20–40% of file size. After minifying, verify rules still parse, since removing a required space can break calc() expressions or descendant selectors. Always keep the unminified source for editing." },
          { q: "How do IP Lookup and SEO Audit help my website?", a: "IP Lookup returns country, ISP, and approximate coordinates for any IPv4 or IPv6 address, useful for diagnosing geo-blocking. SEO Audit checks title, meta description, H1 tags, robots.txt, and links, then lists concrete fixes to improve crawlability and search rankings." },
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
