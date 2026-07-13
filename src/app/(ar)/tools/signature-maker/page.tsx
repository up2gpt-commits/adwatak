import type { Metadata } from "next";
import { generateToolMetadata, generateBreadcrumbSchema } from "@/app/lib/tool-metadata";
import SignatureMakerClient from "./Client";

export const metadata: Metadata = generateToolMetadata("signature-maker", "ar")!;

export default function Page() {
  return <SignatureMakerClient />;
}
