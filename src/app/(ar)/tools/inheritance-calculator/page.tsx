import { generateToolSchemas } from "@/app/lib/tool-metadata";
import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

const TITLE = "حاسبة المواريث والميراث الشرعي | تقسيم التركة بدقة ومجاناً";
const DESCRIPTION =
  "احسب نصيب كل وارث شرعاً في ثوانٍ — أدخل الورثة وقيمة التركة واعرف مين يورث كام بالأنصبة والمبالغ، مجاناً وبدون تسجيل.";
const base = generateToolMetadata("inheritance-calculator", "ar")!;
export const metadata = {
  ...base,
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { ...base.openGraph, title: TITLE, description: DESCRIPTION },
  twitter: { ...base.twitter, title: TITLE, description: DESCRIPTION },
};

export default function Page() {
  const schemas = generateToolSchemas("inheritance-calculator", "ar");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
    </>
  );
}
