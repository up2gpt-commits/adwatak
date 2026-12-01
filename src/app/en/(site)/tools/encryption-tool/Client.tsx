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
    "question": "What does this tool actually do?",
    "answer": "It applies three reversible text transformations: a Caesar shift, Base64 encoding/decoding, and text reversal. Base64 is an encoding, not encryption; the Caesar and reverse modes are classical transformations, not secure encryption."
  },
  {
    "question": "How does Caesar mode work?",
    "answer": "Choose a shift from 1 to 25. Encryption shifts Latin letters forward; decryption shifts them back. Non-Latin characters and punctuation are left unchanged."
  },
  {
    "question": "Is my text stored on your servers?",
    "answer": "No, the transformations run entirely in your browser. Text and keys are not sent to our servers."
  },
  {
    "question": "What types of text can I transform?",
    "answer": "Any plain text: messages, notes, code snippets, or other textual data. The tool does not process binary files such as images or PDFs."
  },
  {
    "question": "Is this suitable for sensitive data?",
    "answer": "No. Caesar, Base64, and reversal can be undone without a secret or with very little effort. Do not use them for passwords, financial data, or confidential documents. Use a dedicated password manager or a modern authenticated-encryption tool."
  },
  {
    "question": "Can I use this tool on files?",
    "answer": "No. This tool is designed for text only. You can paste the content of a text file, but it does not encrypt binary files such as images, PDFs, or executables."
  },
  {
    "question": "What happens if I lose the Caesar key?",
    "answer": "There are only 25 shifts, so the text can be tried exhaustively. Base64 and reverse need no key. This is another reason the tool is not intended for secrets."
  },
  {
    "question": "Is this tool free?",
    "answer": "Yes. There is no registration, no subscription, and no usage limit."
  }
];const relatedTools = [
  {title:"Password Generator",icon:"🔑",href:"/en/tools/password-generator"},
  {title:"Hash Generator",icon:"#️⃣",href:"/en/tools/hash-generator"},
  {title:"Base64 Encoder",icon:"🔣",href:"/en/tools/base64-encoder"},
];
const seo = [
  "Free browser-based tool for three reversible transformations: a Caesar shift, Base64 encoding/decoding, and text reversal. All processing happens locally.",
  "Caesar shifts Latin letters by 1-25; Base64 converts text to and from a transport encoding; reverse flips the character order. These are not modern encryption methods.",
  "Use Caesar for puzzles and teaching, Base64 for data transport, and reverse for simple text manipulation. None is suitable for passwords or confidential documents.",
  "The tool runs entirely in your browser; text and keys are not sent to a server.",
  "For real security, use a reputable password manager or a dedicated authenticated-encryption tool."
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
    <StructuredData data={toolSchema("Encryption Tool","Caesar, Base64, and reverse-text transformations in your browser","https://adwatak.cloud/en/tools/encryption-tool","en","Developer Tools")}/>
    <StructuredData data={faqSchema(faqs)}/>
    <StructuredData data={breadcrumbSchema([{"name":"Home","url":"https://adwatak.cloud/en"},{"name":"Developer Tools","url":"https://adwatak.cloud/en/category/dev"},{"name":"Encryption Tool","url":"https://adwatak.cloud/en/tools/encryption-tool"}])} /><Breadcrumb lang="en" category="Developer Tools" categorySlug="dev" toolName="Encryption Tool"/>
    <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
      <h1 className="text-2xl font-extrabold mb-1">🔐 Encryption Tool</h1>
      <p className="text-sm text-gray-500 mb-6">Caesar shift, Base64, and reverse text — browser-based</p>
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
          {mode==="caesar"&&<input type="number" value={key} onChange={e=>setKey(e.target.value)} min="1" max="25" className="px-3 py-3 border border-gray-300 rounded-lg text-sm" placeholder="Key"/>}
        </div>
        <textarea value={text} onChange={e=>setText(e.target.value)} rows={4} placeholder="Enter text..." className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm resize-none"/>
        <button onClick={process} className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-lg hover:from-blue-700 transition-all shadow-md">Process</button>
        {result&&<div className="bg-gray-50 rounded-xl p-4 border border-gray-200 text-sm whitespace-pre-wrap break-words max-h-40 overflow-y-auto">{result}</div>}
      </div>
    </div>
    

      <SEOContent content={seo} lang="en"/>
    <FAQSection faqs={faqs} lang="en"/>
    <RelatedTools tools={relatedTools} lang="en"/>
    <ShareButtons lang="en"/>
  </div>);
}
