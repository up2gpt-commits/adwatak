#!/usr/bin/env python3
"""Extract each blog article body into its own file, for FAQ writing + verification.

Article objects look like:
    {
      slug: "x",
      ...
      content: `
        ...html...
      `,
      date: ...
    },

The previous attempt used rfind() for the closing backtick, which jumped to the LAST
backtick in the whole file and produced spans covering several articles. The fix: find the
NEXT `slug: "` first, then take the LAST backtick before it. Every extraction is validated:
the body must not contain `slug: "` and must be shorter than the widest plausible article.
"""
import json
import os
import re
import sys

REPO = "/home/ops123/adwatak"
FILES = {
    "ar": "src/lib/blog.ts",
    "en": "src/lib/blog-en.ts",
    "tr": "src/lib/blog-tr.ts",
    "id": "src/lib/blog-id.ts",
    "fr": "src/lib/blog-fr.ts",
}
OUT = "/tmp/art"
MAX_BODY = 60000  # widest real article is ~40k; anything bigger means the span leaked

os.makedirs(OUT, exist_ok=True)
# Extract EVERY article, not only the ones missing an FAQ block: the defect scan flags some
# articles that already carry an FAQ (thin body, no <h2>, no internal link) and those need
# appendices too.
wanted = json.load(open("/tmp/faq_live.json"))
missing = {}
for loc, slug, status, err, faq, bc in wanted:
    if status == "OK":
        missing.setdefault(loc, []).append(slug)

summary = {}
for loc, rel in FILES.items():
    path = os.path.join(REPO, rel)
    txt = open(path, encoding="utf-8").read()
    slug_marks = [(m.start(), m.group(1)) for m in re.finditer(r'slug:\s*"([^"]+)"', txt)]
    index = {s: i for i, (_pos, s) in enumerate(slug_marks)}
    wrote, bad = 0, []
    for slug in missing.get(loc, []):
        if slug not in index:
            bad.append((slug, "slug not found in file"))
            continue
        i = index[slug]
        start = slug_marks[i][0]
        end = slug_marks[i + 1][0] if i + 1 < len(slug_marks) else len(txt)
        block = txt[start:end]
        m = re.search(r"content:\s*`", block)
        if m:
            cstart = start + m.end()
            span = txt[cstart:end]
            # last backtick not escaped by a preceding backslash
            bt = [mm.start() for mm in re.finditer(r"(?<!\\)`", span)]
            if not bt:
                bad.append((slug, "no closing backtick"))
                continue
            body = span[: bt[-1]]
        else:
            # older articles store the body as a double-quoted single-line string with
            # escaped quotes around HTML attributes
            m2 = re.search(r'content:\s*"', block)
            if not m2:
                bad.append((slug, "no content field"))
                continue
            cstart = start + m2.end()
            span = txt[cstart:end]
            close = re.search(r'(?<!\\)"\s*,\s*\n', span)
            if not close:
                bad.append((slug, "no closing quote for content"))
                continue
            body = span[: close.start()].replace('\\"', '"').replace("\\'", "'")
        if 'slug: "' in body:
            bad.append((slug, "span leaked into the next article"))
            continue
        if len(body) > MAX_BODY:
            bad.append((slug, f"body too long ({len(body)})"))
            continue
        open(os.path.join(OUT, f"{loc}__{slug}.txt"), "w", encoding="utf-8").write(body)
        wrote += 1
    summary[loc] = {"missing": len(missing.get(loc, [])), "written": wrote, "bad": bad}

print(json.dumps(summary, ensure_ascii=False, indent=1))
