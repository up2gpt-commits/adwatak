"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema, howToSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";

function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }
function fmtCurrency(n: number) { return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

const PENSION_RATE = 0.05;
const UI_LOW_CAP = 16000;
const UI_LOW_FEE = 5;
const UI_HIGH_FEE = 10;

const faqs = [
  { question: "Quelles sont les déductions appliquées aux salaires aux EAU?", answer: "Pour les ressortissants émiratis : 5% du salaire de base pour la pension (GPSSA). Pour les non-Émiratis : aucune déduction de pension obligatoire sur le salaire. Assurance chômage (ILOE) depuis 2023 : 5 AED/mois pour les salaires sous 16 000 AED, ou 10 AED/mois pour les salaires de 16 000 AED et plus. Il n'y a pas d'impôt sur le revenu aux EAU — les salaires sont totalement exonérés." },
  { question: "Comment calculer le salaire net aux EAU?", answer: "Salaire net = Salaire brut (Base + Logement + Transport) - Cotisation retraite (Émiratis uniquement) - Assurance chômage. Exemple : Un Émirati gagnant 20 000 AED de base + 10 000 AED logement + 2 000 AED transport = 32 000 AED brut. Retraite = 20 000 × 5% = 1 000 AED. Assurance = 10 AED. Net = 32 000 - 1 000 - 10 = 30 990 AED." },
  { question: "Comment fonctionne le système de retraite aux EAU pour les Émiratis?", answer: "Le système de retraite des EAU (GPSSA) exige que les employés émiratis cotisent 5% de leur salaire de base, les employeurs cotisant 12,5% (plus 2,5% pour l'indemnité de fin de service). Le système fournit un revenu de retraite après 49 ans (avec 20+ ans de service), des prestations d'invalidité et des prestations de décès pour les personnes à charge." },
  { question: "L'assurance chômage est-elle obligatoire aux EAU?", answer: "Oui, le régime d'assurance chômage des EAU (ILOE) est obligatoire depuis janvier 2023 pour tous les employés — Émiratis et expatriés. La cotisation mensuelle est de 5 AED pour les salaires inférieurs à 16 000 AED/mois, et de 10 AED pour les salaires de 16 000 AED et plus. Il fournit une compensation allant jusqu'à 60% du salaire mensuel moyen pendant 3 mois par réclamation." },
  { question: "Les allocations de logement et de transport sont-elles imposables aux EAU?", answer: "Aucun impôt ne s'applique à toutes les composantes du salaire aux EAU — le salaire de base, l'allocation de logement, l'allocation de transport et tous les autres avantages sont totalement exonérés d'impôt. Les EAU fonctionnent avec un système d'impôt sur le revenu nul. L'allocation de logement représente généralement 20 à 40% du salaire de base." },
  { question: "Quel est le salaire minimum aux EAU?", answer: "Les EAU n'ont pas de salaire minimum fédéral couvrant tous les secteurs. Le ministère des Ressources humaines et de l'Émiratisation (MOHRE) fixe des seuils de salaire minimum pour certaines catégories. Dans le secteur privé, les salaires sont déterminés par le contrat de travail. Pour les besoins du visa de travail, le seuil est généralement de 4 000 à 8 000 AED." },
  { question: "Comment les salaires des EAU se comparent-ils aux autres pays du Golfe?", answer: "Les salaires des EAU sont compétitifs par rapport aux autres pays du CCG. L'Arabie Saoudite a des déductions GOSI (9,75%) et Saned (1%) pour les nationaux, tandis que les EAU ont un taux de retraite plus bas (5%) pour les Émiratis et des frais d'assurance fixes minimes. Les deux pays n'ont pas d'impôt sur le revenu. Le coût de la vie à Dubaï et Abou Dabi est généralement plus élevé." },
];

const relatedTools = [
  { title: "Calculateur de Salaire Saoudien", icon: "🇸🇦", href: "/fr/tools/saudi-salary-calculator" },
  { title: "Calculateur de Salaire Net", icon: "💵", href: "/fr/tools/salary-calculator" },
  { title: "Calculateur de TVA", icon: "🏛️", href: "/fr/tools/vat-calculator" },
  { title: "Calculateur d'Or", icon: "🥇", href: "/fr/tools/gold-calculator" },
  { title: "Calculateur de Prêt", icon: "💰", href: "/fr/tools/loan-calculator" },
  { title: "Convertisseur de Devises", icon: "💱", href: "/fr/tools/currency-converter" },
];

const seoContent = [
  "Le Calculateur de Salaire des EAU vous aide à calculer avec précision votre salaire net aux Émirats Arabes Unis. Entrez votre salaire de base, votre allocation de logement et votre allocation de transport pour voir instantanément votre salaire net après les déductions obligatoires — cotisation retraite pour les Émiratis et assurance chômage des EAU. Le calculateur prend en charge les ressortissants émiratis et les expatriés avec des règles de déduction différentes.",
  "Les EAU ont l'une des structures salariales les plus attractives au monde avec zéro impôt sur le revenu. Les principales déductions sont : cotisation retraite obligatoire de 5% du salaire de base pour les Émiratis (GPSSA), et assurance chômage (ILOE) de 5-10 AED par mois pour tous les employés. Les non-Émiratis ne paient pas de cotisation de retraite. Aucun impôt sur le revenu dans les sept émirats.",
  "Mode d'emploi : Entrez votre salaire de base mensuel en AED, ajoutez votre allocation de logement et de transport. Sélectionnez votre nationalité — Émirati ou Non-Émirati — et cliquez sur Calculer. L'outil affiche instantanément : le salaire brut, la déduction retraite, les frais d'assurance et votre salaire net final. Tous les calculs sont effectués dans votre navigateur sans aucune donnée envoyée à un serveur.",
  "Exemple pour un Émirati avec 25 000 AED de base + 8 000 AED logement + 1 500 AED transport : Brut = 34 500 AED. Retraite = 25 000 × 5% = 1 250 AED. Assurance = 10 AED. Net = 34 500 - 1 250 - 10 = 33 240 AED. Pour un non-Émirati : Net = 34 500 - 10 = 34 490 AED.",
  "Pourquoi utiliser le Calculateur de Salaire des EAU d'Adwatak ? Il est entièrement gratuit et ne nécessite aucune inscription. L'outil fonctionne à 100% dans votre navigateur — vos données salariales ne quittent jamais votre appareil. Idéal pour négocier des offres d'emploi à Dubaï ou Abou Dabi, planifier un budget mensuel ou estimer l'impact d'une augmentation.",
];

export default function Client() {
  const [basic, setBasic] = useState("");
  const [housing, setHousing] = useState("");
  const [transport, setTransport] = useState("");
  const [isEmirati, setIsEmirati] = useState(true);
  const [result, setResult] = useState<null | { gross: number; pension: number; uiFee: number; net: number; isEmirati: boolean }>(null);

  const calculate = () => {
    const b = parseFloat(basic) || 0;
    const h = parseFloat(housing) || 0;
    const t = parseFloat(transport) || 0;
    if (b <= 0) return;
    const gross = b + h + t;
    const pension = isEmirati ? b * PENSION_RATE : 0;
    const uiFee = gross >= UI_LOW_CAP ? UI_HIGH_FEE : UI_LOW_FEE;
    const net = gross - pension - uiFee;
    setResult({ gross, pension, uiFee, net, isEmirati });
  };

  const schemaName = "Calculateur de Salaire EAU";
  const schemaDesc = "Calculateur de salaire gratuit pour les EAU — calculez votre salaire net avec les déductions retraite et assurance chômage";
  const schemaCategory = "Finance";
  const schemaUrl = "https://adwatak.cloud/fr/tools/uae-salary-calculator";

  return (<>
    <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "fr", schemaCategory)} />
    <StructuredData data={breadcrumbSchema([{ name: "Accueil", url: "https://adwatak.cloud/fr" }, { name: "Calculatrices Financières", url: "https://adwatak.cloud/fr/category/calculators" }, { name: schemaName, url: schemaUrl }])} />
    <StructuredData data={faqSchema(faqs.map(f => ({ question: f.question, answer: f.answer })))} />
    <StructuredData data={howToSchema("Comment utiliser le Calculateur de Salaire des EAU", "Outil en ligne gratuit. Fonctionne dans votre navigateur. Aucune inscription nécessaire.", [
      { name: "Entrez vos données salariales", text: "Remplissez votre salaire de base, allocation logement et transport en AED" },
      { name: "Sélectionnez votre nationalité", text: "Choisissez Émirati ou Non-Émirati pour appliquer les bonnes règles de déduction" },
      { name: "Calculez", text: "Cliquez sur Calculer pour voir votre salaire brut, les déductions et le salaire net" },
      { name: "Consultez les résultats", text: "Voyez une ventilation détaillée des déductions retraite et assurance" },
    ], "moins d'une minute", "fr")} />
    <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
    <Breadcrumb category="Calculatrices Financières" categorySlug="calculators" toolName="Calculateur de Salaire EAU" lang="fr" />
    <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6">
      <h1 className="text-2xl font-extrabold mb-1">🇦🇪 Calculateur de Salaire EAU</h1>
      <p className="text-sm text-gray-500 mb-6">Calculez votre salaire net après déductions retraite et assurance chômage — EAU</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Salaire de Base (AED)</label>
          <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="20000" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Allocation Logement (AED)</label>
          <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="8000" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Allocation Transport (AED)</label>
          <input type="number" value={transport} onChange={(e) => setTransport(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="1500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nationalité</label>
          <div className="flex gap-2">
            <button onClick={() => setIsEmirati(true)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${isEmirati ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🇦🇪 Émirati</button>
            <button onClick={() => setIsEmirati(false)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${!isEmirati ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🌍 Non-Émirati</button>
          </div>
        </div>
      </div>
      <button onClick={calculate} className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold p-3.5 rounded-xl border-none text-lg cursor-pointer transition-colors">💰 Calculer le Salaire Net</button>
      {result && (
        <div className="mt-6 bg-white rounded-xl border border-[#D4C5A9] p-4 sm:p-6">
          <h2 className="text-lg font-bold mb-4">📊 Détail du Salaire</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
              <p className="text-xs text-green-600 mb-1">Salaire Brut</p>
              <p className="text-xl font-extrabold text-green-900" dir="ltr">AED {fmtCurrency(result.gross)}</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
              <p className="text-xs text-blue-600 mb-1">Salaire Net</p>
              <p className="text-xl font-extrabold text-blue-900" dir="ltr">AED {fmtCurrency(result.net)}</p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Cotisation Retraite (5%) :</span>
              <span className={`font-semibold ${result.isEmirati ? "text-red-600" : "text-green-600"}`} dir="ltr">
                {result.isEmirati ? `- AED ${fmtCurrency(result.pension)}` : "AED 0 (exempté)"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Assurance Chômage :</span>
              <span className="font-semibold text-red-600" dir="ltr">- AED {fmtCurrency(result.uiFee)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2">
              <span>Total des Déductions :</span>
              <span className="text-red-600" dir="ltr">AED {fmtCurrency(result.pension + result.uiFee)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold">
              <span>Taux Net :</span>
              <span>{result.gross > 0 ? ((result.net / result.gross) * 100).toFixed(1) : "0.0"}%</span>
            </div>
          </div>
        </div>
      )}
      <p className="text-xs text-gray-400 mt-4 text-center">Tous les calculs sont des estimations. Retraite Émirati : 5% du salaire de base (GPSSA). Assurance : 5 AED/mois (salaire sous 16 000 AED) ou 10 AED/mois (16 000 AED+). Pas d'impôt sur le revenu aux EAU.</p>
    </div>
    <SEOContent content={seoContent} lang="fr" />
    <FAQSection faqs={faqs} lang="fr" />
    <RelatedTools tools={relatedTools} lang="fr" />
    <ShareButtons url="https://adwatak.cloud/fr/tools/uae-salary-calculator" title="Calculateur de Salaire EAU" />
  </>);
}
