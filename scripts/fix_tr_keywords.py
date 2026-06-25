#!/usr/bin/env python3
"""Fix remaining English/reasoning keywords in blog-tr.ts - using strict JSON format."""
import re, json, urllib.request, time, sys
from pathlib import Path

FW_TOKEN="fw_3Th7yvjGU1VRMS2TGDxULL"
FW_API = "https://api.fireworks.ai/inference/v1/chat/completions"
# Use glm-5p2 or another model that follows instructions better
FW_MODEL = "accounts/fireworks/models/glm-5p2"

path = "/home/ops123/adwatak/src/lib/blog-tr.ts"
content = Path(path).read_text()
original = content

# Find keyword blocks with reasoning or English
articles = content.split('slug: "')
total = 0
fixes = []

for idx, art in enumerate(articles[1:], 1):
    kw_match = re.search(r'keywords:\s*\[(.*?)\]', art, re.DOTALL)
    if not kw_match:
        continue
    
    kw_block = kw_match.group(0)
    kw_text = kw_match.group(1)
    kws = re.findall(r'"([^"]+)"', kw_text)
    
    # Check if bad (reasoning or English)
    has_reasoning = any('We need' in kw or 'need to translate' in kw.lower() or 'I\\' in kw or 'I will' in kw.lower() for kw in kws)
    has_turkish = any('ı' in kw or 'ğ' in kw or 'ü' in kw or 'ş' in kw or 'ç' in kw or 'ö' in kw for kw in kws)
    
    if not has_reasoning and has_turkish:
        continue  # Already good
    
    total += 1
    slug_match = re.search(r'^"([^"]+)"', art)
    slug = slug_match.group(1) if slug_match else f"article_{idx}"
    
    print(f"[{total}/?] {slug}")
    
    # Use GLM with strict JSON output
    prompt = f"""Translate these English SEO keywords to Turkish. Return ONLY a JSON array of strings. No other text.

English: {json.dumps(kws[:12])}

Return format: ["turkish keyword 1", "turkish keyword 2", ...]"""

    payload = json.dumps({
        "model": FW_MODEL,
        "messages": [
            {"role": "system", "content": "You are a translator. Return ONLY the JSON array. No other text."},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.0,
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
        
        # Parse JSON array from response
        arr_match = re.search(r'\[.*?\]', text, re.DOTALL)
        if arr_match:
            new_kws = json.loads(arr_match.group(0))
            new_kws = [k.strip() for k in new_kws if k.strip()]
            
            new_block = "keywords: [\n" + "\n".join(f'      "{kw}",' for kw in new_kws) + "\n    ]"
            fixes.append((kw_block, new_block))
            print(f"  ✅ {new_kws[:3]}")
        else:
            print(f"  ❌ No JSON array found in: {text[:80]}")
    except Exception as e:
        print(f"  ⚠️ {e}")
    
    time.sleep(0.5)

# Apply fixes
if fixes:
    for old_block, new_block in fixes:
        content = content.replace(old_block, new_block, 1)
    
    Path(path).write_text(content)
    print(f"\n✅ {len(fixes)} keyword groups fixed → saved!")
else:
    print("\n✅ Nothing to fix!")
