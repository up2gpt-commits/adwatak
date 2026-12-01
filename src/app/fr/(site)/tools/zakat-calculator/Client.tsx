"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema ,howToSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";

function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }

const faqs = [
  {
    "question": "Qu'est-ce que la Zakat ?",
    "answer": "La Zakat est le troisième pilier de l'islam — une aumône obligatoire de 2,5 % du patrimoine détenu pendant une année lunaire. Elle s'applique aux liquidités, à l'or, à l'argent, aux investissements, au stock commercial et aux revenus locatifs dépassant le seuil du Nisab."
  },
  {
    "question": "Qu'est-ce que le Nisab ?",
    "answer": "Le seuil minimum de richesse avant que la Zakat ne soit due. Nisab = valeur de 85 g d'or ou de 595 g d'argent (utilisez la valeur la plus basse, celle de l'argent, pour inclure davantage de personnes). En 2024 : environ 5 000 à 6 000 $ (85 g d'or) ou 500 à 600 $ (595 g d'argent). La plupart des savants recommandent le Nisab basé sur l'argent."
  },
  {
    "question": "Quels biens sont éligibles à la Zakat ?",
    "answer": "Liquidités (comptes bancaires, épargne), or et argent (y compris bijoux selon la plupart des savants), actions et investissements, stock commercial (hors immobilisations), revenus locatifs, cryptomonnaies (consensus croissant), prêts que vous vous attendez à recouvrer."
  },
  {
    "question": "Quels biens sont exonérés de la Zakat ?",
    "answer": "Résidence principale, véhicule personnel, matériel professionnel, mobilier domestique, dettes envers autrui, salaire avant sa réception, comptes de retraite (401k/IRA — parts non acquises ou inaccessibles). Point contesté par certains savants."
  },
  {
    "question": "Quand la Zakat est-elle due ?",
    "answer": "Après une année lunaire (355 jours) de richesse au-dessus du Nisab. Choisissez une date fixe (ex. : 1er Ramadan) pour simplifier le calcul. Payez à tout moment de l'année. Beaucoup paient pendant le Ramadan pour des récompenses multipliées."
  },
  {
    "question": "Qui reçoit la Zakat ?",
    "answer": "Huit catégories selon le Coran (9:60) : les pauvres, les indigents, les responsables de la Zakat, ceux dont les cœurs sont à concilier, les esclaves/captifs, les endettés, pour la cause d'Allah (fi sabilillah) et le voyageur en détresse."
  },
  {
    "question": "La Zakat peut-elle être payée à l'avance ?",
    "answer": "Oui, vous pouvez payer la Zakat avant la fin de l'année si vous êtes certain que votre richesse restera au-dessus du Nisab. Certains savants autorisent le paiement avec quelques mois d'avance. Calculez en fin d'année et payez immédiatement — ne tardez pas."
  },
  {
    "question": "Zakat on gold jewelry?",
    "answer": "La plupart des savants : les bijoux en or sont soumis à la Zakat au taux de 2,5 %. Certains (école hanafite) : les bijoux à usage licite sont exempts. Par précaution, calculez la Zakat sur la valeur des bijoux. Consultez votre savant pour sa décision."
  },
  {
    "question": "Zakat on stocks?",
    "answer": "Deux méthodes : (1) 2,5 % de la valeur totale des actions (plus simple, conservateur). (2) Zakat uniquement sur la part représentant les actifs de l'entreprise (trésorerie + stocks + créances). Pour les fonds indiciels : la méthode 1 est plus simple. Pour les actions individuelles : la méthode 2 est plus précise."
  },
  {
    "question": "Zakat on rental income?",
    "answer": "Le zakat représente 2,5 % du revenu locatif net perçu au cours de l'année (après déduction des frais et des remboursements d'hypothèque). Pas sur la valeur du bien lui-même. Si loyer = 24 000 $/an, frais = 8 000 $, net = 16 000 $, zakat = 400 $."
  },
  {
    "question": "La Zakat peut-elle être donnée à la famille ?",
    "answer": "Oui, aux proches éligibles dont vous n'avez pas l'obligation de subvenir aux besoins : frères et sœurs, cousins, tantes, oncles, parents par alliance. Pas aux parents, aux enfants ni au conjoint (vous devez les subvenir de toute façon). L'intention compte — donnez en tant que zakat, pas en cadeau."
  },
  {
    "question": "La Zakat peut-elle être donnée à des non-musulmans ?",
    "answer": "Selon Abu Hanifa et de nombreux savants contemporains : le zakat peut être donné aux non-musulmans pauvres, en particulier ceux dans le besoin. Cela renforce les liens communautaires. La majorité des savants s'accordent pour dire qu'il peut être versé à « ceux qu'il faut rallier »."
  }
];

const relatedTools = [

  { title: "Calculateur d'or", icon: "🥇", href: "/fr/tools/gold-calculator" },
  { title: "Inheritance Calculator", icon: "📜", href: "/fr/tools/inheritance-calculator" },
  { title: "Convertisseur Hijri", icon: "🌙", href: "/fr/tools/hijri-converter" },
  { title: "Heures de Prière", icon: "🕌", href: "/fr/tools/prayer-times" },
  { title: "Intérêts Composés", icon: "📈", href: "/fr/tools/compound-interest" },
  { title: "Marge Bénéficiaire", icon: "📐", href: "/fr/tools/profit-margin" },
  { title: "Caméra Qibla (RA)", icon: "📸", href: "/fr/tools/qibla-camera" },
    { title: "Direction de la Qibla", icon: "🧭", href: "/fr/tools/qibla-direction" },
    { title: "Calculateur de Omra", icon: "🕋", href: "/fr/tools/umrah-calculator" },
    { title: "Compteur Tasbih", icon: "📿", href: "/fr/tools/tasbeeh-counter" },
    { title: "Fidyah et Kaffarah", icon: "🌲", href: "/fr/tools/fidyah-kaffarah" },
];

