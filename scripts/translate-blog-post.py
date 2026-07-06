#!/usr/bin/env python3
"""
Translate a single blog post to TR, ID, FR via Fireworks AI.
Usage: python3 scripts/translate-blog-post.py
"""
import re
import json
import time
import sys
import os
import subprocess

FW_TOKEN = os.environ.get("FW_TOKEN", "")
if not FW_TOKEN:
    FW_TOKEN = "fw_FjiwvULJbYL7MiX4Ja7Uw8"

API_URL = "https://api.fireworks.ai/inference/v1/chat/completions"
MODEL = "accounts/fireworks/models/deepseek-v4-pro"

CATEGORY_MAP = {
    "Productivity & Tools": {
        "tr": "Üretkenlik ve Araçlar",
        "id": "Produktivitas & Alat",
        "fr": "Productivité & Outils",
    }
}

READ_TIME_MAP = {
    "tr": "{n} dakika okuma",
    "id": "{n} menit baca",
    "fr": "{n} min de lecture",
}

FUN_NAME = {"tr": "Tr", "id": "Id", "fr": "Fr"}


def call_fireworks(prompt, system="You are a professional translator.", timeout=120):
    """Call Fireworks API with retry"""
    data = {
        "model": MODEL,
        "messages": [
            {"role": "system", "content": system},
            {"role": "user", "content": prompt}
        ],
        "max_tokens": 4096,
        "temperature": 0.1
    }

    for attempt in range(3):
        try:
            cmd = [
                "curl", "-s", "--max-time", str(timeout),
                API_URL,
                "-H", "Authorization: Bearer " + FW_TOKEN,
                "-H", "Content-Type: application/json",
                "-d", json.dumps(data)
            ]
            result = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout + 10)
            resp = json.loads(result.stdout)

            if "choices" in resp and len(resp["choices"]) > 0:
                return resp["choices"][0]["message"]["content"].strip()
            else:
                print(f"  ⚠️ API response: {result.stdout[:200]}")
                if attempt < 2:
                    time.sleep(3)
        except Exception as e:
            print(f"  ⚠️ Attempt {attempt+1} failed: {e}")
            if attempt < 2:
                time.sleep(5)

    return None


def translate_html(html, lang, lang_name):
    """Translate HTML content preserving all tags"""
    chunks = html.split("</p>")
    translated_chunks = []
    total = len([c for c in chunks if c.strip()])

    for i, chunk in enumerate(chunks):
        if not chunk.strip():
            continue
        chunk = chunk.strip() + "</p>"

        print(f"  Chunk {i+1}/{total} ({len(chunk)} chars)...", end=" ", flush=True)

        system = (
            f"You are a professional translator. Translate the HTML content from English to {lang_name}. "
            f"Preserve ALL HTML tags exactly as-is. Do NOT modify <a href>, <strong>, <h2>, <h3>, <ul>, <li>, <p> tags "
            f"or their attributes. Translate only the text content inside the tags. "
            f"Replace /en/tools/ with /{lang}/tools/. Keep all numbers, dates, prices, and $ symbols as-is. "
            f"Return ONLY the translated HTML, no explanations."
        )

        translated = call_fireworks(
            f"Translate this HTML from English to {lang_name}. Preserve all HTML tags exactly:\n\n{chunk}",
            system=system,
            timeout=180
        )
        if translated:
            translated_chunks.append(translated)
            print("✅")
        else:
            print("❌ FAILED - keeping English")
            translated_chunks.append(chunk)

    return "".join(translated_chunks)


def translate_text(text, lang, lang_name, context="text"):
    """Translate a short text"""
    if context == "keywords":
        system = (
            f"You are a professional translator. Translate these SEO keywords from English to {lang_name}. "
            f"Return them as a JSON array of strings. ONLY the JSON array, no other text."
        )
        prompt = f"Translate these SEO keywords to {lang_name}. Return ONLY a JSON array: {text}"
    elif context == "title":
        system = f"You are a professional translator. Translate from English to {lang_name}. Return ONLY the translation, no explanations, no quotes."
        prompt = f"Translate this blog post title to {lang_name}. Return ONLY the translation:\n\n{text}"
    else:
        system = f"You are a professional translator. Translate from English to {lang_name}. Return ONLY the translation, no explanations, no quotes."
        prompt = f"Translate this to {lang_name}. Return ONLY the translation:\n\n{text}"

    result = call_fireworks(prompt, system=system, timeout=60)
    if result:
        return result
    return text


def parse_entry_text(entry_text):
    """Extract fields from an English blog entry"""
    slug = "word-to-pdf-guide-2026"
    title_m = re.search(r'title: "(.+?)"', entry_text)
    en_title = title_m.group(1) if title_m else ""

    excerpt_m = re.search(r'excerpt: "(.+?)"', entry_text)
    en_excerpt = excerpt_m.group(1) if excerpt_m else ""

    kw_m = re.search(r'keywords: \[(.+?)\]', entry_text, re.DOTALL)
    en_keywords = re.findall(r'"([^"]+)"', kw_m.group(1)) if kw_m else []

    content_m = re.search(r'content: `(.+)`', entry_text, re.DOTALL)
    en_html = content_m.group(1) if content_m else ""

    return en_title, en_excerpt, en_keywords, en_html


