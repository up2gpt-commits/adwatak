"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useRef } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

function htmlToText(html: string): string {
  const temp = document.createElement("div");
  temp.innerHTML = html;
  return temp.textContent || temp.innerText || "";
}

function wrapText(text: string, maxCharsPerLine: number): string[] {
  const lines: string[] = [];
  const paragraphs = text.split("\n");
  for (const para of paragraphs) {
    if (para.trim() === "") { lines.push(""); continue; }
    let current = "";
    for (const word of para.split(" ")) {
      if ((current + " " + word).trim().length > maxCharsPerLine) {
        if (current) lines.push(current.trim());
        current = word;
      } else {
        current = current ? current + " " + word : word;
      }
    }
    if (current) lines.push(current.trim());
  }
  return lines;
}

const seoContent = [
  "Convertissez vos fichiers Word (DOCX) en PDF gratuitement avec le convertisseur Word vers PDF d'Adwatak. Aucune installation nécessaire, aucun fichier envoyé sur un serveur — tout se passe dans votre navigateur. Sélectionnez un fichier .docx, prévisualisez le contenu converti et téléchargez-le en PDF de haute qualité. Idéal pour partager des documents, archiver des fichiers ou soumettre des rapports professionnels.",
  "Comment utiliser le Convertisseur Word en PDF : notre outil gratuit est très simple d'utilisation — cliquez sur la zone de dépôt ou glissez-déposez votre fichier .docx. L'outil analyse instantanément le document avec la bibliothèque Mammoth.js et affiche un aperçu. Cliquez sur 'Télécharger le PDF' et votre fichier est converti et téléchargé au format PDF, le tout dans votre navigateur, sans envoi de données.",
  "Pourquoi utiliser le Convertisseur Word en PDF d'Adwatak ? Notre outil est 100 % confidentiel — toute la conversion s'effectue localement dans votre navigateur à l'aide de bibliothèques JavaScript côté client. Aucun fichier n'est téléchargé sur un serveur. Entièrement gratuit, sans inscription, sans filigrane, sans limite de taille de fichier. Prend en charge tous les fichiers .docx modernes créés par Microsoft Word, Google Docs et LibreOffice.",
  "La conversion Word en PDF est l'un des outils de conversion de documents les plus essentiels. Les fichiers PDF préservent la mise en forme sur tous les appareils et systèmes d'exploitation, ce qui les rend idéaux pour partager des documents professionnels, des contrats, des CV et des rapports.",
];

const faqs = [
  {
    question: "Le convertisseur Word en PDF est-il gratuit ?",
    answer: "Oui ! Le convertisseur Word en PDF d'Adwatak est entièrement gratuit, sans inscription, sans frais cachés. Aucun filigrane sur le PDF de sortie, aucune limite de taille de fichier et aucun quota d'utilisation quotidien. Vous pouvez convertir autant de documents que vous le souhaitez.",
  },
  {
    question: "Mes documents sont-ils privés et sécurisés ?",
    answer: "Absolument. Toute la conversion s'effectue entièrement dans votre navigateur à l'aide de bibliothèques JavaScript côté client. Votre document ne quitte jamais votre appareil — aucun fichier n'est téléchargé sur un serveur. Vos documents sensibles, contrats et fichiers personnels restent totalement privés.",
  },
  {
    question: "Quels formats de fichiers sont pris en charge ?",
    answer: "Notre convertisseur prend en charge les fichiers .docx créés par Microsoft Word 2007 et versions ultérieures, Google Docs et LibreOffice. La bibliothèque Mammoth.js analyse la structure du document tout en préservant les titres, les paragraphes et le formatage de base.",
  },
  {
    question: "Quelle est la qualité du PDF ?",
    answer: "Le PDF généré préserve le contenu textuel de votre document avec des sauts de paragraphe, des titres et une structure appropriés. Le texte est rendu dans un format propre et lisible, adapté à l'impression, au partage et à l'archivage.",
  },
  {
    question: "Puis-je convertir plusieurs fichiers Word à la fois ?",
    answer: "Actuellement, l'outil convertit un fichier à la fois. Pour convertir plusieurs documents, il suffit de répéter l'opération pour chaque fichier. Comme tout le traitement est local et instantané, vous pouvez convertir autant de fichiers que nécessaire.",
  },
  {
    question: "Que se passe-t-il si la conversion échoue ?",
    answer: "Notre outil prend en charge les fichiers .docx standard de manière fiable. En cas d'échec, assurez-vous que votre fichier est au format .docx valide et non corrompu. Les documents protégés par mot de passe peuvent ne pas être lisibles.",
  },
  {
    question: "Dois-je installer un logiciel ?",
    answer: "Aucune installation nécessaire ! L'ensemble de la conversion s'effectue dans votre navigateur web à l'aide de bibliothèques JavaScript. Pas de téléchargement, pas de plugin, pas de création de compte nécessaire.",
  },
];

const relatedTools = [
  { title: "PDF en Word", icon: "📄", href: "/fr/tools/pdf-to-word" },
  { title: "Fusion PDF", icon: "📎", href: "/fr/tools/pdf-merger" },
  { title: "Séparateur PDF", icon: "✂️", href: "/fr/tools/pdf-splitter" },
  { title: "Compresseur PDF", icon: "📦", href: "/fr/tools/pdf-compressor" },
  { title: "Image en PDF", icon: "🖼️", href: "/fr/tools/image-to-pdf" },
  { title: "Redimensionneur d'Image", icon: "📐", href: "/fr/tools/image-resizer" },
];

