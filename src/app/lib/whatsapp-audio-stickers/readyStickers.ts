import type { StickerLocale } from "./types";

export type ReadySticker = {
  id: string;
  webp: string;
  /** Animated, lightweight preview used in the gallery. */
  thumb: string;
  /** Static first frame, used when motion is paused or reduced. */
  still: string;
  audio: string | null;
};

export const READY_STICKERS: ReadySticker[] = [
  {
    "id": "sticker_001",
    "webp": "/stickers/voice/sticker_001.webp",
    "thumb": "/stickers/voice/thumbs/sticker_001.webp",
    "still": "/stickers/voice/thumbs/static/sticker_001.webp",
    "audio": null
  },
  {
    "id": "sticker_002",
    "webp": "/stickers/voice/sticker_002.webp",
    "thumb": "/stickers/voice/thumbs/sticker_002.webp",
    "still": "/stickers/voice/thumbs/static/sticker_002.webp",
    "audio": "/stickers/voice/sticker_002.mp3"
  },
  {
    "id": "sticker_003",
    "webp": "/stickers/voice/sticker_003.webp",
    "thumb": "/stickers/voice/thumbs/sticker_003.webp",
    "still": "/stickers/voice/thumbs/static/sticker_003.webp",
    "audio": "/stickers/voice/sticker_003.mp3"
  },
  {
    "id": "sticker_004",
    "webp": "/stickers/voice/sticker_004.webp",
    "thumb": "/stickers/voice/thumbs/sticker_004.webp",
    "still": "/stickers/voice/thumbs/static/sticker_004.webp",
    "audio": "/stickers/voice/sticker_004.mp3"
  },
  {
    "id": "sticker_005",
    "webp": "/stickers/voice/sticker_005.webp",
    "thumb": "/stickers/voice/thumbs/sticker_005.webp",
    "still": "/stickers/voice/thumbs/static/sticker_005.webp",
    "audio": "/stickers/voice/sticker_005.mp3"
  },
  {
    "id": "sticker_006",
    "webp": "/stickers/voice/sticker_006.webp",
    "thumb": "/stickers/voice/thumbs/sticker_006.webp",
    "still": "/stickers/voice/thumbs/static/sticker_006.webp",
    "audio": "/stickers/voice/sticker_006.mp3"
  },
  {
    "id": "sticker_007",
    "webp": "/stickers/voice/sticker_007.webp",
    "thumb": "/stickers/voice/thumbs/sticker_007.webp",
    "still": "/stickers/voice/thumbs/static/sticker_007.webp",
    "audio": "/stickers/voice/sticker_007.mp3"
  },
  {
    "id": "sticker_008",
    "webp": "/stickers/voice/sticker_008.webp",
    "thumb": "/stickers/voice/thumbs/sticker_008.webp",
    "still": "/stickers/voice/thumbs/static/sticker_008.webp",
    "audio": "/stickers/voice/sticker_008.mp3"
  },
  {
    "id": "sticker_009",
    "webp": "/stickers/voice/sticker_009.webp",
    "thumb": "/stickers/voice/thumbs/sticker_009.webp",
    "still": "/stickers/voice/thumbs/static/sticker_009.webp",
    "audio": null
  },
  {
    "id": "sticker_010",
    "webp": "/stickers/voice/sticker_010.webp",
    "thumb": "/stickers/voice/thumbs/sticker_010.webp",
    "still": "/stickers/voice/thumbs/static/sticker_010.webp",
    "audio": "/stickers/voice/sticker_010.mp3"
  },
  {
    "id": "sticker_011",
    "webp": "/stickers/voice/sticker_011.webp",
    "thumb": "/stickers/voice/thumbs/sticker_011.webp",
    "still": "/stickers/voice/thumbs/static/sticker_011.webp",
    "audio": null
  },
  {
    "id": "sticker_012",
    "webp": "/stickers/voice/sticker_012.webp",
    "thumb": "/stickers/voice/thumbs/sticker_012.webp",
    "still": "/stickers/voice/thumbs/static/sticker_012.webp",
    "audio": "/stickers/voice/sticker_012.mp3"
  },
  {
    "id": "sticker_013",
    "webp": "/stickers/voice/sticker_013.webp",
    "thumb": "/stickers/voice/thumbs/sticker_013.webp",
    "still": "/stickers/voice/thumbs/static/sticker_013.webp",
    "audio": "/stickers/voice/sticker_013.mp3"
  },
  {
    "id": "sticker_014",
    "webp": "/stickers/voice/sticker_014.webp",
    "thumb": "/stickers/voice/thumbs/sticker_014.webp",
    "still": "/stickers/voice/thumbs/static/sticker_014.webp",
    "audio": "/stickers/voice/sticker_014.mp3"
  },
  {
    "id": "sticker_015",
    "webp": "/stickers/voice/sticker_015.webp",
    "thumb": "/stickers/voice/thumbs/sticker_015.webp",
    "still": "/stickers/voice/thumbs/static/sticker_015.webp",
    "audio": "/stickers/voice/sticker_015.mp3"
  },
  {
    "id": "sticker_016",
    "webp": "/stickers/voice/sticker_016.webp",
    "thumb": "/stickers/voice/thumbs/sticker_016.webp",
    "still": "/stickers/voice/thumbs/static/sticker_016.webp",
    "audio": "/stickers/voice/sticker_016.mp3"
  },
  {
    "id": "sticker_017",
    "webp": "/stickers/voice/sticker_017.webp",
    "thumb": "/stickers/voice/thumbs/sticker_017.webp",
    "still": "/stickers/voice/thumbs/static/sticker_017.webp",
    "audio": "/stickers/voice/sticker_017.mp3"
  },
  {
    "id": "sticker_018",
    "webp": "/stickers/voice/sticker_018.webp",
    "thumb": "/stickers/voice/thumbs/sticker_018.webp",
    "still": "/stickers/voice/thumbs/static/sticker_018.webp",
    "audio": "/stickers/voice/sticker_018.mp3"
  },
  {
    "id": "sticker_019",
    "webp": "/stickers/voice/sticker_019.webp",
    "thumb": "/stickers/voice/thumbs/sticker_019.webp",
    "still": "/stickers/voice/thumbs/static/sticker_019.webp",
    "audio": null
  },
  {
    "id": "sticker_020",
    "webp": "/stickers/voice/sticker_020.webp",
    "thumb": "/stickers/voice/thumbs/sticker_020.webp",
    "still": "/stickers/voice/thumbs/static/sticker_020.webp",
    "audio": "/stickers/voice/sticker_020.mp3"
  },
  {
    "id": "sticker_021",
    "webp": "/stickers/voice/sticker_021.webp",
    "thumb": "/stickers/voice/thumbs/sticker_021.webp",
    "still": "/stickers/voice/thumbs/static/sticker_021.webp",
    "audio": "/stickers/voice/sticker_021.mp3"
  },
  {
    "id": "sticker_022",
    "webp": "/stickers/voice/sticker_022.webp",
    "thumb": "/stickers/voice/thumbs/sticker_022.webp",
    "still": "/stickers/voice/thumbs/static/sticker_022.webp",
    "audio": null
  },
  {
    "id": "sticker_023",
    "webp": "/stickers/voice/sticker_023.webp",
    "thumb": "/stickers/voice/thumbs/sticker_023.webp",
    "still": "/stickers/voice/thumbs/static/sticker_023.webp",
    "audio": "/stickers/voice/sticker_023.mp3"
  },
  {
    "id": "sticker_024",
    "webp": "/stickers/voice/sticker_024.webp",
    "thumb": "/stickers/voice/thumbs/sticker_024.webp",
    "still": "/stickers/voice/thumbs/static/sticker_024.webp",
    "audio": "/stickers/voice/sticker_024.mp3"
  },
  {
    "id": "sticker_025",
    "webp": "/stickers/voice/sticker_025.webp",
    "thumb": "/stickers/voice/thumbs/sticker_025.webp",
    "still": "/stickers/voice/thumbs/static/sticker_025.webp",
    "audio": "/stickers/voice/sticker_025.mp3"
  }
];

