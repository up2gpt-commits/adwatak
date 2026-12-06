"use client";

import EgyptianStickerLibrary from "@/app/components/EgyptianStickerLibrary";
import type { StickerCatalog } from "@/app/lib/egyptianStickers";

export default function Client({
  initialCatalog,
}: {
  initialCatalog: StickerCatalog | null;
}) {
  return (
    <EgyptianStickerLibrary locale="ar" initialCatalog={initialCatalog} />
  );
}
