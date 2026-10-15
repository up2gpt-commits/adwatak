import { generateToolSchemas } from "@/app/lib/tool-metadata";
import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

export const metadata = generateToolMetadata("today-matches", "en")!;

export default function Page() {
  const schemas = generateToolSchemas("today-matches", "en");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client locale="en" />
    </>
  );
}
