export type StickerLocale = "ar" | "en";

export type StickerCategory =
  | "trend"
  | "laugh"
  | "greeting"
  | "islamic"
  | "celebrate"
  | "morning"
  | "sports";

export type StickerAnimation =
  | "pop"
  | "bounce"
  | "shake"
  | "slide"
  | "pulse"
  | "float";

export type StickerDecor = "stars" | "hearts" | "confetti" | "rings" | "rays" | "none";

export type SoundKind =
  | "pop"
  | "sparkle"
  | "chime"
  | "whoosh"
  | "laugh"
  | "sad"
  | "tick"
  | "heart"
  | "drum"
  | "applause"
  | "fanfare"
  | "soft";

export type StickerPalette = {
  from: string;
  via: string;
  to: string;
  accent: string;
  ink: string;
  sub: string;
};

export type StickerTemplate = {
  id: string;
  category: StickerCategory;
  emoji: string;
  palette: StickerPalette;
  animation: StickerAnimation;
  sound: SoundKind;
  decor: StickerDecor;
  ar: { title: string; subtitle: string };
  en: { title: string; subtitle: string };
};

export type StickerRenderOptions = {
  template: StickerTemplate;
  /** Optional video source: frames are drawn cover-cropped into the 512x512 sticker. */
  video?: HTMLVideoElement | null;
  locale: StickerLocale;
  text: string;
  subtitle?: string;
  image?: HTMLImageElement | null;
  imageZoom?: number;
  imageOffsetY?: number;
  imageShape?: "square" | "rounded" | "circle";
  whiteBorder?: boolean;
  time: number;
  duration: number;
};
