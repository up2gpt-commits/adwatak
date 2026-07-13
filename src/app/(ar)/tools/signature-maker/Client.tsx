"use client";

import { useRef, useState, useEffect } from "react";
import ToolPageSections from "@/app/components/ToolPageSections";

const COLORS = ["#000000", "#1a56db", "#dc2626", "#7c3aed", "#059669", "#ea580c"];
const PEN_SIZES = [
  { label: "رفيع", value: 2 },
  { label: "متوسط", value: 4 },
  { label: "عريض", value: 7 },
];

export default function SignatureMakerClientAr() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [mode, setMode] = useState<"draw" | "type">("draw");
  const [color, setColor] = useState("#000000");
  const [penSize, setPenSize] = useState(4);
  const [typedText, setTypedText] = useState("");
  const [signatureFont, setSignatureFont] = useState("cursive");

  const lastPoint = useRef<{ x: number; y: number } | null>(null);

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
    const imageData = canvas.getContext("2d")?.getImageData(0, 0, canvas.width, canvas.height);
    if (!imageData || imageData.data.every((pixel) => pixel === 0)) {
      alert("من فضلك أنشئ توقيعاً أولاً.");
      return;
    }
    const link = document.createElement("a");
    if (format === "png") {
      link.download = "signature.png";
      link.href = canvas.toDataURL("image/png");
    } else {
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
      question: "ما هي أداة صانع التوقيع الإلكتروني؟",
      answer: "صانع التوقيع الإلكتروني هو أداة مجانية تتيح لك إنشاء توقيع رقمي احترافي. يمكنك رسم توقيعك باستخدام الماوس أو الإصبع، أو كتابة اسمك وتحويله إلى توقيع. حمّل التوقيع بصيغة PNG شفافة أو JPG لاستخدامه في المستندات والإيميلات والعقود.",
    },
    {
      question: "هل يمكن استخدام التوقيع في المستندات الرسمية؟",
      answer: "الأداة تنشئ تمثيلاً بصرياً لتوقيعك. مدى legality يعتمد على قوانين بلدك. في معظم الحالات التجارية، التوقيع الرقمي مقبول، لكن راجع قوانين التوقيع الإلكتروني المحلية للمستندات الرسمية.",
    },
    {
      question: "هل التوقيع آمن؟",
      answer: "كل شيء يعمل محلياً في متصفحك — لا ترسل أي بيانات إلى أي سيرفر. توقيعك لا يغادر جهازك أبداً. نحن لا نخزن أو نرسل أي بيانات توقيع.",
    },
    {
      question: "كيف أحفظ التوقيع بخلفية شفافة؟",
      answer: "اضغط على زر 'تحميل PNG'. صيغة PNG تدعم الشفافية، لذا سيكون لتوقيعك خلفية شفافة يمكن وضعها على أي مستند أو صورة بسلاسة.",
    },
    {
      question: "هل يمكن استخدام الأداة على الجوال؟",
      answer: "نعم! الأداة تعمل على جميع الأجهزة بما في ذلك الهواتف والأجهزة اللوحية. يمكنك رسم توقيعك بإصبعك على الشاشات التي تعمل باللمس.",
    },
    {
      question: "ما هو وضع 'كتابة'؟",
      answer: "وضع الكتابة يتيح لك إدخال اسمك كنص وتحويله إلى توقيع بخط يشبه الخط اليدوي. يمكنك تعديل اللون ونمط الخط — بديل سريع إذا كنت لا تريد الرسم اليدوي.",
    },
    {
      question: "هل يمكن تغيير لون وحجم القلم؟",
      answer: "نعم. يمكنك الاختيار من 6 ألوان (أسود، أزرق، أحمر، بنفسجي، أخضر، برتقالي) و 3 أحجام قلم (رفيع، متوسط، عريض). اللوحة تتحدّث فوراً عند تغيير الإعدادات.",
    },
    {
      question: "هل الأداة مجانية؟",
      answer: "نعم — مجانية بالكامل، لا تحتاج تسجيل، لا إعلانات، ولا جمع بيانات. تعمل بدون إنترنت بعد أول تحميل للصفحة.",
    },
  ];

  const relatedTools = [
    { title: "مولد QR Code", icon: "🔳", href: "/tools/qr-generator" },
    { title: "مولد كلمة المرور", icon: "🔑", href: "/tools/password-generator" },
    { title: "مولد الأسماء", icon: "📛", href: "/tools/name-generator" },
    { title: "مولد الفواتير", icon: "🧾", href: "/tools/invoice-generator" },
    { title: "مولد الباركود", icon: "📊", href: "/tools/barcode-generator" },
    { title: "مولد السيرة الذاتية", icon: "👤", href: "/tools/bio-generator" },
  ];

  const seoContent = [
    "صانع توقيع إلكتروني مجاني — أنشئ توقيعاً رقمياً احترافياً بالرسم أو الكتابة. حمّله بصيغة PNG شفافة أو JPG عالية الجودة. بدون تسجيل ولا إعلانات.",
    "وضع الرسم: استخدم الماوس أو إصبعك لإنشاء توقيع طبيعي بخط يدك. اختر من 6 ألوان و 3 أحجام قلم للحصول على المظهر المثالي.",
    "وضع الكتابة: اكتب اسمك وحوّله إلى توقيع إلكتروني بنمط خط اليد. مثالي عندما تحتاج توقيعاً سريعاً ونظيفاً بدون رسم.",
    "خيارات التحميل: PNG بخلفية شفافة لوضعه على أي مستند، أو JPG بخلفية بيضاء للاستخدام العام.",
    "مجاني 100%، يعمل على جميع الأجهزة (كمبيوتر، لوحي، جوال)، الخصوصية أولاً — كل شيء يعمل في متصفحك بدون إرسال أي بيانات.",
  ];

  return (
    <ToolPageSections
      slug="signature-maker"
      seoContent={seoContent}
      faqs={faqs}
      relatedTools={relatedTools}
      lang="ar"
    >
      <div className="max-w-[760px] mx-auto" dir="rtl">
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold mb-1">✍️ صانع التوقيع الإلكتروني</h1>
            <p className="text-sm text-gray-500">أنشئ توقيعاً رقمياً احترافياً — ارسم أو اكتب، ثم حمّل</p>
          </div>

          <div className="flex justify-center gap-2 mb-5">
            <button
              onClick={() => setMode("draw")}
              className={`px-5 py-2 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all ${
                mode === "draw"
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-200 hover:border-blue-300"
              }`}
            >
              ✏️ رسم
            </button>
            <button
              onClick={() => setMode("type")}
              className={`px-5 py-2 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all ${
                mode === "type"
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-200 hover:border-blue-300"
              }`}
            >
              ⌨️ كتابة
            </button>
          </div>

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
                className="absolute top-2 left-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold border-none cursor-pointer"
              >
                ← تطبيق
              </button>
            )}
          </div>

          {mode === "type" && (
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-700 mb-1">الاسم / النص</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={typedText}
                  onChange={(e) => setTypedText(e.target.value)}
                  placeholder="اكتب اسمك أو نص التوقيع..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  onKeyDown={(e) => { if (e.key === "Enter") renderTypedSignature(); }}
                />
                <select
                  value={signatureFont}
                  onChange={(e) => setSignatureFont(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white outline-none"
                >
                  <option value="cursive">خط يدوي</option>
                  <option value="Brush Script MT">Brush Script</option>
                  <option value="Comic Sans MS">Comic Sans</option>
                  <option value="serif">Serif</option>
                  <option value="sans-serif">Sans Serif</option>
                </select>
              </div>
            </div>
          )}

          {mode === "draw" && (
            <div className="flex flex-wrap gap-4 items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-500">اللون:</span>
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
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-500">الحجم:</span>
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

          <div className="flex flex-wrap gap-2 justify-center sm:justify-between items-center">
            <button
              onClick={clearCanvas}
              className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-bold rounded-xl border border-red-200 cursor-pointer"
            >
              🗑️ مسح
            </button>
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

          <p className="text-xs text-gray-400 text-center mt-4">
            {mode === "draw"
              ? "ارسم توقيعك باستخدام الماوس أو الإصبع — PNG بخلفية شفافة"
              : "اكتب اسمك واضغط 'تطبيق' لإنشاء توقيع نصي"}
          </p>
        </div>
      </div>
    </ToolPageSections>
  );
}
