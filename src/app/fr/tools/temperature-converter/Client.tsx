"use client";
import { useState } from "react";
import StructuredData, { toolSchema, faqSchema, breadcrumbSchema } from "../../../components/StructuredData";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

const faqs = [
  {question:"Qu'est-ce que le convertisseur de température ?",answer:"Un outil gratuit pour convertir les températures entre Celsius, Fahrenheit et Kelvin en temps réel."},
  {question:"Comment convertir ?",answer:"Tapez une valeur dans n'importe quel champ — les autres se mettent à jour automatiquement."},
  {question:"Quelle est la différence entre Celsius et Fahrenheit ?",answer:"Celsius est utilisé dans le monde entier. Fahrenheit est utilisé aux États-Unis. L'eau gèle à 0 °C / 32 °F et bout à 100 °C / 212 °F."},
  {question:"Qu'est-ce que le Kelvin ?",answer:"Le Kelvin est l'unité SI de température. 0 K = -273,15 °C (zéro absolu)."},
];

const relatedTools = [
  {title:"Convertisseur d'Unités",icon:"🔄",href:"/fr/tools/unit-converter"},
  {title:"Convertisseur de Couleurs",icon:"🎨",href:"/fr/tools/color-converter"},
  {title:"Convertisseur de Devises",icon:"💱",href:"/fr/tools/currency-converter"},
];
const seo = ["Free Temperature Converter — convert between Celsius, Fahrenheit, and Kelvin instantly. Simple and accurate.", "Perfect for students, scientists, and travelers."];

function toC(v:number,u:string){if(u==="C")return v;if(u==="F")return(v-32)*5/9;return v-273.15;}
function fromC(v:number,u:string){if(u==="C")return v;if(u==="F")return v*9/5+32;return v+273.15;}

export default function Client(){
  const [val,setVal]=useState({c:"",f:"",k:""});
  const [active,setActive]=useState("");

  const handle=(src:string,v:string)=>{
    setActive(src);
    const n=parseFloat(v);
    if(isNaN(n)||v===""){setVal({c:"",f:"",k:""});return;}
    const c=src==="C"?n:src==="F"?toC(n,"F"):toC(n,"K");
    setVal({c:fromC(c,"C").toFixed(2),f:fromC(c,"F").toFixed(2),k:fromC(c,"K").toFixed(2)});
  };

  return (<div className="max-w-[760px] mx-auto">
    <StructuredData data={toolSchema("Temperature Converter","Convert Celsius, Fahrenheit, Kelvin","https://adwatak.cloud/fr/tools/temperature-converter","fr","Convertisseurs")}/>
    <StructuredData data={faqSchema(faqs)}/>
    <StructuredData data={breadcrumbSchema([{"name":"Accueil","url":"https://adwatak.cloud/fr"},{"name":"Convertisseurs","url":"https://adwatak.cloud/fr/category/converters"},{"name":"Convertisseur Température","url":"https://adwatak.cloud/fr/tools/temperature-converter"}])} /><Breadcrumb lang="fr" category="Convertisseurs" categorySlug="converters" toolName="Convertisseur de Température"/>
    <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
      <h1 className="text-2xl font-extrabold mb-1">Convertisseur de Température</h1>
      <p className="text-sm text-gray-500 mb-6">Convertissez entre Celsius, Fahrenheit, Kelvin</p>
      <div className="space-y-4">
        {[{key:"C",label:"Celsius (°C)"},{key:"F",label:"Fahrenheit (°F)"},{key:"K",label:"Kelvin (K)"}].map(({key,label})=>(
          <div key={key}>
            <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
            <input type="number" value={val[key.toLowerCase() as keyof typeof val]} onChange={e=>handle(key,e.target.value)}
              placeholder={`Enter temperature in ${label}`} dir="ltr"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"/>
          </div>
        ))}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 text-center text-sm text-gray-600">
          {active && val.c ? `${val.c}°C = ${val.f}°F = ${val.k}K` : "Enter a value in any field to convert..."}
        </div>
      </div>
    </div>
    const seoContent=[
  "Convertissez Celsius en Fahrenheit et Kelvin.",
  "Conversions instantanées d'unités de température.",
  "Résultats précis pour la science et la cuisine.",
  "Passez facilement de °C, °F, K.",
  "Outil de conversion de température en ligne gratuit.",
];

      <SEOContent content={seo} lang="fr"/>
    <FAQSection faqs={faqs} lang="fr"/>
    <RelatedTools tools={relatedTools} lang="fr"/>
    <ShareButtons lang="fr"/>
  </div>);
}
