import TermsPage from "@/app/(ar)/terms/page";

export const metadata = {
  title: "Ketentuan Layanan",
  description:
    "Ketentuan penggunaan platform Adwatak — harap baca ketentuan ini sebelum menggunakan situs.",
  alternates: {
    canonical: "https://adwatak.cloud/id/terms",
    languages: {
      "ar": "https://adwatak.cloud/terms",
      "en": "https://adwatak.cloud/en/terms",
      "tr": "https://adwatak.cloud/tr/terms",
      "id": "https://adwatak.cloud/id/terms",
      "fr": "https://adwatak.cloud/fr/terms",
      "x-default": "https://adwatak.cloud/terms"
    },
  },
};

export default function Page() {
  return <TermsPage />;
}
