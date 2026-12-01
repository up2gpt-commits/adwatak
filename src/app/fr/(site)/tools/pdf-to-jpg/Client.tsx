"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useRef, useCallback } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

/* ── Logique de Conversion PDF en JPG/PNG ── */

async function renderPageToDataUrl(pdfDoc: any, pageNum: number, scale: number = 1.5): Promise<string> {
  const page = await pdfDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext("2d")!;
  await page.render({ canvasContext: ctx, viewport }).promise;
  return canvas.toDataURL("image/jpeg", 0.92);
}

async function pageToBlob(pdfDoc: any, pageNum: number, format: "jpeg" | "png", scale: number = 2): Promise<Blob> {
  const page = await pdfDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport }).promise;
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => { if (blob) resolve(blob); else reject(new Error("Canvas toBlob failed")); },
      format === "jpeg" ? "image/jpeg" : "image/png",
      format === "jpeg" ? 0.92 : undefined
    );
  });
}

function padNum(n: number, digits: number = 3): string { return String(n).padStart(digits, "0"); }

function getFileName(pdfName: string, pageNum: number, totalPages: number, format: string): string {
  const base = pdfName.replace(/\.pdf$/i, "");
  const digits = String(totalPages).length;
  return `${base}-page-${padNum(pageNum, digits)}.${format}`;
}

const seoContent = [
  "Convertissez les pages PDF en images JPG ou PNG de haute qualité en ligne gratuitement avec le Convertisseur PDF en JPG d'Adwatak. Aucune installation requise, aucun téléchargement vers des serveurs — tout se passe dans votre navigateur. Téléchargez simplement un fichier PDF, prévisualisez chaque page, sélectionnez celles dont vous avez besoin et téléchargez-les sous forme d'images individuelles. Parfait pour extraire des images de PDF, créer des miniatures ou partager du contenu PDF sous forme d'images.",
  "Comment utiliser le Convertisseur PDF en JPG : cliquez sur la zone de téléchargement ou glissez-déposez votre fichier PDF. L'outil rend instantanément chaque page à l'aide de la bibliothèque PDF.js et affiche des aperçus. Sélectionnez les pages à exporter à l'aide des cases à cocher, choisissez entre le format JPG ou PNG, puis cliquez sur le bouton de téléchargement. Chaque page sélectionnée est téléchargée comme une image individuelle — le tout dans votre navigateur sans qu'aucune donnée ne soit envoyée à un serveur.",
  "Pourquoi utiliser le Convertisseur PDF en JPG d'Adwatak ? Notre outil est 100 % privé — tout le traitement se fait localement dans votre navigateur à l'aide de bibliothèques JavaScript côté client. Vos fichiers PDF ne quittent jamais votre appareil. Il est totalement gratuit, sans inscription, sans filigrane et sans limite de taille de fichier. Prend en charge tous les fichiers PDF standards, y compris les documents numérisés, les présentations, les rapports et les formulaires.",
  "La conversion PDF en image est essentielle pour de nombreux flux de travail : insérer des pages PDF dans des présentations, partager le contenu de documents sur les réseaux sociaux, créer des miniatures de sites Web, extraire des graphiques et des diagrammes, et archiver des pages de documents sous forme d'images universellement visibles. Que vous soyez un étudiant, un professionnel ou un créateur de contenu, cet outil gère l'extraction de pages PDF instantanément.",
];

const faqs = [
  { question: "Le convertisseur PDF en JPG est-il gratuit ?", answer: "Oui ! Le convertisseur PDF en JPG d'Adwatak est entièrement gratuit, sans inscription, sans frais cachés. Aucun filigrane sur les images de sortie, aucune limite de taille de fichier et aucune limite d'utilisation quotidienne. Vous pouvez convertir autant de PDF que vous le souhaitez." },
  { question: "Mes documents PDF sont-ils privés et sécurisés ?", answer: "Absolument. Tout le traitement et la conversion PDF se déroulent entièrement dans votre navigateur à l'aide de la bibliothèque PDF.js côté client. Votre fichier PDF ne quitte jamais votre appareil — aucun fichier n'est téléchargé vers un serveur. Vos documents sensibles, contrats et fichiers personnels restent complètement privés." },
  { question: "Quels formats d'image sont pris en charge ?", answer: "L'outil prend en charge les formats de sortie JPG et PNG. Le JPG produit des fichiers plus petits avec une bonne qualité (compression 92 %), idéal pour le partage et les réseaux sociaux. Le PNG produit des fichiers plus volumineux avec une qualité sans perte, idéal pour les captures d'écran, les diagrammes et les documents contenant du texte nécessitant de la clarté." },
  { question: "Puis-je convertir des pages spécifiques au lieu de l'ensemble du PDF ?", answer: "Oui ! Après avoir téléchargé votre PDF, vous verrez des aperçus de toutes les pages avec des cases à cocher. Décochez simplement les pages dont vous n'avez pas besoin et seules les pages sélectionnées seront téléchargées. Cela permet d'économiser du temps et de l'espace de stockage lorsque vous n'avez besoin que de quelques pages d'un grand document." },
  { question: "Quelle est la taille maximale du fichier PDF ?", answer: "Étant donné que tout le traitement se fait dans votre navigateur, la taille maximale du fichier dépend de la mémoire de votre appareil. La plupart des ordinateurs modernes peuvent gérer des PDF jusqu'à 100 Mo ou plus. Les très gros fichiers (500+ pages) peuvent prendre plus de temps à traiter mais fonctionnent toujours." },
  { question: "Quelle est la qualité des images de sortie ?", answer: "Les images de sortie sont rendues en résolution 2x (double de la résolution native du PDF), produisant des images nettes et de haute qualité adaptées à l'impression, aux présentations et au partage. La sortie JPG utilise une qualité de 92 % qui équilibre la taille du fichier et la fidélité visuelle. Le PNG est sans perte pour une clarté maximale sur le texte et les diagrammes." },
  { question: "Quels types de fichiers PDF sont pris en charge ?", answer: "L'outil prend en charge tous les fichiers PDF standard, y compris les PDF textuels, les documents numérisés, les présentations exportées en PDF, les formulaires et les rapports. Certains PDF cryptés ou protégés par mot de passe peuvent ne pas être lisibles. L'outil affiche des messages d'erreur clairs si un PDF ne peut pas être traité." },
];

