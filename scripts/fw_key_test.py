#!/usr/bin/env python3
"""Smoke-test the Fireworks key + model that the existing translate scripts use.

Reads the key from scripts/translate_blog.py so nothing new has to be configured, and
never prints the key itself. Confirms a real completion comes back (a /v1/models listing
proves nothing — the plan can list a model that then 400s).
"""
import json
import re
import urllib.request

src = open("scripts/translate_blog.py", encoding="utf-8").read()
m = re.search(r'FIREWORKS_KEY\s*=\s*"([^"]+)"', src)
key = m.group(1)
print("key present:", bool(key), "len:", len(key), "prefix:", key[:6])

req = urllib.request.Request(
    "https://api.fireworks.ai/inference/v1/chat/completions",
    data=json.dumps({
        "model": "accounts/fireworks/models/deepseek-v4-pro",
        "messages": [{"role": "user", "content": "Reply with exactly: OK"}],
        "max_tokens": 2048,
    }).encode(),
    headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
)
try:
    with urllib.request.urlopen(req, timeout=120) as r:
        d = json.load(r)
    print("status: 200")
    print("content:", repr(d["choices"][0]["message"]["content"][:200]))
    print("finish_reason:", d["choices"][0].get("finish_reason"))
except urllib.error.HTTPError as e:
    print("HTTP", e.code, e.read()[:400].decode(errors="replace"))
