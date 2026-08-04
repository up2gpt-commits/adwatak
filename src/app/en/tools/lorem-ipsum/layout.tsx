import type { Metadata } from "next";
export const metadata: Metadata = { title: "English Lorem Ipsum Generator | Adwatak", description: "Free online Lorem Ipsum generator — create placeholder text for designs, websites, and mockups. Generate 1-20 paragraphs instantly." };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
