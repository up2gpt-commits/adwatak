"""Enrich the Egyptian sticker catalog with a short title and tags.

This is an offline utility, not part of the Next.js build. It downloads each
MP3, transcribes it with faster-whisper, and writes catalog.enriched.json.
Upload the result to replace https://adwatak.cloud/stickers-eg/catalog.json.

Install:
    pip install faster-whisper requests

Run from the repo root:
    python3 scripts/enrich_catalog_whisper.py
"""

import json
import os
import re
import tempfile
from pathlib import Path

import requests
from faster_whisper import WhisperModel

CATALOG_URL = "https://adwatak.cloud/stickers-eg/catalog.json"
OUTPUT_PATH = Path("catalog.enriched.json")
MODEL_SIZE = "medium"  # Use "large-v3" for higher Egyptian-Arabic accuracy (GPU).

TAG_RULES = {
    "ضحك": ["ههه", "ضحك", "اضحك", "موتني", "فطست", "هموت", "مسخرة", "نكتة"],
    "صدمة": ["يا نهار", "يا لهوي", "مستحيل", "ايه ده", "ازاي", "معقول", "صدمة", "خرابي"],
    "سخرية": ["والله", "بجد", "شاطر", "مبروك", "عاش", "يا سلام", "طبعا", "اه طبعا"],
    "عصبية": ["اسكت", "بس بقى", "كفاية", "غور", "امشي", "زفت", "قرف", "اتخنقت"],
    "ترحيب": ["أهلا", "اهلا", "سلام", "صباح", "مساء", "ازيك", "منور", "وحشتني"],
    "حب": ["بحبك", "حبيبي", "قلبي", "عمري", "يا روحي", "قمر", "عسل"],
    "رفض": ["لا", "لأ", "مش عايز", "مستحيل", "انسي", "انسى", "فكك", "مفيش"],
    "موافقة": ["تمام", "ماشي", "اشطا", "قشطة", "أكيد", "اكيد", "حاضر", "موافق"],
    "فلوس": ["فلوس", "مرتب", "مفلس", "جنيه", "حساب", "ادفع", "غالي"],
    "كورة": ["جول", "ماتش", "الأهلي", "الزمالك", "حكم", "كورة"],
}


def clean_title(text: str) -> str:
    text = re.sub(r"\s+", " ", text).strip(" .،,؟?!\"'-")
    words = text.split()
    if len(words) > 7:
        text = " ".join(words[:7]) + "…"
    return text


def extract_tags(text: str) -> list[str]:
    found = []
    for tag, keywords in TAG_RULES.items():
        if any(keyword in text for keyword in keywords):
            found.append(tag)
    if not found:
        found.append("ريأكشن")
    return found[:3]


def main() -> None:
    if OUTPUT_PATH.exists():
        catalog = json.loads(OUTPUT_PATH.read_text(encoding="utf-8"))
        print(f"Resuming from {OUTPUT_PATH}...")
    else:
        response = requests.get(CATALOG_URL, timeout=30)
        response.raise_for_status()
        catalog = response.json()

    base_url = catalog.get(
        "base", "https://adwatak.cloud/stickers-eg"
    ).rstrip("/")
    model = WhisperModel(MODEL_SIZE, device="auto", compute_type="int8")

    items = catalog.get("items", [])
    total = len(items)

    with tempfile.TemporaryDirectory() as tmpdir:
        for idx, item in enumerate(items, 1):
            if not item.get("audio") or item.get("title"):
                continue

            audio_url = f"{base_url}/{item['audio']}"
            local_mp3 = os.path.join(tmpdir, f"{item['id']}.mp3")

            try:
                response = requests.get(audio_url, timeout=20)
                response.raise_for_status()
                with open(local_mp3, "wb") as handle:
                    handle.write(response.content)

                segments, _ = model.transcribe(
                    local_mp3,
                    language="ar",
                    vad_filter=True,
                    initial_prompt="إفيه مصري، رياكشن واتساب باللهجة المصرية العامية.",
                )
                raw_text = " ".join(segment.text.strip() for segment in segments).strip()

                if raw_text:
                    item["title"] = clean_title(raw_text)
                    item["tags"] = extract_tags(raw_text)
                    print(f"[{idx}/{total}] {item['id']} => {item['title']} | {item['tags']}")
                else:
                    item["tags"] = ["ريأكشن"]
                    print(f"[{idx}/{total}] {item['id']} => (no speech detected)")
            except Exception as exc:  # noqa: BLE001 - batch job should continue.
                print(f"[{idx}/{total}] {item['id']} ERROR: {exc}")

            if idx % 20 == 0:
                OUTPUT_PATH.write_text(
                    json.dumps(catalog, ensure_ascii=False, indent=2),
                    encoding="utf-8",
                )

    OUTPUT_PATH.write_text(
        json.dumps(catalog, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"Done! Upload {OUTPUT_PATH} to replace catalog.json.")


if __name__ == "__main__":
    main()
