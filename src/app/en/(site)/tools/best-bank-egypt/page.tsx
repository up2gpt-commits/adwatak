import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import BestBankEgyptClient from "@/app/components/BestBankEgyptClient";
import BestBankStaticTable from "@/app/components/BestBankStaticTable";
import FAQSection from "@/app/components/FAQSection";
import RelatedTools from "@/app/components/RelatedTools";
import StructuredData, {
  breadcrumbSchema,
  faqSchema,
  toolSchema,
} from "@/app/components/StructuredData";

const PAGE_URL = "https://adwatak.cloud/en/tools/best-bank-egypt";
const TITLE =
  "Best Bank in Egypt 2026 — Find Your Ideal Bank Account | Adwatak";
const DESCRIPTION =
  "Not sure which bank to open an account with? Answer 5 quick questions to get the top 3 Egyptian banks for youth, freelancers, USD transfers, high savings yields, or low fees — with an instant comparison.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "best bank in Egypt 2026",
    "open bank account with national ID only",
    "best youth bank account no minimum",
    "best bank for freelancers in Egypt",
    "USD account Egypt PayPal",
    "highest savings account interest Egypt",
    "compare Egyptian banks",
    "QNB Bebasata",
    "Mashreq Neo",
    "CIB Bedaya",
    "NBE Mostakbal",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      ar: "https://adwatak.cloud/tools/best-bank-egypt",
      en: PAGE_URL,
      "x-default": PAGE_URL,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Adwatak",
    title: "Which Bank Is Right for You in Egypt? Compare the Best Banks (2026)",
    description:
      "A free tool that recommends your top 3 Egyptian banks based on your needs: youth account with no minimum, freelance and USD transfers, highest savings yield, or lowest fees.",
    url: PAGE_URL,
    images: [
      {
        url: "https://adwatak.cloud/og-en.png",
        width: 1200,
        height: 630,
        alt: "Which bank is right for you in Egypt? Compare the best banks — Adwatak",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Which Bank Is Right for You in Egypt? | Adwatak",
    description:
      "Answer 5 quick questions and get your top 3 Egyptian banks with an instant comparison of minimums, fees, yields, and USD support.",
    images: ["https://adwatak.cloud/og-en.png"],
  },
};

const faqs = [
  {
    question:
      "What is the best bank in Egypt for opening an account with no minimum and a national ID only?",
    answer:
      "Among the most popular options for opening an account with your national ID only and no minimum balance are QNB Bebasata (no monthly admin fees for life), Mashreq Neo, NBE Mostakbal Savings, Banque du Caire Waffar, and CIB Bedaya. Final requirements vary by branch and documents, so confirm with the bank before opening.",
  },
  {
    question:
      "What is the best bank account in Egypt for freelancers receiving USD?",
    answer:
      "For international IBAN transfers in USD, many freelancers choose Banque Misr (USD savings from USD 50 with ID only), NBE, or Mashreq Neo. For a USD debit card linked directly to PayPal, QNB and the Arab African International Bank (AAIB) are among the strongest options; check income-document requirements at the branch.",
  },
  {
    question: "Can I open a bank account in Egypt at age 15 without a guardian?",
    answer:
      "Yes. Under the Central Bank of Egypt's financial-inclusion initiative, most banks allow young people aged 15+ to open an account with a national ID only, including NBE Mostakbal, Mashreq Neo, Banque du Caire Waffar, and youth accounts at Banque Misr and AlexBank. Required documents can vary by bank.",
  },
  {
    question: "Which savings account has the highest yield in Egypt in 2026?",
    answer:
      "The highest rate depends on the balance tier. For small and medium balances, Mashreq Neo offers competitive yields of up to 16% monthly (or 15% daily on its Day-by-Day account) from EGP 5,000. For balances above EGP 100,000, Banque Misr Super Cash and CIB Everyday Savers offer higher tiers. Rates change with Central Bank and bank decisions.",
  },
  {
    question: "Is this bank recommendation tool free?",
    answer:
      "Yes. The tool is completely free with no signup. Answer the questions to see your top 3 bank matches, then change your answers or try different scenarios as often as you like.",
  },
  {
    question: "Are the interest rates and fees shown guaranteed?",
    answer:
      "No. The data is indicative, based on publicly announced Egyptian bank terms during 2026, and is subject to change by Central Bank of Egypt decisions and each bank's tariff. The tool is not financial advice and does not guarantee approval; always verify the latest terms on the bank's official website or with customer service before opening an account.",
  },
];

const related = [
  { title: "Personal Loan Calculator", icon: "💰", href: "/en/tools/loan-calculator" },
  { title: "Installment Calculator", icon: "🧾", href: "/en/tools/installment-calculator" },
  { title: "EMI Calculator", icon: "🏦", href: "/en/tools/emi-calculator" },
  { title: "Salary Calculator", icon: "💵", href: "/en/tools/salary-calculator" },
  { title: "Gold Calculator", icon: "🥇", href: "/en/tools/gold-calculator" },
];

