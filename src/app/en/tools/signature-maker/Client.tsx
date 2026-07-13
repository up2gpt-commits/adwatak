"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import ToolPageSections from "@/app/components/ToolPageSections";

const COLORS = ["#000000", "#1a56db", "#dc2626", "#7c3aed", "#059669", "#ea580c"];
const PEN_SIZES = [
  { label: "Thin", value: 2 },
  { label: "Medium", value: 4 },
  { label: "Thick", value: 7 },
];

export default function SignatureMakerClient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [mode, setMode] = useState<"draw" | "type">("draw");
  const [color, setColor] = useState("#000000");
  const [penSize, setPenSize] = useState(4);
  const [typedText, setTypedText] = useState("");
  const [signatureFont, setSignatureFont] = useState("cursive");

  const lastPoint = useRef<{ x: number; y: number } | null>(null);

  // Setup canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      ctx.strokeStyle = color;
      ctx.lineWidth = penSize;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    }
  }, [color, penSize]);

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext("2d");
      if (tempCtx) tempCtx.drawImage(canvas, 0, 0);

      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        ctx.drawImage(tempCanvas, 0, 0);
        ctx.strokeStyle = color;
        ctx.lineWidth = penSize;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [color, penSize]);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) {
      const touch = e.touches[0] || e.changedTouches[0];
      return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (mode !== "draw") return;
    const pos = getPos(e);
    setIsDrawing(true);
    lastPoint.current = pos;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (!isDrawing || mode !== "draw") return;
    const pos = getPos(e);
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || !lastPoint.current) return;
    ctx.beginPath();
    ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastPoint.current = pos;
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    lastPoint.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleColorChange = (c: string) => {
    setColor(c);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) ctx.strokeStyle = c;
  };

  const handlePenSize = (size: number) => {
    setPenSize(size);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) ctx.lineWidth = size;
  };

  const renderTypedSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas || !typedText.trim()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    clearCanvas();
    const fontSize = Math.min(60, canvas.width / typedText.length * 1.5);
    ctx.font = `${signatureFont === "cursive" ? "italic" : "normal"} ${signatureFont === "handwriting" ? "bold" : "normal"} ${fontSize}px ${signatureFont}`;
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(typedText, canvas.width / (2 * window.devicePixelRatio), canvas.height / (2 * window.devicePixelRatio));
  };

  const download = (format: "png" | "jpg") => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check if canvas is empty
    const imageData = canvas.getContext("2d")?.getImageData(0, 0, canvas.width, canvas.height);
    if (!imageData || imageData.data.every((pixel) => pixel === 0)) {
      alert("Please create a signature first.");
      return;
    }

    const link = document.createElement("a");
    if (format === "png") {
      link.download = "signature.png";
      link.href = canvas.toDataURL("image/png");
    } else {
      // JPG with white background
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext("2d");
      if (!tempCtx) return;
      tempCtx.fillStyle = "#ffffff";
      tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
      tempCtx.drawImage(canvas, 0, 0);
      link.download = "signature.jpg";
      link.href = tempCanvas.toDataURL("image/jpeg", 0.95);
    }
    link.click();
  };

  const faqs = [
    {
      question: "What is a Signature Maker?",
      answer: "A Signature Maker is a free online tool that lets you create a digital signature. You can draw your signature using your mouse or finger, or type your name and convert it to a signature-style design. Download your signature as PNG (transparent) or JPG for use in documents, emails, or contracts.",
    },
    {
      question: "Can I use the signature for official documents?",
      answer: "This tool creates a visual representation of your signature. Whether it's legally binding depends on your jurisdiction and the context. For most business purposes, a digital signature created with this tool is acceptable, but check local electronic signature laws for official legal documents.",
    },
    {
      question: "Is the signature secure?",
      answer: "Everything runs locally in your browser — no data is sent to any server. Your signature never leaves your device. We don't store, save, or transmit any signature data.",
    },
    {
      question: "How do I save my signature with a transparent background?",
      answer: "Click the 'Download PNG' button. PNG format supports transparency, so your signature will have a transparent background and can be placed on any document or image seamlessly.",
    },
    {
      question: "Can I use this on my phone?",
      answer: "Yes! The Signature Maker works on all devices including phones and tablets. You can draw your signature with your finger on touch devices.",
    },
    {
      question: "What is the 'Type' mode?",
      answer: "Type mode lets you enter your name as text and renders it in a signature-style font. You can adjust the color and font style. It's a quick alternative if you don't want to draw your signature manually.",
    },
    {
      question: "Can I change the pen color and size?",
      answer: "Yes. You can choose from 6 colors (black, blue, red, purple, green, orange) and 3 pen sizes (thin, medium, thick). The canvas updates instantly when you change settings.",
    },
    {
      question: "Is this tool free?",
      answer: "Yes — completely free, no signup required, no ads, and no data collection. Works offline after the first page load.",
    },
  ];

  const relatedTools = [
    { title: "QR Code Generator", icon: "🔳", href: "/en/tools/qr-generator" },
    { title: "Password Generator", icon: "🔑", href: "/en/tools/password-generator" },
    { title: "Name Generator", icon: "📛", href: "/en/tools/name-generator" },
    { title: "Invoice Generator", icon: "🧾", href: "/en/tools/invoice-generator" },
    { title: "Barcode Generator", icon: "📊", href: "/en/tools/barcode-generator" },
    { title: "Bio Generator", icon: "👤", href: "/en/tools/bio-generator" },
  ];

  const seoContent = [
    "Free online Signature Maker — create a digital signature by drawing or typing. Download as transparent PNG or high-quality JPG. No signup, no ads.",
    "Draw mode: use your mouse or finger to create a natural handwritten signature. Choose from 6 colors and 3 pen sizes for the perfect look.",
    "Type mode: enter your name and convert it to a signature-style design. Perfect when you need a quick, clean signature without drawing.",
    "Download options: PNG with transparent background for placing on any document, or JPG with white background for general use.",
    "100% free, works on all devices (desktop, tablet, mobile), privacy-first — everything runs in your browser with no data sent to any server.",
  ];

  return (
    <ToolPageSections
      slug="signature-maker"
      seoContent={seoContent}
      faqs={faqs}
      relatedTools={relatedTools}
      lang="en"
    >
      <div className="max-w-[760px] mx-auto">
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold mb-1">✍️ Signature Maker</h1>
            <p className="text-sm text-gray-500">Create a free digital signature — draw or type, then download</p>
          </div>

          {/* Mode Toggle */}
          <div className="flex justify-center gap-2 mb-5">
            <button
              onClick={() => setMode("draw")}
              className={`px-5 py-2 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all ${
                mode === "draw"
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-200 hover:border-blue-300"
              }`}
            >
              ✏️ Draw
            </button>
            <button
              onClick={() => setMode("type")}
              className={`px-5 py-2 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all ${
                mode === "type"
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-200 hover:border-blue-300"
              }`}
            >
              ⌨️ Type
            </button>
          </div>

          {/* Canvas */}
          <div className="relative mb-4">
            <canvas
              ref={canvasRef}
              className="w-full h-48 sm:h-56 border-2 border-dashed border-gray-300 rounded-xl bg-white touch-none cursor-crosshair"
              style={{ backgroundImage: "radial-gradient(circle, #e5e7eb 1px, transparent 1px)", backgroundSize: "20px 20px" }}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
            />
            {mode === "type" && typedText && (
              <button
                onClick={renderTypedSignature}
                className="absolute top-2 right-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold border-none cursor-pointer"
              >
                Render →
              </button>
            )}
          </div>

          {/* Type Mode Input */}
          {mode === "type" && (
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-700 mb-1">Your Name / Text</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={typedText}
                  onChange={(e) => setTypedText(e.target.value)}
                  placeholder="Type your name or signature text..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  onKeyDown={(e) => { if (e.key === "Enter") renderTypedSignature(); }}
                />
                <select
                  value={signatureFont}
                  onChange={(e) => setSignatureFont(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white outline-none"
                >
                  <option value="cursive">Cursive</option>
                  <option value="Brush Script MT">Brush Script</option>
                  <option value="Comic Sans MS">Comic Sans</option>
                  <option value="serif">Serif</option>
                  <option value="sans-serif">Sans Serif</option>
                </select>
              </div>
            </div>
          )}

          {/* Controls */}
          {mode === "draw" && (
            <div className="flex flex-wrap gap-4 items-center justify-between mb-4">
              {/* Colors */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-500">Color:</span>
                {COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => handleColorChange(c)}
                    className={`w-7 h-7 rounded-full border-2 cursor-pointer transition-all ${
                      color === c ? "border-gray-800 scale-110" : "border-gray-300 hover:scale-110"
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>

              {/* Pen Size */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-500">Size:</span>
                {PEN_SIZES.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => handlePenSize(s.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-all ${
                      penSize === s.value
                        ? "bg-gray-800 text-white border-gray-800"
                        : "bg-white text-gray-600 border-gray-300 hover:border-gray-500"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 justify-center sm:justify-between items-center">
            <div className="flex gap-2">
              <button
                onClick={clearCanvas}
                className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-bold rounded-xl border border-red-200 cursor-pointer"
              >
                🗑️ Clear
              </button>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => download("png")}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl border-none cursor-pointer shadow-sm"
              >
                📥 PNG
              </button>
              <button
                onClick={() => download("jpg")}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl border-none cursor-pointer shadow-sm"
              >
                📥 JPG
              </button>
            </div>
          </div>

          {/* Info */}
          <p className="text-xs text-gray-400 text-center mt-4">
            {mode === "draw"
              ? "Draw your signature using your mouse or finger — PNG has transparent background"
              : "Type your name and click 'Render' to create a text-based signature"}
          </p>
        </div>
      </div>
    </ToolPageSections>
  );
}
