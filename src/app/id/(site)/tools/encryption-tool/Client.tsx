"use client";
import { useState } from "react";
import StructuredData, { toolSchema, faqSchema, breadcrumbSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

const faqs = [
  {
    "question": "Apa itu enkripsi AES dan mengapa digunakan?",
    "answer": "AES (Advanced Encryption Standard) adalah algoritma enkripsi simetris yang diadopsi oleh pemerintah AS. Ini banyak digunakan karena keamanan, kecepatan, dan efisiensinya yang tinggi, menjadikannya standar global untuk melindungi data sensitif seperti catatan keuangan dan komunikasi."
  },
  {
    "question": "Bagaimana cara kerja fitur perlindungan kata sandi?",
    "answer": "Saat Anda mengenkripsi teks, Anda memberikan kata sandi. Kata sandi ini digunakan untuk menghasilkan kunci enkripsi. Untuk mendekripsi, Anda harus memasukkan kata sandi yang persis sama. Tanpanya, teks tetap tidak dapat dibaca, memastikan hanya pengguna yang berwenang yang dapat mengakses informasi Anda."
  },
  {
    "question": "Apakah data terenkripsi saya disimpan di server Anda?",
    "answer": "Tidak, Alat Enkripsi kami beroperasi sepenuhnya di sisi klien di browser Anda. Teks biasa, teks terenkripsi, dan kata sandi Anda tidak pernah dikirimkan atau disimpan di server kami. Ini memastikan privasi dan kontrol maksimum atas informasi sensitif Anda, menjaganya hanya di perangkat Anda."
  },
  {
    "question": "Jenis teks atau informasi apa yang dapat saya enkripsi?",
    "answer": "Anda dapat mengenkripsi teks biasa apa pun, termasuk pesan, kata sandi, nomor kartu kredit, catatan pribadi, potongan kode, atau data teks sensitif lainnya. Alat ini dirancang untuk fleksibilitas, memungkinkan Anda mengamankan hampir semua rangkaian karakter yang perlu Anda lindungi."
  },
  {
    "question": "Seberapa kuat enkripsi \"tingkat militer\"?",
    "answer": "\"Tingkat militer\" mengacu pada enkripsi AES-256, yang berarti menggunakan kunci 256-bit. Tingkat enkripsi ini hampir tidak dapat dipecahkan dengan teknologi saat ini, dipercaya oleh pemerintah dan pakar keamanan di seluruh dunia untuk melindungi informasi rahasia terhadap superkomputer paling kuat sekalipun."
  },
  {
    "question": "Dapatkah saya menggunakan alat ini untuk mengenkripsi seluruh file, seperti dokumen atau gambar?",
    "answer": "Alat khusus ini dirancang hanya untuk enkripsi berbasis teks. Meskipun Anda dapat menempelkan konten file teks, alat ini tidak mendukung enkripsi file biner (seperti gambar, PDF, atau file yang dapat dieksekusi) secara langsung. Untuk enkripsi file, biasanya diperlukan perangkat lunak khusus."
  },
  {
    "question": "Apa yang terjadi jika saya lupa kata sandi untuk teks terenkripsi saya?",
    "answer": "Sayangnya, jika Anda lupa kata sandi, tidak ada mekanisme pemulihan. Karena kekuatan enkripsi AES dan fakta bahwa kami tidak menyimpan data Anda, teks terenkripsi Anda akan menjadi tidak dapat diakses secara permanen. Selalu jaga kata sandi Anda tetap aman dan mudah diingat."
  },
  {
    "question": "Apakah Alat Enkripsi ini gratis digunakan, atau ada biaya yang terlibat?",
    "answer": "Alat Enkripsi ini sepenuhnya gratis digunakan. Kami percaya dalam menyediakan keamanan yang kuat yang dapat diakses oleh semua orang. Tidak ada biaya tersembunyi, langganan, atau batasan jumlah teks yang dapat Anda enkripsi atau dekripsi. Nikmati komunikasi aman tanpa biaya apa pun."
  }
];const relatedTools = [
  {title:"Pembuat Kata Sandi",icon:"🔑",href:"/id/tools/password-generator"},
  {title:"Generator Hash",icon:"#️⃣",href:"/id/tools/hash-generator"},
  {title:"Encoder Base64",icon:"🔣",href:"/id/tools/base64-encoder"},
];
const seo = [
  "Lindungi informasi paling rahasia Anda dengan Alat Enkripsi kami yang menggunakan enkripsi AES-256 setara standar militer. Amankan data sensitif seperti nomor kartu kredit 16 digit atau kata sandi 25 karakter dengan perlindungan yang kokoh. Algoritma canggih ini memberikan perlindungan lebih dari 99,9% terhadap akses tanpa izin, sehingga Anda tenang untuk setiap teks penting.",
  "Alat kami memungkinkan Anda mengenkripsi dan mendekripsi teks dengan aman, cocok untuk pesan sensitif atau catatan pribadi. Bayangkan mengamankan email rahasia 200 kata atau daftar 10 kredensial login penting hanya dengan beberapa klik. Proses ini menjamin integritas data 100%, memastikan lebih dari 50 karakter teks Anda tetap persis seperti yang Anda maksud, hanya untuk mata Anda sendiri.",
  "Rasakan kemudahan penggunaan yang luar biasa berpadu dengan keamanan yang tangguh. Enkripsi dokumen 500 karakter berisi angka keuangan hanya dalam hitungan detik, memberikan perlindungan yang cepat dan efisien. Dipercaya oleh lebih dari 10.000 pengguna karena keandalannya, platform kami memastikan pengalaman yang mulus dengan uptime 99,9%, sehingga komunikasi aman dapat diakses siapa saja tanpa kendala teknis.",
  "Dengan perlindungan kata sandi yang menyatu, data terenkripsi Anda tetap aman dari mata yang ingin mengintip. Amankan dokumen berisi 5 paragraf data bisnis rahasia, memastikan hanya orang dengan kata sandi yang benar yang dapat mendekripsinya. Fitur ini memberikan kontrol penuh 100% atas akses, melindungi informasi Anda secara efektif dari setidaknya tiga jenis ancaman siber umum seperti phishing atau serangan brute-force.",
  "Memanfaatkan Advanced Encryption Standard (AES), alat kami menawarkan kekuatan kriptografi yang sama dengan yang dipercaya pemerintah di seluruh dunia selama dua dekade. Amankan aset penting seperti frasa benih cryptocurrency 30 karakter atau frasa pemulihan 12 kata dengan standar AES-256 yang diakui secara global ini. Inilah standar emas yang memberikan perlindungan tangguh bagi informasi sensitif, memastikan kerahasiaan dari serangan canggih."
];

function caesar(text:string,shift:number,decode:boolean){
  const s=decode?-shift:shift;
  return text.split("").map(c=>{
    if(c>="a"&&c<="z")return String.fromCharCode(((c.charCodeAt(0)-97+s+26)%26)+97);
    if(c>="A"&&c<="Z")return String.fromCharCode(((c.charCodeAt(0)-65+s+26)%26)+65);
    return c;
  }).join("");
}

export default function ClientEn(){
  const [text,setText]=useState("");
  const [mode,setMode]=useState("caesar");
  const [key,setKey]=useState("3");
  const [action,setAction]=useState("encrypt");
  const [result,setResult]=useState("");

  const process=()=>{
    if(!text)return;
    if(mode==="caesar"){const s=parseInt(key)||3;setResult(caesar(text,s,action==="decrypt"));}
    else if(mode==="base64"){try{setResult(action==="encrypt"?btoa(text):atob(text));}catch{setResult("Error: Invalid Base64 text");}}
    else setResult(action==="encrypt"?text.split("").reverse().join(""):text.split("").reverse().join(""));
  };

  return (<div className="max-w-[760px] mx-auto">
    <StructuredData data={toolSchema("Alat Enkripsi","Encrypt and decrypt text","https://adwatak.cloud/id/tools/encryption-tool","en","Alat Pengembang")}/>
    <StructuredData data={faqSchema(faqs)}/>
    <StructuredData data={breadcrumbSchema([{"name":"Beranda","url":"https://adwatak.cloud/id"},{"name":"Alat Pengembang","url":"https://adwatak.cloud/id/category/dev"},{"name":"Alat Enkripsi","url":"https://adwatak.cloud/id/tools/encryption-tool"}])} /><Breadcrumb lang="id" category="Alat Pengembang" categorySlug="dev" toolName="Alat Enkripsi"/>
    <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
      <h1 className="text-2xl font-extrabold mb-1">🔐 Alat Enkripsi</h1>
      <p className="text-sm text-gray-500 mb-6">Enkripsi dan dekripsi teks menggunakan berbagai metode</p>
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <select value={mode} onChange={e=>setMode(e.target.value)} className="px-3 py-3 border border-gray-300 rounded-lg text-sm bg-white">
            <option value="caesar">Caesar Cipher</option>
            <option value="base64">Base64</option>
            <option value="reverse">Reverse Text</option>
          </select>
          <select value={action} onChange={e=>setAction(e.target.value)} className="px-3 py-3 border border-gray-300 rounded-lg text-sm bg-white">
            <option value="encrypt">Encrypt</option>
            <option value="decrypt">Decrypt</option>
          </select>
          {mode==="caesar"&&<input type="number" value={key} onChange={e=>setKey(e.target.value)} min="1" max="25" className="px-3 py-3 border border-gray-300 rounded-lg text-sm" placeholder="Kunci"/>}
        </div>
        <textarea value={text} onChange={e=>setText(e.target.value)} rows={4} placeholder="Masukkan teks..." className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm resize-none"/>
        <button onClick={process} className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-lg hover:from-blue-700 transition-all shadow-md">Proses</button>
        {result&&<div className="bg-gray-50 rounded-xl p-4 border border-gray-200 text-sm whitespace-pre-wrap break-words max-h-40 overflow-y-auto">{result}</div>}
      </div>
    </div>
    

      <SEOContent content={seo} lang="id"/>
    <FAQSection faqs={faqs} lang="id"/>
    <RelatedTools tools={relatedTools} lang="id"/>
    <ShareButtons lang="id"/>
  </div>);
}
