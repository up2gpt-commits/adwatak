#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
قِس تغطية عبارات الكلمات المفتاحية (من تقرير الفرص) على الصفحات الحية.
الاستخدام:
    python3 scripts/seo_keyword_coverage.py            # كل الأدوات
    python3 scripts/seo_keyword_coverage.py pdf-merger # أداة واحدة
    python3 scripts/seo_keyword_coverage.py --json out.json
"""
import re
import sys
import json
import time
import urllib.request
import urllib.error
from pathlib import Path

REPORT = Path(__file__).resolve().parent.parent / "reports/seo/keyword-opportunity-2026-09-16.md"
BASE = "https://adwatak.cloud"

# ---------- تطبيع العربية ----------
TASHKEEL = re.compile(r"[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]")
AR_MAP = {
    "أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا",
    "ى": "ي", "ئ": "ي", "ؤ": "و",
    "ة": "ه",
    "ﻻ": "لا", "ﻷ": "لا", "ﻹ": "لا",
}


def norm(s: str) -> str:
    s = s.replace("\u200f", "").replace("\u200e", "")
    s = TASHKEEL.sub("", s)
    for k, v in AR_MAP.items():
        s = s.replace(k, v)
    s = s.lower()
    # توحيد الفواصل والمسافات
    s = re.sub(r"[\u060c\u061b\u061f,;:!?.\-_/\\|()\[\]{}\"'`~*&^%$#@+=<>]", " ", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip()


# ---------- قراءة التقرير ----------
def parse_report():
    """يرجع dict: route_slug -> {'url':..., 'phrases':{phrase: demand}}

    يقرأ شكلين من التقرير:
      أ) عناوين عناقيد:  **slug** — https://...   ثم بنود بلا رابط
      ب) قائمة مسطّحة:    - `phrase` — طلب N · https://...   (الطبقة 3)
    مفتاح الأداة = آخر قطعة في الرابط (المسار الحقيقي) لأن اسم العنقود != المسار
    أحياناً (gold-prices -> /tools/gold-and-currency-prices).
    """
    txt = REPORT.read_text(encoding="utf-8")
    tools = {}

    def slug_of(url: str) -> str:
        return url.rstrip("/").rsplit("/", 1)[-1]

    def add(url, phrase, demand):
        s = slug_of(url)
        t = tools.setdefault(s, {"url": url.rstrip("/"), "phrases": {}})
        # أبقَ أعلى طلب عند التكرار
        t["phrases"][phrase] = max(demand, t["phrases"].get(phrase, 0))

    head_re = re.compile(r"^\*\*([a-z0-9\-]+)\*\*\s*—\s*(https?://\S+)")
    bullet_re = re.compile(r"^-\s*`([^`]+)`\s*—\s*طلب\s*(\d+)(.*)$")
    url_in = re.compile(r"(https?://\S+)")

    cur_url = None
    seen_urls = set()
    for raw in txt.splitlines():
        if "لا تُقاس" in raw:  # علامة نهاية نطاق القياس
            break
        line = raw.strip()
        m = head_re.match(line)
        if m:
            cur_url = m.group(2)
            seen_urls.add(cur_url)
            add(cur_url, "", 0)  # يضمن وجود الأداة
            tools[slug_of(cur_url)]["phrases"].pop("", None)
            continue
        m = bullet_re.match(line)
        if not m:
            continue
        phrase, demand, tail = m.group(1), int(m.group(2)), m.group(3)
        u = url_in.search(tail)
        if u:  # قائمة مسطّحة فيها الرابط → الأداة صريحة
            add(u.group(1), phrase, demand)
        elif cur_url:  # بند داخل عنقود
            add(cur_url, phrase, demand)
    return tools


def fetch(url, timeout=30):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
            "(KHTML, like Gecko) Chrome/125.0 Safari/537.36",
            "Accept-Language": "ar,en;q=0.8",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "ignore")


def visible_text(html: str) -> str:
    """نص SSR المرئي + الميتا (title/description/og) — لأن جوجل يقرأ الاثنين."""
    parts = []
    for pat in (
        r"<title[^>]*>(.*?)</title>",
        r'<meta[^>]+name=["\']description["\'][^>]+content=["\'](.*?)["\']',
        r'<meta[^>]+property=["\']og:title["\'][^>]+content=["\'](.*?)["\']',
        r'<meta[^>]+property=["\']og:description["\'][^>]+content=["\'](.*?)["\']',
    ):
        parts += re.findall(pat, html, re.S | re.I)
    body = re.sub(r"<script.*?</script>", " ", html, flags=re.S | re.I)
    body = re.sub(r"<style.*?</style>", " ", body, flags=re.S | re.I)
    # أبقِ href/alt لأن الروابط النصية تُقرأ
    body = re.sub(r"<[^>]+>", " ", body)
    parts.append(body)
    return norm(" ".join(parts))


def main():
    argv = sys.argv[1:]
    out_json = None
    if "--json" in argv:
        i = argv.index("--json")
        out_json = argv[i + 1]
        del argv[i : i + 2]
    only = {a for a in argv if not a.startswith("--")}

    tools = parse_report()
    if only:
        tools = {k: v for k, v in tools.items() if k in only}

    results = {}
    total_ph = 0
    total_ok = 0
    print(f"أدوات: {len(tools)}\n")
    for slug, data in tools.items():
        url = data["url"]
        try:
            html = fetch(url)
        except Exception as e:  # noqa: BLE001
            print(f"!! {slug}: فشل الجلب ({type(e).__name__})")
            results[slug] = {"error": str(e)}
            continue
        page = visible_text(html)
        hit, miss = [], []
        for phrase, demand in sorted(data["phrases"].items(), key=lambda x: -x[1]):
            (hit if norm(phrase) in page else miss).append((phrase, demand))
        n, k = len(hit), len(hit) + len(miss)
        total_ph += k
        total_ok += n
        pct = (100 * n / k) if k else 0
        results[slug] = {
            "url": url,
            "covered": n,
            "total": k,
            "pct": round(pct, 1),
            "missing": [{"phrase": p, "demand": d} for p, d in sorted(miss, key=lambda x: -x[1])],
        }
        flag = "OK " if not miss else ">> "
        print(f"{flag}{slug:28s} {n}/{k}  ({pct:5.1f}%)")
        for p, d in sorted(miss, key=lambda x: -x[1]):
            print(f"      [{d:2d}] ناقص: {p}")
        time.sleep(0.4)

    print("\n" + "=" * 60)
    print(f"الإجمالي: {total_ok}/{total_ph}  ({100*total_ok/total_ph:.1f}%)" if total_ph else "لا كلمات")
    if out_json:
        Path(out_json).write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"حُفظ: {out_json}")


if __name__ == "__main__":
    main()
