"use client";import { useState, useRef } from "react";
import StructuredData, { toolSchema, faqSchema, breadcrumbSchema, speakableSchema, howToSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";
const faqs=[
{question:"Qu'est-ce que Image Resizer ?",answer:"Un outil gratuit pour modifier les dimensions d'une image (largeur et hauteur). Prend en charge JPG, PNG, WebP, GIF. Tout se passe dans votre navigateur — aucun téléchargement vers un serveur."},
{question:"Dois-je téléverser sur votre serveur ?",answer:"Non ! Tout fonctionne localement en utilisant HTML Canvas. Votre image ne quitte jamais votre appareil. Confidentialité totale."},
{question:"Quels formats sont pris en charge ?",answer:"JPG, PNG, WebP, GIF, BMP. Télécharger en JPG, PNG ou WebP."},
{question:"La qualité est-elle préservée ?",answer:"La plupart du temps. Le redimensionnement utilise des algorithmes avancés de Canvas. La réduction préserve bien la qualité. L'agrandissement peut réduire la netteté car les pixels sont interpolés."},
{question:"Qu'est-ce que le rapport hauteur/largeur ?",answer:"La relation proportionnelle entre la largeur et la hauteur. Activez « Conserver les proportions » pour éviter la distorsion de l'image lors de la modification d'une dimension."},
{question:"Est-ce totalement gratuit ?",answer:"Oui, 100 % gratuit. Pas d'inscription, pas de limites, pas de filigranes."},
{question:"Maximum image size?",answer:"Jusqu'à 20 mégapixels. Les images plus grandes peuvent ralentir le navigateur."},
{question:"Cela fonctionne-t-il sur mobile ?",answer:"Oui, entièrement responsive et fonctionne sur tous les appareils."},
{question:"Comment l'utiliser ?",answer:"Téléchargez une image, définissez la nouvelle largeur/hauteur, activez le verrouillage des proportions et cliquez sur Redimensionner. Aperçu et téléchargement du résultat."},
{question:"Puis-je agrandir des images ?",answer:"Oui, mais l'agrandissement peut réduire la qualité car l'outil interpole les pixels plutôt que d'ajouter des détails réels."},
{question:"Quelle est la différence entre redimensionner et compresser ?",answer:"Redimensionner modifie les dimensions. Compresser réduit la taille du fichier tout en conservant les dimensions. Utilisez les deux pour de meilleurs résultats."},
{question:"Quel est le meilleur format pour le web ?",answer:"WebP : 25 à 35 % plus petit que JPG avec la même qualité. Tous les navigateurs modernes le prennent en charge. JPG est universellement pris en charge."},
];
const relatedTools=[
{title:"Compresseur d'Images",icon:"📦",href:"/fr/tools/image-compressor"},
{title:"Téléchargeur de Miniatures YouTube",icon:"▶️",href:"/fr/tools/youtube-thumbnail-downloader"},
{title:"Image en PDF",icon:"📄",href:"/fr/tools/image-to-pdf"},
{title:"Générateur de QR Code",icon:"🔳",href:"/fr/tools/qr-generator"},
{title:"Convertisseur de Couleurs",icon:"🎨",href:"/fr/tools/color-converter"},
];
const seoContent=[
  "Redimensionnement d'images gratuit — modifiez les dimensions de vos images en ligne. Téléversez, définissez les dimensions et téléchargez. Tout se passe dans votre navigateur — aucun envoi sur serveur. Compatible JPG, PNG, WebP.",
  "Idéal pour les designers, les propriétaires de sites web et les marketers. Standardisez les dimensions de vos images et améliorez la vitesse de chargement de votre site. Des images aux bonnes dimensions renforcent l'UX et le SEO.",
  "Keep aspect ratio option prevents distortion. Canvas-powered processing ensures quality. Preview before downloading.",
  "Tout le traitement s'effectue localement dans votre navigateur via HTML Canvas. Vos données ne quittent jamais votre appareil. Confidentialité et sécurité totales.",
  "Astuce : Conservez une copie de l'original. Utilisez WebP pour le web pour le meilleur ratio qualité/taille."
];
export default function Client(){
const[image,setImage]=useState<{url:string;file:File;width:number;height:number}|null>(null);
const[w,setW]=useState(0);const[h,setH]=useState(0);const[keepRatio,setKeepRatio]=useState(true);const[resultUrl,setResultUrl]=useState<string|null>(null);const[format,setFormat]=useState("png");const canvasRef=useRef<HTMLCanvasElement>(null);
const handleImage=(e:React.ChangeEvent<HTMLInputElement>)=>{const file=e.target.files?.[0];if(!file)return;const img=new Image();img.onload=()=>{setImage({url:URL.createObjectURL(file),file,width:img.width,height:img.height});setW(img.width);setH(img.height);setResultUrl(null);};img.src=URL.createObjectURL(file);};
const resize=()=>{if(!image)return;const img=new Image();img.onload=()=>{const canvas=canvasRef.current!;canvas.width=w;canvas.height=h;const ctx=canvas.getContext("2d")!;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(img,0,0,w,h);setResultUrl(canvas.toDataURL(`image/${format==="jpg"?"jpeg":format}`));};img.src=image.url;};
const onW=(v:number)=>{setW(v);if(keepRatio&&image)setH(Math.round(v*(image.height/image.width)));};
const onH=(v:number)=>{setH(v);if(keepRatio&&image)setW(Math.round(v*(image.width/image.height)));};
return(<div className="max-w-[760px] mx-auto">
{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<StructuredData data={breadcrumbSchema([{"name":"Accueil","url":"https://adwatak.cloud/fr"},{"name":"Autres","url":"https://adwatak.cloud/fr/category/daily"},{"name":"Redimensionneur Image","url":"https://adwatak.cloud/fr/tools/image-resizer"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="fr" category="Autres" categorySlug="image" toolName="Redimensionneur d'image"/>
<div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
<h1 className="text-2xl font-extrabold mb-1">🖼️ Redimensionneur Image</h1><p className="text-sm text-gray-500 mb-6">Redimensionnez vos images en ligne</p>
<input type="file" accept="image/*" onChange={handleImage} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mb-4" />
{image&&(<><div className="flex gap-4 mb-4"><div className="flex-1"><label className="text-xs text-gray-500 block mb-1">Width (px)</label><input type="number" value={w} onChange={(e)=>onW(Number(e.target.value))} className="w-full p-2 border-2 border-gray-200 rounded-xl text-sm outline-none" min={1}/></div><div className="flex-1"><label className="text-xs text-gray-500 block mb-1">Height (px)</label><input type="number" value={h} onChange={(e)=>onH(Number(e.target.value))} className="w-full p-2 border-2 border-gray-200 rounded-xl text-sm outline-none" min={1}/></div></div>
<label className="flex items-center gap-2 text-sm text-gray-600 mb-4"><input type="checkbox" checked={keepRatio} onChange={(e)=>setKeepRatio(e.target.checked)}/>Keep aspect ratio</label>
<div className="flex gap-3 mb-4"><select value={format} onChange={(e)=>setFormat(e.target.value)} className="p-2 border-2 border-gray-200 rounded-xl text-sm outline-none"><option value="png">PNG</option><option value="jpg">JPG</option><option value="webp">WebP</option></select><button onClick={resize} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-xl transition-all">Resize</button></div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><p className="text-xs text-gray-500 mb-2">Original: {image.width}×{image.height}</p><img src={image.url} alt="Original" className="w-full rounded-xl border border-gray-200"/></div>
{resultUrl&&(<div><p className="text-xs text-gray-500 mb-2">Result: {w}×{h}</p><img src={resultUrl} alt="Resized" className="w-full rounded-xl border border-green-200"/><a href={resultUrl} download={`resized.${format}`} className="mt-2 inline-block bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded-xl text-sm transition-all">📥 Download</a></div>)}</div></>)}
<canvas ref={canvasRef} className="hidden"/></div>
<SEOContent content={seoContent} lang="fr"/><FAQSection faqs={faqs} lang="fr"/><RelatedTools tools={relatedTools} lang="fr"/><ShareButtons lang="fr"/></div>);}