export default function WordToPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [previewHtml, setPreviewHtml] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (selectedFile: File | null) => {
    if (!selectedFile) return;
    setError("");
    setLoading(true);
    if (!selectedFile.name.endsWith(".docx")) {
      setError("Veuillez sélectionner un fichier .docx (Word)");
      setLoading(false);
      return;
    }
    setFile(selectedFile);
    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const mammoth = await import("mammoth");
      const result = await mammoth.convertToHtml({ arrayBuffer });
      setPreviewHtml(result.value);
    } catch (e) {
      setError("Impossible de lire ce fichier. Assurez-vous qu'il s'agit d'un document Word valide.");
      console.error("Mammoth error:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => { e.preventDefault(); handleFileSelect(e.dataTransfer.files[0]); };

  const handleDownloadPdf = async () => {
    if (!previewHtml) return;
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF("p", "mm", "a4");
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const charsPerLine = Math.floor((pageWidth - margin * 2) / 3);
    const plainText = htmlToText(previewHtml);
    const lines = wrapText(plainText, charsPerLine);
    let y = 20;
    const lineHeight = 5.5;
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text(file?.name.replace(/\.docx$/i, "") || "Converted Document", margin, y);
    y += 10;
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    for (const line of lines) {
      if (y > 280) { doc.addPage(); y = 20; }
      if (line === "") { y += lineHeight; continue; }
      const isHeading = line.length < 60 && (line === line.toUpperCase() || line.startsWith("##") || line.startsWith("**"));
      if (isHeading) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text(line.replace(/^##\s*/, "").replace(/\*\*/g, ""), margin, y);
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        y += lineHeight + 1;
      } else {
        doc.text(line, margin, y);
        y += lineHeight;
      }
    }
    doc.save(file?.name.replace(/\.docx$/i, ".pdf") || "document.pdf");
  };

  const clearFile = () => { setFile(null); setPreviewHtml(""); setError(""); if (fileInputRef.current) fileInputRef.current.value = ""; };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <StructuredData data={breadcrumbSchema([{"name":"Accueil","url":"https://adwatak.cloud/fr"},{"name":"Outils PDF","url":"https://adwatak.cloud/fr/category/daily"},{"name":"Convertisseur Word en PDF","url":"https://adwatak.cloud/fr/tools/word-to-pdf"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Outils PDF" categorySlug="pdf" toolName="Word en PDF" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">📄 Convertisseur Word en PDF</h1>
        <p className="text-sm text-gray-500 mb-6">Convertissez vos fichiers .docx en PDF — gratuit, privé, dans votre navigateur</p>

        {!file ? (
          <div onDrop={handleDrop} onDragOver={(e) => e.preventDefault()} onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center cursor-pointer hover:border-blue-400 transition-colors">
            <div className="text-5xl mb-4">📄</div>
            <p className="text-lg font-semibold text-gray-700 mb-2">Déposez votre fichier .docx ici</p>
            <p className="text-sm text-gray-400 mb-4">ou cliquez pour parcourir</p>
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold">Sélectionner un fichier Word</span>
            <input ref={fileInputRef} type="file" accept=".docx" className="hidden" onChange={(e) => handleFileSelect(e.target.files?.[0] || null)} />
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3 mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📄</span>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{file.name}</p>
                  <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} Ko</p>
                </div>
              </div>
              <button onClick={clearFile} className="text-gray-400 hover:text-red-500 text-xl">&times;</button>
            </div>
            {loading && <div className="text-center py-8"><div className="animate-spin text-3xl mb-2">⏳</div><p className="text-sm text-gray-500">Analyse du document...</p></div>}
            {error && <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-red-700 text-sm">{error}</div>}
            {previewHtml && !loading && (
              <>
                <div className="border border-gray-200 rounded-xl p-4 mb-4 max-h-64 overflow-y-auto bg-white">
                  <p className="text-xs text-gray-400 mb-2 font-semibold uppercase">Aperçu</p>
                  <div className="text-sm text-gray-800 leading-relaxed" dangerouslySetInnerHTML={{ __html: previewHtml }} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button onClick={handleDownloadPdf} className="bg-green-600 text-white font-bold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-green-700 transition-colors flex items-center justify-center gap-2">⬇️ Télécharger PDF</button>
                  <button onClick={clearFile} className="bg-gray-200 text-gray-700 font-semibold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-gray-300 transition-colors">🔄 Convertir un autre fichier</button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 Mode d'emploi</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>Déposez votre fichier .docx en cliquant sur la zone ci-dessus ou par glisser-déposer</li>
          <li>L'outil analyse automatiquement le document et affiche un aperçu</li>
          <li>Cliquez sur "Télécharger PDF" pour enregistrer votre PDF converti</li>
          <li>Terminé ! Votre fichier reste privé — rien n'est envoyé sur un serveur</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="fr" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="fr" />
      <ShareButtons lang="fr" />
    </div>
  );
}
