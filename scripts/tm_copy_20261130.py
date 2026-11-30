# -*- coding: utf-8 -*-
"""2026-11-30 today-matches expansion: 111 -> 112 competitions.

Adds `fifa.wworldq.uefa` (UEFA Women's World Cup qualifiers) to leagues.ts — that
part is already applied by hand — and refreshes the coverage copy + the league-count
claim in Client.tsx and tool-seo/daily.ts.

Assertion-counted: writes NOTHING if any anchor's occurrence count is wrong.
"""
import hashlib
import sys

ROOT = '/home/ops123/adwatak'
CLIENT = ROOT + '/src/app/en/tools/today-matches/Client.tsx'
DAILY = ROOT + '/src/app/lib/tool-seo/daily.ts'

failures = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f'{label}: expected {expect} of {old[:60]!r}, found {n}')
        return text
    return text.replace(old, new)


t = open(CLIENT, encoding='utf-8').read()

# 1) league count 111 -> 112 (5 locales x 2 slots)
t = rep(t, '111', '112', 10, 'Client.tsx 111->112')

# 2) women's competition count eighteen -> nineteen (ar + en, 2 slots each)
t = rep(t, 'ثماني عشرة بطولة نسائية', 'تسع عشرة بطولة نسائية', 2, 'AR women count')
t = rep(t, 'eighteen women', 'nineteen women', 2, 'EN women count')

# 3) enumeration insert — one shared anchor per active locale (asserts 2: both slots)
t = rep(t, 'وكأس الكونكاكاف للسيدات.',
        'وكأس الكونكاكاف للسيدات، وتصفيات كأس العالم للسيدات — أوروبا.',
        2, 'AR enumeration insert')
t = rep(t, 'and the CONCACAF W Championship.',
        'and the CONCACAF W Championship, plus the UEFA Women\'s World Cup qualifiers.',
        2, 'EN enumeration insert')

# ---------------------------------------------------------------- daily.ts
d = open(DAILY, encoding='utf-8').read()
d = rep(d, '111', '112', 5, 'daily.ts 111->112')

# ---------------------------------------------------------------- post-checks
checks = [
    ('Client.tsx has 112', t.count('112') == 10),
    ('Client.tsx has no 111', t.count('111') == 0),
    ('AR new phrase x2', t.count('وتصفيات كأس العالم للسيدات — أوروبا.') == 2),
    ('EN new phrase x2', t.count('plus the UEFA Women\'s World Cup qualifiers.') == 2),
    ('AR women 19 x2', t.count('تسع عشرة بطولة نسائية') == 2),
    ('EN women 19 x2', t.count('nineteen women') == 2),
    ('daily.ts 112 x5', d.count('112') == 5),
]
for label, ok in checks:
    if not ok:
        failures.append('post-check failed: ' + label)

if failures:
    print('FAILURES — nothing written:')
    for f in failures:
        print('  -', f)
    sys.exit(1)

open(CLIENT, 'w', encoding='utf-8').write(t)
open(DAILY, 'w', encoding='utf-8').write(d)

print('ALL ASSERTIONS PASSED — files written')
print('Client.tsx md5', hashlib.md5(t.encode()).hexdigest())
for label, ok in checks:
    print(f'  {"PASS" if ok else "FAIL"}  {label}')
