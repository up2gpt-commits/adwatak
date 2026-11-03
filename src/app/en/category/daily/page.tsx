import { categoryTools } from "@/lib/tool-catalog-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/en/category/daily",
    languages: {
      "ar": "https://adwatak.cloud/category/daily",
      "en": "https://adwatak.cloud/en/category/daily",
      "x-default": "https://adwatak.cloud/en/category/daily"
    },
  },
  title: "PDF, Image & Everyday Tools",
  description: "BMI calculator, stopwatch and timer, mosquito repellent sound, video silence remover, social character counter, calorie calculator and more daily tools.",
};

const tools = categoryTools("daily", "en");

export default function DailyCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://adwatak.cloud/en" },
      { "@type": "ListItem", "position": 2, "name": "Daily Tools", "item": "https://adwatak.cloud/en/category/daily" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Daily Tools",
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
        name: "Are the PDF and image tools free, and what are the usage limits?",
        acceptedAnswer: { "@type": "Answer", text: "Yes, all PDF and image tools are free with no signup. The typical file size limit is 20 MB, and files are processed on the server and auto-deleted after one hour. The Word to PDF converter preserves formatting and Arabic fonts." },
      },
      {
        "@type": "Question",
        name: "How is BMI calculated, and is it suitable for athletes?",
        acceptedAnswer: { "@type": "Answer", text: "BMI is weight in kilograms divided by height in meters squared (BMI = kg/m²). Ranges: under 18.5 underweight, 18.5-24.9 normal, 25-29.9 overweight, 30+ obese. It is not reliable for muscular athletes because it cannot distinguish muscle from fat." },
      },
      {
        "@type": "Question",
        name: "How does the video silence remover work, and which formats are supported?",
        acceptedAnswer: { "@type": "Answer", text: "The tool detects silent segments by analyzing audio levels and cuts them automatically while keeping sync. It supports MP4, MOV, MP3, and WAV up to 500 MB. You can adjust the silence threshold and minimum duration before cutting for precise results." },
      },
      {
        "@type": "Question",
        name: "Are the ovulation and pregnancy calculators accurate, and how do they work?",
        acceptedAnswer: { "@type": "Answer", text: "The ovulation calculator uses the rule of day 14 before the next period, so with a 28-day cycle ovulation is around day 14. The pregnancy calculator adds 280 days (40 weeks) to your last period. Results are estimates and vary with irregular cycles, so confirm with your doctor." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">Daily Tools</span>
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
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>🌟 Daily Tools</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Simple and useful tools for your everyday needs.</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>All tools run 100% in your browser — no uploads, no servers. Your data stays on your device. <a href="/en" style={{ color: "#2563eb" }}>← Back to Home</a></p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Frequently Asked Questions</h2>
        {[
          { q: "Are the PDF and image tools free, and what are the usage limits?", a: "Yes, all PDF and image tools are free with no signup. The typical file size limit is 20 MB, and files are processed on the server and auto-deleted after one hour. The Word to PDF converter preserves formatting and Arabic fonts." },
          { q: "How is BMI calculated, and is it suitable for athletes?", a: "BMI is weight in kilograms divided by height in meters squared (BMI = kg/m²). Ranges: under 18.5 underweight, 18.5-24.9 normal, 25-29.9 overweight, 30+ obese. It is not reliable for muscular athletes because it cannot distinguish muscle from fat." },
          { q: "How does the video silence remover work, and which formats are supported?", a: "The tool detects silent segments by analyzing audio levels and cuts them automatically while keeping sync. It supports MP4, MOV, MP3, and WAV up to 500 MB. You can adjust the silence threshold and minimum duration before cutting for precise results." },
          { q: "Are the ovulation and pregnancy calculators accurate, and how do they work?", a: "The ovulation calculator uses the rule of day 14 before the next period, so with a 28-day cycle ovulation is around day 14. The pregnancy calculator adds 280 days (40 weeks) to your last period. Results are estimates and vary with irregular cycles, so confirm with your doctor." },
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
