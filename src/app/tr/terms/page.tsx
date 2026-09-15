import TermsPage from "@/app/(ar)/terms/page";

export const metadata = {
  title: "Hizmet Şartları",
  description:
    "Adwatak platformunun kullanım şartları — siteyi kullanmadan önce lütfen bu şartları okuyun.",
  alternates: {
    canonical: "https://adwatak.cloud/tr/terms",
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
