import Client from "@/app/(ar)/tools/qibla-camera/Client";

export const metadata = {
  title: "Kamera ile Kıble Yönü",
  description:
    "Telefon kameranızı kullanarak Kıble yönünü gerçek zamanlı bulun — doğru hizalandığınızda Kabe'yi gösteren etkileşimli AR pusulası",
  alternates: {
    canonical: "https://adwatak.cloud/tr/tools/qibla-camera",
    languages: {
      ar: "https://adwatak.cloud/tools/qibla-camera",
      en: "https://adwatak.cloud/en/tools/qibla-camera",
      tr: "https://adwatak.cloud/tr/tools/qibla-camera",
      id: "https://adwatak.cloud/id/tools/qibla-camera",
      fr: "https://adwatak.cloud/fr/tools/qibla-camera",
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
  return <Client locale="tr" />;
}
