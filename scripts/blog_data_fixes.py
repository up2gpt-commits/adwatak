#!/usr/bin/env python3
"""Repair blog data defects found by scripts/blog_defect_scan.py.

  * readTime: ""                    -> a real estimate from the article's final length
                                       (body + generated appendix, if one exists)
  * date: "todayEnStr()"            -> date: todayTrStr(),  (a quoted helper call used to
                                       render as the literal text "todayEnStr()")
  * keywords: [ "[\"x\"]" ]         -> keywords: [ "x" ]    (a stringified array)

Every edit is located on the ORIGINAL text and the file is rebuilt in one pass, so a
replacement that changes a line's length can never shift the offsets of later edits.
"""
import json
import math
import os
import re

REPO = "/home/ops123/adwatak"
FILES = {
    "ar": "src/lib/blog.ts",
    "en": "src/lib/blog-en.ts",
    "tr": "src/lib/blog-tr.ts",
    "id": "src/lib/blog-id.ts",
    "fr": "src/lib/blog-fr.ts",
}
LABEL = {
    "ar": lambda n: f"{n} دقيقة" if n >= 11 else f"{n} دقائق",
    "en": lambda n: f"{n} min read",
    "tr": lambda n: f"{n} dakika okuma",
    "id": lambda n: f"{n} menit baca",
    "fr": lambda n: f"{n} min de lecture",
}
APPX = "/tmp/appx"


def article_blocks(txt):
    """Yield (slug, start, end) for real article objects only.

    A candidate is rejected unless a `content:` field follows it, which keeps routing
    tables, type declarations and stray mentions out of the picture.
    """
    marks = [(m.start(), m.group(1)) for m in re.finditer(r'slug:\s*"([^"]+)"', txt)]
    out = []
    for i, (pos, slug) in enumerate(marks):
        end = marks[i + 1][0] if i + 1 < len(marks) else len(txt)
        if re.search(r"\n\s*(content|title)\s*:", txt[pos:end]):
            out.append((slug, pos, end))
    return out


def body_html(txt, pos, end):
    """Return the article body, template-literal or double-quoted form."""
    block = txt[pos:end]
    m = re.search(r"content:\s*`", block)
    if m:
        cstart = pos + m.end()
        span = txt[cstart:end]
        bt = [mm.start() for mm in re.finditer(r"(?<!\\)`", span)]
        return span[: bt[-1]] if bt else ""
    m2 = re.search(r'content:\s*"', block)
    if m2:
        cstart = pos + m2.end()
        span = txt[cstart:end]
        c = re.search(r'(?<!\\)"\s*,\s*\n', span)
        return span[: c.start()].replace('\\"', '"') if c else ""
    return ""


def appendix_for(loc, slug):
    p = os.path.join(APPX, f"{loc}__{slug}.html")
    return open(p, encoding="utf-8").read() if os.path.exists(p) else ""


def words(html):
    return len(re.sub(r"<[^>]*>", " ", html).split())


report = []
for loc, rel in FILES.items():
    path = os.path.join(REPO, rel)
    txt = open(path, encoding="utf-8").read()
    edits = []

    for slug, pos, end in article_blocks(txt):
        block = txt[pos:end]

        m = re.search(r'readTime:\s*""', block)
        if m:
            body = body_html(txt, pos, end) + appendix_for(loc, slug)
            n = max(5, int(math.ceil(words(body) / 180.0)))
            value = LABEL[loc](n)
            edits.append((pos + m.start(), pos + m.end(),
                          f'readTime: "{value}"', f"{slug}: readTime -> {value} ({words(body)}w)"))

        for mm in re.finditer(r'date:\s*"todayEnStr\(\)"', block):
            helper = f"today{loc[0].upper()}{loc[1:]}Str()"
            edits.append((pos + mm.start(), pos + mm.end(), f"date: {helper},",
                          f"{slug}: literal todayEnStr() -> {helper}"))

        for mm in re.finditer(r'^(\s*)"\[\\"(.+?)\\"\]",$', block, flags=re.M):
            edits.append((pos + mm.start(), pos + mm.end(), f'{mm.group(1)}"{mm.group(2)}",',
                          f"{slug}: stringified keyword array -> flat entry"))

    if edits:
        edits.sort(key=lambda e: e[0])
        out, cursor = [], 0
        for start, stop, repl, note in edits:
            assert start >= cursor, f"overlapping edits in {rel}"
            out.append(txt[cursor:start])
            out.append(repl)
            cursor = stop
        out.append(txt[cursor:])
        open(path, "w", encoding="utf-8").write("".join(out))
    report.append({"file": rel, "edits": [e[3] for e in edits]})

for r in report:
    print(f"\n== {r['file']}  ({len(r['edits'])} edits)")
    for e in r["edits"]:
        print("   ", e)
json.dump(report, open("/tmp/data_fix_report.json", "w"), ensure_ascii=False, indent=1)
print("\nsaved /tmp/data_fix_report.json")
