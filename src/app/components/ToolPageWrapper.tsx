"use client";

import { usePathname } from "next/navigation";
import ToolPageSections from "@/app/components/ToolPageSections";
import { ReactNode } from "react";

function getSlugFromPath(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  return parts[parts.length - 1] || "";
}

interface Props {
  children: ReactNode;
  lang?: "ar" | "en" | "tr" | "id" | "fr";
}

export default function ToolPageWrapper({ children, lang = "ar" }: Props) {
  const pathname = usePathname();
  const slug = getSlugFromPath(pathname);

  if (!slug) return <>{children}</>;

  return (
    <ToolPageSections slug={slug} lang={lang}>
      {children}
    </ToolPageSections>
  );
}
