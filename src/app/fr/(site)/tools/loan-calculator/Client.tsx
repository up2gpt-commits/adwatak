"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }const faqs = [
  {
    "question": "Qu'est-ce qu'un prêt personnel ?",
    "answer": "Un crédit personnel est une somme forfaitaire empruntée auprès d'une banque, remboursée en mensualités fixes sur 1 à 7 ans. Aucune garantie requise. Les taux vont de 6 % à 36 % (TAEG). Emprunter $10,000 à 10 % sur 5 ans = 60 mensualités de $212, soit $12,748 au total."
  },
  {
    "question": "Que regardent les prêteurs ?",
    "answer": "Credit score (700+ ideal), debt-to-income ratio (below 36%), employment stability (2+ years helps). Documentation: ID, pay stubs, bank statements, W-2s. Pre-approval checks your rate without a hard credit pull."
  },
  {
    "question": "Comment comparer les offres de prêt ?",
    "answer": "Comparez l'APR (tous frais inclus), le montant total de remboursement et la mensualité par rapport à votre budget. Attention aux frais de constitution du prêt (1-8 % du montant). 10 000 $ à 10 % d'APR avec 5 % de frais de constitution = vous recevez 9 500 $ mais payez des intérêts sur 10 000 $."
  },
  {
    "question": "Puis-je rembourser par anticipation ?",
    "answer": "La plupart des crédits personnels permettent le remboursement anticipé sans pénalité. Rembourser un prêt de $15,000 à 12 % deux ans plus tôt fait économiser environ $1,800. Stratégies : arrondir les mensualités à la hausse ou effectuer des versements quinzainaux (13 par an au lieu de 12)."
  },
  {
    "question": "Qu'est-ce qui influence mon taux d'intérêt ?",
    "answer": "Credit score (biggest factor), income, loan amount, loan term, and debt-to-income ratio. A 720+ score gets you 7-10% APR. Below 630, you might see 25-36% APR. Improve your score before applying."
  },
  {
    "question": "Secured vs unsecured personal loan?",
    "answer": "Les prêts garantis exigent une garantie (véhicule, épargne) — taux plus bas (5-10 %). Les prêts non garantis ne nécessitent aucune garantie — taux plus élevés (7-36 %). Si vous disposez d'une garantie, le prêt garanti est moins cher. Un défaut de remboursement sur un prêt garanti entraîne la perte du bien."
  },
  {
    "question": "Combien de temps prend le financement ?",
    "answer": "Prêteurs en ligne : 1-3 jours ouvrés après approbation. Banques : 3-7 jours. Coopératives de crédit : 2-5 jours. Certains prêteurs proposent un financement le jour même pour les clients existants. Pré-qualifiez-vous avant de postuler pour accélérer le processus."
  },
  {
    "question": "Que se passe-t-il si je manque un paiement ?",
    "answer": "Pénalité de retard (généralement $15-30). Après 30 jours, signalé aux fichiers de crédit — votre score baisse de 60-110 points. Après 90 jours, le compte est transmis en recouvrement. Activez le paiement automatique pour l'éviter."
  },
  {
    "question": "Puis-je obtenir un prêt avec un mauvais crédit ?",
    "answer": "Oui, mais les taux sont élevés (20-36 % d'APR). Options : prêts garantis, prêts en coopérative de crédit, ou un cosignataire. Améliorez d'abord votre score si possible — même 50 points peuvent faire économiser des milliers en intérêts."
  },
  {
    "question": "Quelle est la différence entre le TAEG et le taux d'intérêt ?",
    "answer": "Le taux d'intérêt est le coût de l'emprunt. Le TAEG inclut les intérêts + les frais (montage, traitement). Le TAEG est toujours plus élevé. La loi oblige les prêteurs à divulguer le TAEG. Comparez toujours le TAEG, pas seulement le taux d'intérêt."
  },
  {
    "question": "Combien puis-je emprunter ?",
    "answer": "La plupart des prêteurs proposent de 1 000 $ à 50 000 $. Maximum basé sur le revenu, le crédit et le ratio DTI. Règle générale : la mensualité ne doit pas dépasser 10 % de votre revenu mensuel brut. Utilisez notre calculatrice pour tester des scénarios."
  },
  {
    "question": "Quelles sont les alternatives aux prêts personnels ?",
    "answer": "Balance transfer credit card (0% intro APR), home equity line of credit (HELOC, lower rates), 401(k) loan (borrow from yourself), peer-to-peer lending (LendingClub, Prosper), or borrowing from family."
  }
];const relatedTools = [  { title: "Mortgage Calculator", icon: "🏠", href: "/fr/tools/mortgage-calculator" },  { title: "Calculateur d'EMI", icon: "🧮", href: "/fr/tools/installment-calculator" },  { title: "Installment Calculator", icon: "📊", href: "/fr/tools/installment-calculator" },  { title: "Intérêts Composés", icon: "📈", href: "/fr/tools/compound-interest" },  { title: "Salary Calculator", icon: "💵", href: "/fr/tools/salary-calculator" },  { title: "VAT Calculator", icon: "🏛️", href: "/fr/tools/vat-calculator" },];const seoContent=[
  "Un calculateur de prêt personnel montre le coût réel de l'emprunt — pas seulement le paiement mensuel, mais aussi le total des intérêts que vous paierez sur toute la durée. La plupart des gens comparent uniquement les mensualités, ce qui est exactement ce que les prêteurs veulent que vous pensiez. Notre calculateur révèle l'image complète.",
  "Comment ça marche : Saisissez le montant du prêt (généralement 5 000 $ à 50 000 $), le taux d'intérêt annuel (vérifiez vos offres de pré-approbation) et la durée du prêt (1 à 7 ans). Le calculateur affiche instantanément votre mensualité, le montant total du remboursement et le coût total des intérêts.",
  "Exemple : Prêt de 15 000 $ à 10 % TAEG sur 5 ans. Mensualité = 319 $. Total payé = 19 140 $. Intérêts totaux = 4 140 $. Même prêt sur 3 ans : 484 $/mois, total = 17 421 $, intérêts = 2 421 $. Vous économisez 1 719 $ en choisissant 3 ans au lieu de 5.",
  "Votre pointage de crédit a un impact direct sur votre taux. Un score de 760+ pourrait obtenir un TAEG de 7 % (15 000 $/5 ans = 297 $/mois, 2 820 $ d'intérêts). Un score de 640 pourrait obtenir un TAEG de 18 % (15 000 $/5 ans = 381 $/mois, 7 860 $ d'intérêts). La différence : 5 040 $ d'intérêts supplémentaires simplement à cause du pointage de crédit.",
  "Attention aux frais cachés : frais de dossier (1 à 8 % déduits d'avance), pénalités de remboursement anticipé (rares mais vérifiez), frais de retard (15 à 30 $). Notre calculateur se concentre sur le calcul de base du prêt. Ajoutez manuellement les frais estimés pour obtenir votre coût réel.",
  "Lien interne : Utilisez notre calculateur de prêt avec le calculateur hypothécaire si vous consolidez des dettes. Comparez avec le calculateur EMI pour des structures de remboursement alternatives. Ajoutez à vos favoris l'outil d'intérêts composés pour voir comment le même argent pourrait fructifier s'il était investi.",
];export default function Client() {  const [amount, setAmount] = useState("");  const [rate, setRate] = useState("");  const [years, setYears] = useState("");  const [result, setResult] = useState<{ monthly: number; total: number; interest: number } | null>(null);  const calculate = () => {    const p = parseFloat(amount);    const r = parseFloat(rate) / 100 / 12;    const n = parseFloat(years) * 12;    if (p <= 0 || r <= 0 || n <= 0) return;    const monthly = p * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);    setResult({ monthly, total: monthly * n, interest: monthly * n - p });  };  const schemaName = "Calculateur de Prêt";const schemaDesc = `Online Loan Calculator - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/loan-calculator";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Calculateurs Financiers", url: "https://adwatak.cloud/fr/category/calculators" },  { name: "Calculateur de Prêt", url: "https://adwatak.cloud/fr/tools/loan-calculator" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Calculatrices Financières" categorySlug="calculatrices" toolName="Calculateur de prêt" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">💰 Calculateur de Prêt</h1>        <p className="text-sm text-gray-500 mb-6">Calculez les mensualités de prêt avec intérêts totaux — gratuit</p>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Loan Amount ($)</label>          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="15,000" />        </div>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Annual Interest Rate (%)</label>          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} step="0.1" className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="10" />        </div>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Loan Term (Years)</label>          <input type="number" value={years} onChange={(e) => setYears(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="5" />        </div>        <button onClick={calculate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Calculer</button>      </div>      {result && (        <div className="grid grid-cols-3 gap-3 mb-6">          <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200">            <p className="text-xs text-blue-600 mb-1">Monthly Payment</p>            <p className="text-xl font-extrabold text-blue-900">${fmt(result.monthly)}</p>          </div>          <div className="bg-green-50 rounded-xl p-5 text-center border border-green-200">            <p className="text-xs text-green-600 mb-1">Total Paid</p>            <p className="text-xl font-extrabold text-green-900">${fmt(result.total)}</p>          </div>          <div className="bg-red-50 rounded-xl p-5 text-center border border-red-200">            <p className="text-xs text-red-600 mb-1">Total Interest</p>            <p className="text-xl font-extrabold text-red-900">${fmt(result.interest)}</p>          </div>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}