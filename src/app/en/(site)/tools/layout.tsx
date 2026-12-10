import { ReactNode } from "react";
import QiblaLensBannerEn from "@/app/components/QiblaLensBannerEn";
import ToolBlogLinks from "@/app/components/ToolBlogLinks";

export default function EnToolsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ToolBlogLinks lang="en" />
      <QiblaLensBannerEn />
    </>
  );
}
