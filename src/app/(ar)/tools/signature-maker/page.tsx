import type { Metadata } from "next";
import { generateBreadcrumbSchema } from "@/app/lib/tool-metadata";
import { generateToolMetadata } from "@/app/lib/tool-meta-seo";
import SignatureMakerClient from "./Client";

export const metadata: Metadata = generateToolMetadata("signature-maker", "ar")!;

export default function Page() {
  return <SignatureMakerClient />;
}
