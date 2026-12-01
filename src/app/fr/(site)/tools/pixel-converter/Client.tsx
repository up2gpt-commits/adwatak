"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

interface Result { pixels: number; inches: number; cm: number; mm: number; points: number; picas: number; }
function convertPixel(px: number, dpi: number): Result {
  return { pixels: px, inches: px / dpi, cm: (px / dpi) * 2.54, mm: (px / dpi) * 25.4, points: px * 72 / dpi, picas: px * 6 / dpi };
}
const seoContent = [
  "Notre Convertisseur de Pixels vous permet de convertir instantanément des pixels en centimètres, pouces, millimètres, points et picas à n'importe quelle résolution DPI. Essentiel pour les designers web, graphistes et professionnels de l'imprimerie.",
  "Entrez simplement la valeur en pixels, définissez votre DPI — 72 pour le web, 300 pour l'impression — et obtenez des dimensions physiques précises dans toutes les unités simultanément.",
  "Comprendre la conversion pixel-physique est essentiel pour le design web responsive, le dimensionnement d'images, la mise en page de documents et garantir l'affichage correct de vos graphiques sur tous les écrans et supports imprimés.",
  "Le DPI (points par pouce) détermine combien de pixels tiennent dans un pouce. À 300 DPI, une image de 900px s'imprime à 3 pouces. À 72 DPI (écran standard), le même 900px s'affiche à 12,5 pouces.",
  "Utilisez notre Convertisseur de Pixels gratuit pour les maquettes de design, les mises en page d'impression, le dimensionnement d'icônes, les requêtes CSS média, ou tout projet nécessitant des conversions précises pixel-physique.",
];
const faqs = [
  { question: "Qu'est-ce que le DPI et pourquoi est-ce important ?", answer: "Le DPI (points par pouce) détermine la densité des pixels. DPI élevé = impressions plus nettes. Le web utilise 72 DPI, l'impression 300 DPI. Changer le DPI modifie la taille physique sans changer le nombre de pixels." },
  { question: "Comment convertir des pixels en centimètres ?", answer: "Divisez les pixels par le DPI pour obtenir les pouces, puis multipliez par 2,54. Exemple : 900px ÷ 300 DPI × 2,54 = 7,62 cm. Notre convertisseur le fait instantanément pour n'importe quel DPI." },
  { question: "Quel est le DPI standard pour le design web ?", answer: "72 DPI est la norme traditionnelle pour les écrans web. Cependant, les écrans modernes haute résolution (Retina) utilisent 144-300 DPI. Utilisez notre convertisseur pour voir l'évolution de votre design selon différents réglages DPI." },
  { question: "Puis-je convertir des pixels pour l'impression ?", answer: "Oui ! L'impression utilise généralement 300 DPI. Entrez vos dimensions en pixels et réglez le DPI à 300 pour voir la taille d'impression exacte en pouces ou centimètres. Parfait pour brochures, flyers et affiches." },
  { question: "Quelle est la différence entre PPI et DPI ?", answer: "Le PPI (pixels par pouce) concerne les écrans, tandis que le DPI (points par pouce) concerne l'impression. Ils sont souvent utilisés de manière interchangeable. Notre convertisseur fonctionne pour les deux." },
];
export default function Client() {
  const [pixels, setPixels] = useState<string>("100"); const [dpi, setDpi] = useState<string>("72");
  const [results, setResults] = useState<Result[] | null>(null); const [show, setShow] = useState(false);
  const handleConvert = () => { const px = parseFloat(pixels); const d = parseFloat(dpi); if (!px || px < 0 || !d || d < 1) return; setResults([convertPixel(px, d)]); setShow(true); };
  const presets = [[72, "Web (72)"], [96, "Windows (96)"], [144, "Retina (144)"], [300, "Impression (300)"], [600, "Haute Rés. (600)"]];
  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Convertisseur de Pixels", "Convertissez des pixels en cm, pouces, mm, points et picas — gratuit", "https://adwatak.cloud/fr/tools/pixel-converter", "fr", "Converters")} />
      <StructuredData data={breadcrumbSchema([{ name: "Accueil", url: "https://adwatak.cloud/fr" }, { name: "Convertisseurs", url: "https://adwatak.cloud/fr/tools" }, { name: "Convertisseur de Pixels", url: "https://adwatak.cloud/fr/tools/pixel-converter" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="fr" category="Convertisseurs" categorySlug="tools" toolName="Convertisseur de Pixels" />
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">🔲 Convertisseur de Pixels</h1>
        <p className="text-gray-600 mb-6">Convertissez des pixels en unités physiques — cm, pouces, mm, points, picas</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Pixels</label><input type="number" value={pixels} onChange={(e) => setPixels(e.target.value)} min="1" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">DPI</label><input type="number" value={dpi} onChange={(e) => setDpi(e.target.value)} min="1" max="2400" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" /></div>
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {presets.map(([val, label]) => (<button key={val} onClick={() => { setDpi(String(val)); }} className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${parseFloat(dpi) === val ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{label}</button>))}
        </div>
        <button onClick={handleConvert} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl transition-colors">Convertir</button>
      </div>
      {show && results && (<div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">📏 Résultats</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Pixels</div><div className="text-lg font-bold">{results[0].pixels}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Pouces</div><div className="text-lg font-bold">{results[0].inches.toFixed(4)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Centimètres</div><div className="text-lg font-bold">{results[0].cm.toFixed(4)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Millimètres</div><div className="text-lg font-bold">{results[0].mm.toFixed(2)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Points</div><div className="text-lg font-bold">{results[0].points.toFixed(2)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Picas</div><div className="text-lg font-bold">{results[0].picas.toFixed(4)}</div></div>
        </div>
        <p className="text-xs text-gray-400 mt-2">À {dpi} DPI : 1 pouce = {dpi} pixels</p>
      </div>)}
      <SEOContent content={seoContent} lang="fr" />
      <FAQSection faqs={faqs} lang="fr" />
      <ShareButtons lang="fr" />
    </div>
  );
}