export const READY_STICKER_META: Record<
  string,
  { ar: string; en: string; categoryAr: string; categoryEn: string }
> = {
  sticker_001: { ar: "مشتاق وبنادي عليك", en: "I miss you and I'm calling", categoryAr: "تحيات واشتياق", categoryEn: "Greetings" },
  sticker_002: { ar: "قطة بتضحك", en: "Laughing cat", categoryAr: "حيوانات ومضحكة", categoryEn: "Animals & funny" },
  sticker_003: { ar: "إفيه الراجل بالبدلة", en: "Suit guy meme", categoryAr: "إفيهات", categoryEn: "Memes" },
  sticker_004: { ar: "بيبي مستغرب", en: "Surprised baby", categoryAr: "أطفال ومضحكة", categoryEn: "Kids & funny" },
  sticker_005: { ar: "لما تكشف سروال الجيران", en: "When you expose the neighbors", categoryAr: "إفيهات مصرية", categoryEn: "Egyptian memes" },
  sticker_006: { ar: "مطرب في الكواليس", en: "Backstage singer", categoryAr: "إفيهات", categoryEn: "Memes" },
  sticker_007: { ar: "إفيه النظارة", en: "Glasses meme", categoryAr: "إفيهات", categoryEn: "Memes" },
  sticker_008: { ar: "تصفيق", en: "Applause", categoryAr: "تهاني وتحيات", categoryEn: "Celebrations" },
  sticker_009: { ar: "فريق الكورة", en: "Football team", categoryAr: "رياضة وتحيات", categoryEn: "Sports" },
  sticker_010: { ar: "في الحقيقة... In the navel", en: "In the navel", categoryAr: "إفيهات", categoryEn: "Memes" },
  sticker_011: { ar: "إفيه السواقة", en: "Driving meme", categoryAr: "إفيهات مصرية", categoryEn: "Egyptian memes" },
  sticker_012: { ar: "لا إله إلا الله محمد", en: "La ilaha illa Allah", categoryAr: "أدعية ودينية", categoryEn: "Religious" },
  sticker_013: { ar: "كله بالفلوس", en: "It's all about money", categoryAr: "إفيهات مصرية", categoryEn: "Egyptian memes" },
  sticker_014: { ar: "إفيه الجد", en: "Grandpa meme", categoryAr: "إفيهات", categoryEn: "Memes" },
  sticker_015: { ar: "وش السيد", en: "The man's face", categoryAr: "إفيهات", categoryEn: "Memes" },
  sticker_016: { ar: "ليل هادي", en: "Quiet night", categoryAr: "تحيات", categoryEn: "Greetings" },
  sticker_017: { ar: "طفل كرتون", en: "Cartoon kid", categoryAr: "أطفال ومضحكة", categoryEn: "Kids & funny" },
  sticker_018: { ar: "يلا بينا", en: "Let's go", categoryAr: "إفيهات مصرية", categoryEn: "Egyptian memes" },
  sticker_019: { ar: "قاعد على السرير", en: "Lying on the bed", categoryAr: "إفيهات", categoryEn: "Memes" },
  sticker_020: { ar: "إفيه العربية", en: "Car meme", categoryAr: "إفيهات مصرية", categoryEn: "Egyptian memes" },
  sticker_021: { ar: "ست الحبايب", en: "Grandma", categoryAr: "تحيات ومصرية", categoryEn: "Greetings" },
  sticker_022: { ar: "POV: إفيه", en: "POV meme", categoryAr: "ترند وإفيهات", categoryEn: "Trending" },
  sticker_023: { ar: "قطة كرتون", en: "Cartoon cat", categoryAr: "حيوانات ومضحكة", categoryEn: "Animals & funny" },
  sticker_024: { ar: "وش مستغرب", en: "Surprised face", categoryAr: "إفيهات", categoryEn: "Memes" },
  sticker_025: { ar: "الراجل في الباب", en: "The man at the door", categoryAr: "إفيهات مصرية", categoryEn: "Egyptian memes" },
};

