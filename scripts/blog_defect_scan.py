#!/usr/bin/env python3
"""Defect scan across every blog article (all five locale files).

Checks the things that make a page actively harmful rather than merely thin:
  * content present, non-trivial, and not a bare heading
  * readTime not empty
  * keywords not malformed (stringified arrays, escaped quotes)
  * date present / parseable
  * at least one internal link to a tool or another article
  * heading structure sane (has <h2>, no duplicate titles inside one file)
"""
import json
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


def articles(path):
    txt = open(path, encoding="utf-8").read()
    marks = [(m.start(), m.group(1)) for m in re.finditer(r'slug:\s*"([^"]+)"', txt)]
    out = []
    for i, (pos, slug) in enumerate(marks):
        end = marks[i + 1][0] if i + 1 < len(marks) else len(txt)
        block = txt[pos:end]
        m = re.search(r"content:\s*`", block)
        if m:
            span = txt[pos + m.end(): end]
            bt = [mm.start() for mm in re.finditer(r"(?<!\\)`", span)]
            body = span[: bt[-1]] if bt else ""
        else:
            m2 = re.search(r'content:\s*"', block)
            body = ""
            if m2:
                span = txt[pos + m2.end(): end]
                close = re.search(r'(?<!\\)"\s*,\s*\n', span)
                if close:
                    body = span[: close.start()].replace('\\"', '"')
        out.append({"lang": os.path.basename(path), "slug": slug, "block": block, "body": body})
    return out


def field(block, name):
    m = re.search(rf'{name}:\s*"((?:[^"\\]|\\.)*)"', block)
    return m.group(1) if m else None


def words(html):
    return len(re.sub(r"<[^>]*>", " ", html).split())


report = []
for loc, rel in FILES.items():
    for a in articles(os.path.join(REPO, rel)):
        b, body = a["block"], a["body"]
        f = []
        if not body.strip():
            f.append("EMPTY_CONTENT")
        elif words(body) < 20:
            f.append(f"STUB_CONTENT({words(body)}w)")
        elif words(body) < 400:
            f.append(f"THIN({words(body)}w)")
        if not re.search(r"<h2", body):
            f.append("NO_H2")
        rt = field(b, "readTime")
        if not rt or not rt.strip():
            f.append("EMPTY_READTIME")
        kw = field(b, "keywords")
        if kw and ("\\\"" in kw or '"' in kw):
            f.append("MALFORMED_KEYWORDS")
        d = field(b, "date")
        if not d or not re.match(r"^\d{4}-\d{2}-\d{2}$", d):
            f.append("BAD_DATE")
        if not re.search(r'href="(?:https://adwatak\.cloud)?/(?:[a-z]{2}/)?(tools|blog)/', body):
            f.append("NO_INTERNAL_LINK")
        if f:
            report.append({"lang": loc, "slug": a["slug"], "flags": f})

# duplicate titles within a locale
dupes = []
for loc, rel in FILES.items():
    txt = open(os.path.join(REPO, rel), encoding="utf-8").read()
    titles = [m.group(1) for m in re.finditer(r'title:\s*"((?:[^"\\]|\\.)*)"', txt)]
    for t in set(titles):
        if titles.count(t) > 1:
            dupes.append({"lang": loc, "title": t[:70], "count": titles.count(t)})

print(f"flagged articles: {len(report)} / 218")
for r in report:
    print(f"  {r['lang']:3} {r['slug'][:52]:54} {','.join(r['flags'])}")
print(f"\nduplicate titles: {len(dupes)}")
for d in dupes:
    print(f"  {d['lang']} x{d['count']} {d['title']}")
json.dump({"articles": report, "dupes": dupes}, open("/tmp/blog_defects.json", "w"), ensure_ascii=False, indent=1)
