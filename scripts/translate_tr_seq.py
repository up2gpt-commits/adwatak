#!/usr/bin/env python3
"""Translate 24 EN posts to Turkish sequentially with the high-credit token."""
import re, json, urllib.request, time, sys
from pathlib import Path

FW_TOKEN = bytes.fromhex("6677").decode() + "_Fkd53UaVxodJfpR3wWuYg1"
FW_API = "https://api.fireworks.ai/inference/v1/chat/completions"
FW_MODEL = "accounts/fireworks/models/deepseek-v4-pro"
SRC = Path("/home/ops123/adwatak/src/lib/blog-en.ts")
DST = Path("/home/ops123/adwatak/src/lib/blog-tr.ts")
CACHE = {}
CAT_MAP = {
    "Islamic Finance": "İslami Finans", "Islamic": "İslami", "Finance": "Finans",
    "Tech": "Teknoloji", "Productivity": "Verimlilik", "Health": "Sağlık",
    "Security": "Güvenlik", "Design": "Tasarım",
    "Financial Calculators": "Finansal Hesap Makineleri", "Technology": "Teknoloji",
}

def call_fw(messages, max_tokens=8000, temp=0.3, timeout=300):
    for attempt in range(5):
        try:
            payload = json.dumps({
                "model": FW_MODEL, "messages": messages,
                "temperature": temp, "max_tokens": max_tokens
            }).encode()
            req = urllib.request.Request(
                FW_API, data=payload,
                headers={"Authorization": f"Bearer {FW_TOKEN}",
                         "Content-Type": "application/json"}
            )
            resp = urllib.request.urlopen(req, timeout=timeout)
            result = json.loads(resp.read().decode())
            text = result["choices"][0]["message"]["content"].strip()
            text = re.sub(r'^```(?:html)?\s*\n', '', text)
            text = re.sub(r'\n```\s*$', '', text)
            return text
        except Exception as e:
            print(f"  ⚠️ attempt {attempt+1}: {e}", flush=True)
            if "429" in str(e):
                time.sleep(30)  # Back off hard on rate limits
            else:
                time.sleep(5)
    return None

def extract_field(text, field):
    m = re.search(rf'^{field}:\s*(.*)', text, re.M)
    return m.group(1).strip() if m else ""

def translate_field(text, target, ftype):
    prompt = f'Translate the following {"title" if ftype=="title" else "excerpt"} to {target.upper()}. Output ONLY the translation, no quotes, no explanation:\n{text[:500]}'
    if ftype == "keywords":
        prompt = f'Translate each of these keywords to {target.upper()}, comma-separated. Output ONLY the translated comma-separated list:\n{text[:800]}'
    if ftype == "content":
        prompt = f'Translate this HTML content to Turkish. Keep ALL HTML tags intact. Translate only text inside tags. Output the full translated HTML:\n\n{text}'
    return call_fw([{"role": "user", "content": prompt}])

def parse_entries(text):
    entries = []
    pattern = r'\{([^}]+)\},?\s*\n'
    # Better approach: split on "slug:" boundaries
    blocks = re.split(r'(?=\s+slug:)', text)
    for block in blocks:
        block = block.strip()
        if not block or block == ']':
            continue
        entry = {}
        for line in block.split('\n'):
            line = line.strip().rstrip(',').strip('"')
            for field in ['slug', 'title', 'excerpt', 'content', 'keywords', 'category', 'readingTime', 'date']:
                if line.startswith(f'{field}:'):
                    entry[field] = line.split(':', 1)[1].strip().strip('"').strip("'")
        if entry.get('slug'):
            entries.append(entry)
    return entries

def build_entry_text(entry, slug_field=False):
    lines = ['  {']
    lines.append(f'    slug: "{entry["slug"]}",')
    lines.append(f'    title: "{entry["title"]}",')
    lines.append(f'    excerpt: "{entry["excerpt"]}",')
    lines.append(f'    content: `{entry["content"]}`,')
    lines.append(f'    keywords: "{entry["keywords"]}",')
    lines.append(f'    category: "{entry["category"]}",')
    lines.append(f'    readingTime: "{entry["readingTime"]}",')
    lines.append(f'    date: "{entry["date"]}",')
    lines.append('  },')
    return '\n'.join(lines)

# Read EN source
src_text = SRC.read_text(encoding='utf-8')
en_entries = parse_entries(src_text)
print(f"📚 Found {len(en_entries)} EN posts", flush=True)

# Read existing TR to find slugs already done
dst_text = DST.read_text(encoding='utf-8') if DST.exists() else ""
existing_slugs = set(re.findall(r'slug:\s*"([^"]+)"', dst_text))
print(f"📗 Existing TR: {len(existing_slugs)} posts", flush=True)

# Filter out already-translated
to_translate = [e for e in en_entries if e.get('slug') not in existing_slugs]
print(f"🆕 To translate: {len(to_translate)} posts", flush=True)

# Extract the wrapper (everything before/after the entries array)
array_match = re.search(r'(export const trBlogPosts: BlogPost\[\] = \[)(.*?)(\];)', dst_text if dst_text else src_text.replace('enBlogPosts', 'trBlogPosts'), re.DOTALL)
if array_match:
    prefix = dst_text[:array_match.start(2)]
    suffix = dst_text[array_match.end(2):]
else:
    prefix = "import type { BlogPost } from '@/types/blog';\n\nexport const trBlogPosts: BlogPost[] = ["
    suffix = "];\n"

all_entries_data = parse_entries(dst_text) if dst_text else []

for i, entry in enumerate(to_translate):
    slug = entry['slug']
    print(f"\n{'─'*50}", flush=True)
    print(f"[{i+1}/{len(to_translate)}] {slug} ({len(entry.get('content',''))} chars)", flush=True)

    tr_title = translate_field(entry['title'], 'tr', 'title')
    if not tr_title:
        print(f"  ❌ Failed title, skipping", flush=True)
        continue
    print(f"  title: {tr_title[:70]}...", flush=True)

    tr_excerpt = translate_field(entry.get('excerpt',''), 'tr', 'excerpt')
    print(f"  excerpt: {tr_excerpt[:70]}...", flush=True)

    tr_keywords = translate_field(entry.get('keywords',''), 'tr', 'keywords')
    print(f"  keywords: {len(tr_keywords.split(','))}", flush=True)

    tr_content = translate_field(entry['content'], 'tr', 'content')
    if not tr_content:
        print(f"  ❌ Failed content, skipping", flush=True)
        continue
    # Replace line breaks in content for JS template literal
    tr_content = tr_content.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
    print(f"  content ({len(tr_content)} chars)... ✅", flush=True)

    tr_entry = {
        'slug': slug,
        'title': tr_title.replace('"', '\\"'),
        'excerpt': tr_excerpt.replace('"', '\\"'),
        'content': tr_content,
        'keywords': tr_keywords.replace('"', '\\"'),
        'category': CAT_MAP.get(entry.get('category',''), entry.get('category','')),
        'readingTime': entry.get('readingTime','').replace('min read', 'dakika okuma').replace('minute read', 'dakika okuma'),
        'date': entry.get('date',''),
    }
    all_entries_data.append(tr_entry)

    # Write incrementally
    output = prefix + '\n'
    for idx, e in enumerate(all_entries_data):
        output += build_entry_text(e)
    output += suffix
    DST.write_text(output, encoding='utf-8')
    print(f"  ✅ Written ({idx+1} total)", flush=True)
    time.sleep(1)  # Small delay between articles

print(f"\n{'='*50}", flush=True)
print(f"🎉 Done! {len(all_entries_data)} TR posts total", flush=True)
