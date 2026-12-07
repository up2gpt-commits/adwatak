import { cache } from "react";

export const STICKERS_CDN = "https://adwatak.cloud/stickers-eg";

export type Sticker = {
  id: string;
  thumb: string;
  audio: string | null;
  webp: string;
  dur: number | null;
  kb: number;
  title?: string;
  title_en?: string;
  tags?: string[];
};

export type StickerCatalog = {
  base?: string;
  total: number;
  with_audio: number;
  items: Sticker[];
};

/**
 * Display order: the fully Egyptian audio stickers first, then the silent
 * ones. The sort is stable, so the catalog order is kept inside each group.
 */
export function sortStickersForDisplay(items: Sticker[]): Sticker[] {
  return [...items].sort(
    (a, b) => Number(Boolean(b.audio)) - Number(Boolean(a.audio))
  );
}

/**
 * Server-side catalog loader. React cache() de-duplicates the request between
 * generateMetadata() and the page render. The page passes the result to the
 * client component so the first 60 stickers are present in the initial HTML.
 */
export const getEgyptianStickersCatalog = cache(
  async (): Promise<StickerCatalog | null> => {
    try {
      const res = await fetch(`${STICKERS_CDN}/catalog.json`, {
        next: { revalidate: 3600 },
      });
      if (!res.ok) return null;
      return (await res.json()) as StickerCatalog;
    } catch {
      return null;
    }
  }
);