const seoContent = [
  "Notre Calculateur de Zakat aide les musulmans à calculer précisément leur obligation annuelle de Zakat. Saisissez votre épargne en espèces, la valeur de votre or/argent, vos investissements et votre stock professionnel. Le calculateur vérifie automatiquement le seuil de Nisab et calcule 2,5 % des biens assujettis à la Zakat.",
  "Example: $15,000 in savings, $5,000 in gold, $10,000 in stocks, $3,000 business inventory. Total Zakatable wealth = $33,000. Above Nisab ($500-6,000 depending on calculation). Zakat = $33,000 × 2.5% = $825. Due annually.",
  "Calculation steps: (1) Determine your Zakat date (same day each lunar year). (2) List all Zakatable assets: cash, gold, silver, stocks, business inventory, rental income, cryptocurrency. (3) Subtract immediate debts and expenses. (4) Check if remaining exceeds Nisab. (5) Pay 2.5%.",
  "Nisab de l'or : 85 g × prix actuel de l'or au gramme. Nisab de l'argent : 595 g × prix actuel de l'argent. Utiliser le Nisab de l'argent ($500-600) inclut davantage de patrimoine et est recommandé par de nombreux savants. Consultez les prix actuels de l'or/de l'argent dans notre Calculateur de l'or.",
  "Contenus liés : utilisez notre Calculatrice de l'or pour obtenir une valeur exacte de l'or pour le Zakat. La Calculatrice de succession facilite la planification successoriale islamique. Le Convertisseur hégirien suit l'année lunaire pour la date anniversaire de votre Zakat.",
  "Astuce : Tenez un tableur de Zakat toute l'année. Notez les variations majeures de votre patrimoine chaque trimestre. Le mois de la Zakat venu, les calculs ne prennent que 10 minutes. La charité en Ramadan multiplie les récompenses. Utilisez notre calculatrice pour garantir l'exactitude — une Zakat erronée n'est pas acceptée."
];

export default function Client() {
  const [cash, setCash] = useState("15000");
  const [gold, setGold] = useState("5000");
  const [stocks, setStocks] = useState("10000");
  const [business, setBusiness] = useState("3000");
  const [result, setResult] = useState<{ total: number; nisabCheck: string; zakat: number } | null>(null);

  const calculate = () => {
    const total = [cash, gold, stocks, business].reduce((s, v) => s + (parseFloat(v) || 0), 0);
    const nisab = 500; // using silver nisab
    setResult({ total, nisabCheck: total >= nisab ? "Above Nisab" : "Below Nisab", zakat: total >= nisab ? total * 0.025 : 0 });
  };

  const schemaName = "Calculateur de Zakat";
const schemaDesc = `Online Zakat Calculator - outil gratuit`;
const schemaCategory = "Utility";
const schemaUrl = "https://adwatak.cloud/fr/tools/zakat-calculator";
const breadcrumbItems = [
  { name: "Accueil", url: "https://adwatak.cloud/fr" },
  { name: "Islamique", url: "https://adwatak.cloud/fr/category/islamic" },
  { name: "Calculateur de Zakat", url: "https://adwatak.cloud/fr/tools/zakat-calculator" },
];
return (
    <div className="max-w-[760px] mx-auto">
        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />
        <StructuredData data={faqSchema(faqs)} />
        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      {/* GEO: Speakable — marks key content for AI/voice engines (ChatGPT, Perplexity, Google Assistant) */}
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
      {/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />

      <Breadcrumb category="Outils Islamiques" categorySlug="calculatrices" toolName="Calculateur de Zakat" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">☪️ Calculateur de Zakat</h1>
        <p className="text-sm text-gray-500 mb-6">Calculez votre Zakat annuelle facilement</p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Cash & Savings ($)</label><input type="number" value={cash} onChange={(e) => setCash(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="15000" /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Gold & Silver ($)</label><input type="number" value={gold} onChange={(e) => setGold(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="5000" /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Stocks & Investments ($)</label><input type="number" value={stocks} onChange={(e) => setStocks(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="10000" /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Business Inventory ($)</label><input type="number" value={business} onChange={(e) => setBusiness(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="3000" /></div>
        </div>
        <button onClick={calculate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Calculer la Zakat</button>
      </div>
      {result && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200"><p className="text-xs text-blue-600 mb-1">Total Wealth</p><p className="text-xl font-extrabold text-blue-900">${fmt(result.total)}</p></div>
          <div className="bg-yellow-50 rounded-xl p-5 text-center border border-yellow-300"><p className="text-xs text-yellow-700 mb-1">Status</p><p className="text-xl font-extrabold text-yellow-900">{result.nisabCheck}</p></div>
          <div className="bg-green-50 rounded-xl p-5 text-center border border-green-200"><p className="text-xs text-green-600 mb-1">Zakat Due (2.5%)</p><p className="text-xl font-extrabold text-green-900">${fmt(result.zakat)}</p></div>
        </div>
      )}
      <SEOContent content={seoContent} />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} />
    <ShareButtons lang="fr" />
    </div>
  );
}
