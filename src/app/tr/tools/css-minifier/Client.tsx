"use client";import{useState}from"react";import StructuredData,{toolSchema,faqSchema,breadcrumbSchema,speakableSchema,howToSchema }from"../../../components/StructuredData";import Breadcrumb from"../../../components/Breadcrumb";import ShareButtons from"../../../components/ShareButtons";import FAQSection from"../../../components/FAQSection";import RelatedTools from"../../../components/RelatedTools";import SEOContent from"../../../components/SEOContent";const faqs=[
  {
    "question": "What is CSS Minifier?",
    "answer": "CSS kodunu sıkıştırmak (Minify) ve biçimlendirmek (Format) için ücretsiz bir araç. Sıkıştırma, dosya boyutunu azaltmak için boşlukları ve yorumları kaldırır. Biçimlendirme, okunabilirlik için kodu düzenler."
  },
  {
    "question": "Why minify CSS?",
    "answer": "Sıkıştırma, dosya boyutunu %30-60 oranında azaltarak sayfa yüklemeyi hızlandırır. Site hızı, kritik bir Google sıralama faktörüdür ve kullanıcı deneyimini iyileştirir."
  },
  {
    "question": "Minify ile Format arasındaki fark nedir?",
    "answer": "Minify gereksiz karakterleri (boşluklar, yorumlar) kaldırarak dosyaları küçültür. Format, kodu insan okunabilir kılmak için girinti ve boşluk ekler."
  },
  {
    "question": "Does minification affect functionality?",
    "answer": "Hayır. Minifikasyon yalnızca boşlukları ve yorumları kaldırır. Kod tam olarak aynı şekilde çalışır."
  },
  {
    "question": "Expected savings?",
    "answer": "Orijinal dosya boyunun 30-60%'i. Minifikasyondan sonra 100KB'lık bir dosya 40KB'ya düşebilir."
  },
  {
    "question": "Tamamen ücretsiz mi?",
    "answer": "Evet, 100% ücretsiz. Kayıt gerekmez, limit yok."
  },
  {
    "question": "Is my code safe?",
    "answer": "Evet, her şey tarayıcınızda çalışır. Kod asla cihazınızdan dışarı çıkmaz."
  },
  {
    "question": "Does it support modern CSS?",
    "answer": "Yes: CSS3, Flexbox, Grid, Animations, Variables, and all modern CSS features."
  },
  {
    "question": "Minify ve Format ne zaman kullanılır?",
    "answer": "Minify: sunucuya yüklemeden önce. Format: başkasının kodunu okurken ya da düzenlerken."
  },
  {
    "question": "How to use it?",
    "answer": "CSS kodunu yapıştırın, Minify veya Format seçin. Sonuçlar anında boyut istatistikleriyle birlikte görünür. Kopyala düğmesini kullanın."
  }
];const relatedTools=[{title:"JSON Biçimlendirici",icon:"📋",href:"/en/tools/json-formatter"},{title:"Markdown Düzenleyici",icon:"📝",href:"/en/tools/markdown-editor"},{title:"Hash Oluşturucu",icon:"#️⃣",href:"/en/tools/hash-generator"},{title:"Base64 Kodlayıcı",icon:"🔄",href:"/en/tools/base64-encoder"},{title:"SEO Denetimi",icon:"🔍",href:"/en/tools/seo-audit"},];const seoContent=[
  "Ücretsiz CSS Minifier & Formatter. CSS kodunu yapıştırın, minified veya formatlanmış sürümü anında alın. Tarayıcınızda tamamen çalışır.",
  "Web geliştiriciler için ideal. Minifikasyon, CSS dosya boyutunu %30-60 oranında küçülterek site hızını artırır. Performans için her bayt önemlidir.",
  "Formatlama, düzensiz kodu uygun girintilerle düzenler. Birden fazla kaynaktan gelen dağınık kodlarla çalışmak için ideal.",
  "Önce-sonra boyut istatistiklerini gösterir. Sıkıştırma için Minify, okunabilirlik için Format butonu — her biri tek tıkla.",
  "İpucu: Sunucuya yüklemeden önce Minify uygulayın. Kodu okurken Format kullanın. İkisi de kodun çalışmasını değiştirmez."
];function minify(css:string):string{return css.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").replace(/\s*([{}:;,])\s*/g,"$1").replace(/;\}/g,"}").trim();}function format(css:string):string{let indent=0,result="";const cleaned=css.replace(/\/\*[\s\S]*?\*\//g,"").trim();for(const p of cleaned.split(/([{}])/g)){if(p==="{"){result+=" {\n";indent++;}else if(p==="}"){indent=Math.max(0,indent-1);result+="\n"+"  ".repeat(indent)+"}";}else if(p.trim()){for(const r of p.split(";").filter(Boolean)){const t=r.trim();if(t)result+="\n"+"  ".repeat(indent)+t+";";}}}return result.trim();}export default function Client(){const[input,setInput]=useState("");const[output,setOutput]=useState("");const[mode,setMode]=useState<"minify"|"format">("minify");const[copied,setCopied]=useState(false);const processCSS=(m:"minify"|"format")=>{setMode(m);setOutput(m==="minify"?minify(input):format(input));};const copyOutput=()=>{navigator.clipboard.writeText(output);setCopied(true);setTimeout(()=>setCopied(false),2000);};return(<div className="max-w-[760px] mx-auto"><StructuredData data={toolSchema("CSS Küçültücü","CSS kodunu ücretsiz olarak küçültün ve biçimlendirin","https://adwatak.cloud/tr/tools/css-minifier","tr","Geliştirici Araçları")}/><StructuredData data={faqSchema(faqs)}/><StructuredData data={breadcrumbSchema([{name:"Home",url:"https://adwatak.cloud/en"},{name:"Geliştirici Araçları",url:"https://adwatak.cloud/tr/category/dev"},{name:"CSS Küçültücü",url:"https://adwatak.cloud/tr/tools/css-minifier"}])}/>{/* GEO: HowTo — adim adim kullanim */}
      <StructuredData data={howToSchema("Bu aracı nasıl kullanırım", "Tarayıcınızda çalışan ücretsiz araç. Kayıt gerektirmez.", [{name:"Aracı açın",text:"Adwatak sitesinde bu araç sayfasına gidin"},{name:"Verilerinizi girin",text:"Gerekli alanları doldurun"},{name:"Sonuç alın",text:"Hesapla veya oluştur butonuna tıklayın"},{name:"Kullanın veya paylaşın",text:"Sonucu kopyalayın, indirin veya paylaşın"}],"bir dakikadan az","tr")} />
      {/* GEO: Speakable — AI/ses motorlari */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb lang="tr" category="Geliştirici Araçları" categorySlug="dev" toolName="CSS Küçültücü"/><div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6"><h1 className="text-2xl font-extrabold mb-1">🎨 CSS Sıkıştırıcı ve Biçimlendirici</h1><p className="text-sm text-gray-500 mb-6">CSS kodunu sıkıştırın veya biçimlendirin — ücretsiz çevrimiçi araç</p><div className="flex gap-3 mb-4"><button onClick={()=>processCSS("minify")} className={`font-bold py-2 px-6 rounded-xl transition-all ${mode==="minify"?"bg-blue-600 text-white":"bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>🔽 Sıkıştır</button><button onClick={()=>processCSS("format")} className={`font-bold py-2 px-6 rounded-xl transition-all ${mode==="format"?"bg-blue-600 text-white":"bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>📐 Biçimlendir</button></div><textarea value={input} onChange={(e)=>setInput(e.target.value)} className="w-full h-[150px] p-4 border-2 border-gray-200 rounded-xl text-sm font-mono outline-none resize-y" placeholder="CSS kodunu buraya yapıştırın..."/>{output&&(<div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200"><div className="flex items-center justify-between mb-2"><p className="text-xs text-gray-500">Size: {input.length} → {output.length} chars ({input.length>0?Math.round((1-output.length/input.length)*100):0}% saved)</p><button onClick={copyOutput} className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg transition-all">{copied?"✅ Kopyalandı!":"📋 Kopyala"}</button></div><pre className="text-xs font-mono text-gray-800 whitespace-pre-wrap max-h-[300px] overflow-y-auto">{output}</pre></div>)}</div><SEOContent content={seoContent} lang="tr"/><FAQSection faqs={faqs} lang="tr"/><RelatedTools tools={relatedTools} lang="tr"/><ShareButtons lang="tr"/></div>);}