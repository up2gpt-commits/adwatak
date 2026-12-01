"use client";import { useState, useRef } from "react";import FAQSection from "../../../../components/FAQSection";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";const faqs = [
  {
    "question": "Qu'est-ce que PDF to Word ?",
    "answer": "Un outil gratuit qui extrait le texte des fichiers PDF. Fonctionne directement dans votre navigateur sans télécharger de fichiers."
  },
  {
    "question": "Est-ce gratuit ?",
    "answer": "Oui, 100 % gratuit. Aucune inscription, aucune limite."
  },
  {
    "question": "Dois-je télécharger des fichiers sur votre serveur ?",
    "answer": "Non ! Tout se passe dans votre navigateur. Vos données ne quittent jamais votre appareil."
  },
  {
    "question": "Prend-il en charge l'arabe et l'anglais ?",
    "answer": "Oui, il extrait à la fois le texte en arabe et en anglais."
  },
  {
    "question": "Préserve-t-il la mise en forme ?",
    "answer": "Le texte est extrait sans formatage (police, taille, couleur). Pour une simple copie de texte, cela suffit. Pour un formatage complet, utilisez un éditeur PDF professionnel."
  },
  {
    "question": "Puis-je l'utiliser commercialement ?",
    "answer": "Oui, le texte extrait peut être utilisé à des fins personnelles et commerciales."
  },
  {
    "question": "Combien de pages peuvent être traitées ?",
    "answer": "Cela dépend de la mémoire de votre appareil. Les fichiers jusqu'à 100 pages fonctionnent sans problème."
  },
  {
    "question": "Les images sont-elles également extraites ?",
    "answer": "Non, texte uniquement. Les images et les tableaux ne sont pas extraits."
  }
];const relatedTools = [  { title: "Fusionneur de PDF", icon: "📎", href: "/fr/tools/pdf-merger" },  { title: "Séparateur de PDF", icon: "✂️", href: "/fr/tools/pdf-splitter" },  { title: "Compresseur de PDF", icon: "📦", href: "/fr/tools/pdf-compressor" },  { title: "Image en PDF", icon: "🖼️", href: "/fr/tools/image-to-pdf" },  { title: "Convertisseur de Couleurs", icon: "🎨", href: "/fr/tools/color-converter" },  { title: "Convertisseur d'Unités", icon: "📐", href: "/fr/tools/unit-converter" },];const seoContent=[
  "Extrayez gratuitement le texte des fichiers PDF. Téléchargez un PDF et obtenez le texte prêt à copier-coller dans Word ou tout autre éditeur. Tout le traitement se fait dans votre navigateur.",
  "Parfait pour les étudiants, chercheurs et professionnels qui ont besoin d'extraire du texte de PDF pour traduction, édition ou analyse.",
  "Gratuit, rapide et respectueux de la vie privée — tout le traitement est effectué localement dans votre navigateur.",
  "Après extraction, copiez le texte et collez-le dans Word (Office ou Google Docs) pour la mise en forme et l'édition.",
];export default function Client() {  const [file, setFile] = useState<File | null>(null);  const [text, setText] = useState("");  const [processing, setProcessing] = useState(false);  const inputRef = useRef<HTMLInputElement>(null);  const extractText = async () => {    if (!file) return;    setProcessing(true);    setText("");    try {      const pdfjs = await import("pdfjs-dist");      pdfjs.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";            const arrayBuffer = await file.arrayBuffer();      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;      let fullText = "";      for (let i = 1; i <= pdf.numPages; i++) {        const page = await pdf.getPage(i);        const content = await page.getTextContent();        const pageText = content.items.map((item: any) => item.str).join(" ");        fullText += pageText + "\n\n";      }      setText(fullText.trim());    } catch (err) {      console.error(err);      setText("Could not extract text. Make sure the PDF is not password-protected and contains text.");    } finally {      setProcessing(false);    }  };  const copyText = () => {    navigator.clipboard.writeText(text);    alert("Text copied!");  };  const schemaName = "PDF vers Word";  const schemaDesc = "Extract text from PDF for free";  const schemaCategory = "Utility";  const schemaUrl = "https://adwatak.cloud/fr/tools/pdf-to-word";  const breadcrumbItems = [    { name: "Accueil", url: "https://adwatak.cloud/fr" },    { name: "Convertisseurs", url: "https://adwatak.cloud/fr/category/daily" },    { name: "PDF vers Word", url: "https://adwatak.cloud/fr/tools/pdf-to-word" },  ];  return (    <div className="max-w-[760px] mx-auto">      <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "fr", schemaCategory)} />      <StructuredData data={faqSchema(faqs)} />      <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Autres" categorySlug="converters" toolName="PDF vers Word" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">📄 PDF vers Word</h1>        <p className="text-sm text-gray-500 mb-6">Convertissez des PDF en documents Word</p>        <div onClick={() => inputRef.current?.click()} className="bg-gray-50 rounded-xl p-10 text-center border-2 border-dashed border-gray-300 cursor-pointer hover:border-blue-400 transition-colors mb-4">          <p className="text-3xl mb-3">📄</p>          <p className="text-gray-500">Click to select a PDF file</p>          <input ref={inputRef} type="file" accept=".pdf" onChange={(e) => { const f = e.target.files?.[0]; if (f) setFile(f); }} className="hidden" />        </div>        {file && (          <div className="bg-green-50 rounded-xl p-4 border border-green-200 mb-4">            <p className="text-sm text-green-800">{file.name}</p>          </div>        )}        {file && (          <button onClick={extractText} disabled={processing}            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-wait text-white font-bold py-3 px-6 rounded-xl transition-all cursor-pointer border-none text-base mb-4">            {processing ? "⏳ Extracting text..." : "📄 Extract Text"}          </button>        )}        {text && (          <div className="mt-4">            <div className="flex justify-between items-center mb-2">              <p className="text-sm font-semibold text-gray-700">Texte extrait</p>              <button onClick={copyText} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-1.5 px-4 rounded-xl text-sm transition-all cursor-pointer border-none">                📋 Copy              </button>            </div>            <textarea readOnly value={text}              className="w-full h-64 p-4 border-2 border-gray-200 rounded-xl text-sm font-sans outline-none resize-y"              dir="auto" />            <p className="text-xs text-gray-400 mt-2">Copy the text and paste it into Word for formatting and editing</p>          </div>        )}      </div>      <SEOContent content={seoContent} lang="fr" />      <FAQSection faqs={faqs} lang="fr" />      <RelatedTools tools={relatedTools} lang="fr" />      <ShareButtons lang="fr" />    </div>  );}