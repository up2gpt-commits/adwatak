import { ReactNode } from "react";
import QiblaLensBannerEn from "@/app/components/QiblaLensBannerEn";

export default function EnToolsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <QiblaLensBannerEn />
    </>
  );
}
