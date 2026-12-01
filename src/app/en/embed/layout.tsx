import "../../globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-english" });

/** Bare chrome for iframe embeds — no header, no footer. */
export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={inter.variable} dir="ltr">
      {children}
    </div>
  );
}
