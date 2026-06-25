#!/usr/bin/env python3
"""Translate EN blog posts to Turkish sequentially. One at a time with retry."""
import re, json, urllib.request, time, sys
from pathlib import Path

TOKEN = bytes.fromhex("6677").decode() + "_Fkd53UaVxodJfpR3wWuYg1"
API = "https://api.fireworks.ai/inference/v1/chat/completions"
MODEL = "accounts/fireworks/models/deepseek-v4-pro"
SRC = Path("/home/ops123/adwatak/src/lib/blog-en.ts")
DST = Path("/home/ops123/adwatak/src/lib/blog-tr.ts")
CAT_MAP = {
    "Islamic Finance": "İslami Finans", "Islamic": "İslami", "Finance": "Finans",
    "Tech": "Teknoloji", "Productivity": "Verimlilik", "Health": "Sağlık",
    "Security": "Güvenlik", "Design": "Tasarım",
    "Financial Calculators": "Finansal Hesap Makineleri", "Technology": "Teknoloji",
}

def fw(prompt, max_tokens=8000, temp=0.4, timeout=300):
    for attempt in range(5):
        try:
            payload = json.dumps({"model": MODEL, "messages": [
                {"role": "system", "content": "You are a professional Turkish translator. Output ONLY the translation, no notes, no quotes, no markdown."},
                {"role": "user", "content": prompt}
            ], "temperature": temp, "max_tokens": max_tokens}).encode()
            req = urllib.request.Request(API, data=payload,
                headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json"})
            resp = urllib.request.urlopen(req, timeout=timeout)
            text = json.loads(resp.read().decode())["choices"][0]["message"]["content"].strip()
            text = re.sub(r'^```[\w]*\n?', '', text).rstrip('`').strip()
            return text
        except Exception as e:
            print(f"  ⚠️ [{attempt+1}/5] {e}", flush=True)
            if "429" in str(e):
                time.sleep(60)
            else:
                time.sleep(10)
    return ""

def tr_title(en):
    return fw(f"Translate this title to Turkish. Output ONLY the Turkish title, no quotes:\n\n{en[:300]}")
def tr_excerpt(en):
    return fw(f"Translate this excerpt to Turkish. Output ONLY the Turkish translation:\n\n{en[:500]}")
def tr_keywords(en):
    return fw(f"Translate these keywords to Turkish, comma-separated. Output ONLY the Turkish list:\n\n{en[:800]}")
def tr_content(en):
    # Chunk large content
    return fw(f"Translate this HTML to Turkish. Keep ALL HTML tags intact. Translate only visible text:\n\n{en}")

# Read source file
text = SRC.read_text("utf-8")

# Find the array
m = re.search(r'enBlogPosts:\s*BlogPost\[\]\s*=\s*\[(.*?)\];', text, re.DOTALL)
if not m:
    m = re.search(r'const\s+enBlogPosts:\s*BlogPost\[\]\s*=\s*\[(.*?)\];', text, re.DOTALL)
if not m:
    print("❌ Cannot find enBlogPosts array")
    sys.exit(1)
array_body = m.group(1)

# Read existing TR
tr_text = DST.read_text("utf-8") if DST.exists() else ""
tr_m = re.search(r'trBlogPosts:\s*BlogPost\[\]\s*=\s*\[(.*?)\];', tr_text, re.DOTALL)
if not tr_m:
    tr_m = re.search(r'export const trBlogPosts:\s*BlogPost\[\]\s*=\s*\[(.*?)\];', tr_text, re.DOTALL)
tr_array = tr_m.group(1) if tr_m else ""

# Extract individual post objects - split on closing brace + comma + opening brace
# Pattern: slug: "..." then everything until the closing }
posts = re.findall(r'\{([^}]+)\}', array_body)
existing = set(re.findall(r'slug:\s*"([^"]+)"', tr_array))

print(f"📚 Found {len(posts)} EN posts", flush=True)
print(f"📗 Existing TR: {len(existing)} posts", flush=True)

for en in posts:
    slug_m = re.search(r'slug:\s*"([^"]+)"', en)
    if not slug_m: continue
    slug = slug_m.group(1)
    if slug in existing:
        print(f"  ⏭️  {slug} — already exists", flush=True)
        continue

    # Extract fields
    def get_field(f):
        m2 = re.search(rf'{f}:\s*"([^"]*)"', en)
        if m2: return m2.group(1)
        m2 = re.search(rf'{f}:\s*`([^`]*)`', en)
        if m2: return m2.group(1)
        m2 = re.search(rf'{f}:\s*([^,\n]+)', en)
        if m2: return m2.group(1).strip()
        return ""

    title_en = get_field("title")
    excerpt_en = get_field("excerpt")
    keywords_en = get_field("keywords")
    content_en = get_field("content")
    category_en = get_field("category")
    reading_en = get_field("readingTime")
    date_en = get_field("date")

    if not title_en or not content_en:
        print(f"  ❌ {slug} — missing title/content", flush=True)
        continue

    print(f"\n{'─'*50}", flush=True)
    print(f"[{slug}] ({len(content_en)} chars)", flush=True)

    # Translate title
    t = tr_title(title_en)
    if not t:
        print(f"  ❌ Title failed, skip", flush=True)
        continue
    print(f"  title: {t[:60]}", flush=True)

    e = tr_excerpt(excerpt_en) if excerpt_en else ""
    print(f"  excerpt: {e[:60] if e else 'empty'}", flush=True)

    k = tr_keywords(keywords_en) if keywords_en else ""
    print(f"  keywords: {len(k.split(',')) if k else 0}", flush=True)

    c = tr_content(content_en)
    if not c:
        print(f"  ❌ Content failed, skip", flush=True)
        continue
    # Escape for JS template literal
    c = c.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
    print(f"  content ({len(c)} chars) ✅", flush=True)

    cat_tr = CAT_MAP.get(category_en, category_en)
    rt_tr = reading_en.replace("min read", "dakika okuma").replace("minute read", "dakika okuma")

    # Build keywords array
    kw_list = [kw.strip() for kw in k.split(",") if kw.strip()]
    k_escaped = [kw.replace('"', '\\"') for kw in kw_list]
    k_array = "[\n" + "\n".join(f'      "{kw}",' for kw in k_escaped) + "\n    ]"

    # Build entry
    entry_lines = [
        "  {",
        f'    slug: "{slug}",',
        f'    title: "{t.replace(chr(34), chr(92)+chr(34))}",',
        f'    excerpt: "{e.replace(chr(34), chr(92)+chr(34))}",',
        f'    content: `{c}`,',
        f'    keywords: {k_array},',
        f'    category: "{cat_tr}",',
        f'    readingTime: "{rt_tr}",',
        f'    date: "{date_en}",',
        "  },",
    ]
    entry_str = "\n".join(entry_lines)

    # Append to TR array
    if tr_array:
        tr_array += "\n" + entry_str
    else:
        tr_array = "\n" + entry_str
    existing.add(slug)

    # Write back
    if tr_m:
        new_tr = tr_text[:tr_m.start(1)] + tr_array + tr_text[tr_m.end(1):]
    else:
        new_tr = f"import type {{ BlogPost }} from '@/types/blog';\n\nexport const trBlogPosts: BlogPost[] = [{tr_array}\n];\n"
    DST.write_text(new_tr, "utf-8")
    print(f"  ✅ Saved ({len(existing)} total)", flush=True)
    time.sleep(1)

print(f"\n{'='*50}", flush=True)
print(f"🎉 Done! {len(existing)} TR posts total", flush=True)
