import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

export const metadata = generateToolMetadata("encoder", "fr")!;

export default function Page() {
  const schemas = generateToolSchemas("encoder", "fr");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
    </>
  );
}
