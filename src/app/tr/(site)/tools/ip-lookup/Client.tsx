"use client";import{useState}from"react";import StructuredData,{toolSchema,faqSchema,breadcrumbSchema,speakableSchema,howToSchema }from"../../../../components/StructuredData";import Breadcrumb from"../../../../components/Breadcrumb";import ShareButtons from"../../../../components/ShareButtons";import FAQSection from"../../../../components/FAQSection";import RelatedTools from"../../../../components/RelatedTools";import SEOContent from"../../../../components/SEOContent";const faqs=[
  {
    "question": "IP Sorgulama nedir?",
    "answer": "Herhangi bir genel IP adresi hakkında bilgi veren ücretsiz bir araç: ülke, şehir, ISS, kuruluş, koordinatlar ve AS numarası."
  },
  {
    "question": "Kendi IP'mi sorgulayabilir miyim?",
    "answer": "Evet! Alanı boş bırakıp ara düğmesine tıklayın. Araç otomatik olarak kendi genel IP bilgilerinizi gösterecektir."
  },
  {
    "question": "Hangi bilgiler gösteriliyor?",
    "answer": "IP adresi, ülke, bölge, şehir, posta kodu, ISS, kuruluş, ASN ve enlem/boylam koordinatları."
  },
  {
    "question": "Araç verilerimi saklıyor mu?",
    "answer": "Hayır. Veriler ip-api.com'dan alınır ve arama geçmişi saklanmaz. Gizliliğiniz korunur."
  },
  {
    "question": "Konum ne kadar doğru?",
    "answer": "Şehir düzeyinde doğruluk +/- 10 km. Tam ev adresinizi göstermez — yalnızca genel bölgeyi."
  },
  {
    "question": "Herhangi bir küresel IP'yi sorgulayabilir miyim?",
    "answer": "Evet, herhangi bir genel IPv4 adresi. Özel ağ adresleri (192.168.x.x) çalışmaz."
  },
  {
    "question": "Genel ve özel IP arasındaki fark nedir?",
    "answer": "Genel: İnternette cihazınızı harici olarak tanımlamak için kullanılır. Özel: Ev ağınızda kullanılır. Bu araç yalnızca genel IP'leri sorgular."
  },
  {
    "question": "Tamamen ücretsiz mi?",
    "answer": "Evet, %100 ücretsiz. Kayıt yok, sınırlama yok."
  },
  {
    "question": "Ne işe yarar?",
    "answer": "Ziyaretçi kaynaklarını izleme, sunucu günlüklerini analiz etme, VPN/proxy bağlantılarını kontrol etme, ağ sorun giderme ve siber güvenlik."
  },
  {
    "question": "ASN nedir?",
    "answer": "Otonom Sistem Numarası — büyük bir ağ veya ISS için benzersiz tanımlayıcı. Google: AS15169, Cloudflare: AS13335."
  },
  {
    "question": "Mobilde çalışıyor mu?",
    "answer": "Evet, tüm cihazlarda tamamen duyarlı."
  },
  {
    "question": "Nasıl kullanılır?",
    "answer": "Bir IP girin (örn. 8.8.8.8) veya boş bırakıp ara düğmesine tıklayın."
  }
];const relatedTools=[{title:"SEO Denetimi",icon:"🔍",href:"/tr/tools/seo-audit"},{title:"JSON Biçimlendirici",icon:"📋",href:"/tr/tools/json-formatter"},{title:"Hash Oluşturucu",icon:"#️⃣",href:"/tr/tools/hash-generator"},{title:"Base64 Kodlayıcı",icon:"🔄",href:"/tr/tools/base64-encoder"},{title:"Markdown Düzenleyici",icon:"📝",href:"/tr/tools/markdown-editor"},];const seoContent=["Ücretsiz IP Sorgulama aracı — herhangi bir IP adresi hakkında detaylı bilgi alın: ülke, ISS, konum ve daha fazlası. Herhangi bir IP girin veya kendi IP'nizi kontrol etmek için boş bırakın.","Ağ yöneticileri, web geliştiricileri ve güvenlik analistleri için idealdir. Ziyaretçi kaynaklarını izleyin, sunucu günlüklerini analiz edin ve ağ sorunlarını giderin.","Ücretsiz ip-api.com hizmetini kullanır. Şehir düzeyinde konum doğruluğu. Veri depolama yok.","Tüm genel IPv4 adreslerini destekler. Saniyeler içinde kapsamlı bilgileri görüntüler: IP, ISS, ASN, coğrafi konum ve daha fazlası.","İpucu: VPN/proxy bağlantılarını doğrulamak için kullanın. IP farklı bir ülke gösteriyorsa, bir VPN üzerinden bağlı olabilirsiniz."];export default function Client(){const[ip,setIp]=useState("");const[result,setResult]=useState<any>(null);const[loading,setLoading]=useState(false);const[error,setError]=useState("");const lookup=async()=>{setError("");setLoading(true);setResult(null);try{const q=ip.trim()||"";const res=await fetch(`https://ip-api.com/json/${q}?fields=status,message,country,regionName,city,zip,lat,lon,isp,org,as,query`);const d=await res.json();if(d.status==="fail")setError(d.message||"Geçersiz IP");else setResult(d);}catch{setError("Bağlanılamadı.");}finally{setLoading(false);}};return(<div className="max-w-[760px] mx-auto"><StructuredData data={toolSchema("IP Sorgulama","Herhangi bir IP adresi hakkında detaylı bilgi edinin","https://adwatak.cloud/tr/tools/ip-lookup","tr","Geliştirici Araçları")}/><StructuredData data={faqSchema(faqs)}/><StructuredData data={breadcrumbSchema([{name:"Ana Sayfa",url:"https://adwatak.cloud/tr"},{name:"Geliştirici Araçları",url:"https://adwatak.cloud/tr/category/dev"},{name:"IP Sorgulama",url:"https://adwatak.cloud/tr/tools/ip-lookup"}])}/>{/* GEO: HowTo — adim adim kullanim */}
      <StructuredData data={howToSchema("Bu aracı nasıl kullanırım", "Tarayıcınızda çalışan ücretsiz araç. Kayıt gerektirmez.", [{name:"Aracı açın",text:"Adwatak sitesinde bu araç sayfasına gidin"},{name:"Verilerinizi girin",text:"Gerekli alanları doldurun"},{name:"Sonuç alın",text:"Hesapla veya oluştur butonuna tıklayın"},{name:"Kullanın veya paylaşın",text:"Sonucu kopyalayın, indirin veya paylaşın"}],"bir dakikadan az","tr")} />
      {/* GEO: Speakable — AI/ses motorlari */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb lang="tr" category="Geliştirici Araçları" categorySlug="dev" toolName="IP Sorgulama"/><div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6"><h1 className="text-2xl font-extrabold mb-1">🌐 IP Sorgulama</h1><p className="text-sm text-gray-500 mb-6">Herhangi bir IP adresi hakkında detaylı bilgi edinin</p><div className="flex gap-3"><input type="text" value={ip} onChange={(e)=>setIp(e.target.value)} placeholder="IP girin (örn. 8.8.8.8) veya boş bırakın" className="flex-1 p-3 border-2 border-gray-200 rounded-xl text-sm outline-none" onKeyDown={(e)=>e.key==="Girin"&&lookup()}/><button onClick={lookup} disabled={loading} className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold px-6 py-3 rounded-xl transition-all">{loading?"...":"🔍 Ara"}</button></div>{error&&<div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">{error}</div>}{result&&(<div className="mt-6 p-6 bg-white rounded-xl border border-gray-200"><div className="grid grid-cols-2 sm:grid-cols-3 gap-4">{[{label:"🌐 IP Adresi",value:result.query},{label:"🇺🇳 Ülke",value:result.country},{label:"📍 Bölge",value:result.regionName},{label:"🏙️ Şehir",value:result.city},{label:"📮 Posta Kodu",value:result.zip||"—"},{label:"📡 ISS",value:result.isp},{label:"🏢 Kuruluş",value:result.org},{label:"🔢 ASN",value:result.as},{label:"🌍 Koordinatlar",value:result.lat&&result.lon?`${result.lat}, ${result.lon}`:"—"},].map((item,i)=>(<div key={i} className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500 mb-1">{item.label}</p><p className="text-sm font-bold text-gray-800">{item.value||"—"}</p></div>))}</div></div>)}<div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200"><p className="text-xs text-gray-500">💡 <strong>İpucu:</strong> Kendi IP'nizi kontrol etmek için boş bırakıp ara düğmesine tıklayın. Ücretsiz ip-api.com hizmetini kullanır.</p></div></div><SEOContent content={seoContent} lang="tr"/><FAQSection faqs={faqs} lang="tr"/><RelatedTools tools={relatedTools} lang="tr"/><ShareButtons lang="tr"/></div>);}