export default function BestBankEgyptPage() {
  const schemas = [
    toolSchema(
      "Which Bank Is Right for You in Egypt? — Smart Bank Matcher",
      DESCRIPTION,
      PAGE_URL,
      "en",
      "FinanceApplication",
    ),
    faqSchema(faqs),
    breadcrumbSchema([
      { name: "Home", url: "https://adwatak.cloud/en" },
      { name: "All Tools", url: "https://adwatak.cloud/en/tools" },
      { name: "Best Bank in Egypt", url: PAGE_URL },
    ]),
  ];

  return (
    <div className="mx-auto max-w-5xl">
      {schemas.map((schema, index) => (
        <StructuredData key={index} data={schema} />
      ))}

      <Breadcrumb
        category="Calculators"
        categorySlug="calculators"
        toolName="Best Bank in Egypt"
        lang="en"
      />

      <header className="text-center">
        <span className="inline-block rounded-full border border-[#C89B3C]/40 bg-[#FBF7EE] px-3 py-1 text-[11px] font-black text-[#8A5A12]">
          Updated 2026 • Free tool by Adwatak
        </span>
        <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-black leading-[1.35] text-[#083B2E] sm:text-4xl">
          Which Bank Is Right for You in Egypt? Compare the Best Banks (2026)
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#5E6B66] sm:text-base">
          Answer 5 quick questions or pick your goal directly, and we will
          recommend your top 3 Egyptian banks with a clear comparison of minimum
          opening balances, admin fees, USD support, and yields.
        </p>
      </header>

      <BestBankEgyptClient lang="en" />

      <article className="mx-auto mt-12 max-w-3xl space-y-8 text-[#3A3129]">
        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            Full Comparison of Popular Bank Accounts in Egypt 2026
          </h2>
          <p className="text-sm leading-8">
            The table below summarises the key account-opening terms at Egypt's
            most popular banks in 2026 so you can compare before visiting a
            branch or applying online. Figures are indicative and can vary by
            balance tier and branch.
          </p>
          <BestBankStaticTable lang="en" />
          <p className="rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-4 text-sm leading-8">
            Before you visit a branch, read the{" "}
            <Link
              href="/en/blog/bank-account-documents-egypt-2026"
              className="font-bold text-[#0C5A46] underline decoration-[#C89B3C] underline-offset-4 hover:text-[#083B2E]"
            >
              2026 checklist of documents required to open a bank account in
              Egypt
            </Link>{" "}
            to prepare the right paperwork for your profile and avoid KYC
            freezes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            How to Choose the Best Bank in Egypt for Your Needs
          </h2>

          <h3 className="text-base font-black text-[#0C5A46]">
            1. Best bank for youth and students with no minimum (ID only)
          </h3>
          <p className="text-sm leading-8">
            If you are 15–21 and want to open an account with your national ID
            only and no income proof, financial-inclusion accounts are the best
            fit. Leading options include NBE Mostakbal Savings, Mashreq Neo,
            Banque du Caire Waffar, and AlexBank Youth Savings. Most include a
            debit card and instant InstaPay integration.
          </p>

          <h3 className="text-base font-black text-[#0C5A46]">
            2. Best bank account for freelancers, USD, and PayPal
          </h3>
          <p className="text-sm leading-8">
            Freelancers in Egypt need to distinguish between receiving
            international IBAN transfers and linking a USD card to PayPal. For
            IBAN transfers, Banque Misr USD savings (from USD 50 with ID only),
            Mashreq Neo USD current, or NBE USD accounts are practical options.
            For a USD debit card linked to PayPal, QNB and the Arab African
            International Bank (AAIB) stand out; check income-document
            requirements at the branch.
          </p>

          <h3 className="text-base font-black text-[#0C5A46]">
            3. Best savings account with the highest monthly or daily yield
          </h3>
          <p className="text-sm leading-8">
            For the highest yield with flexible access, Mashreq Neo offers a
            competitive monthly savings yield and a Day-by-Day account with
            daily interest from EGP 5,000. For balances above EGP 100,000,
            Banque Misr Super Cash and CIB Everyday Savers offer higher tiers
            and more flexibility.
          </p>

          <h3 className="text-base font-black text-[#0C5A46]">
            4. Best digital bank with no admin fees and a fully online process
          </h3>
          <p className="text-sm leading-8">
            If you want to avoid branches and quarterly admin fees, digital
            banks such as QNB Bebasata and Mashreq Neo let you open an account
            from your phone in minutes. QNB Bebasata waives account-opening and
            monthly admin fees for life.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            Quick Comparisons People Search For in Egypt
          </h2>

          <h3 className="text-base font-black text-[#0C5A46]">
            QNB Bebasata vs Mashreq Neo (best digital bank)
          </h3>
          <p className="text-sm leading-8">
            QNB Bebasata wins on zero admin and card-renewal fees for life plus
            the QNB ATM network. Mashreq Neo wins on high daily and monthly
            savings yields and account opening from age 15.
          </p>

          <h3 className="text-base font-black text-[#0C5A46]">
            National Bank of Egypt vs Banque Misr: which is right for you?
          </h3>
          <p className="text-sm leading-8">
            Both have the widest branch and ATM coverage across Egypt. NBE
            Mostakbal is completely free for youth with an EGP 1 million cap,
            while Banque Misr is more flexible for USD savings with ID only from
            USD 50, plus Super Cash for higher balances.
          </p>

          <h3 className="text-base font-black text-[#0C5A46]">
            CIB Bedaya vs NBE Mostakbal
          </h3>
          <p className="text-sm leading-8">
            Both open with your national ID only and no minimum balance. CIB
            Bedaya has one of the best mobile apps in Egypt but charges fees for
            in-branch transactions, so use ATMs and the app. NBE Mostakbal has
            free admin fees and broader ATM coverage.
          </p>
        </section>

        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900">
          <strong>Important disclaimer:</strong> The data, interest rates, and
          fees in this tool are indicative and based on publicly announced
          Egyptian bank terms during 2026. They are subject to change by Central
          Bank of Egypt decisions and each bank's tariff. This tool is not
          financial advice and does not guarantee approval. Always verify the
          latest terms on the bank's official website or with customer service
          before opening an account.
        </section>
      </article>

      <FAQSection faqs={faqs} lang="en" />

      <RelatedTools tools={related} lang="en" />
    </div>
  );
}
