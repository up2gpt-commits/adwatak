type FooterSocialLinksProps = {
  lang: "ar" | "en";
};

const SOCIAL_LINKS = [
  {
    key: "youtube",
    href: "https://www.youtube.com/@adwatak",
    title: { ar: "يوتيوب", en: "YouTube" },
  },
  {
    key: "instagram",
    href: "https://www.instagram.com/adwatakcloud",
    title: { ar: "إنستجرام", en: "Instagram" },
  },
  {
    key: "tiktok",
    href: "https://www.tiktok.com/@adwatk88",
    title: { ar: "تيك توك", en: "TikTok" },
  },
  {
    key: "pinterest",
    href: "https://www.pinterest.com/adwatakcloud",
    title: { ar: "بينترست", en: "Pinterest" },
  },
  {
    key: "facebook",
    href: "https://www.facebook.com/people/Adwatak-Cloud-%D8%A7%D8%AF%D9%88%D8%A7%D8%AA%D9%83/61590469507527/",
    title: { ar: "فيسبوك", en: "Facebook" },
  },
  {
    key: "linkedin",
    href: "https://www.linkedin.com/company/adwatak",
    title: { ar: "لينكد إن", en: "LinkedIn" },
  },
  {
    key: "reddit",
    href: "https://www.reddit.com/user/Silent-Network-1383/",
    title: { ar: "ريديت", en: "Reddit" },
  },
  {
    key: "email",
    href: "mailto:contact@adwatak.cloud",
    title: { ar: "تواصل معنا", en: "Contact us" },
  },
] as const;

function SocialIcon({ name }: { name: (typeof SOCIAL_LINKS)[number]["key"] }) {
  switch (name) {
    case "youtube":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zM10 16V8l8 4-8 4z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "tiktok":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
      );
    case "pinterest":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
        </svg>
      );
    case "facebook":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "reddit":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2zm5.48 5.14a1.53 1.53 0 0 1 1.52 1.52 1.5 1.5 0 0 1-.64 1.22 5.76 5.76 0 0 1 .26 1.7c0 3.07-3.19 5.56-7.12 5.56S4.38 14.65 4.38 11.58a5.76 5.76 0 0 1 .25-1.7 1.5 1.5 0 0 1-.63-1.22 1.53 1.53 0 0 1 1.52-1.52c.46 0 .87.2 1.15.52a6.07 6.07 0 0 1 3.14-.99l.59-2.78a.3.3 0 0 1 .35-.24l1.96.4a1.07 1.07 0 0 1 1-.69 1.07 1.07 0 0 1 1.07 1.07 1.06 1.06 0 0 1-1.06 1.07c-.44 0-.82-.27-.97-.65l-1.76-.36-.53 2.5a6.03 6.03 0 0 1 3.02.98 1.5 1.5 0 0 1 1.14-.52zM8.88 13.13a1.2 1.2 0 0 1 1.2-1.19 1.2 1.2 0 0 1 1.2 1.2 1.2 1.2 0 0 1-1.2 1.19 1.2 1.2 0 0 1-1.2-1.2zm4.62 2.74a2.98 2.98 0 0 1-2.5.77 2.98 2.98 0 0 1-2.5-.77.36.36 0 0 1 .5-.5 2.25 2.25 0 0 0 2 .6 2.25 2.25 0 0 0 2-.6.36.36 0 0 1 .5.5zm-.22-3.93a1.2 1.2 0 0 1 0-2.4 1.2 1.2 0 0 1 0 2.4z" />
        </svg>
      );
    case "email":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
  }
}

export default function FooterSocialLinks({ lang }: FooterSocialLinksProps) {
  return (
    <div className="footer-social">
      {SOCIAL_LINKS.map((link) => (
        <a
          key={link.key}
          href={link.href}
          target={link.href.startsWith("mailto:") ? undefined : "_blank"}
          rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          title={link.title[lang]}
        >
          <SocialIcon name={link.key} />
        </a>
      ))}
    </div>
  );
}
