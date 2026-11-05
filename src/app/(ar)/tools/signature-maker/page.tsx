import type { Metadata } from "next";
import { generateBreadcrumbSchema, generateToolSchemas } from "@/app/lib/tool-metadata";
import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import StructuredData from "@/app/components/StructuredData";
import SignatureMakerClient from "./Client";

export const metadata: Metadata = generateToolMetadata("signature-maker", "ar")!;

export default function Page() {
  const schemas = generateToolSchemas("signature-maker", "ar");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <SignatureMakerClient />
    </>
  );
}
