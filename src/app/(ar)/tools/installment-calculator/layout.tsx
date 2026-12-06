import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "حاسبة التقسيط و EMI — احسب القسط الشهري",
  description: "احسب القسط الشهري لأي عملية تقسيط أو قرض EMI مع إجمالي المدفوع والتكلفة الحقيقية.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
