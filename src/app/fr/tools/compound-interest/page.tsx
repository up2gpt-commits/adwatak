import { generateToolSchemas } from "@/app/lib/tool-metadata";
import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

export const metadata = generateToolMetadata("compound-interest", "fr")!;

export default function Page() {
  const schemas = generateToolSchemas("compound-interest", "fr");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
    </>
  );
}
