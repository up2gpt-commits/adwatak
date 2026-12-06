"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }const faqs = [
  {
    "question": "Que signifie EMI ?",
    "answer": "Mensualité d'amortissement constant — un montant fixe payé chaque mois couvrant à la fois le capital et les intérêts. Le montant reste constant, mais le ratio évolue : les premiers paiements vont principalement aux intérêts, les derniers principalement au capital."
  },
  {
    "question": "L'EMI est-il le même chaque mois ?",
    "answer": "Oui, le montant en dollars est fixe. Mois 1 d'un prêt de 200 000 $ à 6 % : 1 199 $ au total — 1 000 $ d'intérêts + 199 $ de capital. Au mois 360 : 6 $ d'intérêts + 1 193 $ de capital. Le paiement total ne change jamais."
  },
  {
    "question": "Comment réduire le total des intérêts ?",
    "answer": "Three levers: (1) Extra payments — even $50/month on a 30-year mortgage saves thousands. (2) Refinance to lower rate — dropping 1% usually worth closing costs. (3) Shorter term — 15-year saves ~60% of total interest vs 30-year."
  },
  {
    "question": "Quels facteurs affectent mon EMI ?",
    "answer": "Trois variables : montant du prêt (plus élevé = EMI plus élevée), taux d'intérêt (plus élevé = EMI plus élevée), durée du prêt (plus longue = EMI plus basse mais plus d'intérêts totaux). Utilisez notre calculatrice pour tester différentes combinaisons avant de vous engager."
  },
  {
    "question": "EMI for home loan vs car loan?",
    "answer": "Même formule, chiffres différents. Un prêt immobilier de $300K sur 30 ans à 7 % : EMI = $1,996. Un prêt auto de $40K sur 5 ans à 6 % : EMI = $773. Les prêts immobiliers s'étalent sur plus d'années pour un coût mensuel plus bas."
  },
  {
    "question": "Quelle est la formule de l'EMI ?",
    "answer": "EMI = P × r × (1+r)^n / ((1+r)^n - 1). P = capital du prêt, r = taux d'intérêt mensuel (annuel/12), n = nombre de mois. Notre calculatrice le fait instantanément — il suffit de saisir vos chiffres."
  },
  {
    "question": "Puis-je rembourser par anticipation mon prêt EMI ?",
    "answer": "La plupart des prêteurs autorisent le remboursement anticipé partiel. Même $100 de plus par mois sur un prêt de $50K à 8 % permet d'économiser $7,400 d'intérêts et de réduire le terme de 2.5 ans. Vérifiez les pénalités de remboursement anticipé avant de signer."
  },
  {
    "question": "EMI fixe ou variable ?",
    "answer": "EMI fixe : le montant du paiement reste le même. EMI variable : le paiement évolue lorsque les taux d'intérêt changent. Le fixe est plus sûr pour planifier. Le variable démarre plus bas mais risque d'augmenter."
  },
  {
    "question": "Qu'est-ce que l'EMI à terme échu ?",
    "answer": "Un EMI à terme échu signifie que les intérêts sont calculés sur le solde en début de chaque période. C'est la méthode standard, plus équitable qu'un taux plan. Toutes les grandes banques utilisent cette méthode."
  },
  {
    "question": "L'EMI inclut-il l'assurance ?",
    "answer": "Parfois. Les prêts immobiliers incluent souvent une assurance habitation. Les prêts auto peuvent intégrer une assurance tous risques. Demandez le détail complet de ce qui est inclus dans votre EMI."
  },
  {
    "question": "Que se passe-t-il si je manque un EMI ?",
    "answer": "Late fee charged. After 30 days, credit score drops. After 90 days, loan classified as NPA (non-performing asset). Set up auto-debit to avoid missing payments."
  },
  {
    "question": "EMI vs simple interest — what's the difference?",
    "answer": "Intérêts simples : intérêts calculés uniquement sur le capital initial, répartis de manière égale. EMI : intérêts calculés sur le solde restant dû — plus équitables et plus courants. Pour un prêt de $10K à 10 % sur 1 an, intérêts simples = $10,918 au total, EMI = $10,550 au total."
  }
];const relatedTools = [  { title: "Mortgage Calculator", icon: "🏠", href: "/fr/tools/mortgage-calculator" },  { title: "Calculateur de prêt", icon: "💰", href: "/fr/tools/loan-calculator" },  { title: "Installment Calculator", icon: "📊", href: "/fr/tools/installment-calculator" },  { title: "Intérêts Composés", icon: "📈", href: "/fr/tools/compound-interest" },  { title: "Marge Bénéficiaire", icon: "📐", href: "/fr/tools/profit-margin" },  { title: "VAT Calculator", icon: "🏛️", href: "/fr/tools/vat-calculator" },];const seoContent=[
  "Un calculateur EMI vous indique le montant exact de la mensualité pour tout crédit à taux fixe — prêt immobilier, prêt auto ou crédit à la consommation. Le calcul est le même : votre échéance est calculée pour que le capital et les intérêts soient entièrement remboursés à la fin du terme.",
  "Borrowing $50,000 at 8% over 4 years: monthly EMI = $1,220. Total paid = $58,560. Total interest = $8,560. With a 3-year term: EMI = $1,566, total = $56,376, interest = $6,376. The 3-year term saves $2,184 in interest.",
  "Le tableau d'amortissement montre comment chaque versement se décompose. Première année sur un crédit immobilier de 30 ans de $300K à 7 % : vous versez $23,952 au total, dont $20,841 en intérêts et seulement $3,111 en capital. D'ici la 25e année, c'est l'inverse : la majeure partie de votre versement réduit le capital.",
  "Astuce : arrondissez votre EMI à la hausse. Si votre EMI est de $1,220, versez $1,300. Les $80/mois supplémentaires partent entièrement en capital. Sur un prêt de $50K à 8 %, cela économise $4,100 d'intérêts et réduit le terme de 11 mois. Les petits surversements génèrent des économies massives.",
  "À lire aussi : utilisez notre Loan Calculator pour voir comment différentes durées influencent votre mensualité. L'outil Compound Interest montre l'envers du décor — comment votre argent grandit quand vous êtes le prêteur (investisseur) plutôt que l'emprunteur.",
  "Les entreprises utilisent les calculs EMI pour le financement d'équipements. Les étudiants les utilisent pour comparer des prêts étudiants. Les acheteurs immobiliers les utilisent pour comparer des prêts de 15 ans vs 30 ans. Tout crédit à mensualités fixes utilise la même formule EMI."
];export default function Client() {  const [amount, setAmount] = useState("");  const [rate, setRate] = useState("");  const [years, setYears] = useState("");  const [result, setResult] = useState<{ monthly: number; total: number; interest: number } | null>(null);  const calculate = () => {    const p = parseFloat(amount);    const r = parseFloat(rate) / 100 / 12;    const n = parseFloat(years) * 12;    if (p <= 0 || r <= 0 || n <= 0) return;    const monthly = p * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);    setResult({ monthly, total: monthly * n, interest: monthly * n - p });  };  const schemaName = "Calculateur EMI";const schemaDesc = `Online EMI Calculator - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/installment-calculator";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Calculateurs Financiers", url: "https://adwatak.cloud/fr/category/calculators" },  { name: "Calculateur EMI", url: "https://adwatak.cloud/fr/tools/installment-calculator" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Calculatrices Financières" categorySlug="calculatrices" toolName="Calculateur d'EMI" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">🧮 Calculateur EMI</h1>        <p className="text-sm text-gray-500 mb-6">Calculez vos mensualités EMI avec intérêts et amortissement</p>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Loan Amount ($)</label>          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="50,000" />        </div>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Annual Rate (%)</label>          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} step="0.1" className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="8" />        </div>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Loan Term (Years)</label>          <input type="number" value={years} onChange={(e) => setYears(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="4" />        </div>        <button onClick={calculate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Calculer l'EMI</button>      </div>      {result && (        <div className="grid grid-cols-3 gap-3 mb-6">          <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200">            <p className="text-xs text-blue-600 mb-1">Monthly EMI</p>            <p className="text-xl font-extrabold text-blue-900">${fmt(result.monthly)}</p>          </div>          <div className="bg-green-50 rounded-xl p-5 text-center border border-green-200">            <p className="text-xs text-green-600 mb-1">Total Paid</p>            <p className="text-xl font-extrabold text-green-900">${fmt(result.total)}</p>          </div>          <div className="bg-red-50 rounded-xl p-5 text-center border border-red-200">            <p className="text-xs text-red-600 mb-1">Total Interest</p>            <p className="text-xl font-extrabold text-red-900">${fmt(result.interest)}</p>          </div>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}