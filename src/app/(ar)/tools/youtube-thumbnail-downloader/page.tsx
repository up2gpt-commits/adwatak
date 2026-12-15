import { generateToolSchemas } from "@/app/lib/tool-metadata";
import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

const TITLE = "تحميل الصورة المصغرة من يوتيوب HD و4K مجاناً بدون برامج";
const DESCRIPTION =
  "الصق رابط الفيديو وحمّل صورته المصغرة بأعلى جودة متاحة HD و4K — مجاناً، بدون برامج وبدون تسجيل.";
const base = generateToolMetadata("youtube-thumbnail-downloader", "ar")!;
export const metadata = {
  ...base,
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { ...base.openGraph, title: TITLE, description: DESCRIPTION },
  twitter: { ...base.twitter, title: TITLE, description: DESCRIPTION },
};

export default function Page() {
  const schemas = generateToolSchemas("youtube-thumbnail-downloader", "ar");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
    </>
  );
}
