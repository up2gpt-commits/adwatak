"use client";

import { useRef, useState, useEffect } from "react";
import ToolPageSections from "@/app/components/ToolPageSections";

const COLORS = ["#000000", "#1a56db", "#dc2626", "#7c3aed", "#059669", "#ea580c"];
const PEN_SIZES = [
  { label: "Fin", value: 2 },
  { label: "Moyen", value: 4 },
  { label: "Épais", value: 7 },
];

export default function SignatureMakerClientFr() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [mode, setMode] = useState<"draw" | "type">("draw");
  const [color, setColor] = useState("#000000");
  const [penSize, setPenSize] = useState(4);
  const [typedText, setTypedText] = useState("");
  const [signatureFont, setSignatureFont] = useState("cursive");
  const lastPoint = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio; canvas.height = rect.height * window.devicePixelRatio;
    const ctx = canvas.getContext("2d"); if (ctx) { ctx.scale(window.devicePixelRatio, window.devicePixelRatio); ctx.strokeStyle = color; ctx.lineWidth = penSize; ctx.lineCap = "round"; ctx.lineJoin = "round"; }
  }, [color, penSize]);

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current; if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const temp = document.createElement("canvas"); temp.width = canvas.width; temp.height = canvas.height;
      const tc = temp.getContext("2d"); if (tc) tc.drawImage(canvas, 0, 0);
      canvas.width = rect.width * window.devicePixelRatio; canvas.height = rect.height * window.devicePixelRatio;
      const ctx = canvas.getContext("2d"); if (ctx) { ctx.scale(window.devicePixelRatio, window.devicePixelRatio); ctx.drawImage(temp, 0, 0); ctx.strokeStyle = color; ctx.lineWidth = penSize; ctx.lineCap = "round"; ctx.lineJoin = "round"; }
    };
    window.addEventListener("resize", handleResize); return () => window.removeEventListener("resize", handleResize);
  }, [color, penSize]);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current; if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) { const t = e.touches[0] || e.changedTouches[0]; return { x: t.clientX - rect.left, y: t.clientY - rect.top }; }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => { e.preventDefault(); if (mode !== "draw") return; const pos = getPos(e); setIsDrawing(true); lastPoint.current = pos; const ctx = canvasRef.current?.getContext("2d"); if (!ctx) return; ctx.beginPath(); ctx.moveTo(pos.x, pos.y); ctx.lineTo(pos.x, pos.y); ctx.stroke(); };
  const draw = (e: React.MouseEvent | React.TouchEvent) => { e.preventDefault(); if (!isDrawing || mode !== "draw") return; const pos = getPos(e); const ctx = canvasRef.current?.getContext("2d"); if (!ctx || !lastPoint.current) return; ctx.beginPath(); ctx.moveTo(lastPoint.current.x, lastPoint.current.y); ctx.lineTo(pos.x, pos.y); ctx.stroke(); lastPoint.current = pos; };
  const stopDrawing = () => { setIsDrawing(false); lastPoint.current = null; };
  const clearCanvas = () => { const c = canvasRef.current; if (!c) return; c.getContext("2d")?.clearRect(0, 0, c.width, c.height); };
  const handleColorChange = (c: string) => { setColor(c); const ctx = canvasRef.current?.getContext("2d"); if (ctx) ctx.strokeStyle = c; };
  const handlePenSize = (size: number) => { setPenSize(size); const ctx = canvasRef.current?.getContext("2d"); if (ctx) ctx.lineWidth = size; };

  const renderTypedSignature = () => {
    const canvas = canvasRef.current; if (!canvas || !typedText.trim()) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    clearCanvas();
    const fontSize = Math.min(60, canvas.width / typedText.length * 1.5);
    ctx.font = `${fontSize}px ${signatureFont}`; ctx.fillStyle = color; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(typedText, canvas.width / (2 * window.devicePixelRatio), canvas.height / (2 * window.devicePixelRatio));
  };

  const download = (format: "png" | "jpg") => {
    const canvas = canvasRef.current; if (!canvas) return;
    const imgData = canvas.getContext("2d")?.getImageData(0, 0, canvas.width, canvas.height);
    if (!imgData || imgData.data.every(p => p === 0)) { alert("Veuillez d'abord créer une signature."); return; }
    const link = document.createElement("a");
    if (format === "png") { link.download = "signature.png"; link.href = canvas.toDataURL("image/png"); }
    else { const tmp = document.createElement("canvas"); tmp.width = canvas.width; tmp.height = canvas.height; const tc = tmp.getContext("2d"); if (!tc) return; tc.fillStyle = "#ffffff"; tc.fillRect(0, 0, tmp.width, tmp.height); tc.drawImage(canvas, 0, 0); link.download = "signature.jpg"; link.href = tmp.toDataURL("image/jpeg", 0.95); }
    link.click();
  };

  const faqs = [
    { question: "Qu'est-ce que le Créateur de Signature ?", answer: "Un outil en ligne gratuit pour créer une signature numérique. Dessinez avec votre souris ou votre doigt, ou tapez votre nom pour le convertir en signature." },
    { question: "Puis-je l'utiliser pour des documents officiels ?", answer: "L'outil crée une représentation visuelle de votre signature. Sa valeur légale dépend de votre juridiction. Pour la plupart des usages professionnels, elle est acceptable." },
    { question: "La signature est-elle sécurisée ?", answer: "Tout fonctionne localement dans votre navigateur — aucune donnée n'est envoyée à un serveur. Votre signature ne quitte jamais votre appareil." },
    { question: "Comment sauvegarder avec un fond transparent ?", answer: "Cliquez sur 'Télécharger PNG'. Le format PNG supporte la transparence, votre signature peut être placée sur n'importe quel document." },
    { question: "Puis-je l'utiliser sur mon téléphone ?", answer: "Oui ! Fonctionne sur tous les appareils, y compris les téléphones et tablettes. Dessinez avec votre doigt sur les écrans tactiles." },
    { question: "L'outil est-il gratuit ?", answer: "Oui — entièrement gratuit, sans inscription, sans publicité, sans collecte de données." },
  ];

  const seoContent = [
    "Créateur de Signature en ligne gratuit — créez une signature numérique en dessinant ou en tapant. Téléchargez en PNG transparent ou JPG haute qualité.",
    "Mode dessin : créez une signature manuscrite naturelle avec votre souris ou votre doigt. Choisissez parmi 6 couleurs et 3 tailles de stylo.",
    "Mode texte : tapez votre nom et convertissez-le en un design de signature. Idéal pour une signature rapide et propre sans dessiner.",
    "100 % gratuit, fonctionne sur tous les appareils, respectueux de la vie privée — tout se passe dans votre navigateur.",
  ];

  return (
    <ToolPageSections slug="signature-maker" seoContent={seoContent} faqs={faqs} lang="fr">
      <div className="max-w-[760px] mx-auto">
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold mb-1">✍️ Créateur de Signature</h1>
            <p className="text-sm text-gray-500">Créez une signature numérique gratuite — dessinez ou tapez, puis téléchargez</p>
          </div>
          <div className="flex justify-center gap-2 mb-5">
            <button onClick={() => setMode("draw")} className={`px-5 py-2 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all ${mode === "draw" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 border-gray-200 hover:border-blue-300"}`}>✏️ Dessiner</button>
            <button onClick={() => setMode("type")} className={`px-5 py-2 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all ${mode === "type" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 border-gray-200 hover:border-blue-300"}`}>⌨️ Taper</button>
          </div>
          <div className="relative mb-4">
            <canvas ref={canvasRef} className="w-full h-48 sm:h-56 border-2 border-dashed border-gray-300 rounded-xl bg-white touch-none cursor-crosshair" style={{ backgroundImage: "radial-gradient(circle, #e5e7eb 1px, transparent 1px)", backgroundSize: "20px 20px" }} onMouseDown={startDrawing} onMouseMove={draw} onMouseUp={stopDrawing} onMouseLeave={stopDrawing} onTouchStart={startDrawing} onTouchMove={draw} onTouchEnd={stopDrawing} />
            {mode === "type" && typedText && <button onClick={renderTypedSignature} className="absolute top-2 right-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold border-none cursor-pointer">Appliquer →</button>}
          </div>
          {mode === "type" && (
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-700 mb-1">Votre Nom / Texte</label>
              <div className="flex gap-2">
                <input type="text" value={typedText} onChange={(e) => setTypedText(e.target.value)} placeholder="Tapez votre nom ou texte de signature..." className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" onKeyDown={(e) => { if (e.key === "Enter") renderTypedSignature(); }} />
                <select value={signatureFont} onChange={(e) => setSignatureFont(e.target.value)} className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white outline-none"><option value="cursive">Écriture</option><option value="Brush Script MT">Brush Script</option><option value="serif">Serif</option><option value="sans-serif">Sans Serif</option></select>
              </div>
            </div>
          )}
          {mode === "draw" && (
            <div className="flex flex-wrap gap-4 items-center justify-between mb-4">
              <div className="flex items-center gap-2"><span className="text-xs font-bold text-gray-500">Couleur:</span>{COLORS.map((c) => (<button key={c} onClick={() => handleColorChange(c)} className={`w-7 h-7 rounded-full border-2 cursor-pointer transition-all ${color === c ? "border-gray-800 scale-110" : "border-gray-300 hover:scale-110"}`} style={{ backgroundColor: c }} />))}</div>
              <div className="flex items-center gap-2"><span className="text-xs font-bold text-gray-500">Taille:</span>{PEN_SIZES.map((s) => (<button key={s.value} onClick={() => handlePenSize(s.value)} className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-all ${penSize === s.value ? "bg-gray-800 text-white border-gray-800" : "bg-white text-gray-600 border-gray-300 hover:border-gray-500"}`}>{s.label}</button>))}</div>
            </div>
          )}
          <div className="flex flex-wrap gap-2 justify-center sm:justify-between items-center">
            <button onClick={clearCanvas} className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-bold rounded-xl border border-red-200 cursor-pointer">🗑️ Effacer</button>
            <div className="flex gap-2">
              <button onClick={() => download("png")} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl border-none cursor-pointer shadow-sm">📥 PNG</button>
              <button onClick={() => download("jpg")} className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl border-none cursor-pointer shadow-sm">📥 JPG</button>
            </div>
          </div>
          <p className="text-xs text-gray-400 text-center mt-4">{mode === "draw" ? "Dessinez votre signature avec la souris ou le doigt — PNG avec fond transparent" : "Tapez votre nom et cliquez sur 'Appliquer'"}</p>
        </div>
      </div>
    </ToolPageSections>
  );
}
