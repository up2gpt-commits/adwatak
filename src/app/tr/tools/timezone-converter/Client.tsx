"use client";import StructuredData,{toolSchema}from"../../../components/StructuredData";import Breadcrumb from"../../../components/Breadcrumb";import ShareButtons from"../../../components/ShareButtons";
const seoContent=[
  "Herhangi bir saat dilimi arasında zamanı anında dönüştürün.",
  "Dünya çapında tam saat farkını bulun.",
  "Kıtalar arası toplantıları kolayca planlayın.",
  "Tüm büyük şehirleri ve UTC farklarını destekler.",
  "Ücretsiz çevrimiçi saat dilimi dönüştürücü aracı.",
];
export default function Client(){return(<div className="max-w-[760px] mx-auto"><StructuredData data={toolSchema("Çok Yakında","Yeni araç","https://adwatak.cloud/tr/tools/timezone-converter","tr","Araçlar")}/><Breadcrumb lang="tr" category="Araçlar" categorySlug="tools" toolName="Çok Yakında"/><div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6"><div className="text-center py-12"><span className="text-6xl">⏳</span><h1 className="text-2xl font-bold mt-4 mb-2">Çok Yakında</h1><p className="text-gray-500">Bu araç geliştirme aşamasındadır</p></div></div><ShareButtons lang="tr"/></div>);}
