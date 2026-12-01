"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

const TZ = [
  { l: "Midway", o: -11 }, { l: "Hawaii", o: -10 }, { l: "Alaska", o: -9 }, { l: "Los Angeles", o: -8 },
  { l: "Denver", o: -7 }, { l: "Chicago", o: -6 }, { l: "New York", o: -5 }, { l: "Halifax", o: -4 },
  { l: "São Paulo", o: -3 }, { l: "Açores", o: -1 }, { l: "Londres", o: 0 }, { l: "Paris/Berlin", o: 1 },
  { l: "Athènes", o: 2 }, { l: "Moscou", o: 3 }, { l: "Dubaï", o: 4 }, { l: "Karachi", o: 5 },
  { l: "Dacca", o: 6 }, { l: "Jakarta", o: 7 }, { l: "Shanghai", o: 8 }, { l: "Tokyo", o: 9 },
  { l: "Sydney", o: 11 }, { l: "Auckland", o: 12 },
];
function fmt(o: number): string { const n = new Date(); const d = new Date(n.getTime() + n.getTimezoneOffset() * 60000 + o * 3600000); return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }); }
const fmtDate = (o: number): string => { const n = new Date(); const d = new Date(n.getTime() + n.getTimezoneOffset() * 60000 + o * 3600000); return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); };

const seoContent = [
  "Notre Convertisseur de Fuseaux Horaires vous permet de convertir instantanément l'heure entre deux fuseaux horaires dans le monde. Idéal pour planifier des appels internationaux, des réunions, des voyages et le travail à distance.",
  "Sélectionnez votre fuseau source et votre fuseau cible — obtenez le décalage horaire exact, l'heure actuelle dans les deux fuseaux et voyez si la date change en franchissant la Ligne de Changement de Date.",
  "Avec 22 fuseaux horaires majeurs couvrant tous les continents, notre convertisseur gère les décalages UTC de -11 à +12. Essentiel pour les affaires mondiales, les voyages et la communication transfrontalière.",
  "Comprendre les différences de fuseaux horaires est essentiel dans le monde connecté d'aujourd'hui. Que vous planifiiez un appel Zoom, réserviez des vols ou gériez une équipe mondiale, une conversion précise évite les erreurs coûteuses.",
  "Utilisez notre Convertisseur de Fuseaux Horaires gratuit pour comparer les heures des villes, planifier des réunions internationales et éviter toute confusion entre les fuseaux horaires. Sans inscription.",
];
const faqs = [
  { question: "Comment convertir l'heure entre fuseaux horaires ?", answer: "Sélectionnez vos fuseaux source et cible dans les listes déroulantes. L'outil affiche l'heure actuelle dans les deux et le décalage horaire." },
  { question: "L'outil tient-il compte de l'heure d'été ?", answer: "Oui ! L'outil utilise les décalages UTC standards. Vérifiez toujours pendant les périodes de transition DST." },
  { question: "Qu'est-ce que l'UTC et pourquoi est-il utilisé ?", answer: "UTC (Temps Universel Coordonné) est le standard horaire mondial. Les fuseaux horaires sont définis comme UTC + ou - heures." },
  { question: "Combien de fuseaux horaires sont pris en charge ?", answer: "Nous prenons en charge 22 fuseaux horaires majeurs de UTC-11 à UTC+12, couvrant tous les continents." },
  { question: "Puis-je voir la différence de date ?", answer: "Oui ! Lors de la conversion entre fuseaux avec des décalages importants, la date peut changer. L'outil affiche la date pour chaque fuseau." },
];

export default function Client() {
  const [from, setFrom] = useState(0); const [to, setTo] = useState(3);
  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Convertisseur de Fuseaux Horaires", "Convertissez l'heure entre fuseaux horaires dans le monde — gratuit", "https://adwatak.cloud/fr/tools/timezone-converter", "fr", "Converters")} />
      <StructuredData data={breadcrumbSchema([{ name: "Accueil", url: "https://adwatak.cloud/fr" }, { name: "Convertisseurs", url: "https://adwatak.cloud/fr/tools" }, { name: "Convertisseur de Fuseaux Horaires", url: "https://adwatak.cloud/fr/tools/timezone-converter" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="fr" category="Convertisseurs" categorySlug="tools" toolName="Convertisseur de Fuseaux Horaires" />
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">🌍 Convertisseur de Fuseaux Horaires</h1>
        <p className="text-gray-600 mb-6">Convertissez l'heure entre deux fuseaux horaires instantanément</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">De</label>
            <select value={from} onChange={(e) => setFrom(Number(e.target.value))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {TZ.map((tz, i) => (<option key={i} value={i}>{tz.l} (UTC{tz.o >= 0 ? "+" : ""}{tz.o})</option>))}
            </select>
            <div className="mt-3 p-3 bg-blue-50 rounded-lg text-center"><div className="text-2xl font-bold text-blue-700" dir="ltr">{fmt(TZ[from].o)}</div><div className="text-xs text-blue-500" dir="ltr">{fmtDate(TZ[from].o)}</div><div className="text-xs text-blue-400 mt-1">{TZ[from].l}</div></div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Vers</label>
            <select value={to} onChange={(e) => setTo(Number(e.target.value))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {TZ.map((tz, i) => (<option key={i} value={i}>{tz.l} (UTC{tz.o >= 0 ? "+" : ""}{tz.o})</option>))}
            </select>
            <div className="mt-3 p-3 bg-emerald-50 rounded-lg text-center"><div className="text-2xl font-bold text-emerald-700" dir="ltr">{fmt(TZ[to].o)}</div><div className="text-xs text-emerald-500" dir="ltr">{fmtDate(TZ[to].o)}</div><div className="text-xs text-emerald-400 mt-1">{TZ[to].l}</div></div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">🕐 Tous les Fuseaux Horaires</h2>
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-200"><th className="text-left py-2 px-2 font-medium text-gray-500">Ville</th><th className="text-left py-2 px-2 font-medium text-gray-500">UTC</th><th className="text-right py-2 px-2 font-medium text-gray-500">Heure</th></tr></thead>
          <tbody>{TZ.map((tz) => (<tr key={tz.l} className={`border-b border-gray-100 ${tz.o === TZ[from].o || tz.o === TZ[to].o ? "bg-yellow-50" : ""}`}><td className="py-2 px-2 font-medium">{tz.l}</td><td className="py-2 px-2 text-gray-500">UTC{tz.o >= 0 ? "+" : ""}{tz.o}</td><td className="py-2 px-2 text-right" dir="ltr">{fmt(tz.o)}</td></tr>))}</tbody>
        </table>
      </div>
      <SEOContent content={seoContent} lang="fr" />
      <FAQSection faqs={faqs} lang="fr" />
      <ShareButtons lang="fr" />
    </div>
  );
}
