import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import Client from "./Client";

export const metadata = generateToolMetadata("seo-content-generator", "ar")!;

export default function Page() {
  return <Client />;
}
