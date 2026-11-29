# -*- coding: utf-8 -*-
"""Per-locale copy assertion for the 2026-11-29 today-matches expansion."""
import html
import sys
import urllib.request

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3281'
PAGES = {'ar': BASE + '/tools/today-matches', 'en': BASE + '/en/tools/today-matches'}
NEEDLES = {
    'ar': ['111', '\u062b\u0645\u0627\u0646\u064a \u0639\u0634\u0631\u0629 \u0628\u0637\u0648\u0644\u0629 \u0646\u0633\u0627\u0626\u064a\u0629',
           '\u0643\u0623\u0633 \u0627\u0644\u0643\u0648\u0646\u0643\u0627\u0643\u0627\u0641 \u0644\u0644\u0633\u064a\u062f\u0627\u062a'],
    'en': ['111', "eighteen women's competitions",
           "Women's World Cup qualifying play-offs", 'CONCACAF W Championship'],
}
EXPECT = 2
bad = 0
for loc, url in PAGES.items():
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 verify'})
    body = urllib.request.urlopen(req, timeout=90).read().decode('utf-8', 'replace')
    body = html.unescape(body)
    for nd in NEEDLES[loc]:
        n = body.count(nd)
        ok = 'PASS' if n >= EXPECT else 'FAIL'
        if n < EXPECT:
            bad += 1
        print(f'{loc} {ok} {nd!r} x{n}')
print('RESULT:', 'PASS' if bad == 0 else f'FAIL ({bad})')
sys.exit(1 if bad else 0)
