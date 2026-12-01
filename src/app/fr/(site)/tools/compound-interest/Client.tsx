"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }const faqs = [
  {
    "question": "Qu'est-ce que l'intérêt composé ?",
    "answer": "Intérêts gagnés sur les intérêts. Si vous investissez 10 000 $ à 8 % par an, les intérêts de la première année = 800 $ (sur 10 k$). Les intérêts de la deuxième année = 864 $ (sur 10 800 $). Les 64 $ supplémentaires sont le résultat des intérêts composés. Sur 30 ans, 10 k$ deviennent 100 627 $."
  },
  {
    "question": "Intérêt simple vs intérêt composé ?",
    "answer": "Intérêts simples : gagnez 8 % sur 10 k$ = 800 $/an chaque année. Après 30 ans = 34 000 $. Intérêts composés : 8 % sur un solde croissant. Après 30 ans = 100 627 $. La différence de 66 627 $ illustre la puissance de la capitalisation."
  },
  {
    "question": "À quelle fréquence les intérêts doivent-ils être composés ?",
    "answer": "Plus la fréquence est élevée, plus la croissance est importante. 10 k$ à 8 % sur 30 ans : annuellement = 100 627 $, semestriellement = 102 013 $, trimestriellement = 102 942 $, mensuellement = 103 670 $, quotidiennement = 104 044 $. La capitalisation quotidienne n'ajoute que 3,4 % de plus que la capitalisation annuelle."
  },
  {
    "question": "Qu'est-ce que la règle des 72 ?",
    "answer": "Divisez 72 par votre taux annuel pour obtenir le nombre d'années nécessaires pour doubler. À 8 % : 72/8 = 9 ans pour doubler. À 12 % : 6 ans. À 4 % : 18 ans. À 20 % : 3,6 ans. C'est une approximation mentale rapide — précise pour des taux entre 6 et 12 %."
  },
  {
    "question": "De combien ai-je besoin pour prendre ma retraite ?",
    "answer": "Règle empirique : 25 fois vos dépenses annuelles. Si vous avez besoin de 40 k$/an : 1 M$. Si vous avez 30 ans et économisez 500 $/mois à 8 % d'intérêts composés : 500 $ × 12 × (1.08^35 - 1)/0.08 = 1 035 852 $ à 65 ans. Commencez tôt — le temps est votre plus grand atout."
  },
  {
    "question": "Comment la composition s'applique-t-elle à la dette ?",
    "answer": "Les cartes de crédit capitalisent quotidiennement — le pire type. 5 000 $ à 22 % TAEG deviennent 8 380 $ en 3 ans si rien n'est remboursé. Les paiements minimums (100 $/mois) prennent plus de 8 ans et coûtent plus de 4 200 $ d'intérêts. Remboursez vos dettes de carte de crédit avant d'investir."
  },
  {
    "question": "Qu'est-ce que la fréquence de composition ?",
    "answer": "Fréquence de calcul et d'ajout des intérêts : annuellement (1 fois/an), semestriellement (2×), trimestriellement (4×), mensuellement (12×), quotidiennement (365×). La capitalisation continue utilise e^rt. Plus la fréquence est élevée, plus la croissance est marginalement supérieure."
  },
  {
    "question": "L'intérêt composé bat-il l'inflation ?",
    "answer": "Yes if your return exceeds inflation. Historical S&P 500: ~10% average return. Historical inflation: ~3%. Real return = 7%. $10K in stocks over 30 years: $100K nominal, ~$50K in today's dollars. Stocks beat inflation long-term."
  },
  {
    "question": "Qu'est-ce que la composition pour les comptes d'épargne ?",
    "answer": "La plupart des comptes d'épargne à haut rendement capitalisent quotidiennement et versent les intérêts mensuellement. À 4.5 % APY, $10K rapporte $450/an. Après 5 ans = $12,460. Bien moins que les actions, mais garanti (assuré FDIC). Idéal pour les fonds d'urgence."
  },
  {
    "question": "Comment l'âge affecte-t-il la composition ?",
    "answer": "Démarrer à 25 ans plutôt qu'à 35 ans fait une différence colossale. Épargner 200 $/mois à 8 % : de 25 à 65 ans = 699 000 $. De 35 à 65 ans = 298 000 $. Le retard de 10 ans coûte 401 000 $ — plus de la moitié. La première décennie d'investissement est la plus puissante."
  },
  {
    "question": "Quelle est la formule des intérêts composés ?",
    "answer": "A = P(1 + r/n)^(nt). P = capital, r = taux annuel, n = capitalisations par an, t = années. A = montant final. Notre calculateur le fait instantanément. Essayez différentes combinaisons de taux, durée et fréquence avant d'investir."
  },
  {
    "question": "Puis-je perdre de l'argent avec l'intérêt composé ?",
    "answer": "Oui, si l'investissement perd de la valeur (actions, crypto, ETF). Les intérêts composés supposent des rendements positifs. Les mauvaises années, les pertes se composent également. Diversifiez entre actions, obligations et immobilier pour lisser les rendements sur des décennies."
  }
];const relatedTools = [  { title: "Calculateur de prêt", icon: "💰", href: "/fr/tools/loan-calculator" },  { title: "Calculateur d'EMI", icon: "🧮", href: "/fr/tools/emi-calculator" },  { title: "Salary Calculator", icon: "💵", href: "/fr/tools/salary-calculator" },  { title: "Mortgage Calculator", icon: "🏠", href: "/fr/tools/mortgage-calculator" },  { title: "Marge Bénéficiaire", icon: "📐", href: "/fr/tools/profit-margin" },  { title: "VAT Calculator", icon: "🏛️", href: "/fr/tools/vat-calculator" },];const seoContent=[
  "Notre calculateur d'intérêts composés montre comment votre argent grandit lorsque les intérêts génèrent eux-mêmes des intérêts. Saisissez le capital, le taux, la durée et la fréquence de capitalisation pour visualiser la croissance exponentielle de vos placements ou le coût réel de la dette à intérêts composés.",
  "Exemple : 10 000 $ investis à 8 % d'intérêts composés annuels. Après 10 ans : 21 589 $. Après 20 ans : 46 610 $. Après 30 ans : 100 627 $. Sans capitalisation (intérêt simple) : 34 000 $ après 30 ans. La puissance des intérêts composés ajoute plus de 66 000 $.",
  "Le temps est le facteur le plus important. 5 000 $ investis à 8 % de 25 à 65 ans (40 ans) = 108 622 $. Les mêmes 5 000 $ de 35 à 65 ans (30 ans) = 50 313 $. Le retard de 10 ans coûte 58 309 $. Commencez à investir tôt et laissez le temps travailler pour vous.",
  "La fréquence de capitalisation compte : 10 K à 8 % sur 10 ans : annuel = 21 589 $, trimestriel = 22 080 $, mensuel = 22 196 $, quotidien = 22 253 $. La capitalisation mensuelle rapporte environ 3 % de plus qu'annuelle. Utilisez notre simulateur pour visualiser la différence.",
  "Voir aussi : Associez notre simulateur de prêt pour comparer l'emprunt et l'investissement. Le simulateur de salaire vous montre combien vous pourriez économiser. Le simulateur EMI illustre l'envers de la médaille — le coût de l'intérêt composé sur une dette. Utilisez l'intérêt composé avec sagesse.",
  "Albert Einstein aurait qualifié l'intérêt composé de « huitième merveille du monde ». Celui qui le comprend en profite ; celui qui ne le comprend pas en paie le prix. Faites travailler la capitalisation pour vous (investissement) et non contre vous (dette de carte de crédit)."
];export default function Client() {  const [principal, setPrincipal] = useState("10000");  const [rate, setRate] = useState("8");  const [years, setYears] = useState("10");  const [frequency, setFrequency] = useState("12");  const [result, setResult] = useState<{ final: number; interest: number } | null>(null);  const calculate = () => {    const p = parseFloat(principal), r = parseFloat(rate) / 100, t = parseFloat(years), n = parseFloat(frequency);    if (p <= 0 || r <= 0 || t <= 0 || n <= 0) return;    const final = p * Math.pow(1 + r / n, n * t);    setResult({ final, interest: final - p });  };  const schemaName = "Intérêts Composés";const schemaDesc = `Online Compound Interest Calculator - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/compound-interest";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Calculateurs Financiers", url: "https://adwatak.cloud/fr/category/calculators" },  { name: "Intérêts Composés", url: "https://adwatak.cloud/fr/tools/compound-interest" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Calculatrices Financières" categorySlug="calculatrices" toolName="Calculateur d'Intérêts Composés" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">📈 Intérêts Composés</h1>        <p className="text-sm text-gray-500 mb-6">Calculez les intérêts composés avec apports réguliers</p>        <div className="mb-4"><label className="block text-sm font-semibold text-gray-700 mb-1.5">Principal ($)</label><input type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="10000" /></div>        <div className="mb-4"><label className="block text-sm font-semibold text-gray-700 mb-1.5">Annual Rate (%)</label><input type="number" value={rate} onChange={(e) => setRate(e.target.value)} step="0.1" className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="8" /></div>        <div className="mb-4"><label className="block text-sm font-semibold text-gray-700 mb-1.5">Years</label><input type="number" value={years} onChange={(e) => setYears(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="10" /></div>        <div className="mb-4"><label className="block text-sm font-semibold text-gray-700 mb-1.5">Compounding Frequency</label>          <select value={frequency} onChange={(e) => setFrequency(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none bg-white">            <option value="1">Annually</option>            <option value="2">Semi-Annually</option>            <option value="4">Quarterly</option>            <option value="12">Monthly</option>            <option value="365">Quotidien</option>          </select>        </div>        <button onClick={calculate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Calculer</button>      </div>      {result && (        <div className="grid grid-cols-2 gap-3 mb-6">          <div className="bg-green-50 rounded-xl p-5 text-center border border-green-200">            <p className="text-xs text-green-600 mb-1">Final Amount</p>            <p className="text-xl font-extrabold text-green-900">${fmt(result.final)}</p>          </div>          <div className="bg-yellow-50 rounded-xl p-5 text-center border border-yellow-300">            <p className="text-xs text-yellow-700 mb-1">Total Interest</p>            <p className="text-xl font-extrabold text-yellow-900">${fmt(result.interest)}</p>          </div>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}