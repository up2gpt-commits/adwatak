import { generateToolSchemas } from "@/app/lib/tool-metadata";
import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

const baseMeta = generateToolMetadata("gold-calculator", "ar")!;
export const metadata = {
  ...baseMeta,
  openGraph: {
    ...baseMeta.openGraph,
    images: [
      {
        url: "https://adwatak.cloud/og/gold-calculator.jpg",
        width: 1280,
        height: 670,
        alt: "حاسبة سعر الذهب والمصنعية — أدواتك",
      },
    ],
  },
  twitter: {
    ...baseMeta.twitter,
    images: ["https://adwatak.cloud/og/gold-calculator.jpg"],
  },
};

export default function Page() {
  const schemas = generateToolSchemas("gold-calculator", "ar");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
    </>
  );
}
