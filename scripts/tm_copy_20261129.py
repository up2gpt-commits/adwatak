# -*- coding: utf-8 -*-
"""2026-11-29 today-matches expansion: 107 -> 111 competitions.

Adds fifa.friendly.w, fifa.wwcq.ply, concacaf.womens.championship and
nor.1.promotion.relegation, refreshes the coverage copy (ar+en slots) and the
league-count claim, with assertion-counted replacements. Writes nothing if any
assertion fails.
"""
import hashlib
import sys

ROOT = '/home/ops123/adwatak'
CLIENT = ROOT + '/src/app/en/tools/today-matches/Client.tsx'
LEAGUES = ROOT + '/src/app/lib/today-matches/leagues.ts'
DAILY = ROOT + '/src/app/lib/tool-seo/daily.ts'

failures = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f'{label}: expected {expect} of {old[:50]!r}, found {n}')
        return text
    return text.replace(old, new)


# ---------------------------------------------------------------- leagues.ts
NEW_ENTRIES = '''  {
    slug: "fifa.friendly.w",
    name: {
      ar: "\u0627\u0644\u0645\u0628\u0627\u0631\u064a\u0627\u062a \u0627\u0644\u062f\u0648\u0644\u064a\u0629 \u0627\u0644\u0648\u062f\u064a\u0629 \u0644\u0644\u0633\u064a\u062f\u0627\u062a",
      en: "Women's International Friendlies",
      tr: "Kad\u0131nlar Uluslararas\u0131 Haz\u0131rl\u0131k Ma\u00e7lar\u0131",
      id: "Laga Uji Coba Internasional Wanita",
      fr: "Matchs amicaux internationaux f\u00e9minins",
    },
  },
  {
    slug: "fifa.wwcq.ply",
    name: {
      ar: "\u062a\u0635\u0641\u064a\u0627\u062a \u0643\u0623\u0633 \u0627\u0644\u0639\u0627\u0644\u0645 \u0644\u0644\u0633\u064a\u062f\u0627\u062a \u2014 \u0627\u0644\u0645\u0644\u062d\u0642",
      en: "Women's World Cup Qualifying Play-offs",
      tr: "Kad\u0131nlar D\u00fcnya Kupas\u0131 Elemeleri Play-off",
      id: "Play-off Kualifikasi Piala Dunia Wanita",
      fr: "Barrages de qualification \u00e0 la Coupe du Monde f\u00e9minine",
    },
  },
  {
    slug: "concacaf.womens.championship",
    name: {
      ar: "\u0643\u0623\u0633 \u0627\u0644\u0643\u0648\u0646\u0643\u0627\u0643\u0627\u0641 \u0644\u0644\u0633\u064a\u062f\u0627\u062a",
      en: "CONCACAF W Championship",
      tr: "CONCACAF Kad\u0131nlar \u015eampiyonas\u0131",
      id: "CONCACAF W Championship",
      fr: "Championnat CONCACAF f\u00e9minin",
    },
  },
  {
    slug: "nor.1.promotion.relegation",
    name: {
      ar: "\u0645\u0644\u062d\u0642 \u0627\u0644\u0635\u0639\u0648\u062f \u0648\u0627\u0644\u0647\u0628\u0648\u0637 \u0627\u0644\u0646\u0631\u0648\u064a\u062c\u064a",
      en: "Norwegian Promotion/Relegation Play-off",
      tr: "Norve\u00e7 Y\u00fckselme/D\u00fc\u015fme Play-off",
      id: "Play-off Promosi/Degradasi Norwegia",
      fr: "Barrages de promotion/r\u00e9l\u00e9gation (Norv\u00e8ge)",
    },
  },
'''

lg = open(LEAGUES, encoding='utf-8').read()
MARK = '\n];\n\n/** Fast lookup'
if lg.count(MARK) != 1:
    failures.append(f'leagues.ts: closing marker found {lg.count(MARK)}x')
else:
    lg_new = lg.replace(MARK, '\n' + NEW_ENTRIES + MARK)

# ---------------------------------------------------------------- Client.tsx
t = open(CLIENT, encoding='utf-8').read()

AR_FIFTEEN = '\u062e\u0645\u0633 \u0639\u0634\u0631\u0629 \u0628\u0637\u0648\u0644\u0629 \u0646\u0633\u0627\u0626\u064a\u0629'          # خمس عشرة بطولة نسائية
AR_EIGHTEEN = '\u062b\u0645\u0627\u0646\u064a \u0639\u0634\u0631\u0629 \u0628\u0637\u0648\u0644\u0629 \u0646\u0633\u0627\u0626\u064a\u0629'     # ثماني عشرة بطولة نسائية

t = rep(t, '107', '111', 10, 'Client.tsx 107->111')
t = rep(t, AR_FIFTEEN, AR_EIGHTEEN, 2, 'Client.tsx AR women count')
t = rep(t, "fifteen women's competitions", "eighteen women's competitions", 2, 'Client.tsx EN women count')

