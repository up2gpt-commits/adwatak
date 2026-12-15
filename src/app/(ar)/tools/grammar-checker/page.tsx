import { generateToolSchemas } from "@/app/lib/tool-metadata";
import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

const TITLE = "مدقق إملائي ونحوي عربي مجاني | تصحيح الأخطاء اللغوية فوراً";
const DESCRIPTION =
  "الصق نصك وصحّح الأخطاء الإملائية والنحوية فوراً — تدقيق عربي مجاني أونلاين بدون تسجيل.";
const base = generateToolMetadata("grammar-checker", "ar")!;
export const metadata = {
  ...base,
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { ...base.openGraph, title: TITLE, description: DESCRIPTION },
  twitter: { ...base.twitter, title: TITLE, description: DESCRIPTION },
};

export default function Page() {
  const schemas = generateToolSchemas("grammar-checker", "ar");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
    </>
  );
}
