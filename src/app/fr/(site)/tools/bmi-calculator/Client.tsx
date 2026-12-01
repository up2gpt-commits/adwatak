"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Qu'est-ce que l'IMC ?",
    "answer": "Indice de Masse Corporelle — une mesure de la masse grasse basée sur la taille et le poids. IMC = poids (kg) / taille² (m²). Un IMC de 18,5-24,9 est normal, 25-29,9 est en surpoids, 30+ est obésité. C'est un outil de dépistage, pas un test diagnostique."
  },
  {
    "question": "Is BMI accurate for athletes?",
    "answer": "Non, l'IMC ne distingue pas le muscle de la graisse. Un athlète avec 10 % de masse grasse et beaucoup de muscle peut avoir un IMC de 27 (surpoids). Utilisez plutôt le % de masse grasse ou le rapport tour de taille sur taille pour les athlètes."
  },
  {
    "question": "Qu'est-ce qu'un IMC sain ?",
    "answer": "18,5-24,9 est la fourchette de santé de l'Organisation mondiale de la Santé. En dessous de 18,5, c'est le sous-poids. 25-29,9 est le surpoids. 30+ est l'obésité. Pour les populations asiatiques, la fourchette se décale : 23-24,9 est le surpoids, et 25+ est l'obésité."
  },
  {
    "question": "Can BMI be misleading?",
    "answer": "Oui. Les femmes enceintes, les athlètes, les personnes âgées (perte de masse musculaire) et les enfants ont tous des normes d'IMC différentes. L'IMC ne prend pas en compte la densité osseuse, la composition corporelle ni la répartition des graisses. Utilisez-le uniquement comme point de départ."
  },
  {
    "question": "What's my ideal weight for my height?",
    "answer": "Notre calculateur affiche la fourchette de poids santé adaptée à votre taille. Pour une personne mesurant 5'9\" (175cm) : IMC normal = 18.5-24.9 = 126-169 lbs (57-76 kg). Se situer vers le bas de la fourchette réduit le risque de diabète et de maladies cardiovasculaires."
  },
  {
    "question": "Quelle est la différence entre l'IMC et le taux de masse grasse ?",
    "answer": "L'IMC estime la masse grasse à partir uniquement de la taille et du poids. Le taux de masse grasse mesure directement le tissu adipeux — on peut être à 10 % (musculeux) ou 25 % (skinny fat) avec le même IMC. Le scanner DEXA est la référence pour la masse grasse."
  },
  {
    "question": "How often should I check my BMI?",
    "answer": "Un suivi mensuel suffit. Les fluctuations hebdomadaires sont généralement dues à la rétention d'eau. Suivez la tendance sur 3-6 mois. Une variation de 1 point d'IMC ≈ 6 lbs pour une personne de taille moyenne. Concentrez-vous sur la direction, pas sur le chiffre du jour."
  },
  {
    "question": "Does BMI apply to children?",
    "answer": "Chez les enfants, ce sont les percentiles d'IMC qui s'appliquent (et non les valeurs absolues). IMC supérieur au 95e percentile = obèse, 85e-95e = surpoids, 5e-85e = santé, inférieur au 5e = maigreur. L'âge et le sexe sont déterminants chez les enfants."
  },
  {
    "question": "Quels sont les risques pour la santé liés à un IMC élevé ?",
    "answer": "Higher risk of type 2 diabetes (3-7×), heart disease (2-3×), high blood pressure, sleep apnea, joint problems, certain cancers, and fatty liver disease. Losing 5-10% of body weight significantly reduces these risks."
  },
  {
    "question": "Comment réduire l'IMC ?",
    "answer": "Calorie deficit (eat 300-500 fewer calories daily), increase activity (150+ min moderate exercise per week), prioritize protein (25-30g per meal), sleep 7-9 hours, reduce sugar and processed foods. Changes of 0.5-2 lbs per week are sustainable."
  },
  {
    "question": "What's the lowest healthy BMI?",
    "answer": "18,5. En dessous, on parle de sous-poids, associé à un système immunitaire affaibli, à l'ostéoporose, à des troubles de la fertilité et à des carences nutritionnelles. Un IMC de 17 à 18,5 correspond à un sous-poids léger, de 16 à 17 à un sous-poids modéré, et en dessous de 16 à un sous-poids sévère."
  },
  {
    "question": "Does BMI change with age?",
    "answer": "Oui. La masse musculaire diminue de ~3-8% par décennie après 30 ans, si bien que l'IMC a tendance à augmenter même si le poids reste identique. Le tour de taille devient plus important après 50 ans. IMC recommandé pour les seniors : 24-27 peut être plus sûr que moins de 22."
  }
];const relatedTools = [  { title: "Calculateur de Calories", icon: "🔥", href: "/fr/tools/calorie-calculator" },  { title: "Calculateur d'Âge", icon: "🎂", href: "/fr/tools/age-calculator" },  { title: "Convertisseur d'Unités", icon: "📏", href: "/fr/tools/unit-converter" },  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },  { title: "Générateur de Mots de Passe", icon: "🔐", href: "/fr/tools/password-generator" },  { title: "Générateur de QR Code", icon: "📱", href: "/fr/tools/qr-generator" },];const seoContent = [
  "L'IMC (Indice de Masse Corporelle) est un outil de dépistage rapide qui estime le taux de graisse corporelle à partir de la taille et du poids uniquement. Saisissez vos mesures dans notre calculateur d'IMC gratuit pour obtenir instantanément votre score d'IMC, votre catégorie de poids et votre fourchette de poids santé.",
  "Fonctionnement : IMC = poids (kg) / taille² (m²). En unités impériales : (poids en lbs × 703) / taille² (in²). Notre calculateur gère les deux systèmes. Une personne de 5'10\" (178cm) pesant 175 lbs (79kg) a un IMC de 25,1 — à la limite entre normal et surpoids.",
  "BMI categories: Below 18.5 = underweight. 18.5-24.9 = healthy weight. 25-29.9 = overweight. 30+ = obese (Class I 30-34.9, Class II 35-39.9, Class III 40+). Your waist measurement adds context to BMI — men should be under 40\", women under 35\".",
  "Limites : l'IMC ne mesure ni la proportion muscle/graisse, ni la densité osseuse, ni la répartition des graisses. Deux personnes au même IMC peuvent avoir des profils de santé très différents. Utilisez notre calculateur comme point de départ, puis consultez un médecin pour un bilan complet.",
  "En lien : associez votre IMC à notre Calculateur de calories pour déterminer vos besoins journaliers pour la perte ou le gain de poids. Utilisez le Calculateur d'âge pour les repères de santé par groupe d'âge. Le Convertisseur d'unités vous aide si vous avez besoin de conversions métriques/impériales.",
  "Le suivi régulier de l'IMC aide à repérer les tendances avant qu'elles ne deviennent problématiques. Une augmentation lente de 0,5 par an peut passer inaperçue sans suivi. Utilisez notre outil chaque mois et associez-le au tour de taille pour une vision plus complète de votre santé."
];export default function Client() {  const [unit, setUnit] = useState<"metric" | "imperial">("metric");  const [weight, setWeight] = useState("");  const [height, setHeight] = useState("");  const [result, setResult] = useState<{ bmi: number; category: string } | null>(null);  const calculate = () => {    const w = parseFloat(weight), h = parseFloat(height);    if (w <= 0 || h <= 0) return;    const bmi = unit === "metric" ? w / ((h / 100) ** 2) : (w * 703) / (h ** 2);    const category = bmi < 18.5 ? "Insuffisance Pondérale" : bmi < 25 ? "Poids Normal" : bmi < 30 ? "Surpoids" : "Obésité";    setResult({ bmi: Math.round(bmi * 10) / 10, category });  };  const schemaName = "Calculateur IMC";const schemaDesc = `Online BMI Calculator - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/bmi-calculator";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Autres", url: "https://adwatak.cloud/fr/category/daily" },  { name: "Calculateur IMC", url: "https://adwatak.cloud/fr/tools/bmi-calculator" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Autres" categorySlug="calculatrices" toolName="Calculateur d'IMC" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">⚖️ Calculateur IMC</h1>        <p className="text-sm text-gray-500 mb-6">Calculez votre IMC en métrique et impérial</p>        <div className="flex gap-2 mb-4">          <button onClick={() => { setUnit("metric"); setResult(null); }} className={`px-4 py-2 rounded-full text-sm font-semibold cursor-pointer border-none ${unit === "metric" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}>Metric</button>          <button onClick={() => { setUnit("imperial"); setResult(null); }} className={`px-4 py-2 rounded-full text-sm font-semibold cursor-pointer border-none ${unit === "imperial" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}>Imperial</button>        </div>        <label className="block text-sm font-semibold text-gray-700 mb-1.5">{unit === "metric" ? "Poids (kg)" : "Poids (lbs)"}</label>        <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4" placeholder={unit === "metric" ? "75" : "165"} />        <label className="block text-sm font-semibold text-gray-700 mb-1.5">{unit === "metric" ? "Taille (cm)" : "Taille (pouces)"}</label>        <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4" placeholder={unit === "metric" ? "175" : "70"} />        <button onClick={calculate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Calculer l'IMC</button>      </div>      {result && (        <div className="bg-blue-50 rounded-xl p-8 text-center border border-blue-200 mb-6">          <p className="text-sm text-blue-600 mb-1">Your BMI</p>          <p className="text-5xl font-extrabold text-blue-900 mb-2">{result.bmi}</p>          <p className="text-lg font-semibold text-blue-700">{result.category}</p>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}