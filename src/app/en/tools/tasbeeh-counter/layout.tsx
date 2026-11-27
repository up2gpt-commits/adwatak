import { Amiri } from "next/font/google";

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={amiri.variable}>{children}</div>;
}
