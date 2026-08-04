import type { Metadata } from "next";
export const metadata: Metadata = { title: "Lorem Ipsum (English) | أدواتك", description: "ولّد نص Lorem Ipsum لاتيني للتصميم والمشاريع — مجاني وسريع" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
