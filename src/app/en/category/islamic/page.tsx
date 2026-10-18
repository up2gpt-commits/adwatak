import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/en/category/islamic",
    languages: {
      "ar": "https://adwatak.cloud/category/islamic",
      "en": "https://adwatak.cloud/en/category/islamic",
      "tr": "https://adwatak.cloud/tr/category/islamic",
      "id": "https://adwatak.cloud/id/category/islamic",
      "x-default": "https://adwatak.cloud/category/islamic"
    },
  },
  title: "Islamic Tools — Prayer, Qibla & Zakat",
  description: "Islamic tools for inheritance, zakat, Hijri conversion, age, Qibla direction and camera, prayer times, tasbeeh counter, and Umrah cost calculator.",
};

const tools = [
  { title: "Islamic Inheritance Calculator", icon: "📜", href: "/en/tools/inheritance-calculator", desc: "Calculate inheritance shares per Islamic law" },
  { title: "Zakat Calculator", icon: "🕌", href: "/en/tools/zakat-calculator", desc: "Zakat on money, gold, and stocks" },
  { title: "Hijri Converter", icon: "📅", href: "/en/tools/hijri-converter", desc: "Convert between Hijri and Gregorian dates" },
  { title: "Age Calculator", icon: "🎂", href: "/en/tools/age-calculator", desc: "Your age in Hijri and Gregorian" },
  { title: "Qibla Direction", icon: "🧭", href: "/en/tools/qibla-direction", desc: "Find Qibla from your location" },
  { title: "Qibla Camera", icon: "📸", href: "/en/tools/qibla-camera", desc: "AR camera — see the Kaaba direction live" },
  { title: "Prayer Times", icon: "🕐", href: "/en/tools/prayer-times", desc: "Prayer times based on your location" },
  { title: "Tasbeeh Counter", icon: "📿", href: "/en/tools/tasbeeh-counter", desc: "Digital tasbeeh for dhikr" },
  { title: "Umrah Calculator", icon: "🕋", href: "/en/tools/umrah-calculator", desc: "Umrah costs with rituals schedule" },
  { title: "Fidyah & Kaffarah Calculator", icon: "⚖️", href: "/en/tools/fidyah-kaffarah", desc: "Calculate expiation for oaths and more" },
];