const relatedTools = [
  { title: "Word en PDF", icon: "📄", href: "/fr/tools/word-to-pdf" },
  { title: "PDF en Word", icon: "📄", href: "/fr/tools/pdf-to-word" },
  { title: "Fusionneur PDF", icon: "📎", href: "/fr/tools/pdf-merger" },
  { title: "Séparateur PDF", icon: "✂️", href: "/fr/tools/pdf-splitter" },
  { title: "Compresseur PDF", icon: "📦", href: "/fr/tools/pdf-compressor" },
  { title: "Image en PDF", icon: "🖼️", href: "/fr/tools/image-to-pdf" },
];

export default function PdfToJpg() {
  const [file, setFile] = useState<File | null>(null);
  const [pagePreviews, setPagePreviews] = useState<string[]>([]);
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const [format, setFormat] = useState<"jpeg" | "png">("jpeg");
  const [pdfDocRef, setPdfDocRef] = useState<any>(null);
  const [totalPages, setTotalPages] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const togglePage = (pageNum: number) => {
    setSelectedPages((prev) => {
      const next = new Set(prev);
      if (next.has(pageNum)) next.delete(pageNum);
      else next.add(pageNum);
      return next;
    });
  };

  const selectAll = () => {
    setSelectedPages(new Set(Array.from({ length: totalPages }, (_, i) => i + 1)));
  };

  const deselectAll = () => {
    setSelectedPages(new Set());
  };

  const handleFileSelect = useCallback(async (selectedFile: File | null) => {
    if (!selectedFile) return;
    setError("");
    setLoading(true);
    setPagePreviews([]);
    setSelectedPages(new Set());
    setPdfDocRef(null);

    if (!selectedFile.name.endsWith(".pdf")) {
      setError("Veuillez sélectionner un fichier PDF (.pdf)");
      setLoading(false);
      return;
    }

    setFile(selectedFile);

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const pdfjsLib = await import("pdfjs-dist");
      const pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      setPdfDocRef(pdfDoc);
      const numPages = pdfDoc.numPages;
      setTotalPages(numPages);

      const previewCount = Math.min(numPages, 20);
      const previews: string[] = [];
      for (let i = 1; i <= previewCount; i++) {
        const dataUrl = await renderPageToDataUrl(pdfDoc, i, 0.5);
        previews.push(dataUrl);
      }
      setPagePreviews(previews);
      setSelectedPages(new Set(Array.from({ length: numPages }, (_, i) => i + 1)));
    } catch (e: any) {
      console.error("PDF.js error:", e);
      if (e?.message?.includes("password") || e?.name === "PasswordException") {
        setError("Ce PDF est protégé par mot de passe. Veuillez d'abord le déverrouiller.");
      } else {
        setError("Impossible de traiter ce fichier PDF. Assurez-vous qu'il s'agit d'un PDF valide.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    handleFileSelect(droppedFile);
  };

  const handleDownloadAll = async () => {
    if (!pdfDocRef || selectedPages.size === 0) return;
    setDownloading(true);
    setError("");

    try {
      const sortedPages = Array.from(selectedPages).sort((a, b) => a - b);
      for (const pageNum of sortedPages) {
        const blob = await pageToBlob(pdfDocRef, pageNum, format, 2);
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = getFileName(file?.name || "document", pageNum, totalPages, format);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        await new Promise((r) => setTimeout(r, 200));
      }
    } catch (e) {
      console.error("Download error:", e);
      setError("Une erreur s'est produite lors du téléchargement. Veuillez réessayer.");
    } finally {
      setDownloading(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setPagePreviews([]);
    setSelectedPages(new Set());
    setPdfDocRef(null);
    setTotalPages(0);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <StructuredData data={breadcrumbSchema([{"name":"Accueil","url":"https://adwatak.cloud/fr"},{"name":"Outils PDF","url":"https://adwatak.cloud/fr/category/daily"},{"name":"Convertisseur PDF en JPG/PNG","url":"https://adwatak.cloud/fr/tools/pdf-to-jpg"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Outils PDF" categorySlug="pdf" toolName="Convertisseur PDF en JPG/PNG" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🖼️ Convertisseur PDF en JPG/PNG</h1>
        <p className="text-sm text-gray-500 mb-6">Convertissez les pages PDF en images haute qualité — gratuit, privé, dans votre navigateur</p>

        {!file ? (
          <div onDrop={handleDrop} onDragOver={(e) => e.preventDefault()} onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center cursor-pointer hover:border-blue-400 transition-colors">
            <div className="text-5xl mb-4">📄</div>
            <p className="text-lg font-semibold text-gray-700 mb-2">Déposez votre fichier PDF ici</p>
            <p className="text-sm text-gray-400 mb-4">ou cliquez pour parcourir</p>
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold">Sélectionner un PDF</span>
            <input ref={fileInputRef} type="file" accept=".pdf,application/pdf" className="hidden"
              onChange={(e) => handleFileSelect(e.target.files?.[0] || null)} />
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3 mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📄</span>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{file.name}</p>
                  <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} Ko · {totalPages} page{totalPages !== 1 ? "s" : ""}</p>
                </div>
              </div>
              <button onClick={clearFile} className="text-gray-400 hover:text-red-500 text-xl">&times;</button>
            </div>

            {loading && (
              <div className="text-center py-8">
                <div className="animate-spin text-3xl mb-2">⏳</div>
                <p className="text-sm text-gray-500">Traitement des pages PDF...</p>
              </div>
            )}

            {error && <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-red-700 text-sm">{error}</div>}

            {!loading && pagePreviews.length > 0 && (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-semibold text-gray-700">Format :</label>
                    <select value={format} onChange={(e) => setFormat(e.target.value as "jpeg" | "png")}
                      className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white">
                      <option value="jpeg">JPG (.jpg)</option>
                      <option value="png">PNG (.png)</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{selectedPages.size}/{totalPages} page{selectedPages.size > 1 ? "s" : ""} sélectionnée{selectedPages.size > 1 ? "s" : ""}</span>
                    <button onClick={selectAll} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300">Tout Sélectionner</button>
                    <button onClick={deselectAll} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300">Tout Désélectionner</button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
                  {pagePreviews.map((dataUrl, idx) => {
                    const pageNum = idx + 1;
                    const isSelected = selectedPages.has(pageNum);
                    const isMorePages = totalPages > 20 && idx === 19;
                    return (
                      <div key={idx} onClick={() => togglePage(pageNum)}
                        className={`relative rounded-lg border-2 overflow-hidden cursor-pointer transition-all ${isSelected ? "border-blue-500 shadow-md" : "border-gray-200 opacity-70 hover:opacity-90"}`}>
                        {isMorePages ? (
                          <div className="w-full h-32 flex items-center justify-center bg-gray-100 text-gray-400 text-sm font-semibold">+{totalPages - 20} pages supplémentaires</div>
                        ) : (
                          <img src={dataUrl} alt={`Page ${pageNum}`} className="w-full h-32 object-cover" />
                        )}
                        <div className={`absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 ${isSelected ? "bg-blue-500 border-blue-500 text-white" : "bg-white border-gray-300 text-gray-500"}`}>{pageNum}</div>
                      </div>
                    );
                  })}
                </div>

                {totalPages > 20 && pagePreviews.length === 20 && (
                  <div className="text-center text-xs text-gray-400 mb-4">Affichage des 20 premières pages. Les {totalPages} pages seront incluses.</div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button onClick={handleDownloadAll} disabled={selectedPages.size === 0 || downloading}
                    className={`font-bold p-3 rounded-xl border-none text-base cursor-pointer transition-colors flex items-center justify-center gap-2 ${selectedPages.size === 0 || downloading ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-green-600 text-white hover:bg-green-700"}`}>
                    {downloading ? <><span className="animate-spin">⏳</span> Téléchargement...</> : <>⬇️ Télécharger {selectedPages.size > 1 ? `${selectedPages.size} Images` : "l'Image"} {format === "jpeg" ? "(JPG)" : "(PNG)"}</>}
                  </button>
                  <button onClick={clearFile} className="bg-gray-200 text-gray-700 font-semibold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-gray-300 transition-colors">🔄 Convertir un Autre PDF</button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 Mode d'Emploi</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>Téléchargez votre fichier PDF en cliquant sur la zone ci-dessus ou en le glissant-déposant</li>
          <li>L'outil rend chaque page sous forme d'aperçu</li>
          <li>Sélectionnez les pages à convertir (ou laissez tout sélectionné)</li>
          <li>Choisissez le format JPG ou PNG</li>
          <li>Cliquez sur « Télécharger les Images » pour enregistrer chaque page sous forme de fichier image distinct</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="fr" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="fr" />
      <ShareButtons lang="fr" />
    </div>
  );
}
