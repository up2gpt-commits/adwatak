#!/usr/bin/env python3
"""Translate English keywords to Turkish (SEO-optimized) in blog-tr.ts"""
import re, json, urllib.request, time, sys
from pathlib import Path

FW_TOKEN = "fw_3Th7yvjGU1VRMS2TGDxULL"
FW_API = "https://api.fireworks.ai/inference/v1/chat/completions"
FW_MODEL = "accounts/fireworks/models/deepseek-v4-pro"

def translate_keywords(kws_str, attempt=1):
    """Translate and optimize keywords for Turkish SEO."""
    prompt = f"""[ROLE] Turkish SEO keyword translator. Output ONLY the translated keywords — one per line. NO explanations, NO introductions, NO notes, NO numbering, NO English.

TASK: Translate each English keyword below to a natural Turkish search phrase. Make it sound like what a real Turkish user would type in Google.

RULES:
- Output ONLY the Turkish keywords, one per line
- NO English words at all
- NO "Here are" / "The translations" / "Turkish keywords:" etc.
- NO asterisks, numbering, or bullet points
- Each line = one keyword only

English keywords to translate:
{kws_str}

Turkish keywords (one per line):"""
    
    payload = json.dumps({
        "model": FW_MODEL,
        "messages": [
            {"role": "system", "content": "You are a Turkish SEO keyword translator. You ONLY output the translated keywords, one per line. No explanations, no extra text."},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.1,
        "max_tokens": 600
    }).encode()
    
    req = urllib.request.Request(
        FW_API, data=payload,
        headers={"Authorization": f"Bearer {FW_TOKEN}",
                 "Content-Type": "application/json"}
    )
    try:
        resp = urllib.request.urlopen(req, timeout=60)
        result = json.loads(resp.read().decode())
        text = result["choices"][0]["message"]["content"].strip()
        # Parse: each line is one keyword
        keywords = [k.strip().strip('"').strip("'") for k in text.split('\n') if k.strip() and not k.strip().startswith('Turkish') and not k.strip().startswith('Here') and not k.strip().startswith('Translation')]
        return keywords
    except Exception as e:
        print(f"  ⚠️ attempt {attempt}: {e}", file=sys.stderr)
        if attempt < 3:
            time.sleep(3)
            return translate_keywords(kws_str, attempt + 1)
        return None

# Read file
path = "/home/ops123/adwatak/src/lib/blog-tr.ts"
content = Path(path).read_text()
original = content

# Process each keyword block
articles = content.split('slug: "')
header = articles[0]
rest = 'slug: "'.join(articles[1:])

total = 0
success = 0
fail = 0

for idx, art in enumerate(articles[1:], 1):
    kw_match = re.search(r'keywords:\s*\[(.*?)\]', art, re.DOTALL)
    if not kw_match:
        continue
    
    kw_text = kw_match.group(1)
    kws = re.findall(r'"([^"]+)"', kw_text)
    
    # Skip if already Turkish
    has_turkish = any('ı' in kw or 'ğ' in kw or 'ü' in kw or 'ş' in kw or 'ç' in kw or 'ö' in kw for kw in kws)
    if has_turkish:
        continue
    
    total += 1
    slug_match = re.search(r'^([^"]+)', art)
    slug = slug_match.group(1).strip('",') if slug_match else f"article_{idx}"
    kws_str = ", ".join(kws)
    
    print(f"\n[{total}/18] {slug}")
    print(f"  EN: {kws_str[:80]}...")
    
    result = translate_keywords(kws_str)
    if result:
        # Build new keywords array
        new_kw_str = "\n".join(f'      "{kw}",' for kw in result)
        # Store for replacement
        old_block = kw_match.group(0)  # full keywords: [...] block
        new_block = f"keywords: [\n{new_kw_str}\n    ]"
        
        articles[idx] = articles[idx].replace(old_block, new_block, 1)
        print(f"  ✅ TR: {result[:3]}...")
        success += 1
    else:
        print(f"  ❌ FAILED")
        fail += 1
    
    if total % 10 == 0:
        print(f"\n📦 Checkpoint: {total}/18 translated\n")

# Rebuild content
new_content = header + 'slug: "'.join(articles[1:])

if success > 0:
    Path(path).write_text(new_content)
    print(f"\n{'='*50}")
    print(f"✅ {success}/{total} keyword groups translated → saved to {path}")
    if fail:
        print(f"❌ {fail} failed")
else:
    print("\n❌ Nothing to save")
