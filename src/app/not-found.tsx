import type { Metadata } from "next";
import NotFoundContent from "./components/NotFoundContent";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة — أدواتك",
  description: "الصفحة المطلوبة غير موجودة. تصفح كل الأدوات من الصفحة الرئيسية.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundContent />;
}