# AR slot A (coverageNote)
A_AR_OLD = '\u0648\u0645\u0644\u0627\u062d\u0642 \u0627\u0644\u0635\u0639\u0648\u062f \u0648\u0627\u0644\u0647\u0628\u0648\u0637. \u0627\u0644\u062f\u0648\u0631\u064a \u0627\u0644\u0645\u0635\u0631\u064a'
A_AR_NEW = ('\u0648\u0645\u0644\u0627\u062d\u0642 \u0627\u0644\u0635\u0639\u0648\u062f \u0648\u0627\u0644\u0647\u0628\u0648\u0637\u060c '
            '\u0648\u0643\u0630\u0644\u0643 \u0627\u0644\u0648\u062f\u064a\u0627\u062a \u0627\u0644\u0646\u0633\u0627\u0626\u064a\u0629 \u0627\u0644\u062f\u0648\u0644\u064a\u0629 '
            '\u0648\u062a\u0635\u0641\u064a\u0627\u062a \u0643\u0623\u0633 \u0627\u0644\u0639\u0627\u0644\u0645 \u0644\u0644\u0633\u064a\u062f\u0627\u062a '
            '\u0648\u0643\u0623\u0633 \u0627\u0644\u0643\u0648\u0646\u0643\u0627\u0643\u0627\u0641 \u0644\u0644\u0633\u064a\u062f\u0627\u062a. \u0627\u0644\u062f\u0648\u0631\u064a \u0627\u0644\u0645\u0635\u0631\u064a')
t = rep(t, A_AR_OLD, A_AR_NEW, 1, 'Client.tsx AR slot A insert')

# AR slot B (SEO[3])
B_AR_OLD = ('\u0648\u0627\u0644\u0645\u0628\u0627\u0631\u064a\u0627\u062a \u0627\u0644\u0648\u062f\u064a\u0629 \u0627\u0644\u062f\u0648\u0644\u064a\u0629 '
            '\u0648\u0627\u0644\u0648\u062f\u064a\u0629 \u0628\u064a\u0646 \u0627\u0644\u0623\u0646\u062f\u064a\u0629. ')
B_AR_NEW = ('\u0648\u0627\u0644\u0645\u0628\u0627\u0631\u064a\u0627\u062a \u0627\u0644\u0648\u062f\u064a\u0629 \u0627\u0644\u062f\u0648\u0644\u064a\u0629 '
            '\u0648\u0627\u0644\u0648\u062f\u064a\u0629 \u0628\u064a\u0646 \u0627\u0644\u0623\u0646\u062f\u064a\u0629\u060c '
            '\u0648\u0643\u0630\u0644\u0643 \u0627\u0644\u0648\u062f\u064a\u0627\u062a \u0627\u0644\u0646\u0633\u0627\u0626\u064a\u0629 \u0627\u0644\u062f\u0648\u0644\u064a\u0629 '
            '\u0648\u062a\u0635\u0641\u064a\u0627\u062a \u0643\u0623\u0633 \u0627\u0644\u0639\u0627\u0644\u0645 \u0644\u0644\u0633\u064a\u062f\u0627\u062a '
            '\u0648\u0643\u0623\u0633 \u0627\u0644\u0643\u0648\u0646\u0643\u0627\u0643\u0627\u0641 \u0644\u0644\u0633\u064a\u062f\u0627\u062a. ')
t = rep(t, B_AR_OLD, B_AR_NEW, 1, 'Client.tsx AR slot B insert')

# EN slot A (coverageNote)
EN_A_OLD = 'and promotion/relegation play-offs. '
EN_A_NEW = ("and promotion/relegation play-offs, along with women's international friendlies, "
            "the Women's World Cup qualifying play-offs and the CONCACAF W Championship. ")
t = rep(t, EN_A_OLD, EN_A_NEW, 1, 'Client.tsx EN slot A insert')

# EN slot B (SEO[3])
EN_B_OLD = 'and international as well as club friendlies. '
EN_B_NEW = ("and international as well as club friendlies, plus women's international friendlies, "
            "the Women's World Cup qualifying play-offs and the CONCACAF W Championship. ")
t = rep(t, EN_B_OLD, EN_B_NEW, 1, 'Client.tsx EN slot B insert')

# ---------------------------------------------------------------- daily.ts
d = open(DAILY, encoding='utf-8').read()
d = rep(d, '107', '111', 5, 'daily.ts 107->111')

if failures:
    print('FAILURES — nothing written:')
    for f in failures:
        print('  -', f)
    sys.exit(1)

open(LEAGUES, 'w', encoding='utf-8').write(lg_new)
open(CLIENT, 'w', encoding='utf-8').write(t)
open(DAILY, 'w', encoding='utf-8').write(d)

print('ALL ASSERTIONS PASSED — files written')
print('Client.tsx md5', hashlib.md5(t.encode()).hexdigest())
print('leagues.ts entries', lg_new.count('slug: "'))
