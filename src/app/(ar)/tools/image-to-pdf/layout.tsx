import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "صورة إلى PDF",
  description: "حوّل الصور إلى ملف PDF مجاناً",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
