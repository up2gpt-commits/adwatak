import type {
  StickerCategory,
  StickerLocale,
  StickerTemplate,
} from "./types";

export const STICKER_CATEGORIES: {
  id: "all" | StickerCategory;
  ar: string;
  en: string;
  emoji: string;
}[] = [
  { id: "all", ar: "الكل", en: "All", emoji: "✨" },
  { id: "trend", ar: "ترند", en: "Trending", emoji: "🔥" },
  { id: "laugh", ar: "ضحك", en: "Funny", emoji: "😂" },
  { id: "greeting", ar: "تحيات", en: "Greetings", emoji: "👋" },
  { id: "islamic", ar: "إسلامي", en: "Islamic", emoji: "🤲" },
  { id: "celebrate", ar: "مناسبات", en: "Celebrate", emoji: "🎉" },
];

export const STICKER_TEMPLATES: StickerTemplate[] = [
  {
    id: "ya-hala",
    category: "greeting",
    emoji: "👋",
    palette: {
      from: "#0C5A46",
      via: "#12745B",
      to: "#083B2E",
      accent: "#F2DCA8",
      ink: "#FFF8E7",
      sub: "#D8C9A3",
    },
    animation: "float",
    sound: "sparkle",
    decor: "stars",
    ar: { title: "يا هلا", subtitle: "نوّرت الشات" },
    en: { title: "Hey there", subtitle: "Good to see you" },
  },
  {
    id: "yalla",
    category: "trend",
    emoji: "🚀",
    palette: {
      from: "#155E75",
      via: "#0E7490",
      to: "#083344",
      accent: "#FDE68A",
      ink: "#FFFFFF",
      sub: "#A5F3FC",
    },
    animation: "slide",
    sound: "whoosh",
    decor: "rays",
    ar: { title: "يلا بينا", subtitle: "على فين؟" },
    en: { title: "Let's go", subtitle: "Where to?" },
  },
  {
    id: "tamam",
    category: "trend",
    emoji: "✅",
    palette: {
      from: "#0F766E",
      via: "#14B8A6",
      to: "#064E3B",
      accent: "#FDE68A",
      ink: "#FFFFFF",
      sub: "#CCFBF1",
    },
    animation: "pop",
    sound: "pop",
    decor: "rings",
    ar: { title: "تمام", subtitle: "كده فل" },
    en: { title: "Perfect", subtitle: "Just right" },
  },
  {
    id: "gamed",
    category: "trend",
    emoji: "🔥",
    palette: {
      from: "#C2410C",
      via: "#EA580C",
      to: "#7C2D12",
      accent: "#FDE68A",
      ink: "#FFFFFF",
      sub: "#FED7AA",
    },
    animation: "shake",
    sound: "drum",
    decor: "confetti",
    ar: { title: "جامد", subtitle: "بجد" },
    en: { title: "Awesome", subtitle: "For real" },
  },
  {
    id: "dahtak",
    category: "laugh",
    emoji: "😂",
    palette: {
      from: "#B45309",
      via: "#F59E0B",
      to: "#78350F",
      accent: "#FFF7D6",
      ink: "#FFFFFF",
      sub: "#FEF3C7",
    },
    animation: "shake",
    sound: "laugh",
    decor: "confetti",
    ar: { title: "ضحكتني", subtitle: "الله يسامحك" },
    en: { title: "You cracked me up", subtitle: "Seriously" },
  },
  {
    id: "malish",
    category: "laugh",
    emoji: "🫂",
    palette: {
      from: "#4338CA",
      via: "#6366F1",
      to: "#1E1B4B",
      accent: "#FDE68A",
      ink: "#FFFFFF",
      sub: "#C7D2FE",
    },
    animation: "float",
    sound: "sad",
    decor: "rings",
    ar: { title: "معلش", subtitle: "خيرها في غيرها" },
    en: { title: "It's okay", subtitle: "Next time" },
  },
  {
    id: "estana",
    category: "laugh",
    emoji: "⏳",
    palette: {
      from: "#6D28D9",
      via: "#8B5CF6",
      to: "#2E1065",
      accent: "#FDE68A",
      ink: "#FFFFFF",
      sub: "#DDD6FE",
    },
    animation: "pulse",
    sound: "tick",
    decor: "rings",
    ar: { title: "استنى", subtitle: "لحظة واحدة" },
    en: { title: "Wait", subtitle: "One second" },
  },
  {
    id: "sabah",
    category: "greeting",
    emoji: "☀️",
    palette: {
      from: "#D97706",
      via: "#FBBF24",
      to: "#92400E",
      accent: "#FFFBEB",
      ink: "#3B2506",
      sub: "#713F12",
    },
    animation: "float",
    sound: "chime",
    decor: "rays",
    ar: { title: "صباح الخير", subtitle: "يوم سعيد" },
    en: { title: "Good morning", subtitle: "Have a nice day" },
  },
  {
    id: "salam",
    category: "greeting",
    emoji: "🕊️",
    palette: {
      from: "#0C5A46",
      via: "#15803D",
      to: "#052E16",
      accent: "#F2DCA8",
      ink: "#FFFFFF",
      sub: "#D1FAE5",
    },
    animation: "float",
    sound: "soft",
    decor: "stars",
    ar: { title: "سلام", subtitle: "عليكم" },
    en: { title: "Peace", subtitle: "Be upon you" },
  },
  {
    id: "wahashtni",
    category: "greeting",
    emoji: "💚",
    palette: {
      from: "#BE123C",
      via: "#F43F5E",
      to: "#4C0519",
      accent: "#FDE68A",
      ink: "#FFFFFF",
      sub: "#FECDD3",
    },
    animation: "pulse",
    sound: "heart",
    decor: "hearts",
    ar: { title: "وحشتني", subtitle: "بجد" },
    en: { title: "Miss you", subtitle: "For real" },
  },
  {
    id: "hamdullah",
    category: "islamic",
    emoji: "🤲",
    palette: {
      from: "#0C5A46",
      via: "#0F766E",
      to: "#042F2E",
      accent: "#E6BE63",
      ink: "#FFF8E7",
      sub: "#D8C9A3",
    },
    animation: "float",
    sound: "soft",
    decor: "stars",
    ar: { title: "الحمد لله", subtitle: "دايماً" },
    en: { title: "Alhamdulillah", subtitle: "Always" },
  },
  {
    id: "mabrouk",
    category: "celebrate",
    emoji: "🎉",
    palette: {
      from: "#0C5A46",
      via: "#B45309",
      to: "#3B2506",
      accent: "#F2DCA8",
      ink: "#FFFFFF",
      sub: "#FDE68A",
    },
    animation: "bounce",
    sound: "fanfare",
    decor: "confetti",
    ar: { title: "مبروك", subtitle: "تستاهل" },
    en: { title: "Congrats", subtitle: "You deserve it" },
  },
];

export function templateById(id: string): StickerTemplate {
  return STICKER_TEMPLATES.find((template) => template.id === id) ?? STICKER_TEMPLATES[0];
}

export function templateTitle(template: StickerTemplate, locale: StickerLocale): string {
  return template[locale].title;
}

export function templateSubtitle(template: StickerTemplate, locale: StickerLocale): string {
  return template[locale].subtitle;
}

export function categoryLabel(
  id: "all" | StickerCategory,
  locale: StickerLocale,
): string {
  return STICKER_CATEGORIES.find((category) => category.id === id)?.[locale] ?? id;
}
