"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

type Gender = "male" | "female";
type Frame = "small" | "medium" | "large";

interface Result { formula: string; weight: number; range: string; }

function calculateIdealWeight(height: number, gender: Gender, frame: Frame, age: number): Result[] {
  const h = height; const base = h - 152.4;
  let devine: number, robinson: number, miller: number, hamwi: number;
  if (gender === "male") { devine = 50 + 2.3 * base / 2.54; robinson = 52 + 1.9 * base / 2.54; miller = 56.2 + 1.41 * base / 2.54; hamwi = 48 + 2.7 * base / 2.54; }
  else { devine = 45.5 + 2.3 * base / 2.54; robinson = 49 + 1.7 * base / 2.54; miller = 53.1 + 1.36 * base / 2.54; hamwi = 45.5 + 2.2 * base / 2.54; }
  hamwi *= { small: 0.9, medium: 1.0, large: 1.1 }[frame];
  const ageAdj = age > 50 ? 1.02 : age > 30 ? 1.0 : 0.98;
  [devine, robinson, miller, hamwi] = [devine, robinson, miller, hamwi].map(v => v * ageAdj);
  return [
    { formula: "Devine (1974)", weight: Math.round(devine * 10) / 10, range: `${Math.round(devine * 0.9 * 10) / 10} - ${Math.round(devine * 1.1 * 10) / 10}` },
    { formula: "Robinson (1983)", weight: Math.round(robinson * 10) / 10, range: `${Math.round(robinson * 0.9 * 10) / 10} - ${Math.round(robinson * 1.1 * 10) / 10}` },
    { formula: "Miller (1983)", weight: Math.round(miller * 10) / 10, range: `${Math.round(miller * 0.9 * 10) / 10} - ${Math.round(miller * 1.1 * 10) / 10}` },
    { formula: "Hamwi (1964)", weight: Math.round(hamwi * 10) / 10, range: `${Math.round(hamwi * 0.9 * 10) / 10} - ${Math.round(hamwi * 1.1 * 10) / 10}` },
  ];
}

const seoContent = [
  "Notre calculateur de poids idéal utilise quatre formules médicales fiables — Devine, Robinson, Miller et Hamwi — pour estimer votre fourchette de poids santé en fonction du sexe, de la taille, de l'âge et de la corpulence.",
  "Saisissez vos données : choisissez homme ou femme, entrez votre taille en cm, votre âge, et sélectionnez votre corpulence (petite, moyenne, grande). Obtenez des résultats instantanés pour les quatre méthodes.",
  "La formule Devine (1974) est courante en milieu clinique pour le dosage des médicaments. Robinson (1983) et Miller (1983) offrent des calculs affinés. Hamwi (1964) prend en compte la corpulence pour une estimation personnalisée.",
  "Connaître votre poids idéal vous aide à fixer des objectifs de remise en forme réalistes, surveiller les risques pour la santé et maintenir un mode de vie équilibré. C'est un guide — pas un objectif absolu.",
  "Utilisez notre calculateur gratuit pour comparer les résultats entre les formules. Le poids idéal varie selon les individus ; consultez un professionnel de santé pour une évaluation complète.",
];

const faqs = [
  { question: "Qu'est-ce que le poids idéal ?", answer: "Le poids idéal est une fourchette de poids estimée considérée comme optimale pour la santé, basée sur la taille, le sexe et la corpulence. C'est un guide général, pas une cible exacte." },
  { question: "Quelle formule est la plus précise ?", answer: "Aucune formule n'est universellement la plus précise. Devine est courante en clinique. Hamwi ajuste selon la corpulence. Notre calculateur affiche les quatre pour comparaison." },
  { question: "Comment la corpulence affecte-t-elle le poids idéal ?", answer: "La corpulence reflète la structure osseuse — les petites corpulences pèsent généralement moins, les grandes plus. La formule Hamwi ajuste de ±10% selon la corpulence choisie." },
  { question: "Puis-je l'utiliser pour les enfants ou les sportifs ?", answer: "Cet outil est conçu pour les adultes de 18 ans et plus. Les sportifs avec une masse musculaire élevée peuvent obtenir des résultats trompeurs. Les enfants doivent utiliser des courbes de croissance." },
  { question: "Pourquoi les résultats diffèrent-ils entre les formules ?", answer: "Chaque formule provient de différentes études de population à différentes époques. Les variations sont normales — la fourchette des quatre formules donne une perspective plus large sur le poids santé." },
];

export default function Client() {
  const [gender, setGender] = useState<Gender>("male");
  const [height, setHeight] = useState<string>("175");
  const [age, setAge] = useState<string>("30");
  const [frame, setFrame] = useState<Frame>("medium");
  const [results, setResults] = useState<Result[] | null>(null);
  const [show, setShow] = useState(false);

  const handleCalc = () => {
    const h = parseFloat(height); const a = parseInt(age) || 30;
    if (!h || h < 100 || h > 250) return;
    setResults(calculateIdealWeight(h, gender, frame, a)); setShow(true);
  };

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Calculateur de Poids Idéal", "Calculez votre poids idéal avec les formules Devine, Robinson, Miller et Hamwi — gratuit", "https://adwatak.cloud/fr/tools/ideal-weight", "fr", "Health")} />
      <StructuredData data={breadcrumbSchema([{ name: "Accueil", url: "https://adwatak.cloud/fr" }, { name: "Outils Santé", url: "https://adwatak.cloud/fr/tools" }, { name: "Calculateur de Poids Idéal", url: "https://adwatak.cloud/fr/tools/ideal-weight" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="fr" category="Calculatrices Financières" categorySlug="tools" toolName="Calculateur de Poids Idéal" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">⚖️ Calculateur de Poids Idéal</h1>
        <p className="text-gray-600 mb-6">Calculez votre poids idéal avec 4 formules fiables</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sexe</label>
            <div className="flex gap-2">
              <button onClick={() => setGender("male")} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${gender === "male" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>👨 Homme</button>
              <button onClick={() => setGender("female")} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${gender === "female" ? "bg-pink-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>👩 Femme</button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Corpulence</label>
            <div className="flex gap-2">
              {([["small", "Petite"], ["medium", "Moyenne"], ["large", "Grande"]] as [Frame, string][]).map(([f, label]) => (
                <button key={f} onClick={() => setFrame(f)} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${frame === f ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{label}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Taille (cm)</label>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} min="100" max="250" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Âge</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} min="18" max="120" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
        </div>

        <button onClick={handleCalc} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl transition-colors">Calculer le Poids Idéal</button>
      </div>

      {show && results && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">📊 Résultats</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 font-medium text-gray-600">Formule</th>
                  <th className="text-right py-3 px-2 font-medium text-gray-600">Poids Idéal (kg)</th>
                  <th className="text-right py-3 px-2 font-medium text-gray-600">Fourchette Santé (kg)</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">{r.formula}</td>
                    <td className="py-3 px-2 text-right font-bold text-blue-600">{r.weight}</td>
                    <td className="py-3 px-2 text-right text-gray-600">{r.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4">* Les résultats sont des estimations. Consultez un professionnel de santé pour un avis médical.</p>
        </div>
      )}
      <SEOContent content={seoContent} lang="fr" />
      <FAQSection faqs={faqs} lang="fr" />
      <ShareButtons lang="fr" />
    </div>
  );
}
