"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }const faqs = [
  {
    "question": "Installment vs loan — what's the difference?",
    "answer": "Un prêt vous remet de l'argent immédiatement auprès d'une banque. Un plan d'échéancier vous permet d'acheter un produit précis et de régler le commerçant en plusieurs fois — parfois à 0 % si vous payez dans la période promotionnelle. Les échéancements sont liés à un achat ; un prêt est de l'argent que vous pouvez dépenser librement."
  },
  {
    "question": "Les paiements en plusieurs fois à 0 % sont-ils vraiment gratuits ?",
    "answer": "Dans la plupart des cas, oui — à condition de payer à temps et la totalité avant la date limite. Un paiement manqué déclenche des intérêts rétroactifs de 20-30 % à compter de la date d'achat initiale. Lisez toujours les petites lettres sur les offres à intérêts différés."
  },
  {
    "question": "Comment fonctionne un calculateur de versements ?",
    "answer": "Saisissez le montant total de l'achat, le nombre de mois et le taux d'intérêt (0 % pour les offres promotionnelles). Le calculateur divise le montant total par le nombre de mois avec un intérêt sur solde restant. Vous obtenez le montant exact de la mensualité et le coût total."
  },
  {
    "question": "Quel est le TAEG typique pour un paiement échelonné ?",
    "answer": "Cartes de crédit de magasin : 25-30 % de TAEG. Payer plus tard (Klarna, Afterpay) : 0 % si paiement à l'échéance, mais des frais de retard s'appliquent. Prêts à échéancier bancaires : 7-20 %. Crédits mutuels : 8-18 %. Comparez toujours le TAEG — pas le montant de l'échéance mensuelle."
  },
  {
    "question": "Puis-je payer les versements par anticipation ?",
    "answer": "La plupart des plans permettent un remboursement anticipé. Certains prélèvent de petits frais administratifs. Rembourser un plan de 24 mois en 12 mois permet d'économiser les intérêts restants. Vérifiez les conditions avant de signer."
  },
  {
    "question": "Que se passe-t-il si je manque un paiement échelonné ?",
    "answer": "Frais de retard ($25-40). Impact sur le score de crédit après 30 jours. Les intérêts différés s'appliquent (l'intégralité des intérêts passés est ajoutée). Le financement d'équipements (téléphones, ordinateurs portables) peut être bloqué. Activez le paiement automatique pour l'éviter."
  },
  {
    "question": "Paiement échelonné vs carte de crédit — lequel est le meilleur ?",
    "answer": "Installment: fixed payment, fixed term, known total cost. Credit card: flexible payment, revolving balance, variable interest. Installments are better for planned large purchases. Credit cards are better for everyday spending and rewards."
  },
  {
    "question": "Quels articles sont couramment financés ?",
    "answer": "Electronics (phones, laptops, TVs) — 6-24 months. Furniture — 12-36 months. Appliances — 12-24 months. Auto repairs — 6-12 months. Medical procedures — 6-24 months. Education — 6-12 months."
  },
  {
    "question": "Le paiement échelonné affecte-t-il la cote de crédit ?",
    "answer": "Oui. Les paiements à l'heure renforcent votre historique de crédit. Les retards de paiement l'endommagent. Les nouveaux comptes en versements abaissent temporairement l'âge moyen de vos comptes. Plusieurs demandes de financement en versements sur une courte période signalent un risque aux prêteurs."
  },
  {
    "question": "Quels sont les coûts cachés des paiements échelonnés ?",
    "answer": "Les détaillants fixent souvent les prix plus élevés pour subventionner les offres à 0 %. Vous pourriez payer 800 $ pour un téléphone à 700 $ car le « financement à 0 % » est intégré au prix. Comparez toujours le prix au comptant et le montant total en versements avant l'achat."
  },
  {
    "question": "Devrais-je utiliser le PAAA (Payez plus tard, achetez maintenant) ?",
    "answer": "Le BNPL est pratique mais risqué. 18 % des utilisateurs de BNPL aux États-Unis se sont vu appliquer des frais de retard. Certaines entreprises de BNPL transmettent les impayés aux agences de crédit. Le BNPL est sans problème pour un usage occasionnel, mais dangereux s'il devient une habitude."
  },
  {
    "question": "Comment choisir les conditions de versement ?",
    "answer": "La durée la plus courte que vous pouvez assumer. Un achat de 1 000 $ : 6 mois = 167 $/mois (0 % d'intérêts). 12 mois = 84 $/mois (peut-être 0 % ou taux bas). 24 mois = 42 $/mois + intérêts. Plus long = versement plus faible mais coût total plus élevé."
  }
];const relatedTools = [  { title: "Calculateur de prêt", icon: "💰", href: "/fr/tools/loan-calculator" },  { title: "Calculateur d'EMI", icon: "🧮", href: "/fr/tools/installment-calculator" },  { title: "Mortgage Calculator", icon: "🏠", href: "/fr/tools/mortgage-calculator" },  { title: "Intérêts Composés", icon: "📈", href: "/fr/tools/compound-interest" },  { title: "VAT Calculator", icon: "🏛️", href: "/fr/tools/vat-calculator" },  { title: "Marge Bénéficiaire", icon: "📐", href: "/fr/tools/profit-margin" },];const seoContent=[
  "Un calculateur de paiement en plusieurs fois détermine votre mensualité lorsque vous divisez un achat en parts égales. Saisissez le montant total, le nombre de mois et le taux d'intérêt (0 % pour les offres promotionnelles). Obtenez instantanément le montant exact de votre mensualité et le coût total.",
  "Exemple concret : Un ordinateur portable de $2,000 financé à 0 % sur 12 mois = $167/mois, sans frais supplémentaires. Le même ordinateur à 20 % de TAEG sur 24 mois = $102/mois, total = $2,441 — vous payez $441 d'intérêts. Choisissez le délai le plus court que vous pouvez vous permettre.",
  "Les échéanciers sont proposés par les détaillants (Best Buy, Amazon, Apple), les services BNPL (Klarna, Afterpay, Affirm) et les banques via des cartes de crédit avec option de paiement échelonné. Chaque offre a ses propres conditions, frais et impacts sur le crédit — comparez avant de choisir.",
  "Le piège du 0 % : de nombreuses cartes de magasin proposent des « intérêts différés » plutôt qu'un « TNA de 0 % ». La différence : avec des intérêts différés, ne pas honorer même un seul paiement entraîne l'ajout de tous les intérêts rétroactifs (dès le premier jour) à 20-30 %. Avec un TNA de 0 %, seul le solde restant génère des intérêts.",
  "À ce sujet : utilisez notre Calculateur de prêt pour comparer des plans d'échéancier à des prêts personnels. Le Calculateur de crédit immobilier applique la même logique aux crédits immobiliers. L'outil des intérêts composés montre ce que votre argent pourrait rapporter s'il était investi plutôt que perdu en intérêts.",
  "Stratégie malin : Avant de financer un achat, calculez le coût total avec notre calculatrice. Si les intérêts totaux dépassent 10 % du prix d'achat, envisagez plutôt d'économiser. S'ils sont à 0 %, lancez-vous — mais ne manquez aucune échéance."
];export default function Client() {  const [amount, setAmount] = useState("");  const [months, setMonths] = useState("");  const [rate, setRate] = useState("");  const [result, setResult] = useState<{ monthly: number; total: number } | null>(null);  const calculate = () => {    const a = parseFloat(amount);    const m = parseFloat(months);    const r = parseFloat(rate) / 100 / 12;    if (a <= 0 || m <= 0) return;    const monthly = r > 0 ? a * (r * Math.pow(1 + r, m)) / (Math.pow(1 + r, m) - 1) : a / m;    setResult({ monthly, total: monthly * m });  };  const schemaName = "Calculateur d'Échéances";const schemaDesc = `Online Installment Calculator - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/installment-calculator";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Calculateurs Financiers", url: "https://adwatak.cloud/fr/category/calculators" },  { name: "Calculateur d'Échéances", url: "https://adwatak.cloud/fr/tools/installment-calculator" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Calculatrices Financières" categorySlug="calculatrices" toolName="Calculateur de mensualités" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">📊 Calculateur d'Échéances</h1>        <p className="text-sm text-gray-500 mb-6">Calculez les mensualités pour tout prêt</p>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Total Amount ($)</label>          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="2,000" />        </div>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nombre de mois</label>          <input type="number" value={months} onChange={(e) => setMonths(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="12" />        </div>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Annual Rate (%) — 0 for 0% financing</label>          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} step="0.1" className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="0" />        </div>        <button onClick={calculate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Calculer</button>      </div>      {result && (        <div className="grid grid-cols-2 gap-3 mb-6">          <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200">            <p className="text-xs text-blue-600 mb-1">Monthly Payment</p>            <p className="text-xl font-extrabold text-blue-900">${fmt(result.monthly)}</p>          </div>          <div className="bg-red-50 rounded-xl p-5 text-center border border-red-200">            <p className="text-xs text-red-600 mb-1">Total Cost</p>            <p className="text-xl font-extrabold text-red-900">${fmt(result.total)}</p>          </div>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}