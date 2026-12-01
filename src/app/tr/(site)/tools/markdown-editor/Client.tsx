"use client";import{useState}from"react";import StructuredData,{toolSchema,faqSchema,breadcrumbSchema,speakableSchema,howToSchema }from"../../../../components/StructuredData";import Breadcrumb from"../../../../components/Breadcrumb";import ShareButtons from"../../../../components/ShareButtons";import FAQSection from"../../../../components/FAQSection";import RelatedTools from"../../../../components/RelatedTools";import SEOContent from"../../../../components/SEOContent";const faqs=[
  {
    "question": "Markdown Düzenleyici nedir?",
    "answer": "Canlı önizleme ile Markdown metni yazmak ve düzenlemek için ücretsiz bir araç. Markdown, otomatik olarak HTML'e dönüşen basit bir biçimlendirme dilidir."
  },
  {
    "question": "Markdown nedir?",
    "answer": "Basit semboller kullanarak biçimlendirilmiş metin (başlıklar, listeler, bağlantılar, resimler) yazmanızı sağlayan hafif bir işaretleme dili. GitHub, Reddit, Notion ve daha fazlasında kullanılır."
  },
  {
    "question": "Markdown öğrenmem gerekiyor mu?",
    "answer": "5 dakikada öğrenmesi çok kolay. Başlıklar için ##, kalın için **metin**, bağlantılar için [metin](url), listeler için -. Canlı önizleme sonuçları anında gösterir."
  },
  {
    "question": "Markdown ile HTML arasındaki fark nedir?",
    "answer": "Markdown daha basit ve yazması daha hızlıdır. HTML daha güçlüdür. Markdown otomatik olarak HTML'e dönüşür. Markdown ile yazın, HTML hazır olsun."
  },
  {
    "question": "Markdown kullanım alanları nelerdir?",
    "answer": "GitHub README dosyaları, proje dokümantasyonu, blog yazımı, kişisel notlar, teknik belgeler ve eğitim içerikleri."
  },
  {
    "question": "Çıktıyı HTML olarak kopyalayabilir miyim?",
    "answer": "Evet, biçimlendirilmiş metni kullanıma hazır HTML olarak kopyalayan bir 'HTML'i Kopyala' düğmesi var."
  },
  {
    "question": "Hangi özellikler destekleniyor?",
    "answer": "H1-H6 başlıklar, kalın/italik, sıralı/sırasız listeler, bağlantılar, resimler, satır içi/blok kod, alıntılar ve yatay çizgiler."
  },
  {
    "question": "Tamamen ücretsiz mi?",
    "answer": "Evet, %100 ücretsiz. Kayıt yok, sınır yok."
  },
  {
    "question": "Mobilde çalışıyor mu?",
    "answer": "Evet, yan yana düzenleyici ve önizleme ile tamamen duyarlı."
  },
  {
    "question": "Sonucu indirebilir miyim?",
    "answer": "Evet, .md veya .html dosyası olarak indirin."
  }
];const relatedTools=[{title:"JSON Biçimlendirici",icon:"📋",href:"/tr/tools/json-formatter"},{title:"CSS Küçültücü",icon:"🎨",href:"/tr/tools/css-minifier"},{title:"Hash Üretici",icon:"#️⃣",href:"/tr/tools/hash-generator"},{title:"Base64 Kodlayıcı",icon:"🔄",href:"/tr/tools/base64-encoder"},{title:"SEO Denetimi",icon:"🔍",href:"/tr/tools/seo-audit"},];const seoContent=["Canlı önizlemeli ücretsiz Markdown Düzenleyici. Markdown ile yazın ve biçimlendirilmiş HTML sonucunu anında görün. Geliştiriciler, yazarlar ve dokümantasyon için mükemmel.","Markdown, teknolojide en popüler biçimlendirme dilidir. GitHub, Reddit, Notion ve Slack hepsi destekler. Bir kez öğrenin, her yerde kullanın.","Tüm standart Markdown sözdizimini destekler: başlıklar, listeler, bağlantılar, resimler, kod, alıntılar. Anında canlı önizleme — her değişiklik hemen gösterilir.","Doğrudan HTML kopyalama: Markdown ile yazın, herhangi bir web sitesinde kullanmak için HTML'i kopyalayın. Blogcular ve içerik oluşturucular için ideal.","İpucu: Önce içeriği Markdown ile yazın, ardından HTML'i kopyalayın. HTML'i elle yazmaktan daha hızlı ve daha az hata."];function renderMarkdown(md:string):string{let h=md.replace(/^###### (.+)$/gm,"<h6>$1</h6>").replace(/^##### (.+)$/gm,"<h5>$1</h5>").replace(/^#### (.+)$/gm,"<h4>$1</h4>").replace(/^### (.+)$/gm,"<h3>$1</h3>").replace(/^## (.+)$/gm,"<h2>$1</h2>").replace(/^# (.+)$/gm,"<h1>$1</h1>").replace(/\*\*\*(.+?)\*\*\*/g,"<strong><em>$1</em></strong>").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" class="text-blue-600 hover:underline">$1</a>').replace(/!\[([^\]]*)\]\(([^)]+)\)/g,'<img src="$2" alt="$1" class="max-w-full rounded-lg" />').replace(/^---$/gm,"<hr class='my-4 border-gray-300' />").replace(/^> (.+)$/gm,'<blockquote class="border-l-4 border-blue-500 pl-4 text-gray-600 italic">$1</blockquote>').replace(/^[-*] (.+)$/gm,"<li>$1</li>").replace(/^\d+\. (.+)$/gm,"<li>$1</li>").replace(/\n\n/g,"</p><p>").replace(/\n/g,"<br />");h=h.replace(/((?:<li>.*?<\/li><br \/>?)+)/g,"<ul class='list-disc pl-5 my-2'>$1</ul>").replace(/<\/li><br \/>/g,"</li>");return"<p>"+h+"</p>";}export default function Client(){const[input,setInput]=useState("## Hello!\nWrite **Markdown** here...");const[copied,setCopied]=useState(false);const copyHTML=()=>{navigator.clipboard.writeText(renderMarkdown(input));setCopied(true);setTimeout(()=>setCopied(false),2000);};const download=(ext:string,content:string)=>{const blob=new Blob([content],{type:"text/plain"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`document.${ext}`;a.click();URL.revokeObjectURL(url);};return(<div className="max-w-[760px] mx-auto"><StructuredData data={toolSchema("Markdown Düzenleyici","Markdown yazın ve canlı önizleme ile düzenleyin","https://adwatak.cloud/tr/tools/markdown-editor","tr","Geliştirici Araçları")}/><StructuredData data={faqSchema(faqs)}/><StructuredData data={breadcrumbSchema([{name:"Ana Sayfa",url:"https://adwatak.cloud/tr"},{name:"Geliştirici Araçları",url:"https://adwatak.cloud/tr/category/dev"},{name:"Markdown Düzenleyici",url:"https://adwatak.cloud/tr/tools/markdown-editor"}])}/>{/* GEO: HowTo — adim adim kullanim */}
      <StructuredData data={howToSchema("Bu aracı nasıl kullanırım", "Tarayıcınızda çalışan ücretsiz araç. Kayıt gerektirmez.", [{name:"Aracı açın",text:"Adwatak sitesinde bu araç sayfasına gidin"},{name:"Verilerinizi girin",text:"Gerekli alanları doldurun"},{name:"Sonuç alın",text:"Hesapla veya oluştur butonuna tıklayın"},{name:"Kullanın veya paylaşın",text:"Sonucu kopyalayın, indirin veya paylaşın"}],"bir dakikadan az","tr")} />
      {/* GEO: Speakable — AI/ses motorlari */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb lang="tr" category="Geliştirici Araçları" categorySlug="dev" toolName="Markdown Düzenleyici"/><div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6"><h1 className="text-2xl font-extrabold mb-1">📝 Markdown Düzenleyici</h1><p className="text-sm text-gray-500 mb-6">Markdown yazın ve canlı önizlemeyi görün</p><div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4"><textarea value={input} onChange={(e)=>setInput(e.target.value)} className="w-full h-[350px] p-4 border-2 border-gray-200 rounded-xl text-sm font-mono outline-none resize-y" placeholder="Buraya Markdown yazın..."/><div className="h-[350px] p-4 bg-white border-2 border-gray-200 rounded-xl overflow-y-auto text-sm leading-relaxed prose" dangerouslySetInnerHTML={{__html:renderMarkdown(input)}}/></div><div className="flex gap-3"><button onClick={copyHTML} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl text-sm transition-all">{copied?"✅ Kopyalandı!":"📋 HTML'i Kopyala"}</button><button onClick={()=>download("md",input)} className="bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded-xl text-sm transition-all">📥 .md İndir</button><button onClick={()=>download("html",renderMarkdown(input))} className="bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded-xl text-sm transition-all">📥 .html İndir</button></div></div><SEOContent content={seoContent} lang="tr"/><FAQSection faqs={faqs} lang="tr"/><RelatedTools tools={relatedTools} lang="tr"/><ShareButtons lang="tr"/></div>);}