export default function IslamicCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://adwatak.cloud/en" },
      { "@type": "ListItem", "position": 2, "name": "Islamic Tools", "item": "https://adwatak.cloud/en/category/islamic" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Islamic Tools",
    numberOfItems: 10,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Islamic Inheritance Calculator",
              "url": "https://adwatak.cloud/en/tools/inheritance-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Zakat Calculator",
              "url": "https://adwatak.cloud/en/tools/zakat-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Hijri Converter",
              "url": "https://adwatak.cloud/en/tools/hijri-converter"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Age Calculator",
              "url": "https://adwatak.cloud/en/tools/age-calculator"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Qibla Direction",
              "url": "https://adwatak.cloud/en/tools/qibla-direction"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Qibla Camera",
              "url": "https://adwatak.cloud/en/tools/qibla-camera"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Prayer Times",
              "url": "https://adwatak.cloud/en/tools/prayer-times"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Tasbeeh Counter",
              "url": "https://adwatak.cloud/en/tools/tasbeeh-counter"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Umrah Calculator",
              "url": "https://adwatak.cloud/en/tools/umrah-calculator"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Fidyah & Kaffarah Calculator",
              "url": "https://adwatak.cloud/en/tools/fidyah-kaffarah"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How does the Zakat Calculator compute zakat on cash and gold?",
        acceptedAnswer: { "@type": "Answer", text: "Zakat is 2.5% of wealth that reaches the nisab and completes one lunar year. Nisab equals 85g gold or 595g silver. Enter your zakatable assets, subtract due debts, then multiply the net total by 0.025 to get the amount owed." },
      },
      {
        "@type": "Question",
        name: "How does the Qibla Direction tool find the correct angle from my location?",
        acceptedAnswer: { "@type": "Answer", text: "It computes the great-circle bearing between your coordinates and the Kaaba (21.4225°N, 39.8262°E) using the Haversine formula, then shows deviation from true north. Use the Qibla Camera to align the arrow, calibrating your device away from metal objects." },
      },
      {
        "@type": "Question",
        name: "What is the difference between Fidyah and Kaffarah in the Fidyah & Kaffarah Calculator?",
        acceptedAnswer: { "@type": "Answer", text: "Fidyah applies per missed fast with a permanent excuse like chronic illness: feeding one poor person a mudd of food. Kaffarah for breaking Ramadan without excuse: fasting two consecutive months, feeding sixty poor people, or freeing a slave. The calculator counts based on your reason." },
      },
      {
        "@type": "Question",
        name: "How accurately does the Hijri Converter change Gregorian dates to Hijri?",
        acceptedAnswer: { "@type": "Answer", text: "It uses the arithmetic Hijri calendar (al-Khwarizmi) with a mean year of 354.367 days, converting via Julian Day Number. Results may differ by one day from the observed lunar calendar, so verify local moon sighting for religious occasions." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">Islamic Tools</span>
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
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>🕌 Islamic Tools</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Essential Islamic tools for Muslims: prayer times, Qibla direction, zakat, and more.</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>All tools work in your browser. No data uploaded. Accurate calculations based on trusted sources. <a href="/en" style={{ color: "#2563eb" }}>← Back to Home</a></p>
      </div>
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Choosing the right tool for each obligation"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Start with the question you are asking. Prayer Times, Qibla Direction, and Qibla Camera all depend on where you are: the first needs coordinates and a calculation convention, the second returns a bearing in degrees from true north, and the third turns that bearing into a live camera overlay. The Hijri Converter and Age Calculator work on dates instead, translating between calendars or expressing an age in both systems."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Money and family questions use a different group. Zakat Calculator handles annual alms on cash, gold, and stocks; Fidyah & Kaffarah Calculator deals with expiation for missed fasts and broken oaths; Islamic Inheritance Calculator distributes an estate; Umrah Calculator estimates costs and ritual timing. Tasbeeh Counter is the simplest: it records repetitions of dhikr and nothing else, so no personal or financial input is involved."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Inputs that change the numbers you see"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Prayer times shift with the calculation method, the juristic preference for twilight, and the latitude of the city, so two apps can legitimately differ by a few minutes. Qibla Direction computes the great-circle bearing from your coordinates to the Kaaba, which means a small location error becomes a small angle error. Near the poles, some prayer-time conventions become impractical and local scholarly guidance matters more than the output."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Zakat depends on the nisab threshold, commonly 85 grams of gold or 595 grams of silver, on deducting immediate liabilities, and on the lunar year of about 354 days rather than the solar year. Inheritance is calculated after debts and a valid bequest, because shares apply to what remains. Fidyah is per missed fast while kaffarah is heavier, and Umrah totals follow your package, transport, and stay rather than a fixed formula."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Frequently Asked Questions</h2>
        {[
          { q: "How does the Zakat Calculator compute zakat on cash and gold?", a: "Zakat is 2.5% of wealth that reaches the nisab and completes one lunar year. Nisab equals 85g gold or 595g silver. Enter your zakatable assets, subtract due debts, then multiply the net total by 0.025 to get the amount owed." },
          { q: "How does the Qibla Direction tool find the correct angle from my location?", a: "It computes the great-circle bearing between your coordinates and the Kaaba (21.4225°N, 39.8262°E) using the Haversine formula, then shows deviation from true north. Use the Qibla Camera to align the arrow, calibrating your device away from metal objects." },
          { q: "What is the difference between Fidyah and Kaffarah in the Fidyah & Kaffarah Calculator?", a: "Fidyah applies per missed fast with a permanent excuse like chronic illness: feeding one poor person a mudd of food. Kaffarah for breaking Ramadan without excuse: fasting two consecutive months, feeding sixty poor people, or freeing a slave. The calculator counts based on your reason." },
          { q: "How accurately does the Hijri Converter change Gregorian dates to Hijri?", a: "It uses the arithmetic Hijri calendar (al-Khwarizmi) with a mean year of 354.367 days, converting via Julian Day Number. Results may differ by one day from the observed lunar calendar, so verify local moon sighting for religious occasions." },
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
