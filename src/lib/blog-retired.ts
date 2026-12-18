/**
 * Retired blog guides — SEO cleanup (Dec 2026).
 *
 * - REDIRECTED_*_BLOG: thin guides merged into their tool page → 301 in next.config.ts.
 * - GONE_*_BLOG_SLUGS: zero-impression articles removed → 410 Gone (worker-cache.js) and
 *   hidden from listings / sitemap / related posts.
 */

export const REDIRECTED_AR_BLOG: Record<string, string> = {
  "barcode-qr-guide-business": "/tools/barcode-generator",
  "bmi-calculator-complete-guide": "/tools/bmi-calculator",
  "gold-calculator-price-guide-2026": "/tools/gold-calculator",
  "how-to-calculate-mortgage": "/tools/mortgage-calculator",
  "image-to-pdf-guide": "/tools/image-to-pdf",
  "inheritance-guide-2026": "/tools/inheritance-calculator",
  "saudi-salary-calculator-guide-2026": "/tools/saudi-salary-calculator",
  "simple-vs-compound-interest": "/tools/compound-interest",
  "vat-calculator-guide-2026": "/tools/vat-calculator",
  "vat-calculator-saudi-guide-2026": "/tools/vat-calculator",
  "zakat-money-calculator-2026": "/tools/zakat-calculator",
  "compress-pdf-online-free-guide-2026": "/tools/pdf-compressor",
  "pdf-to-word-converter-free-guide-2026": "/tools/pdf-to-word",
  "best-free-online-image-compressor-2026": "/tools/image-compressor",
  "remove-image-background-online-free-guide": "/tools/background-remover",
  "ats-resume-checker-guide-2026": "/tools/ats-resume-checker",
  "uae-salary-calculator-guide-2026": "/tools/uae-salary-calculator",
  "pregnancy-due-date-calculator-guide-2026": "/tools/pregnancy-calculator",
  "umrah-cost-guide-2026": "/tools/umrah-calculator",
  "calorie-calculator-guide-2026": "/tools/calorie-calculator",
  "prayer-times-guide-2026": "/tools/prayer-times",
  "salary-calculator-guide-2026": "/tools/salary-calculator",
  "gold-price-today-egypt-2026": "/gold-price/egypt",
};

export const REDIRECTED_EN_BLOG: Record<string, string> = {
  "how-to-calculate-mortgage": "/en/tools/mortgage-calculator",
  "how-to-calculate-zakat": "/en/tools/zakat-calculator",
  "saudi-salary-calculator-guide-2026": "/en/tools/saudi-salary-calculator",
  "simple-vs-compound-interest": "/en/tools/compound-interest",
  "umrah-cost-guide-2026": "/en/tools/umrah-calculator",
  "vat-calculator-guide-2026": "/en/tools/vat-calculator",
  "ats-resume-checker-guide-2026": "/en/tools/ats-resume-checker",
  "uae-salary-calculator-guide-2026": "/en/tools/uae-salary-calculator",
  "youtube-thumbnail-downloader-guide": "/en/tools/youtube-thumbnail-downloader",
  "pdf-to-jpg-guide-2026": "/en/tools/pdf-to-jpg",
  "word-to-pdf-guide-2026": "/en/tools/word-to-pdf",
  "calorie-calculator-guide-2026": "/en/tools/calorie-calculator",
  "gold-calculator-price-guide-2026": "/en/tools/gold-calculator",
  "image-to-pdf-guide": "/en/tools/image-to-pdf",
  "emi-calculator-guide-2026": "/en/tools/installment-calculator",
  "best-free-online-image-compressor-2026": "/en/tools/image-compressor",
  "how-to-create-strong-passwords-guide-2026": "/en/tools/password-generator",
  "islamic-inheritance-distribution-guide": "/en/tools/inheritance-calculator",
};

export const GONE_AR_BLOG_SLUGS = new Set<string>([
  "best-color-palette-generator-web-design",
  "best-time-management-techniques-2026",
  "password-security-guide-2026",
  "pdf-to-jpg-guide-2026",
  "protect-your-privacy-online-2026",
  "smart-money-moves-2026-personal-finance-guide",
  "temperature-converter-guide-2026",
  "two-factor-authentication-guide-2026",
  "word-to-pdf-guide-2026",
  "youtube-thumbnail-downloader-guide",
  "zakat-on-cryptocurrency-digital-assets-2026",
  "zakat-on-real-estate-rental-income-2026",
]);

export const GONE_EN_BLOG_SLUGS = new Set<string>([
  "barcode-qr-guide-business",
  "best-color-palette-generator-web-design",
  "best-free-arabic-online-tools-guide-2026",
  "best-free-arabic-tools-2026",
  "boost-productivity-free-online-tools-2026",
  "currency-converter-guide-2026",
  "hijri-calendar-converter-guide-2026",
  "pregnancy-due-date-calculator-guide-2026",
  "protect-your-privacy-online-2026",
  "remove-image-background-online-free-guide",
  "smart-money-moves-2026-personal-finance-guide",
  "temperature-converter-guide-2026",
  "two-factor-authentication-guide-2026",
  "vat-calculator-saudi-guide-2026",
  "zakat-money-calculator-2026",
  "zakat-monthly-salary-guide-2026",
  "zakat-on-cryptocurrency-digital-assets-2026",
  "zakat-on-real-estate-rental-income-2026",
]);

export const RETIRED_AR_BLOG_SLUGS = new Set<string>([
  ...GONE_AR_BLOG_SLUGS,
  ...Object.keys(REDIRECTED_AR_BLOG),
]);

export const RETIRED_EN_BLOG_SLUGS = new Set<string>([
  ...GONE_EN_BLOG_SLUGS,
  ...Object.keys(REDIRECTED_EN_BLOG),
]);
