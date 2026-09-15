import TermsPage from "@/app/(ar)/terms/page";

export const metadata = {
  title: "Hizmet Şartları",
  description:
    "Adwatak platformunun kullanım şartları — siteyi kullanmadan önce lütfen bu şartları okuyun.",
  alternates: {
    canonical: "https://adwatak.cloud/tr/terms",
  },
};

export default function Page() {
  return <TermsPage />;
}
