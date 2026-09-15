import TermsPage from "@/app/(ar)/terms/page";

export const metadata = {
  title: "Ketentuan Layanan",
  description:
    "Ketentuan penggunaan platform Adwatak — harap baca ketentuan ini sebelum menggunakan situs.",
  alternates: {
    canonical: "https://adwatak.cloud/id/terms",
  },
};

export default function Page() {
  return <TermsPage />;
}
