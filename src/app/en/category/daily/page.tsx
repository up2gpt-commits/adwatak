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
  title: "Daily Tools",
  description: "BMI calculator, stopwatch, social character counter. Useful everyday tools.",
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
];

export default function DailyCategory() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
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
    </div>
  );
}