export const READY_COPY = {
  ar: {
    badge: "معرض الستيكرات",
    title: "معرض ستيكرات واتساب الصوتية الجاهزة",
    subtitle:
      "تصفّح مجموعة مختارة من الملصقات الصوتية الجاهزة. اضغط على أي ملصق لتشغيل الصوت والحركة معاً من البداية. يمكنك إيقاف الحركة في أي وقت، ثم نزّل الملصق والصوت وأضفهما عبر محرر واتساب من خيار «إنشاء ملصق» ثم «إضافة صوت».",
    play: "معاينة بالصوت",
    stop: "إيقاف",
    downloadSticker: "تنزيل الملصق",
    downloadSound: "تنزيل الصوت",
    silent: "بدون صوت",
    count: "ستيكر",
  },
  en: {
    badge: "STICKER GALLERY",
    title: "Ready WhatsApp sound stickers",
    subtitle:
      "Browse a curated set of ready audio stickers. Tap any sticker to play its sound and motion together from the start. You can pause the motion at any time, then download the sticker and its audio and add them in WhatsApp's sticker editor via Create sticker → Add sound.",
    play: "Play preview",
    stop: "Stop",
    downloadSticker: "Download sticker",
    downloadSound: "Download audio",
    silent: "No sound",
    count: "stickers",
  },
};

export function readyStickerCount(): number {
  return READY_STICKERS.length;
}
