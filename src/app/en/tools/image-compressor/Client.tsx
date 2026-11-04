"use client";import{useState,useRef}from"react";import StructuredData,{toolSchema,faqSchema,breadcrumbSchema,speakableSchema,howToSchema }from"../../../components/StructuredData";import Breadcrumb from"../../../components/Breadcrumb";import ShareButtons from"../../../components/ShareButtons";import FAQSection from"../../../components/FAQSection";import RelatedTools from"../../../components/RelatedTools";import SEOContent from"../../../components/SEOContent";const faqs=[
  {
    "question": "What is the image compressor?",
    "answer": "A free tool that reduces image file size while keeping acceptable quality. Upload an image, adjust the quality level, and download the compressed result. Everything runs in your browser without uploading the image to a server."
  },
  {
    "question": "Is the tool free?",
    "answer": "Yes, it is completely free, with no registration, no limits, and no watermarks."
  },
  {
    "question": "How much can I reduce the image size?",
    "answer": "It depends on the original image. Large images can often be compressed by 50–80%; very small images compress less. Try different quality levels to find the right balance."
  },
  {
    "question": "What is the best quality level for the web?",
    "answer": "For the web, 70–80% gives a good balance between quality and file size. For print, use 90–100%. For email, 50–60% is usually enough."
  },
  {
    "question": "Which is better for the web, JPG or WebP?",
    "answer": "WebP is better: it is about 25–35% smaller at the same quality, and all modern browsers support it. JPG remains supported everywhere."
  },
  {
    "question": "Does the tool work on mobile?",
    "answer": "Yes, it works on phones and tablets, and the responsive interface fits all screen sizes."
  },
  {
    "question": "How do I use the tool?",
    "answer": "Upload the image, choose the format (JPG, PNG, or WebP), use the quality slider from 0% to 100%, check the instant preview and size comparison, then download the result."
  },
  {
    "question": "Can I compress a very large image?",
    "answer": "Yes, up to 20 megapixels. Larger images may slow the browser down."
  },
  {
    "question": "Does compression noticeably reduce image quality?",
    "answer": "At medium settings of 70–80%, the eye usually sees no difference at the image's real size. The difference appears at strong zoom or large-format printing. If halos appear around edges, reduce the compression or use a lossless format."
  },
  {
    "question": "What is the difference between compressing and resizing an image?",
    "answer": "Compression reduces the bytes that describe the same dimensions. Resizing changes the pixel dimensions themselves. Resizing saves much more and helps on-screen display, while compression alone preserves the ability to print at large dimensions."
  },
  {
    "question": "Are my images uploaded to a server during online compression?",
    "answer": "No. Compression runs entirely in your browser using Canvas. The image is not sent to any server and no external copy remains, which matters for images with location data or personal documents."
  },
  {
    "question": "What is the best format to save images in after compression?",
    "answer": "JPEG for photographs, PNG for icons, interfaces, and sharp text, and WebP when you want the best balance of size and quality with modern browser support. For websites, WebP is preferred with JPEG as a fallback."
  },
  {
    "question": "How do I compress a document image without making it unreadable?",
    "answer": "Use a quality of 70–80% with a width of at least 1,600 pixels, and prefer JPEG over PNG for photographed documents."
  }
];const relatedTools=[{title:"Image Resizer",icon:"🖼️",href:"/en/tools/image-resizer"},{title:"YouTube Thumbnail Downloader",icon:"▶️",href:"/en/tools/youtube-thumbnail-downloader"},{title:"Image to PDF",icon:"📄",href:"/en/tools/image-to-pdf"},{title:"QR Generator",icon:"🔳",href:"/en/tools/qr-generator"},];const seoContent=["Free Image Compressor — reduce image file size while maintaining quality. Upload, adjust quality, and download. All in your browser, no server upload.","Ideal for website owners and bloggers. Compressed images speed up page loading and improve Google ranking. Site speed is a critical SEO factor.","Supports JPG, PNG, WebP. Interactive quality slider shows results in real-time. Compare file size before and after compression.","All processing locally in your browser using Canvas. No server upload — complete privacy guaranteed.","Tip: Use WebP at 80% quality for web. For photos use JPG at 75%. For flat-color graphics use PNG."];export default function Client(){const[imageFile,setImageFile]=useState<File|null>(null);const[imageUrl,setImageUrl]=useState("");const[quality,setQuality]=useState(80);const[originalSize,setOriginalSize]=useState(0);const[compressedUrl,setCompressedUrl]=useState<string|null>(null);const[compressedSize,setCompressedSize]=useState(0);const[format,setFormat]=useState("webp");const canvasRef=useRef<HTMLCanvasElement>(null);const handleImage=(e:React.ChangeEvent<HTMLInputElement>)=>{const file=e.target.files?.[0];if(!file)return;setImageFile(file);setOriginalSize(file.size);setImageUrl(URL.createObjectURL(file));setCompressedUrl(null);};const compress=()=>{if(!imageFile)return;const img=new Image();img.onload=()=>{const canvas=canvasRef.current!;canvas.width=img.width;canvas.height=img.height;const ctx=canvas.getContext("2d")!;ctx.drawImage(img,0,0);const mime=format==="jpg"?"image/jpeg":`image/${format}`;const dataUrl=canvas.toDataURL(mime,quality/100);setCompressedUrl(dataUrl);setCompressedSize(Math.round(dataUrl.split(",")[1].length*0.75));};img.src=imageUrl;};return(<div className="max-w-[760px] mx-auto"><StructuredData data={toolSchema("Image Compressor","Reduce image file size while maintaining quality","https://adwatak.cloud/en/tools/image-compressor","en","Image Tools")}/><StructuredData data={faqSchema(faqs)}/><StructuredData data={breadcrumbSchema([{name:"Home",url:"https://adwatak.cloud/en"},{name:"Image Tools",url:"https://adwatak.cloud/en/tools/image"},{name:"Image Compressor",url:"https://adwatak.cloud/en/tools/image-compressor"}])}/>{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("How to use this tool", "Free online tool. Works directly in your browser. No registration required.", [{name:"Open the tool",text:"Navigate to this tool page on Adwatak"},{name:"Enter your data",text:"Fill in the required fields"},{name:"Get results",text:"Click the calculate or generate button"},{name:"Use or share",text:"Copy, download, or share the results"}],"less than a minute","en")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb lang="en" category="Other Tools" categorySlug="image" toolName="Image Compressor"/><div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6"><h1 className="text-2xl font-extrabold mb-1">📦 Image Compressor</h1><p className="text-sm text-gray-500 mb-6">Reduce image file size while maintaining acceptable quality</p><input type="file" accept="image/*" onChange={handleImage} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mb-4"/>{imageFile&&(<><div className="mb-4"><label className="text-xs text-gray-500 block mb-1">Quality: {quality}%</label><input type="range" min={1} max={100} value={quality} onChange={(e)=>setQuality(Number(e.target.value))} className="w-full accent-blue-600"/></div><div className="flex gap-3 mb-4"><select value={format} onChange={(e)=>setFormat(e.target.value)} className="p-2 border-2 border-gray-200 rounded-xl text-sm outline-none"><option value="webp">WebP</option><option value="png">PNG</option><option value="jpg">JPG</option></select><button onClick={compress} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-xl transition-all">📦 Compress</button></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div className="p-4 bg-white rounded-xl border border-gray-200"><p className="text-xs text-gray-500 mb-1">Before</p><p className="text-sm font-bold text-gray-700">{originalSize>1024*1024?`${(originalSize/1024/1024).toFixed(1)}MB`:`${(originalSize/1024).toFixed(1)}KB`}</p></div>{compressedUrl&&(<div className="p-4 bg-green-50 rounded-xl border border-green-200"><p className="text-xs text-gray-500 mb-1">After</p><p className="text-sm font-bold text-green-700">{compressedSize>1024*1024?`${(compressedSize/1024/1024).toFixed(1)}MB`:`${(compressedSize/1024).toFixed(1)}KB`}</p>{originalSize>0&&<p className="text-xs text-green-600">Saved {Math.round((1-compressedSize/originalSize)*100)}%</p>}</div>)}</div>{compressedUrl&&(<div className="mt-4 text-center"><img src={compressedUrl} alt="Compressed" className="max-h-64 mx-auto rounded-xl border border-green-200 mb-2"/><a href={compressedUrl} download={`compressed.${format}`} className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-xl transition-all">📥 Download</a></div>)}</>)}<canvas ref={canvasRef} className="hidden"/></div><SEOContent content={seoContent} lang="en"/><FAQSection faqs={faqs} lang="en"/><RelatedTools tools={relatedTools} lang="en"/><ShareButtons lang="en"/></div>);}