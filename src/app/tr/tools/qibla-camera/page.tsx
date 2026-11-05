import Client from "@/app/(ar)/tools/qibla-camera/Client";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";

export const metadata = {
  title: "Kamera ile Kıble Yönü",
  description:
    "Telefon kameranızı kullanarak Kıble yönünü gerçek zamanlı bulun — doğru hizalandığınızda Kabe'yi gösteren etkileşimli AR pusulası",
  alternates: {
    canonical: "https://adwatak.cloud/tr/tools/qibla-camera",
    languages: {
      ar: "https://adwatak.cloud/tools/qibla-camera",
      en: "https://adwatak.cloud/en/tools/qibla-camera",
      "x-default": "https://adwatak.cloud/tools/qibla-camera",
    },
  },
  openGraph: {
    title: "Kamera ile Kıble Yönü — Canlı AR",
    description:
      "Kıble yönünü bulmak için telefon kameranızı kullanın. Doğru hizalandığınızda Kabe'yi gösteren etkileşimli AR pusulası.",
  },
};

export default function Page() {
  const schemas = generateToolSchemas("qibla-camera", "tr");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client locale="tr" />
    </>
  );
}
