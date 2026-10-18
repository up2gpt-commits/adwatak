import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/en/category/daily",
    languages: {
      "ar": "https://adwatak.cloud/category/daily",
      "en": "https://adwatak.cloud/en/category/daily",
      "tr": "https://adwatak.cloud/tr/category/daily",
      "id": "https://adwatak.cloud/id/category/daily",
      "x-default": "https://adwatak.cloud/category/daily"
    },
  },
  title: "PDF, Image & Everyday Tools",
  description: "BMI calculator, stopwatch and timer, mosquito repellent sound, video silence remover, social character counter, calorie calculator and more daily tools.",
};

const tools = [
  { title: "BMI Calculator", icon: "⚖️", href: "/en/tools/bmi-calculator", desc: "Body Mass Index — check your ideal weight" },
  { title: "Stopwatch + Timer", icon: "⏱️", href: "/en/tools/stopwatch", desc: "Stopwatch with laps and countdown timer" },
  { title: "Mosquito Repellent Sound", icon: "🦟", href: "/en/tools/mosquito-repellent", desc: "15,000 Hz high-frequency mosquito deterrent" },
  { title: "Silence Remover", icon: "🔇", href: "/en/tools/silence-remover", desc: "Remove or shorten silence from podcasts and recordings" },
  { title: "Video Silence Remover", icon: "🎬", href: "/en/tools/video-silence-remover", desc: "Remove silent parts from video — high-quality MP4" },
  { title: "Social Character Counter", icon: "📱", href: "/en/tools/social-character-counter", desc: "Twitter, Instagram, TikTok & more" },
  { title: "Calorie Calculator", icon: "🔥", href: "/en/tools/calorie-calculator", desc: "Daily calorie needs calculator" },
  { title: "Food Calorie Analyzer", icon: "📸", href: "/en/tools/food-calorie-analyzer", desc: "Calorie analysis from food photo" },
  { title: "Ovulation Calculator", icon: "💡", href: "/en/tools/ovulation-calculator", desc: "Track your fertile window and ovulation days" },
  { title: "Pregnancy Calculator", icon: "🤰", href: "/en/tools/pregnancy-calculator", desc: "Calculate due date, week, and trimester" },
  { title: "Word to PDF Converter", icon: "📄", href: "/en/tools/word-to-pdf", desc: "Convert .docx to PDF — free and private" },
  { title: "PDF to JPG / PNG", icon: "🖼️", href: "/en/tools/pdf-to-jpg", desc: "Convert PDF pages to images — free and private" },
  { title: "ATS Resume Checker", icon: "📄", href: "/en/tools/ats-resume-checker", desc: "Analyze your resume against any job description — keyword matching and score" },
  { title: "Background Remover", icon: "🧰", href: "/en/tools/background-remover", desc: "Remove background from any image with AI — free, no signup, no watermark" },
  { title: "Image to Text (OCR)", icon: "🧰", href: "/en/tools/image-to-text", desc: "Extract text from images using OCR — supports Arabic and English for free" },
  { title: "Image Resizer", icon: "🧰", href: "/en/tools/image-resizer", desc: "Resize images for free — scale up or down without quality loss" },
  { title: "Image Compressor", icon: "🧰", href: "/en/tools/image-compressor", desc: "Reduce image file size — compress JPG and PNG while maintaining quality" },
  { title: "Image to PDF", icon: "🧰", href: "/en/tools/image-to-pdf", desc: "Convert images to PDF — fast conversion with support for multiple images" },
  { title: "YouTube Thumbnail Downloader", icon: "🧰", href: "/en/tools/youtube-thumbnail-downloader", desc: "Download YouTube thumbnails in HD and 4K — free, no signup" },
  { title: "PDF Merger", icon: "🧰", href: "/en/tools/pdf-merger", desc: "Merge multiple PDF files into one — free and fast with no watermark" },
  { title: "PDF Splitter", icon: "🧰", href: "/en/tools/pdf-splitter", desc: "Split PDF into separate pages — extract specific pages or split every page" },
  { title: "PDF Compressor", icon: "🧰", href: "/en/tools/pdf-compressor", desc: "Reduce PDF file size — smart compression while maintaining quality" },
  { title: "PDF to Word", icon: "🧰", href: "/en/tools/pdf-to-word", desc: "Convert PDF to editable Word text — local processing, no file upload needed" },
  { title: "Age Calculator", icon: "🧰", href: "/en/tools/age-calculator", desc: "Calculate your age in Hijri and Gregorian — years, months, days, and your zodiac sign" },
  { title: "Today's Football Matches", icon: "⚽", href: "/en/tools/today-matches", desc: "Today's fixtures, kick-off times and live scores" },
];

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
    numberOfItems: 24,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "BMI Calculator",
              "url": "https://adwatak.cloud/en/tools/bmi-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Stopwatch + Timer",
              "url": "https://adwatak.cloud/en/tools/stopwatch"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Mosquito Repellent Sound",
              "url": "https://adwatak.cloud/en/tools/mosquito-repellent"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Silence Remover",
              "url": "https://adwatak.cloud/en/tools/silence-remover"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Video Silence Remover",
              "url": "https://adwatak.cloud/en/tools/video-silence-remover"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Social Character Counter",
              "url": "https://adwatak.cloud/en/tools/social-character-counter"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Calorie Calculator",
              "url": "https://adwatak.cloud/en/tools/calorie-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Food Calorie Analyzer",
              "url": "https://adwatak.cloud/en/tools/food-calorie-analyzer"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Ovulation Calculator",
              "url": "https://adwatak.cloud/en/tools/ovulation-calculator"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Pregnancy Calculator",
              "url": "https://adwatak.cloud/en/tools/pregnancy-calculator"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "Word to PDF Converter",
              "url": "https://adwatak.cloud/en/tools/word-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "PDF to JPG / PNG",
              "url": "https://adwatak.cloud/en/tools/pdf-to-jpg"
        },
        {
              "@type": "ListItem",
              "position": 13,
              "name": "ATS Resume Checker",
              "url": "https://adwatak.cloud/en/tools/ats-resume-checker"
        },
        {
              "@type": "ListItem",
              "position": 14,
              "name": "Background Remover",
              "url": "https://adwatak.cloud/en/tools/background-remover"
        },
        {
              "@type": "ListItem",
              "position": 15,
              "name": "Image to Text (OCR)",
              "url": "https://adwatak.cloud/en/tools/image-to-text"
        },
        {
              "@type": "ListItem",
              "position": 16,
              "name": "Image Resizer",
              "url": "https://adwatak.cloud/en/tools/image-resizer"
        },
        {
              "@type": "ListItem",
              "position": 17,
              "name": "Image Compressor",
              "url": "https://adwatak.cloud/en/tools/image-compressor"
        },
        {
              "@type": "ListItem",
              "position": 18,
              "name": "Image to PDF",
              "url": "https://adwatak.cloud/en/tools/image-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 19,
              "name": "YouTube Thumbnail Downloader",
              "url": "https://adwatak.cloud/en/tools/youtube-thumbnail-downloader"
        },
        {
              "@type": "ListItem",
              "position": 20,
              "name": "PDF Merger",
              "url": "https://adwatak.cloud/en/tools/pdf-merger"
        },
        {
              "@type": "ListItem",
              "position": 21,
              "name": "PDF Splitter",
              "url": "https://adwatak.cloud/en/tools/pdf-splitter"
        },
        {
              "@type": "ListItem",
              "position": 22,
              "name": "PDF Compressor",
              "url": "https://adwatak.cloud/en/tools/pdf-compressor"
        },
        {
              "@type": "ListItem",
              "position": 23,
              "name": "PDF to Word",
              "url": "https://adwatak.cloud/en/tools/pdf-to-word"
        },
        {
              "@type": "ListItem",
              "position": 24,
              "name": "Age Calculator",
              "url": "https://adwatak.cloud/en/tools/age-calculator"
        }
  ],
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