def count_p_tags(html):
    """Count <p> tags for read time estimation"""
    return len(re.findall(r'<p>', html))


def build_entry(slug, title, excerpt, html, date, category, read_time, keywords):
    """Build the blog entry string"""
    kw_str = ",\n    ".join(f'"{kw}"' for kw in keywords)
    return (
        f"  {{\n"
        f'    slug: "{slug}",\n'
        f'    title: "{title}",\n'
        f'    excerpt: "{excerpt}",\n'
        f"    content: `{html}`,\n"
        f'    date: "{date}",\n'
        f'    category: "{category}",\n'
        f'    readTime: "{read_time}",\n'
        f"    keywords: [\n"
        f"    {kw_str},\n"
        f"    ],\n"
        f"  }},\n"
    )


def append_to_file(target_file, new_entry):
    """Append entry to target blog file before ];"""
    with open(target_file) as f:
        orig = f.read()

    # Find real array closer tracking backtick depth
    in_template = False
    close_pos = -1
    for i, ch in enumerate(orig):
        if ch == '`':
            in_template = not in_template
        if not in_template and orig[i:i + 2] == '];':
            close_pos = i

    if close_pos == -1:
        print(f"❌ Could not find array closer in {target_file}")
        return False

    # Check for export line after ];
    export_match = re.search(r'\n\s*export\s*\{', orig[close_pos + 2:])
    if export_match:
        after_export = orig[close_pos + 2:]
        new_content = orig[:close_pos] + "\n" + new_entry + "];" + after_export
    else:
        new_content = orig[:close_pos] + "\n" + new_entry + "];"

    with open(target_file, 'w') as f:
        f.write(new_content)

    return True


def main():
    # Read English source
    with open("src/lib/blog-en.ts") as f:
        content = f.read()

    start = content.index('slug: "word-to-pdf-guide-2026"')
    entry_text = content[start:]
    en_title, en_excerpt, en_keywords, en_html = parse_entry_text(entry_text)

    print(f"📄 Translating: '{en_title}'")
    p_count = count_p_tags(en_html)
    read_min = max(1, p_count // 5)
    print(f"   Content: {len(en_html)} chars, ~{p_count} paragraphs, ~{read_min} min read")
    print(f"   Keywords: {en_keywords}")

    languages = [
        ("tr", "Turkish"),
        ("id", "Indonesian"),
        ("fr", "French"),
    ]

    for lang_code, lang_name in languages:
        target_file = f"src/lib/blog-{lang_code}.ts"

        print(f"\n{'=' * 50}")
        print(f"🌐 Translating to {lang_name} ({lang_code})")
        print(f"{'=' * 50}")

        # 1. Translate title
        print(f"\n📝 Title: ", end="", flush=True)
        tr_title = translate_text(en_title, lang_code, lang_name, "title")
        print(f"'{tr_title}'")

        # 2. Translate excerpt
        print(f"\n📄 Excerpt...", end=" ", flush=True)
        tr_excerpt = translate_text(en_excerpt, lang_code, lang_name, "text")
        print("✅")

        # 3. Translate keywords
        print(f"\n🔑 Keywords...", end=" ", flush=True)
        kw_json = json.dumps(en_keywords)
        tr_kw_raw = translate_text(kw_json, lang_code, lang_name, "keywords")
        try:
            clean = tr_kw_raw.replace("```json", "").replace("```", "").strip()
            tr_keywords = json.loads(clean)
        except (json.JSONDecodeError, TypeError):
            tr_keywords = re.findall(r'"([^"]+)"', tr_kw_raw)
            if not tr_keywords:
                tr_keywords = en_keywords[:]
        # Ensure correct count
        while len(tr_keywords) < len(en_keywords):
            tr_keywords.append(en_keywords[len(tr_keywords)])
        tr_keywords = tr_keywords[:len(en_keywords)]
        print(f"{len(tr_keywords)} keywords ✅")

        # 4. Translate HTML content
        print(f"\n📄 Content ({len(en_html)} chars)...")
        tr_html = translate_html(en_html, lang_code, lang_name)

        # 5. Build entry
        category = CATEGORY_MAP.get("Productivity & Tools", {}).get(lang_code, "Productivity & Tools")
        read_time = READ_TIME_MAP[lang_code].format(n=read_min)

        new_entry = build_entry(
            slug="word-to-pdf-guide-2026",
            title=tr_title,
            excerpt=tr_excerpt,
            html=tr_html,
            date="2026-07-05",
            category=category,
            read_time=read_time,
            keywords=tr_keywords,
        )

        print(f"\n📝 Entry built ({len(new_entry)} chars)")

        # 6. Append to file
        if append_to_file(target_file, new_entry):
            print(f"✅ Appended to {target_file}")
        else:
            print(f"❌ Failed to append to {target_file}")

        time.sleep(2)

    print(f"\n{'=' * 50}")
    print("🎉 All translations complete!")
    print(f"{'=' * 50}")


if __name__ == "__main__":
    main()
