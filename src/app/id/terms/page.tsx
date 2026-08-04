import TermsPage from "@/app/(ar)/terms/page";

export const metadata = {
  title: "Ketentuan Layanan — Adawatak",
  description:
    "Ketentuan penggunaan platform Adawatak — harap baca ketentuan ini sebelum menggunakan situs.",
  alternates: {
    canonical: "https://adwatak.cloud/id/terms",
  },
};

export default function Page() {
  return <TermsPage />;
}
