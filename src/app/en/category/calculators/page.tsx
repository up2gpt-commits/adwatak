import { categoryTools } from "@/lib/tool-catalog-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/en/category/calculators",
      languages: {
        "ar": "https://adwatak.cloud/category/calculators",
        "en": "https://adwatak.cloud/en/category/calculators",
        "x-default": "https://adwatak.cloud/en/category/calculators"
      },
    },

  title: "Financial Calculators — Loans, VAT & Salary",
  description: "Financial calculators for mortgage, loan, EMI, compound interest, profit margin, UAE and Saudi salary, salary calculator, plus today's gold and currency prices.",
};

const tools = categoryTools("calculators", "en");

export default function CalculatorsCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://adwatak.cloud/en" },
      { "@type": "ListItem", "position": 2, "name": "Financial Calculators", "item": "https://adwatak.cloud/en/category/calculators" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Financial Calculators",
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
        name: "How does the loan calculator compute my monthly installment?",
        acceptedAnswer: { "@type": "Answer", text: "It applies the amortization formula: payment = principal × (monthly rate ÷ (1 − (1 + monthly rate)^−months)). Enter the loan amount, term in years, and annual interest rate to see the monthly payment and total interest paid over the full repayment period." },
      },
      {
        "@type": "Question",
        name: "What is the difference between the UAE and Saudi salary calculators?",
        acceptedAnswer: { "@type": "Answer", text: "The UAE calculator deducts GPSSA social insurance where applicable, while the Saudi one applies GOSI at 9.75% for Saudi nationals and includes housing allowance. Enter your basic salary and allowances to see your actual net pay after deductions." },
      },
      {
        "@type": "Question",
        name: "How do I calculate 15% VAT on an amount?",
        acceptedAnswer: { "@type": "Answer", text: "To add VAT, multiply the amount by 1.15; to extract it from a VAT-inclusive total, divide by 1.15. The VAT calculator instantly shows the pre-tax amount, the tax value, and the final total, supporting common rates of 5% and 15% plus any custom rate." },
      },
      {
        "@type": "Question",
        name: "How does the compound interest calculator grow my money over time?",
        acceptedAnswer: { "@type": "Answer", text: "It uses A = P × (1 + r/n)^(n×t), where P is principal, r the annual rate, n compounding frequency, and t years. Enter amount, rate, term, and frequency to compare against simple interest and see the effect of monthly or annual compounding." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">Financial Calculators</span>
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
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>💰 Financial Calculators</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Free calculators for loans, mortgages, investments, and personal finance.</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>All calculations are performed in your browser. No data is sent to any server. <a href="/en" style={{ color: "#2563eb" }}>← Back to Home</a></p>
      </div>
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Choosing the right financial calculator"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Financial questions fall into a few recurring shapes, and each has a tool that fits. Loan payments use an amortised formula that turns a principal, an interest rate, and a term into a fixed monthly instalment. Compound growth uses a different formula, where the frequency of compounding changes the result. Tax and percentage problems are pure arithmetic, but the common mistake is applying the rate in the wrong order."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Start from the question, not the tool. If you need to know what a purchase will cost each month, an instalment calculator answers it directly. If you need to know what a sum will grow into, reach for the compound-interest tool and set the compounding period to match the account. Reading the formula the tool uses is the fastest way to trust its output."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Reading results carefully before you act"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Every calculator is only as reliable as the figures you type. Check whether the interest rate is annual or monthly and whether the term is in months or years, because swapping the two changes the answer completely. Loan formulas assume a fixed rate, so on a variable product the real payment can move over time and the figure shown is an estimate rather than a promise."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Rates set by law, such as a sales tax or a contribution, change from time to time, so confirm the current value with the relevant authority before relying on it for anything official. Investment projections ignore fees, withdrawals, and taxes unless the tool says otherwise, and none of this is financial advice. All the calculations run in your browser, so your figures are not sent to a server."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Frequently Asked Questions</h2>
        {[
          { q: "How does the loan calculator compute my monthly installment?", a: "It applies the amortization formula: payment = principal × (monthly rate ÷ (1 − (1 + monthly rate)^−months)). Enter the loan amount, term in years, and annual interest rate to see the monthly payment and total interest paid over the full repayment period." },
          { q: "What is the difference between the UAE and Saudi salary calculators?", a: "The UAE calculator deducts GPSSA social insurance where applicable, while the Saudi one applies GOSI at 9.75% for Saudi nationals and includes housing allowance. Enter your basic salary and allowances to see your actual net pay after deductions." },
          { q: "How do I calculate 15% VAT on an amount?", a: "To add VAT, multiply the amount by 1.15; to extract it from a VAT-inclusive total, divide by 1.15. The VAT calculator instantly shows the pre-tax amount, the tax value, and the final total, supporting common rates of 5% and 15% plus any custom rate." },
          { q: "How does the compound interest calculator grow my money over time?", a: "It uses A = P × (1 + r/n)^(n×t), where P is principal, r the annual rate, n compounding frequency, and t years. Enter amount, rate, term, and frequency to compare against simple interest and see the effect of monthly or annual compounding." },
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
