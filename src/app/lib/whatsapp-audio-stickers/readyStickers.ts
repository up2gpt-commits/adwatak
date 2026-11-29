import type { StickerLocale } from "./types";

export type ReadySticker = {
  id: string;
  webp: string;
  ogg: string | null;
};

export const READY_STICKERS: ReadySticker[] = [
  {
    "id": "sticker_001",
    "webp": "/stickers/voice/sticker_001.webp",
    "ogg": null
  },
  {
    "id": "sticker_002",
    "webp": "/stickers/voice/sticker_002.webp",
    "ogg": "/stickers/voice/sticker_002.ogg"
  },
  {
    "id": "sticker_003",
    "webp": "/stickers/voice/sticker_003.webp",
    "ogg": "/stickers/voice/sticker_003.ogg"
  },
  {
    "id": "sticker_004",
    "webp": "/stickers/voice/sticker_004.webp",
    "ogg": "/stickers/voice/sticker_004.ogg"
  },
  {
    "id": "sticker_005",
    "webp": "/stickers/voice/sticker_005.webp",
    "ogg": "/stickers/voice/sticker_005.ogg"
  },
  {
    "id": "sticker_006",
    "webp": "/stickers/voice/sticker_006.webp",
    "ogg": "/stickers/voice/sticker_006.ogg"
  },
  {
    "id": "sticker_007",
    "webp": "/stickers/voice/sticker_007.webp",
    "ogg": "/stickers/voice/sticker_007.ogg"
  },
  {
    "id": "sticker_008",
    "webp": "/stickers/voice/sticker_008.webp",
    "ogg": "/stickers/voice/sticker_008.ogg"
  },
  {
    "id": "sticker_009",
    "webp": "/stickers/voice/sticker_009.webp",
    "ogg": null
  },
  {
    "id": "sticker_010",
    "webp": "/stickers/voice/sticker_010.webp",
    "ogg": "/stickers/voice/sticker_010.ogg"
  },
  {
    "id": "sticker_011",
    "webp": "/stickers/voice/sticker_011.webp",
    "ogg": null
  },
  {
    "id": "sticker_012",
    "webp": "/stickers/voice/sticker_012.webp",
    "ogg": "/stickers/voice/sticker_012.ogg"
  },
  {
    "id": "sticker_013",
    "webp": "/stickers/voice/sticker_013.webp",
    "ogg": "/stickers/voice/sticker_013.ogg"
  },
  {
    "id": "sticker_014",
    "webp": "/stickers/voice/sticker_014.webp",
    "ogg": "/stickers/voice/sticker_014.ogg"
  },
  {
    "id": "sticker_015",
    "webp": "/stickers/voice/sticker_015.webp",
    "ogg": "/stickers/voice/sticker_015.ogg"
  },
  {
    "id": "sticker_016",
    "webp": "/stickers/voice/sticker_016.webp",
    "ogg": "/stickers/voice/sticker_016.ogg"
  },
  {
    "id": "sticker_017",
    "webp": "/stickers/voice/sticker_017.webp",
    "ogg": "/stickers/voice/sticker_017.ogg"
  },
  {
    "id": "sticker_018",
    "webp": "/stickers/voice/sticker_018.webp",
    "ogg": "/stickers/voice/sticker_018.ogg"
  },
  {
    "id": "sticker_019",
    "webp": "/stickers/voice/sticker_019.webp",
    "ogg": null
  },
  {
    "id": "sticker_020",
    "webp": "/stickers/voice/sticker_020.webp",
    "ogg": "/stickers/voice/sticker_020.ogg"
  },
  {
    "id": "sticker_021",
    "webp": "/stickers/voice/sticker_021.webp",
    "ogg": "/stickers/voice/sticker_021.ogg"
  },
  {
    "id": "sticker_022",
    "webp": "/stickers/voice/sticker_022.webp",
    "ogg": null
  },
  {
    "id": "sticker_023",
    "webp": "/stickers/voice/sticker_023.webp",
    "ogg": "/stickers/voice/sticker_023.ogg"
  },
  {
    "id": "sticker_024",
    "webp": "/stickers/voice/sticker_024.webp",
    "ogg": "/stickers/voice/sticker_024.ogg"
  },
  {
    "id": "sticker_025",
    "webp": "/stickers/voice/sticker_025.webp",
    "ogg": "/stickers/voice/sticker_025.ogg"
  }
];

export const READY_COPY = {
  ar: {
    badge: "معرض جاهز",
    title: "ستيكرات جاهزة بصوت",
    subtitle: "اضغط على أي ستيكر تسمع صوته، ونزّله بزرار التنزيل. الصوت بيتضاف جوه واتساب من شاشة «Create sticker ← Add sound».",
    play: "تشغيل الصوت",
    stop: "إيقاف",
    downloadSticker: "تنزيل الستيكر",
    downloadSound: "تنزيل الصوت",
    silent: "بدون صوت",
    count: "ستيكر",
  },
  en: {
    badge: "Ready gallery",
    title: "Ready-made sound stickers",
    subtitle: "Tap any sticker to hear its sound, then download it. WhatsApp adds the sound inside the app from Create sticker → Add sound.",
    play: "Play sound",
    stop: "Stop",
    downloadSticker: "Download sticker",
    downloadSound: "Download sound",
    silent: "No sound",
    count: "stickers",
  },
};

export function readyStickerCount(): number {
  return READY_STICKERS.length;
}
