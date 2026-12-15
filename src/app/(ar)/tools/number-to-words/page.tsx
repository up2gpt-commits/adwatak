import { generateToolSchemas } from "@/app/lib/tool-metadata";
import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

const TITLE = "تحويل الأرقام إلى كلمات وحروف | تفقيط الأرقام للشيكات مجاناً";
const DESCRIPTION =
  "حوّل أي رقم إلى حروف عربية صحيحة فوراً — تفقيط جاهز للشيكات والعقود والمستندات، بالعربي والإنجليزي ومجاناً.";
const base = generateToolMetadata("number-to-words", "ar")!;
export const metadata = {
  ...base,
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { ...base.openGraph, title: TITLE, description: DESCRIPTION },
  twitter: { ...base.twitter, title: TITLE, description: DESCRIPTION },
};

export default function Page() {
  const schemas = generateToolSchemas("number-to-words", "ar");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
    </>
  );
}
