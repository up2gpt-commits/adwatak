import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import Client from "./Client";

export const metadata = generateToolMetadata("encoder", "en")!;

export default function Page() {
  return <Client />;
}
