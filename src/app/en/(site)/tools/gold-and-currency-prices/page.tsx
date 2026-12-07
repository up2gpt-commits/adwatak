import { generateToolSchemas } from "@/app/lib/tool-metadata";
import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

const baseMetadata = generateToolMetadata("gold-and-currency-prices", "en")!;

// The Arabic twin was retired and 301s to /gold-price, so this English page
// must not advertise an Arabic hreflang URL that redirects.
export const metadata = {
  ...baseMetadata,
  alternates: {
    canonical: "https://adwatak.cloud/en/tools/gold-and-currency-prices",
    languages: {
      en: "https://adwatak.cloud/en/tools/gold-and-currency-prices",
      "x-default": "https://adwatak.cloud/en/tools/gold-and-currency-prices",
    },
  },
};

export default function Page() {
  const schemas = generateToolSchemas("gold-and-currency-prices", "en");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
    </>
  );
}
