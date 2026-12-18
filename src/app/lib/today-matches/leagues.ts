/**
 * League catalogue for the "today's matches" tool.
 *
 * Source: ESPN's public (keyless) soccer scoreboard API.
 *   https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates=YYYYMMDD
 *
 * Every slug below was validated against ESPN's league catalogue
 * (https://sports.core.api.espn.com/v2/sports/soccer/leagues?limit=400 — 220 leagues).
 *
 * 2026-10-19: 46 competitions polled (was 37). Added CONMEBOL's two continental
 * cups, the Colombian league, the English 3rd/4th tiers, and the four biggest
 * women's leagues. Re-probe with scripts/probe_espn_leagues.py before extending:
 * it sweeps the whole catalogue for competitions that carry fixtures but are
 * not polled yet.
 *
 * 2026-10-20: 54 competitions polled (was 46). Completed the women's-football
 * coverage (9 competitions now, incl. the live FIFA U-17 Women's World Cup,
 * England's League Cup, France's Première Ligue, Australia's A-League Women and
 * Canada's Northern Super League) and added three real men's second tiers
 * (Eerste Divisie, Ligue 2, Brasileirão Série B). Every slug was validated
 * across a 5-day UTC window with retries before being added.
 *
 * 2026-10-21: 59 competitions polled (was 54). Closed the CONCACAF gap — the tool
 * covered UEFA, CAF, AFC and CONMEBOL continental football but had NO CONCACAF
 * competition at all. Added the CONCACAF Central American Cup plus four national
 * cups whose clubs Arab audiences already meet in continental football (Copa
 * Bolivia, Copa Chile, Copa Colombia) and the US Open Cup. Probed against the
 * whole 220-slug catalogue on 2026-10-21; `usa.ncaa.*` (150 fixtures of US college
 * soccer), `eng.fa_qual` (11 amateur qualifiers) and the minor CONCACAF domestic
 * leagues remain deliberately excluded so the feed stays relevant.
 *
 * ⚠️ COVERAGE NOTE: ESPN carries `ksa.1` (Saudi Pro League) but has NO Egyptian /
 * UAE / Qatari / Moroccan league slug. The Egyptian Premier League in particular is
 * absent from ESPN entirely (`egy.1` → HTTP 400). Do not add slugs here without
 * validating them first against the catalogue endpoint above.
 *
 * 2026-10-22: 69 competitions polled (was 59). Two structural gaps closed:
 *   1. SOUTH AMERICA IS NOW COMPLETE — all ten CONMEBOL top flights are polled
 *      (Brazil, Argentina, Colombia were already in; added Chile `chi.1`,
 *      Peru `per.1`, Paraguay `par.1`, Uruguay `uru.1`, Ecuador `ecu.1`,
 *      Venezuela `ven.1`, Bolivia `bol.1`). Same class of gap as the women's
 *      miss (10-19) and the CONCACAF hole (10-21): a whole confederation's
 *      domestic football was invisible.
 *   2. Added the Belgian Pro League (`bel.1` — the biggest missing European top
 *      flight), Australia's A-League Men (`aus.1` — the men's league was absent
 *      while `aus.w.1` was already polled) and Costa Rica's Primera División
 *      (`crc.1`, first CONCACAF domestic league).
 *   Swept the whole 220-slug catalogue on 2026-10-22 with a retry-and-continue
 *   probe: 22 unpolled competitions carried fixtures, but 20 of them were 1–2
 *   fixture minors, `club.friendly` ("at TBD Home" is not a fixture) or the
 *   `usa.ncaa.*` pair (112 + 41 fixtures) that stay excluded by policy.
 *   `ven.1` / `bol.1` returned 0 fixtures on ship day — valid slugs, simply idle.
 *
 * 2026-10-23: 78 competitions polled (was 69). Whole-catalogue sweep (220 slugs)
 * found 17 unpolled competitions with fixtures; 9 added, 8 deliberately rejected.
 *
 *   ADDED — chosen by asking "which regions / tiers / gender do we never appear in?":
 *     - `chn.1`  Chinese Super League — a genuine top flight, and the obvious
 *                inconsistency: `jpn.1` (J1) was already polled but Asia's biggest
 *                domestic league was not.
 *     - `sco.2`  Scottish Championship — completes Scotland alongside `sco.1`.
 *     - `mex.2`  Liga de Expansión MX — 2nd tier of a country whose top flight
 *                (`mex.1`) and women's league (`mex.w.1`) are already polled.
 *     - `arg.2`  Argentine Primera Nacional — real historic clubs (Ferro, Quilmes,
 *                Colón); fits the established 2nd-tier policy (bra.2/fra.2/ned.2/…).
 *     - `usa.w.usl.1` USL Super League — a US **Division I women's** league.
 *     - `eng.w.fa`    Women's FA Cup — major English women's cup (evergreen; early
 *                rounds are amateur but later rounds carry the WSL clubs).
 *                Women's coverage is the reference's flagged "easiest win", now
 *                9 -> 11 competitions.
 *     - `hon.1` / `slv.1` / `gua.1` — Honduran / Salvadoran / Guatemalan top
 *                flights. These close the "CONCACAF domestic = only Costa Rica"
 *                hole, the same class of gap as the CONMEBOL completion (10-22).
 *
 *   REJECTED (probe found fixtures, value judged insufficient):
 *     - `sco.tennents` (20 fixtures!) — Scottish Cup early round: Penicuik,
 *       Bonnyton Thistle, Threave Rovers, Lochee United… all amateur/junior
 *       clubs. **The fixture count was high but the content is worthless — always
 *       read the actual fixtures, never the count.** Same class as `eng.fa_qual`.
 *     - `eng.5` (12) — English 5th tier (National League) is semi-professional.
 *     - `arg.3` (8) — Argentine 3rd tier, obscure even domestically.
 *     - `usa.usl.1` (12) / `usa.usl.l1` (8) — US 2nd/3rd tiers; low relevance for
 *       an Arabic-first audience, consistent with the existing US-lower-tier policy.
 *     - `usa.ncaa.w.1` (135) / `usa.ncaa.m.1` (82) — unchanged policy exclusion.
 *     - `club.friendly` (1) — "at TBD Home" is not a real fixture.
 *
 *   ⚠️ Re-measure cold wall time after any addition — see the CONCURRENCY note in
 *   `src/app/api/today-matches/route.ts`. Copy obligation: `coverageNote` AND
 *   `SEO[locale][3]` in Client.tsx both enumerate competitions (2 strings x 5
 *   locales); the women's-count phrase is shared between both slots.
 *
 * 2026-10-27: 87 competitions polled (was 78). Closed the **national-cup gap** — the
 * tool carried domestic leagues, continental cups and World Cup qualifiers but almost
 * no major *national* cup. Added nine: the EFL Cup (Carabao Cup), the DFB-Pokal, the
 * Copa del Rey, the KNVB Cup, the Coppa Italia, the Coupe de France, Mexico's Copa MX,
 * and two UEFA women's cups (Women's Champions League + Women's Europa Cup), raising
 * women's coverage from eleven to thirteen.
 *
 * ⚠️ The reference's "HTTP 400 — do NOT add" list for `esp.copa.del.rey` /
 * `ger.dfb.pokal` was STALE: ESPN renamed the slugs to `esp.copa_del_rey` /
 * `ger.dfb_pokal` (underscores, not dots). Always re-probe before trusting a 400 note.
 *
 * Rejected from the same sweep: `usa.ncaa.m.1` (32) / `usa.ncaa.w.1` (29) — US college
 * policy exclusion; `eng.5` (12) — 5th-tier semi-pro; `eng.trophy` (4) — U21 academy
 * sides; `sco.tennents` (1) — Clyde vs Penicuik, the documented amateur-cup trap;
 * `arg.3` (2) / `arg.copa` (1) — trivial counts.
 *
 * 2026-10-28: 88 competitions polled (was 87). Whole-catalogue re-sweep (220 slugs x 3
 * UTC dates) found only SIX unpolled competitions with fixtures, five of them previously
 * rejected (usa.ncaa.w.1 60, usa.ncaa.m.1 38, eng.5 12, eng.trophy 4, sco.tennents 1) and
 * re-confirmed to stay excluded after dumping and reading their fixtures — US college
 * sides, 5th-tier semi-pro, U21 academy teams and an amateur cup. `eng.5`'s 12 fixtures
 * are the trap: real club names (Carlisle, Southend, Scunthorpe) but 5th-tier.
 *
 * ✅ Added `arg.copa` (Copa Argentina) — REVERSING yesterday's "trivial count" rejection.
 * The count was the wrong signal: the one fixture is Platense vs Atlético Tucumán, i.e.
 * two Argentine top-flight clubs in a genuine national cup. The tool already ships three
 * national cups sitting at 0 fixtures (`ita.coppa_italia`, `fra.coupe_de_france`,
 * `mex.copa_mx`), so a cup with a real in-window fixture is strictly stronger evidence
 * than those. It also closes the South-American leg of the national-cup axis opened on
 * 2026-10-27 (Europe + Mexico + US were covered; South America was not).
 *
 * ⚠️ Lesson: "1 fixture" is not the same as "low value" for a CUP — cups are intermittent
 * by nature. Judge a competition by what the fixture IS, never by how many there are.
 *
 * 2026-10-31: 94 competitions polled (was 93). Whole-catalogue sweep (220 slugs x 3 UTC
 * dates, 128 unpolled) found only EIGHT unpolled competitions carrying fixtures, and
 * seven were standing policy rejections re-confirmed by dumping and reading the fixtures:
 * `usa.ncaa.w.1` (164) / `usa.ncaa.m.1` (102) US college soccer, `eng.5` (12) 5th-tier
 * semi-pro, `usa.usl.1` (8) / `usa.usl.l1` (4) US lower tiers, `arg.3` (6) Buenos Aires
 * regional, `sco.tennents` (4) amateur cup early round (Clyde, Penicuik).
 *
 * ✅ Added `ned.w.1` — Eredivisie Vrouwen, the Netherlands women's top flight. This is the
 * men's/women's PAIR gap (same diagnostic that found `aus.1` on 2026-10-22): `ned.1` and
 * `ned.2` were both already polled while the Dutch women's top flight was invisible. Five
 * real fixtures in-window on 2026-11-01 — Ajax vs Twente, ADO Den Haag vs Feyenoord,
 * PSV vs Heerenveen, AZ vs PEC Zwolle, Utrecht vs De Graafschap — i.e. the same clubs the
 * men's league is polled for. Women's coverage 14 -> 15.
 *
 * ⚠️ The women's-tournament axis is fully idle right now: a 15-day probe of
 * `fifa.w.champions_cup`, `uefa.w.nations`, `caf.w.nations`, `afc.w.asian.cup`,
 * `concacaf.w.champions_cup`, `global.w.finalissima`, `concacaf.w.gold`, `fifa.w.olympics`,
 * `fifa.w.concacaf.olympicsq`, `ned.w.knvb_cup` and `eng.w.promotion.relegation` returned
 * 0 fixtures — out of season, not dead slugs. Re-probe before adding them.
 * (`fifa.wworld.u20`, `fifa.wworld`, `uefa.europa.w`, `eng.w.championship` → HTTP 400.)
 *
 * ⚠️ Also probed across 10 days and confirmed idle as of today: `uefa.champions_qual`,
 * `uefa.europa_qual`, `concacaf.champions`, `afc.cupq`, `conmebol.america`,
 * `por.taca.portugal`, `fifa.cwc`, `global.gulf_cup`, `caf.nations`,
 * `concacaf.nations.league`, `bra.camp.paulista`, `bra.camp.carioca`, `esp.super_cup` —
 * all 0 fixtures. Near-term candidates for a future pass, not additions for today.
 *
 * 2026-11-01: 97 competitions polled (was 94). The standard 3-day whole-catalogue sweep was
 * fully saturated again — 127 unpolled slugs, only SEVEN with fixtures, and all seven were
 * standing policy rejections re-confirmed by dumping their fixtures (usa.ncaa.w.1 134 /
 * usa.ncaa.m.1 63 US college, eng.5 11 5th-tier semi-pro, arg.3 11 Buenos Aires regional,
 * sco.tennents 4 amateur cup, usa.usl.1 3 / usa.usl.l1 2 US lower tiers). A 7-day sweep of
 * every unpolled cup-type slug found only `eng.trophy` (U21 academy sides). A 7-day probe of
 * all 34 constructed `X.w.1` women's slugs found NONE that exist (only `usa.w.1`, idle) —
 * the women's axis is genuinely exhausted, so no women's count change this pass.
 *
 * 🔴 THE DIAGNOSTIC: a NATIONAL-TEAM window sits ~11 days out, so a D-1..D+1 probe cannot
 * see it. Widening the standard probe to 16 days (D-1..D+15) surfaced FOUR competitions,
 * one of them the biggest single miss since this tool shipped:
 *
 *   ✅ `uefa.nations` — UEFA Nations League, 44 fixtures over 16 days: Italy vs France,
 *      Spain vs England, England vs Croatia, Germany vs Netherlands, Portugal vs Denmark,
 *      Türkiye vs Belgium. Every one of those national teams was already polled for World
 *      Cup qualifiers — the tournament itself was invisible.
 *   ✅ `concacaf.nations.league` — 23 fixtures incl. Jamaica vs Mexico, Haiti vs USA,
 *      Guatemala vs Canada. Closes the CONCACAF national-team leg (only the Central
 *      American club cup was covered).
 *   ✅ `afc.saff.championship` — Pakistan vs India, India vs Maldives, Bhutan vs Bangladesh.
 *   ❌ `sco.challenge` (16) — Scottish Challenge Cup: licensed clubs' B teams (Aberdeen B,
 *      Queen's Park at Aberdeen B) alongside 3rd/4th-tier sides, the same class as the
 *      `eng.trophy` U21-academy exclusion. Rejected.
 *   ❌ `club.friendly` (3) — Nordic off-season friendlies. Rejected.
 *
 * ⚠️ LESSON: the two previous notes (`uefa.nations`, `concacaf.nations.league` = "confirmed
 * idle") were snapshots of a 3-day and a 10-day window taken between international breaks.
 * A national-team competition is idle for ~6 weeks at a time and then carries 40+ fixtures
 * in one week, so it must be judged on a window that spans an international break. The
 * fixture dump is what settles it — the names alone (Italy vs France) are the value test.
 *
 * Measured: 97 competitions = 291 upstream calls; no CONCURRENCY change (16 still the
 * balance point; +9 calls is inside the noise).
 *
 * 2026-11-02: STILL 97 competitions — zero additions, and that is the correct outcome.
 * All four probe axes came back empty of legitimate additions:
 *   - probe_espn_leagues.py (3-day, whole 220-slug catalogue): 8 candidates with fixtures,
 *     ALL 8 standing policy rejection re-confirmations (usa.ncaa.w.1 93 / usa.ncaa.m.1 36
 *     US college, sco.challenge 16, arg.3 6, eng.trophy 4, usa.usl.1 3, usa.usl.l1 2,
 *     club.friendly 1). Dumped sco.challenge to be sure: Aberdeen B / Celtic B / St Mirren B
 *     plus 3rd/4th-tier clubs, 16 fixtures all at 19:45Z on 2026-11-03 — the B-team class,
 *     not first-team football. Rejection holds.
 *   - probe_cups.py (10-day, 34 cup slugs): only eng.trophy (U21 academy sides).
 *   - probe_noncup.py 16: only already-polled slugs; scoopable = sco.challenge / club.friendly.
 *   - probe_womens.py 10: `usa.w.1` exists and is idle; the other 33 constructed `X.w.1`
 *     slugs are HTTP 400. The women's axis is exhausted.
 *
 *   ✅ NEW — `probe_arab_leagues.py` (committed): 48 CONSTRUCTED Arab-region slugs over 10
 *      days → **0/48 exist (all HTTP 400)**. No egy./uae./qat./mar./alg./tun./kuw./bah./
 *      oma./jor./irq./syr./yem./ple./lib./sud. league, no ksa.2, and no
 *      arab.club_championship / uafa.champions / gcc.champions / fifa.arab_cup. This turns
 *      the old catalogue INFERENCE ("219 leagues contain only ksa.*") into a direct proof:
 *      the Arab-league gap in our coverage disclosure is real, accurate, and NOT closable
 *      through ESPN. Only a paid provider (API-Football) could close it. Do not invent
 *      fixtures or TV channels to paper over it.
 *
 *   ✅ Data-integrity check (run this every pass): all 97 polled slugs returned HTTP 200 for
 *      today — 0 dead, 0 renamed. Catches the esp.copa.del.rey → esp.copa_del_rey class of
 *      silent breakage, which otherwise looks like a competition quietly vanishing.
 *   ✅ Localization check: all 97 LeagueDef entries carry all 5 locale slots and every
 *      `name.ar` contains Arabic-script characters (0 defects). Re-run after adding leagues.
 *
 * ⚠️ A lower event count is NOT a regression: prod was 440 events on 11-01 and 286 on 11-02
 * (same 97 leagues, same Nov 1-3 window) — Sunday vs Monday. `ksa.1` is simply idle on
 * Nov 1-3 and carries 9 fixtures Nov 5-7.
 *
 * 2026-11-03: 98 competitions polled (was 97). Fourth saturated sweep in a row — the 3-day
 * whole-catalogue probe returned 7 candidates, 6 standing rejects re-confirmed by dumping
 * their fixtures (usa.ncaa.w.1 20 / usa.ncaa.m.1 44 US college, sco.challenge 16, arg.3 5,
 * eng.trophy 4, club.friendly 1). `sco.challenge` was re-read fixture-by-fixture once more:
 * 13/16 are senior clubs but the competition also fields Aberdeen B, Celtic B and St Mirren B,
 * and its lower half is 5th-tier/non-league (Clydebank, Bonnyrigg Rose, Spartans, Berwick
 * Rangers, Formartine United) — the exact `eng.trophy` (U21) + `eng.5` (5th tier) classes the
 * feed already excludes. Rejection holds for the third pass running.
 *
 *   ✅ Added `arg.supercopa` (Argentine Supercopa) — found by probe_cups.py, not by the league
 *      sweep, because it is a single-match competition: one real fixture in the 10-day window,
 *      Estudiantes de La Plata vs Independiente Rivadavia on 2026-11-12, i.e. two Argentine
 *      top-flight clubs. Same precedent as `arg.copa` (2026-10-28): for a cup, judge the fixture,
 *      never the count.
 *   ⚠️ `fifa.friendly.w` returned 2 "fixtures" but both read "TBD Away at TBD Home" — a
 *      placeholder, not a real match. Rejected until ESPN publishes actual teams.
 *   ⚠️ The five major super cups (`esp.super_cup`, `ita.super_cup`, `ger.super_cup`,
 *      `fra.super_cup`, `uefa.super_cup`) are all HTTP 200 with 0 fixtures across 10 days and
 *      still 0 when sampled at their usual January/August slots — ESPN's scoreboard only
 *      carries a short horizon, so a super cup cannot be validated until its own round is
 *      near. Leave them for a pass that runs close to their dates; do not add them blind.
 *
 *   ✅ Data-integrity (`scripts/check_polled_health.py`, committed this pass): 97 slugs x 3 days
 *      = 291 calls, 0 dead, 0 partial. Fixtures in window 172 — identical to prod's `count`.
 *   ✅ probe_arab_leagues.py re-run: still 0/48. probe_womens.py 10: `usa.w.1` only, idle.
 *      probe_noncup.py 16: 0 fixtures anywhere, `uran.2` → HTTP 400.
 *
 * 2026-11-04: STILL 98 competitions — fifth saturated sweep, zero additions. The pass's real
 * work was fixing verification, not coverage:
 *
 *   ❌ `fifa.friendly.w` — CRACKED OPEN, then rejected again on evidence. It now publishes two
 *      REAL fixtures (São Tomé e Príncipe vs DR Congo, CAR vs Chad, 2026-11-04) instead of the
 *      "TBD Away at TBD Home" placeholders that blocked it on 11-03. But a 14-day dump shows
 *      only 2 of 6 rows are real: 11-07 and 11-10 are still `TBD Home vs TBD Away`. Adding the
 *      slug today would inject placeholder rows straight into the UI, because `normalise()` in
 *      `api/today-matches/route.ts` only checks that a team name EXISTS, not that it is a team.
 *      Two minnow women's friendlies are also the weakest possible payload for an Arab-first
 *      feed. Rejected; revisit only if the feed stops emitting TBD rows.
 *   ❌ `sco.challenge` (16, B teams + 5th tier) / `eng.trophy` (4, U21 academies) /
 *      `usa.ncaa.*` (121) / `club.friendly` (1) — the same standing policy rejects, fourth pass.
 *
 *   🔧 FIXED `scripts/verify_live_tool.py` — it had been reporting FAIL on every pass since the
 *      locale retirement, for a reason that had nothing to do with the tool: it still probed
 *      /tr, /id, /fr as pages (they now 301 to EN, so their HTML is English and the locale
 *      needles miss) and required `hrefLang >= 5` (only ar + en + x-default remain = 3). A
 *      verifier that always screams FAIL cannot detect a real regression. It now checks the two
 *      ACTIVE locales, asserts the three RETIRED ones still 301 to `/en/...` (the regression
 *      that actually matters), and uses MIN_HREFLANG = 3. Result: PASS — ar/en 200 h1=1 h2=6
 *      hrefLang=3, tr/id/fr 301 → /en, api 191 fixtures / 35 competitions / ksa.1 + uefa.champions
 *      present.
 *
 *   ⚠️ Prod `count` 191 in the 3-day window (25 finished / 2 live / 164 upcoming) against a
 *      `check_polled_health.py` 1-day reading of 49. Not a discrepancy: the health script probes
 *      one UTC date, the route probes three. Compare like with like before calling a regression.
 *
 * 2026-11-10: 102 competitions polled (was 101). Added `caf.nations_qual` — the Africa Cup of
 * Nations qualifiers, 48 fixtures in the November window including Egypt, Morocco, Tunisia,
 * Algeria, Libya, Sudan and Mauritania. The find came from `scripts/probe_idle.py` (NEW,
 * committed with this pass): a 31-day probe of the near-term/idle candidate list, the same
 * probe that found `por.taca.portugal` on 11-09. The standard 3-day sweep was saturated for the
 * eighth run in a row (6 candidates, all standing rejects); the 10-day cup probe found only
 * `eng.trophy`; `probe_noncup 21` found only `sco.challenge` + `club.friendly`; `probe_womens 10`
 * found nothing new (33 of 34 constructed `X.w.1` slugs → HTTP 400).
 *
 *   🔴 THE DIAGNOSTIC: a NATIONAL-TEAM qualifier window is the one axis the 3-day sweep can
 *      never see, and it is *Arab-heavy*. `caf.nations` was re-probed idle yet again, but
 *      `caf.nations_qual` (the qualifiers, a different slug) carries 48 fixtures at D+2..D+7
 *      with six Arab national teams in it. The 11-01 note had probed `caf.nations_qual` over
 *      only 10 days and recorded it idle. **Probe the qualifier slug separately from the
 *      finals slug, and probe it over 30+ days.** Same class as every previous axis gap.
 *      `scripts/probe_idle.py` (49 near-term slugs x 32 UTC dates = 1568 calls) found exactly
 *      one competition with fixtures, and it was the highest-value one available.
 *
 * 2026-11-14: 104 competitions polled (was 102). Added `fifa.friendly` (senior men's
 * international friendlies) and `uefa.euro_u21_qual` (UEFA U21 Euro qualifiers).
 *
 *   🔴 THE DIAGNOSTIC: the ARAB-NATIONAL-TEAM axis. The tool carried continental cups,
 *      World Cup qualifiers, the Nations Leagues and the AFCON qualifiers — but ZERO senior
 *      men's international friendlies, which is the one competition where EIGHT Arab national
 *      teams appear in a single round (Saudi Arabia, Qatar, UAE, Iraq, Kuwait, Jordan, Bahrain,
 *      Palestine). `fifa.friendly` carried 19 fixtures in the 3-day window. This is the first
 *      time the standard 3-day catalogue sweep has produced a real addition in nine runs —
 *      the previous eight finds all came from the wide-window probes.
 *      `fifa.friendly_u21` (8 fixtures, France U21 vs Italy U21 etc.) was dumped and read but
 *      left out: a second youth-friendly competition on top of the U21 qualifiers is dilution.
 *      `nonfifa` (Basque Country vs Venezuela) rejected — non-FIFA selection, same class as
 *      `club.friendly`.
 *
 *   ⚠️ ESPN intermittently returns HTTP 403 in bursts when several probes run concurrently.
 *      A 403 is NOT a dead slug and NOT an idle competition — retry with backoff before
 *      concluding anything. `scripts/dump_candidates.py` does this (5 attempts, curl-based).
 *      A probe that mixes 400 and 403 for one slug also corrupts `probe_pairs.py`'s
 *      "exists" list, because only a pure-400 set is treated as non-existent.
 *
 * 2026-11-29: 111 competitions polled. Added `fifa.friendly.w` (16 senior women's
 * international friendlies in the 3-day window, incl. Algeria vs Nigeria and
 * Tunisia vs Russia), `fifa.wwcq.ply` (Women's World Cup qualifying play-offs:
 * Chinese Taipei vs South Africa, Uzbekistan vs Papua New Guinea, Ghana vs Ecuador),
 * `concacaf.womens.championship` (Canada vs Panama, Mexico vs Haiti) and
 * `nor.1.promotion.relegation` (Stabaek vs Odds BK) — the Norwegian counterpart of
 * the Swedish play-off already polled.
 *
 *   🔴 THE DIAGNOSTIC: `fifa.friendly.w` had been rejected on 2026-11-03 because only
 *      2 of its 6 rows were real ("TBD Home vs TBD Away" placeholders). Re-probed, the
 *      same slug carried **16 real fixtures and zero placeholders** — a rejection list
 *      is a snapshot of ONE round, exactly like the stale "HTTP 400" notes. `normalise()`
 *      in the route now also drops placeholder teams (`isPlaceholderTeam()`), so the
 *      safety guard that made this slug risky is already in place.
 *      Rejected from the same sweep: `sco.tennents` (19, amateur Scottish cup),
 *      `eng.5` (11, 5th tier), `usa.ncaa.m.1` (8) / `usa.ncaa.w.1` (8) college,
 *      `arg.3` (2, regional third tier).
 *
 *   ⚠️ The women's count in the coverage copy moves with these additions:
 *      fifteen -> eighteen women's competitions (Client.tsx, ar + en slots, 2x each),
 *      and the league count 107 -> 111 (Client.tsx 10x, tool-seo/daily.ts 5x).
 *
 * 2026-11-30: 112 competitions polled. Added `fifa.wworldq.uefa` — the UEFA Women's
 * World Cup qualifiers, 8 real fixtures on the ship window's D+1 tab (Slovenia vs
 * Netherlands, Ukraine vs England, Wales vs Norway, Scotland vs Sweden, Portugal vs
 * Iceland, Poland vs Republic of Ireland, Finland vs Italy, Switzerland vs Austria).
 *
 *   🔴 THE DIAGNOSTIC, 4th confirmation: the men's/women's PAIR. `fifa.worldq.uefa`
 *      (men's UEFA World Cup qualifiers) has been polled since the first ship while
 *      `fifa.wworldq.uefa` was invisible — same gap class as `ned.w.1` (10-31),
 *      `aus.1` (10-22) and `fifa.world.u17` (11-08). The other WWCQ confederations
 *      (`fifa.wworldq.caf/afc/concacaf/conmebol/ofc`) are all HTTP 400 — only the
 *      UEFA one exists on ESPN, so this axis is now complete.
 *
 *   ⚠️ 2026-11-30 also confirmed the 403-burst trap again: a full-catalogue sweep run
 *      straight after `probe_pairs` reported **0 candidates with fixtures**, and the
 *      control slug `ksa.1` answered 403. The 403-cleared re-run of the same sweep
 *      found `fifa.wworldq.uefa`. A 0-candidate sweep is not a result until a known-good
 *      slug answers 200 in the same minute.
 *
 *   ⚠️ Copy obligation this pass: women's count eighteen -> nineteen (ar + en, 2x each),
 *      league count 111 -> 112 (Client.tsx 10x, tool-seo/daily.ts 5x), plus one
 *      enumeration insert per active locale.
 *
 * 2026-12-01: 116 competitions polled (was 112). Seventh saturated 3-day whole-catalogue
 * sweep (2 candidates, both standing usa.ncaa.* rejects), `probe_noncup 21` found nothing
 * new, `probe_pairs 12` returned 0 fixtures for all 93 constructed slugs. The finds came
 * from the CUP probe (`probe_cups 12`) and a valid re-run of `probe_idle 31`:
 *
 *   • `ned.w.knvb_cup` (8 in-window) — the Dutch women's cup. A cup of a league we already
 *     poll (`ned.w.1`) is never low value (the `por.taca.portugal` rule); the rows are
 *     PSV/Ajax/Feyenoord/Twente/AZ ties, not an amateur-only round like `sco.tennents`.
 *   • `ita.super_cup` (1: Internazionale vs Lazio, Dec 22) — single-match competition,
 *     exactly the `arg.supercopa` precedent (added with one fixture at D+9).
 *   • `fifa.intercontinental_cup` (3 rows, 2 of them TBD) — FIFA men's club competition:
 *     Palmeiras vs Toluca, then Mamelodi Sundowns and PSG in the later rounds. The global
 *     `isPlaceholderTeam()` guard drops the TBD rows, so no fake fixtures reach the UI.
 *   • `fifa.w.champions_cup` (1: AS FAR vs Naegohyang) — FIFA women's club competition
 *     with a Moroccan club (الجيش الملكي), i.e. Arab content on a women's axis.
 *
 *   ⚠️ The first `probe_idle 31` run reported 0 fixtures for ALL 49 slugs — including
 *      competitions the cup probe had found real fixtures for two minutes earlier. That
 *      whole run was void: ESPN had started answering 403 (the documented burst trap).
 *      `probe_idle.py` returns on the first HTTPError without retrying and does not flag a
 *      non-400 error set, so a burst is indistinguishable from "all idle". Re-ran after the
 *      burst cleared: 8 / 3 / 1 / 1. **Always curl a control slug before trusting a
 *      wide-window probe too, not just the catalogue sweep.**
 *
 * 2026-12-05: 119 competitions polled (was 116). Tenth saturated 3-day whole-catalogue
 * sweep (4 candidates, all standing rejects: eng.5 8, usa.ncaa.m.1 4, usa.ncaa.w.1 4,
 * arg.3 2) and `probe_cups 12` found only `eng.trophy` (mixed EFL/U21, standing reject).
 * The find came from `probe_idle 31`, which flagged `bra.camp.mineiro` (1 fixture at
 * D+29) — an UNPOLLED competition that no 3-day sweep can ever see because Brazil's
 * state championships kick off in January. Probing the four `bra.camp.*` slugs across
 * 61 days:
 *
 *   • `bra.camp.paulista` — 48 fixtures (Palmeiras, Corinthians, Santos, São Paulo,
 *     Red Bull Bragantino, Mirassol, Novorizontino), first round 2027-01-10.
 *   • `bra.camp.carioca` — 30 fixtures (Flamengo, Fluminense, Vasco da Gama, Botafogo),
 *     first round 2027-01-13.
 *   • `bra.camp.mineiro` — 36 fixtures (Cruzeiro, Atlético-MG, América Mineiro), first
 *     round 2027-01-03.
 *   • `bra.camp.gaucho` — 0 across 61 days on 2026-12-05 (Grêmio/Internacional start
 *     later) → **added 2026-12-11** when `probe_idle 31` returned 6 fixtures on
 *     2027-01-09 (Grêmio vs Ypiranga, São José-RS vs Internacional). The "0 across 61
 *     days" was a between-seasons snapshot, not a property of the competition — exactly
 *     the class of negative result this file keeps warning about.
 *
 *   THE AXIS: after ten passes the *league* matrix is exhausted, but the tool carried
 *   `bra.1` + `bra.2` + `bra.copa_do_brazil` and none of Brazil's state championships —
 *   the competitions where Flamengo, Palmeiras and Corinthians actually play in Jan-Feb.
 *   Judge them by what the fixtures ARE (the 10-28 cup rule), not by in-window count.
 *   119 × 3 = 357 jobs → still 8 shards at MAX_JOBS_PER_INVOCATION=45, no route change.
 *
 *   ⚠️ All three render NOTHING on ship day (Dec 5): their rounds sit at D+29..D+39,
 *      far outside the 3-day tab strip. They surface automatically in January.
 */

export type Locale = "ar" | "en" | "tr" | "id" | "fr";

export interface LeagueDef {
  /** ESPN league slug */
  slug: string;
  /** Display name per locale */
  name: Record<Locale, string>;
  /** Show a "top competition" highlight in the UI */
  featured?: boolean;
}

export const LEAGUES: LeagueDef[] = [
  {
    slug: "ksa.1",
    featured: true,
    name: {
      ar: "دوري روشن السعودي",
      en: "Saudi Pro League",
      tr: "Suudi Pro Ligi",
      id: "Liga Pro Saudi",
      fr: "Saudi Pro League",
    },
  },
  {
    slug: "ksa.kings.cup",
    name: {
      ar: "كأس خادم الحرمين الشريفين",
      en: "Saudi King's Cup",
      tr: "Suudi Kral Kupası",
      id: "Piala Raja Saudi",
      fr: "Coupe du Roi d'Arabie saoudite",
    },
  },
  {
    slug: "uefa.champions",
    featured: true,
    name: {
      ar: "دوري أبطال أوروبا",
      en: "UEFA Champions League",
      tr: "UEFA Şampiyonlar Ligi",
      id: "Liga Champions UEFA",
      fr: "Ligue des Champions UEFA",
    },
  },
  {
    slug: "uefa.europa",
    featured: true,
    name: {
      ar: "الدوري الأوروبي",
      en: "UEFA Europa League",
      tr: "UEFA Avrupa Ligi",
      id: "Liga Europa UEFA",
      fr: "Ligue Europa UEFA",
    },
  },
  {
    slug: "uefa.europa.conf",
    name: {
      ar: "دوري المؤتمر الأوروبي",
      en: "UEFA Conference League",
      tr: "UEFA Konferans Ligi",
      id: "Liga Konferensi UEFA",
      fr: "Ligue Conférence UEFA",
    },
  },
  {
    slug: "eng.1",
    featured: true,
    name: {
      ar: "الدوري الإنجليزي الممتاز",
      en: "English Premier League",
      tr: "İngiltere Premier Ligi",
      id: "Liga Primer Inggris",
      fr: "Premier League anglaise",
    },
  },
  {
    slug: "esp.1",
    featured: true,
    name: {
      ar: "الدوري الإسباني",
      en: "Spanish LaLiga",
      tr: "İspanya LaLiga",
      id: "LaLiga Spanyol",
      fr: "Liga espagnole",
    },
  },
  {
    slug: "ita.1",
    featured: true,
    name: {
      ar: "الدوري الإيطالي",
      en: "Italian Serie A",
      tr: "İtalya Serie A",
      id: "Serie A Italia",
      fr: "Serie A italienne",
    },
  },
  {
    slug: "ger.1",
    featured: true,
    name: {
      ar: "الدوري الألماني",
      en: "German Bundesliga",
      tr: "Almanya Bundesliga",
      id: "Bundesliga Jerman",
      fr: "Bundesliga allemande",
    },
  },
  {
    slug: "fra.1",
    name: {
      ar: "الدوري الفرنسي",
      en: "French Ligue 1",
      tr: "Fransa Ligue 1",
      id: "Ligue 1 Prancis",
      fr: "Ligue 1 française",
    },
  },
  {
    slug: "por.taca.portugal",
    featured: true,
    name: {
      ar: "كأس البرتغال",
      en: "Taça de Portugal",
      tr: "Portekiz Kupası (Taça de Portugal)",
      id: "Taça de Portugal (Piala Portugal)",
      fr: "Coupe du Portugal (Taça de Portugal)",
    },
  },
  {
    slug: "por.1",
    name: {
      ar: "الدوري البرتغالي",
      en: "Portuguese Primeira Liga",
      tr: "Portekiz Primeira Liga",
      id: "Primeira Liga Portugal",
      fr: "Primeira Liga portugaise",
    },
  },
  {
    slug: "ned.1",
    name: {
      ar: "الدوري الهولندي",
      en: "Dutch Eredivisie",
      tr: "Hollanda Eredivisie",
      id: "Eredivisie Belanda",
      fr: "Eredivisie néerlandaise",
    },
  },
  {
    slug: "tur.1",
    name: {
      ar: "الدوري التركي",
      en: "Turkish Süper Lig",
      tr: "Süper Lig",
      id: "Süper Lig Turki",
      fr: "Süper Lig turque",
    },
  },
  {
    slug: "eng.2",
    name: {
      ar: "دوري البطولة الإنجليزي",
      en: "English Championship",
      tr: "İngiltere Championship",
      id: "Championship Inggris",
      fr: "Championship anglais",
    },
  },
  {
    slug: "caf.champions",
    featured: true,
    name: {
      ar: "دوري أبطال أفريقيا",
      en: "CAF Champions League",
      tr: "CAF Şampiyonlar Ligi",
      id: "Liga Champions CAF",
      fr: "Ligue des Champions CAF",
    },
  },
  {
    slug: "caf.confed",
    featured: true,
    name: {
      ar: "كأس الكونفدرالية الأفريقية",
      en: "CAF Confederation Cup",
      tr: "CAF Konfederasyon Kupası",
      id: "Piala Konfederasi CAF",
      fr: "Coupe de la Confédération CAF",
    },
  },
  {
    // Added 2026-11-10. A national-team window sits D+2..D+7 here, i.e. outside the tool's
    // 3-day tab strip on ship day, but it carries 48 fixtures including Egypt, Morocco,
    // Tunisia, Algeria, Libya, Sudan and Mauritania — the highest-value addition available to
    // an Arabic-first fixture feed (see references/football-data-sources.md).
    slug: "caf.nations_qual",
    featured: true,
    name: {
      ar: "تصفيات كأس أمم أفريقيا",
      en: "Africa Cup of Nations Qualifiers",
      tr: "Afrika Uluslar Kupası Elemeleri",
      id: "Kualifikasi Piala Afrika",
      fr: "Éliminatoires de la Coupe d'Afrique des Nations",
    },
  },
  {
    // 2026-11-14: 104 competitions. THE ARAB-NATIONAL-TEAM GAP — the tool carried
    // continental and qualifier football but ZERO senior men's international
    // friendlies, i.e. the one competition where eight Arab national teams appear
    // in a single round: UAE, Saudi Arabia, Qatar, Iraq, Kuwait, Jordan, Bahrain,
    // Palestine. `fifa.friendly` returned 19 fixtures in the 3-day window
    // (Saudi Arabia vs South Korea, Qatar vs Australia, Iraq vs Lebanon,
    // Kuwait vs Syria, Jordan vs Indonesia, Palestine vs Iran, UAE vs Honduras,
    // Bahrain vs Yemen) alongside Argentina vs Uruguay and Japan vs Brazil.
    // Found by the standard 3-day catalogue sweep — the first time that sweep has
    // produced a real addition in nine runs.
    slug: "fifa.friendly",
    featured: true,
    name: {
      ar: "المباريات الدولية الودية",
      en: "International Friendlies",
      tr: "Uluslararası Hazırlık Maçları",
      id: "Pertandingan Persahabatan Internasional",
      fr: "Matchs amicaux internationaux",
    },
  },
  {
    // 2026-11-14: UEFA European Under-21 Championship qualifiers — the tool had no
    // men's youth national-team competition at all. 3 real fixtures in-window
    // (Türkiye U21 vs Czechia U21, Finland U21 vs Republic of Ireland U21,
    // Denmark U21 vs Netherlands U21). National-team youth is accepted where club
    // academy sides (`eng.trophy`, `sco.challenge`) remain rejected.
    slug: "uefa.euro_u21_qual",
    name: {
      ar: "تصفيات بطولة أوروبا تحت 21 سنة",
      en: "UEFA U21 Euro Qualifiers",
      tr: "UEFA U21 Avrupa Şampiyonası Elemeleri",
      id: "Kualifikasi Euro U21 UEFA",
      fr: "Éliminatoires de l'Euro U21 de l'UEFA",
    },
  },
  {
    slug: "afc.champions",
    featured: true,
    name: {
      ar: "دوري أبطال آسيا للنخبة",
      en: "AFC Champions League Elite",
      tr: "AFC Şampiyonlar Ligi Elite",
      id: "Liga Champions AFC Elite",
      fr: "Ligue des Champions AFC Elite",
    },
  },
  {
    slug: "afc.cup",
    name: {
      ar: "دوري أبطال آسيا 2",
      en: "AFC Champions League Two",
      tr: "AFC Şampiyonlar Ligi Two",
      id: "Liga Champions AFC Two",
      fr: "Ligue des Champions AFC Two",
    },
  },
  {
    slug: "fifa.worldq.uefa",
    name: {
      ar: "تصفيات كأس العالم — أوروبا",
      en: "World Cup Qualifiers — UEFA",
      tr: "Dünya Kupası Elemeleri — UEFA",
      id: "Kualifikasi Piala Dunia — UEFA",
      fr: "Éliminatoires Coupe du Monde — UEFA",
    },
  },
  {
    slug: "fifa.worldq.caf",
    name: {
      ar: "تصفيات كأس العالم — أفريقيا",
      en: "World Cup Qualifiers — CAF",
      tr: "Dünya Kupası Elemeleri — CAF",
      id: "Kualifikasi Piala Dunia — CAF",
      fr: "Éliminatoires Coupe du Monde — CAF",
    },
  },
  {
    slug: "fifa.worldq.afc",
    name: {
      ar: "تصفيات كأس العالم — آسيا",
      en: "World Cup Qualifiers — AFC",
      tr: "Dünya Kupası Elemeleri — AFC",
      id: "Kualifikasi Piala Dunia — AFC",
      fr: "Éliminatoires Coupe du Monde — AFC",
    },
  },
  {
    slug: "bra.1",
    name: {
      ar: "الدوري البرازيلي",
      en: "Brazilian Série A",
      tr: "Brezilya Série A",
      id: "Brasileirão Série A",
      fr: "Championnat du Brésil",
    },
  },
  {
    slug: "arg.1",
    name: {
      ar: "الدوري الأرجنتيني",
      en: "Argentine Liga Profesional",
      tr: "Arjantin Liga Profesional",
      id: "Liga Profesional Argentina",
      fr: "Liga Profesional argentine",
    },
  },
  {
    slug: "mex.1",
    name: {
      ar: "الدوري المكسيكي",
      en: "Mexican Liga MX",
      tr: "Meksika Liga MX",
      id: "Liga MX Meksiko",
      fr: "Liga MX mexicaine",
    },
  },
  {
    slug: "usa.1",
    name: {
      ar: "الدوري الأمريكي",
      en: "MLS",
      tr: "MLS",
      id: "MLS",
      fr: "MLS",
    },
  },
  // ── Added 2026-10-18: top flights + major second divisions that the first
  //    ship did not poll. Every slug below was re-validated against ESPN's
  //    scoreboard for 20261018 before being added (all returned real fixtures);
  //    slugs that 400'd (pol.1, ukr.1, srb.1, cro.1, hun.1, bul.1, kor.1 and all
  //    Arab domestic leagues) are deliberately absent.
  {
    slug: "sco.1",
    name: {
      ar: "الدوري الاسكتلندي الممتاز",
      en: "Scottish Premiership",
      tr: "İskoçya Premiership",
      id: "Liga Utama Skotlandia",
      fr: "Scottish Premiership",
    },
  },
  {
    slug: "rus.1",
    name: {
      ar: "الدوري الروسي الممتاز",
      en: "Russian Premier League",
      tr: "Rusya Premier Ligi",
      id: "Liga Utama Rusia",
      fr: "Championnat de Russie",
    },
  },
  {
    slug: "ger.2",
    name: {
      ar: "الدوري الألماني الدرجة الثانية",
      en: "2. Bundesliga",
      tr: "2. Bundesliga",
      id: "2. Bundesliga",
      fr: "2. Bundesliga",
    },
  },
  {
    slug: "ita.2",
    name: {
      ar: "الدوري الإيطالي الدرجة الثانية",
      en: "Serie B",
      tr: "Serie B",
      id: "Serie B",
      fr: "Serie B",
    },
  },
  {
    slug: "esp.2",
    name: {
      ar: "الدوري الإسباني الدرجة الثانية",
      en: "LaLiga Hypermotion",
      tr: "LaLiga Hypermotion",
      id: "LaLiga Hypermotion",
      fr: "LaLiga Hypermotion",
    },
  },
  {
    slug: "jpn.1",
    name: {
      ar: "الدوري الياباني",
      en: "J1 League",
      tr: "J1 Ligi",
      id: "Liga J1",
      fr: "J1 League",
    },
  },
  {
    slug: "ind.1",
    name: {
      ar: "الدوري الهندي الممتاز",
      en: "Indian Super League",
      tr: "Hindistan Süper Ligi",
      id: "Liga Super India",
      fr: "Indian Super League",
    },
  },
  {
    slug: "gre.1",
    name: {
      ar: "الدوري اليوناني",
      en: "Greek Super League",
      tr: "Yunanistan Süper Ligi",
      id: "Liga Super Yunani",
      fr: "Super League grecque",
    },
  },
  {
    slug: "aut.1",
    name: {
      ar: "الدوري النمساوي",
      en: "Austrian Bundesliga",
      tr: "Avusturya Bundesliga",
      id: "Bundesliga Austria",
      fr: "Bundesliga autrichienne",
    },
  },
  {
    slug: "den.1",
    name: {
      ar: "الدوري الدنماركي",
      en: "Danish Superliga",
      tr: "Danimarka Süperligi",
      id: "Superliga Denmark",
      fr: "Superliga danoise",
    },
  },
  {
    slug: "swe.1",
    name: {
      ar: "الدوري السويدي",
      en: "Allsvenskan",
      tr: "Allsvenskan",
      id: "Allsvenskan",
      fr: "Allsvenskan",
    },
  },
  {
    slug: "nor.1",
    name: {
      ar: "الدوري النرويجي",
      en: "Eliteserien",
      tr: "Eliteserien",
      id: "Eliteserien",
      fr: "Eliteserien",
    },
  },

  /* ---- 2026-10-19 expansion: CONMEBOL cups + women's top leagues ----
   * Each slug was re-probed against ESPN's scoreboard for real fixtures
   * before being added (see scripts/probe_espn_leagues.py). The women's
   * competitions close a structural gap: the tool previously carried no
   * women's football at all. conmebol.libertadores is idle between phases
   * (HTTP 200, 0 events) — a valid slug, kept for the knockout rounds.  */
  {
    slug: "conmebol.libertadores",
    name: {
      ar: "كأس ليبرتادوريس",
      en: "Copa Libertadores",
      tr: "Copa Libertadores",
      id: "Copa Libertadores",
      fr: "Copa Libertadores",
    },
  },
  {
    slug: "conmebol.sudamericana",
    name: {
      ar: "كأس السود أمريكانا",
      en: "Copa Sudamericana",
      tr: "Copa Sudamericana",
      id: "Copa Sudamericana",
      fr: "Copa Sudamericana",
    },
  },
  {
    slug: "col.1",
    name: {
      ar: "الدوري الكولومبي",
      en: "Colombian Primera A",
      tr: "Kolombiya Primera A",
      id: "Primera A Kolombia",
      fr: "Primera A colombienne",
    },
  },
  {
    slug: "eng.3",
    name: {
      ar: "الدوري الإنجليزي الدرجة الثالثة",
      en: "EFL League One",
      tr: "EFL League One",
      id: "EFL League One",
      fr: "EFL League One",
    },
  },
  {
    slug: "eng.4",
    name: {
      ar: "الدوري الإنجليزي الدرجة الرابعة",
      en: "EFL League Two",
      tr: "EFL League Two",
      id: "EFL League Two",
      fr: "EFL League Two",
    },
  },
  {
    slug: "eng.w.1",
    name: {
      ar: "الدوري الإنجليزي النسائي",
      en: "Women's Super League",
      tr: "İngiltere Kadınlar Süper Ligi",
      id: "Women's Super League",
      fr: "Women's Super League",
    },
  },
  {
    slug: "esp.w.1",
    name: {
      ar: "الدوري الإسباني النسائي",
      en: "Liga F (Spain Women)",
      tr: "Liga F (İspanya Kadınlar)",
      id: "Liga F (Sepak Bola Wanita Spanyol)",
      fr: "Liga F (Espagne féminine)",
    },
  },
  {
    slug: "mex.w.1",
    name: {
      ar: "الدوري المكسيكي النسائي",
      en: "Liga MX Femenil",
      tr: "Liga MX Femenil",
      id: "Liga MX Femenil",
      fr: "Liga MX Femenil",
    },
  },
  {
    slug: "usa.nwsl",
    name: {
      ar: "الدوري الأمريكي النسائي",
      en: "NWSL (USA Women)",
      tr: "NWSL (ABD Kadınlar)",
      id: "NWSL (Sepak Bola Wanita AS)",
      fr: "NWSL (États-Unis féminin)",
    },
  },

  /* ---- 2026-10-20 expansion: women's football completed + real 2nd tiers ----
   * A full-catalogue sweep (180 unpolled slugs × 5 UTC days, zero failed
   * requests) found 37 unpolled competitions carrying fixtures. The five
   * women's additions below finish the job started on 2026-10-19: the tool
   * went from no women's football to nine competitions, including a live
   * FIFA world tournament. fifa.wworld.u17 was the single best find — a FIFA
   * U-17 Women's World Cup returning 4 fixtures on EVERY day of the window.
   * The three men's second tiers are real professional leagues, not filler.
   * Deliberately still excluded: usa.ncaa.m.1 / usa.ncaa.w.1 (US college
   * soccer — 179 fixtures across the window would more than double the feed
   * with content no Arabic-first viewer searches for), eng.fa_qual (amateur
   * qualifying) and the minor Latin American domestic leagues / cups. */
  {
    slug: "fifa.wworld.u17",
    featured: true,
    name: {
      ar: "كأس العالم للسيدات تحت 17 سنة",
      en: "FIFA U-17 Women's World Cup",
      tr: "FIFA U-17 Kadınlar Dünya Kupası",
      id: "Piala Dunia Wanita U-17 FIFA",
      fr: "Coupe du Monde féminine U-17 de la FIFA",
    },
  },
  {
    // 2026-11-08: 100 competitions. The MEN'S U-17 World Cup was missing while the
    // women's (`fifa.wworld.u17`) was polled — the men's/women's PAIR gap again, and
    // the biggest find available: the 2026 edition is hosted in Qatar (Aspire Zone,
    // Doha), group stage 19-27 Nov, 48 teams incl. Saudi Arabia, Qatar, Egypt,
    // Morocco and Algeria. 72 fixtures across a 21-day window, 8 per day.
    slug: "fifa.world.u17",
    featured: true,
    name: {
      ar: "كأس العالم لكرة القدم تحت 17 سنة",
      en: "FIFA U-17 World Cup",
      tr: "FIFA U-17 Dünya Kupası",
      id: "Piala Dunia U-17 FIFA",
      fr: "Coupe du Monde U-17 de la FIFA",
    },
  },
  {
    slug: "eng.w.league_cup",
    name: {
      ar: "كأس الدوري الإنجليزي النسائي",
      en: "Women's League Cup (England)",
      tr: "Kadınlar Lig Kupası (İngiltere)",
      id: "Piala Liga Wanita (Inggris)",
      fr: "Coupe de la Ligue féminine (Angleterre)",
    },
  },
  {
    slug: "fra.w.1",
    name: {
      ar: "الدوري الفرنسي النسائي",
      en: "Première Ligue (France Women)",
      tr: "Première Ligue (Fransa Kadınlar)",
      id: "Première Ligue (Sepak Bola Wanita Prancis)",
      fr: "Première Ligue (France féminine)",
    },
  },
  {
    slug: "aus.w.1",
    name: {
      ar: "الدوري الأسترالي النسائي",
      en: "A-League Women (Australia)",
      tr: "A-League Kadınlar (Avustralya)",
      id: "A-League Wanita (Australia)",
      fr: "A-League féminine (Australie)",
    },
  },
  {
    slug: "can.w.nsl",
    name: {
      ar: "الدوري الكندي النسائي",
      en: "Northern Super League (Canada Women)",
      tr: "Northern Super League (Kanada Kadınlar)",
      id: "Northern Super League (Sepak Bola Wanita Kanada)",
      fr: "Northern Super League (Canada féminine)",
    },
  },
  {
    slug: "ned.w.1",
    name: {
      ar: "الدوري الهولندي النسائي",
      en: "Eredivisie Vrouwen (Netherlands Women)",
      tr: "Eredivisie Vrouwen (Hollanda Kadınlar)",
      id: "Eredivisie Vrouwen (Sepak Bola Wanita Belanda)",
      fr: "Eredivisie Vrouwen (Pays-Bas féminine)",
    },
  },
  {
    slug: "ned.2",
    name: {
      ar: "الدوري الهولندي الدرجة الثانية",
      en: "Eerste Divisie (Netherlands)",
      tr: "Eerste Divisie (Hollanda)",
      id: "Eerste Divisie (Belanda)",
      fr: "Eerste Divisie (Pays-Bas)",
    },
  },
  {
    slug: "fra.2",
    name: {
      ar: "الدوري الفرنسي الدرجة الثانية",
      en: "Ligue 2 (France)",
      tr: "Ligue 2 (Fransa)",
      id: "Ligue 2 (Prancis)",
      fr: "Ligue 2 (France)",
    },
  },
  {
    slug: "bra.2",
    name: {
      ar: "الدوري البرازيلي الدرجة الثانية",
      en: "Brazilian Série B",
      tr: "Brezilya Série B",
      id: "Brasileirão Série B",
      fr: "Championnat du Brésil — Série B",
    },
  },
  {
    slug: "concacaf.central.american.cup",
    name: {
      ar: "كأس الكونكاكاف لأمريكا الوسطى",
      en: "CONCACAF Central American Cup",
      tr: "CONCACAF Orta Amerika Kupası",
      id: "Piala Amerika Tengah CONCACAF",
      fr: "Coupe d'Amérique centrale CONCACAF",
    },
  },
  {
    slug: "usa.open",
    name: {
      ar: "كأس الولايات المتحدة المفتوحة",
      en: "US Open Cup",
      tr: "ABD Açık Kupası",
      id: "Piala Terbuka Amerika Serikat",
      fr: "US Open Cup (Coupe des États-Unis)",
    },
  },
  {
    slug: "bol.copa",
    name: {
      ar: "كأس بوليفيا",
      en: "Copa Bolivia",
      tr: "Bolivya Kupası",
      id: "Piala Bolivia",
      fr: "Coupe de Bolivie",
    },
  },
  {
    slug: "chi.copa_chi",
    name: {
      ar: "كأس تشيلي",
      en: "Copa Chile",
      tr: "Şili Kupası",
      id: "Piala Chile",
      fr: "Coupe du Chili",
    },
  },
  {
    slug: "col.copa",
    name: {
      ar: "كأس كولومبيا",
      en: "Copa Colombia",
      tr: "Kolombiya Kupası",
      id: "Piala Kolombia",
      fr: "Coupe de Colombie",
    },
  },
  {
    slug: "bel.1",
    featured: true,
    name: {
      ar: "الدوري البلجيكي الممتاز",
      en: "Belgian Pro League",
      tr: "Belçika Pro Ligi",
      id: "Liga Pro Belgia",
      fr: "Championnat de Belgique",
    },
  },
  {
    slug: "aus.1",
    name: {
      ar: "الدوري الأسترالي A-League",
      en: "A-League Men",
      tr: "A-League Erkekler",
      id: "A-League Putra",
      fr: "A-League masculine",
    },
  },
  {
    slug: "chi.1",
    name: {
      ar: "الدوري التشيلي",
      en: "Chilean Primera División",
      tr: "Şili Birinci Ligi",
      id: "Primera División Chile",
      fr: "Championnat du Chili",
    },
  },
  {
    slug: "per.1",
    name: {
      ar: "الدوري البيروفي",
      en: "Peruvian Liga 1",
      tr: "Peru Liga 1",
      id: "Liga 1 Peru",
      fr: "Liga 1 du Pérou",
    },
  },
  {
    slug: "par.1",
    name: {
      ar: "الدوري الباراجواياني",
      en: "Paraguayan Primera División",
      tr: "Paraguay Birinci Ligi",
      id: "Primera División Paraguay",
      fr: "Championnat du Paraguay",
    },
  },
  {
    slug: "uru.1",
    name: {
      ar: "الدوري الأوروجواياني",
      en: "Uruguayan Primera División",
      tr: "Uruguay Birinci Ligi",
      id: "Primera División Uruguay",
      fr: "Championnat d'Uruguay",
    },
  },
  {
    slug: "ecu.1",
    name: {
      ar: "الدوري الإكوادوري",
      en: "LigaPro Ecuador",
      tr: "Ekvador LigaPro",
      id: "LigaPro Ekuador",
      fr: "LigaPro Équateur",
    },
  },
  {
    slug: "ven.1",
    name: {
      ar: "الدوري الفنزويلي",
      en: "Venezuelan Primera División",
      tr: "Venezuela Birinci Ligi",
      id: "Primera División Venezuela",
      fr: "Championnat du Venezuela",
    },
  },
  {
    slug: "bol.1",
    name: {
      ar: "الدوري البوليفي",
      en: "Bolivian Liga Profesional",
      tr: "Bolivya Profesyonel Ligi",
      id: "Liga Profesional Bolivia",
      fr: "Championnat de Bolivie",
    },
  },
  {
    slug: "crc.1",
    name: {
      ar: "الدوري الكوستاريكي",
      en: "Costa Rican Primera División",
      tr: "Kosta Rika Birinci Ligi",
      id: "Primera División Kosta Rika",
      fr: "Championnat du Costa Rica",
    },
  },
  /* ---- Added 2026-10-23 (69 -> 78 competitions) ---- */
  {
    slug: "chn.1",
    name: {
      ar: "الدوري الصيني الممتاز",
      en: "Chinese Super League",
      tr: "Çin Süper Ligi",
      id: "Liga Super Tiongkok",
      fr: "Super League chinoise",
    },
  },
  {
    slug: "sco.2",
    name: {
      ar: "دوري الدرجة الأولى الاسكتلندي",
      en: "Scottish Championship",
      tr: "İskoçya Championship",
      id: "Scottish Championship",
      fr: "Scottish Championship",
    },
  },
  {
    slug: "mex.2",
    name: {
      ar: "دوري الدرجة الثانية المكسيكي",
      en: "Liga de Expansión MX",
      tr: "Meksika Liga de Expansión",
      id: "Liga de Expansión MX",
      fr: "Liga de Expansión MX",
    },
  },
  {
    slug: "arg.2",
    name: {
      ar: "دوري الدرجة الثانية الأرجنتيني",
      en: "Argentine Primera Nacional",
      tr: "Arjantin Primera Nacional",
      id: "Primera Nacional Argentina",
      fr: "Primera Nacional argentine",
    },
  },
  {
    slug: "usa.w.usl.1",
    name: {
      ar: "دوري USL سوبرليغ الأمريكي النسائي",
      en: "USL Super League",
      tr: "USL Super League",
      id: "USL Super League",
      fr: "USL Super League",
    },
  },
  {
    slug: "eng.w.fa",
    name: {
      ar: "كأس الاتحاد الإنجليزي النسائي",
      en: "Women's FA Cup",
      tr: "Kadınlar FA Cup",
      id: "Piala FA Wanita",
      fr: "Coupe d'Angleterre féminine",
    },
  },
  {
    slug: "hon.1",
    name: {
      ar: "الدوري الهندوراسي",
      en: "Honduran Liga Nacional",
      tr: "Honduras Liga Nacional",
      id: "Liga Nacional Honduras",
      fr: "Championnat du Honduras",
    },
  },
  {
    slug: "slv.1",
    name: {
      ar: "الدوري السلفادوري",
      en: "Salvadoran Primera División",
      tr: "El Salvador Primera División",
      id: "Primera División El Salvador",
      fr: "Championnat du Salvador",
    },
  },
  {
    slug: "gua.1",
    name: {
      ar: "الدوري الجواتيمالي",
      en: "Guatemalan Liga Nacional",
      tr: "Guatemala Liga Nacional",
      id: "Liga Nacional Guatemala",
      fr: "Championnat du Guatemala",
    },
  },
  {
    slug: "eng.league_cup",
    featured: true,
    name: {
      ar: "كأس رابطة المحترفين الإنجليزية",
      en: "EFL Cup (Carabao Cup)",
      tr: "EFL Kupası (Carabao Cup)",
      id: "Piala EFL (Carabao Cup)",
      fr: "Coupe de la Ligue anglaise (Carabao Cup)",
    },
  },
  {
    slug: "ger.dfb_pokal",
    featured: true,
    name: {
      ar: "كأس ألمانيا",
      en: "DFB-Pokal",
      tr: "DFB-Pokal (Almanya Kupası)",
      id: "DFB-Pokal (Piala Jerman)",
      fr: "Coupe d'Allemagne (DFB-Pokal)",
    },
  },
  {
    slug: "esp.copa_del_rey",
    featured: true,
    name: {
      ar: "كأس ملك إسبانيا",
      en: "Copa del Rey",
      tr: "İspanya Kral Kupası",
      id: "Copa del Rey (Piala Raja Spanyol)",
      fr: "Coupe du Roi d'Espagne",
    },
  },
  {
    slug: "ned.cup",
    name: {
      ar: "كأس هولندا",
      en: "KNVB Cup",
      tr: "KNVB Kupası (Hollanda Kupası)",
      id: "Piala KNVB (Piala Belanda)",
      fr: "Coupe des Pays-Bas (KNVB)",
    },
  },
  {
    slug: "uefa.wchampions",
    featured: true,
    name: {
      ar: "دوري أبطال أوروبا للسيدات",
      en: "UEFA Women's Champions League",
      tr: "UEFA Kadınlar Şampiyonlar Ligi",
      id: "Liga Champions Wanita UEFA",
      fr: "Ligue des Champions féminine de l'UEFA",
    },
  },
  {
    slug: "uefa.w.europa",
    name: {
      ar: "كأس أوروبا للسيدات",
      en: "UEFA Women's Europa Cup",
      tr: "UEFA Kadınlar Avrupa Kupası",
      id: "Piala Europa Wanita UEFA",
      fr: "Coupe d'Europe féminine de l'UEFA",
    },
  },
  {
    slug: "ita.coppa_italia",
    name: {
      ar: "كأس إيطاليا",
      en: "Coppa Italia",
      tr: "İtalya Kupası (Coppa Italia)",
      id: "Coppa Italia (Piala Italia)",
      fr: "Coupe d'Italie (Coppa Italia)",
    },
  },
  {
    slug: "fra.coupe_de_france",
    name: {
      ar: "كأس فرنسا",
      en: "Coupe de France",
      tr: "Fransa Kupası",
      id: "Piala Prancis (Coupe de France)",
      fr: "Coupe de France",
    },
  },
  {
    slug: "mex.copa_mx",
    name: {
      ar: "كأس المكسيك",
      en: "Copa MX",
      tr: "Meksika Kupası",
      id: "Piala Meksiko (Copa MX)",
      fr: "Coupe du Mexique (Copa MX)",
    },
  },
  {
    slug: "arg.copa",
    name: {
      ar: "كأس الأرجنتين",
      en: "Copa Argentina",
      tr: "Arjantin Kupası (Copa Argentina)",
      id: "Piala Argentina (Copa Argentina)",
      fr: "Coupe d'Argentine (Copa Argentina)",
    },
  },
  {
    slug: "rsa.1",
    name: {
      ar: "الدوري الجنوب أفريقي الممتاز",
      en: "South African Premiership",
      tr: "Güney Afrika Premier Ligi",
      id: "Liga Premier Afrika Selatan",
      fr: "Premier League sud-africaine",
    },
  },
  {
    slug: "ind.2",
    name: {
      ar: "دوري الدرجة الأولى الهندي (آي ليج)",
      en: "I-League (India)",
      tr: "I-League (Hindistan 2. Lig)",
      id: "I-League (Liga Kedua India)",
      fr: "I-League (2e division indienne)",
    },
  },
  {
    slug: "sco.cis",
    name: {
      ar: "كأس رابطة اسكتلندا",
      en: "Scottish League Cup",
      tr: "İskoçya Lig Kupası",
      id: "Piala Liga Skotlandia",
      fr: "Coupe de la Ligue écossaise",
    },
  },
  {
    slug: "bra.copa_do_brazil",
    name: {
      ar: "كأس البرازيل",
      en: "Copa do Brasil",
      tr: "Brezilya Kupası (Copa do Brasil)",
      id: "Piala Brasil (Copa do Brasil)",
      fr: "Coupe du Brésil (Copa do Brasil)",
    },
  },
  {
    slug: "esp.copa_de_la_reina",
    name: {
      ar: "كأس ملكة إسبانيا (نسائي)",
      en: "Copa de la Reina (Spain)",
      tr: "İspanya Kraliçe Kupası (Copa de la Reina)",
      id: "Piala Ratu Spanyol (Copa de la Reina)",
      fr: "Coupe de la Reine (Copa de la Reina)",
    },
  },
  {
    slug: "uefa.nations",
    featured: true,
    name: {
      ar: "دوري الأمم الأوروبية",
      en: "UEFA Nations League",
      tr: "UEFA Uluslar Ligi",
      id: "UEFA Nations League",
      fr: "Ligue des Nations de l'UEFA",
    },
  },
  {
    slug: "concacaf.nations.league",
    name: {
      ar: "دوري أمم الكونكاكاف",
      en: "CONCACAF Nations League",
      tr: "CONCACAF Uluslar Ligi",
      id: "CONCACAF Nations League",
      fr: "Ligue des Nations de la CONCACAF",
    },
  },
  {
    slug: "afc.saff.championship",
    name: {
      ar: "بطولة اتحاد جنوب آسيا (ساف)",
      en: "SAFF Championship (South Asia)",
      tr: "SAFF Şampiyonası (Güney Asya)",
      id: "SAFF Championship (Asia Selatan)",
      fr: "Championnat de la SAFF (Asie du Sud)",
    },
  },
  {
    slug: "arg.supercopa",
    name: {
      ar: "كأس السوبر الأرجنتيني",
      en: "Argentine Supercopa",
      tr: "Arjantin Süper Kupası",
      id: "Piala Super Argentina",
      fr: "Supercoupe d'Argentine",
    },
  },
  {
    // 2026-11-07: 99 competitions. The FA Cup was listed as "idle, safe to add"
    // for weeks; its first round proper landed in-window with 39 real fixtures
    // (Leicester City at Oxford City, Sheffield Wednesday at Oldham Athletic).
    slug: "eng.fa",
    name: {
      ar: "كأس الاتحاد الإنجليزي",
      en: "FA Cup",
      tr: "FA Cup (İngiltere)",
      id: "Piala FA Inggris",
      fr: "Coupe d'Angleterre (FA Cup)",
    },
  },
  {
    // 2026-11-20: 105. Re-probed the whole 220-slug ESPN catalogue over the
    // 3-day window. Seven unpolled slugs carried fixtures; three passed the
    // content check:
    //   • club.friendly — international club friendlies. The only source of
    //     big-club warm-up games in November/winter break windows (this window:
    //     IFK Norrköping v KuPS). Sibling of fifa.friendly, which is already polled.
    //   • usa.usl.1 — USL Championship, the US men's second tier. The tool already
    //     polls usa.1 (MLS) and usa.w.usl.1 (women), so the men's second tier was
    //     the one hole in US club coverage.
    //   • swe.1.promotion.relegation — the Allsvenskan/Superettan play-off. Real
    //     two-legged competitive football, and swe.1 is already polled.
    // Rejected after reading the fixtures: usa.ncaa.m.1 / usa.ncaa.w.1 (48 rows of
    // US college soccer), eng.5 (National League, semi-pro) and arg.3 (Primera B
    // Metropolitana — Deportivo Armenio, Real Pilar: semi-pro, not the audience).
    slug: "club.friendly",
    name: {
      ar: "مباريات ودية بين الأندية",
      en: "Club Friendlies",
      tr: "Kulüp Hazırlık Maçları",
      id: "Laga Uji Coba Klub",
      fr: "Matchs amicaux de clubs",
    },
  },
  {
    slug: "usa.usl.1",
    name: {
      ar: "دوري USL الأمريكي (الدرجة الثانية)",
      en: "USL Championship (USA, 2nd tier)",
      tr: "USL Championship (ABD 2. lig)",
      id: "USL Championship (AS, kasta 2)",
      fr: "USL Championship (2e division, États-Unis)",
    },
  },
  {
    slug: "swe.1.promotion.relegation",
    name: {
      ar: "ملحق الصعود والهبوط السويدي",
      en: "Swedish Promotion/Relegation Play-off",
      tr: "İsveç Yükselme/Düşme Play-off",
      id: "Play-off Promosi/Degradasi Swedia",
      fr: "Barrages de promotion/relégation (Suède)",
    },
  },
  {
    slug: "fifa.friendly.w",
    name: {
      ar: "المباريات الدولية الودية للسيدات",
      en: "Women's International Friendlies",
      tr: "Kadınlar Uluslararası Hazırlık Maçları",
      id: "Laga Uji Coba Internasional Wanita",
      fr: "Matchs amicaux internationaux féminins",
    },
  },
  {
    slug: "fifa.wwcq.ply",
    name: {
      ar: "تصفيات كأس العالم للسيدات — الملحق",
      en: "Women's World Cup Qualifying Play-offs",
      tr: "Kadınlar Dünya Kupası Elemeleri Play-off",
      id: "Play-off Kualifikasi Piala Dunia Wanita",
      fr: "Barrages de qualification à la Coupe du Monde féminine",
    },
  },
  {
    slug: "fifa.wworldq.uefa",
    name: {
      ar: "تصفيات كأس العالم للسيدات — أوروبا",
      en: "Women's World Cup Qualifiers — UEFA",
      tr: "Kadınlar Dünya Kupası Elemeleri — UEFA",
      id: "Kualifikasi Piala Dunia Wanita — UEFA",
      fr: "Éliminatoires de la Coupe du Monde féminine — UEFA",
    },
  },
  {
    slug: "concacaf.womens.championship",
    name: {
      ar: "كأس الكونكاكاف للسيدات",
      en: "CONCACAF W Championship",
      tr: "CONCACAF Kadınlar Şampiyonası",
      id: "CONCACAF W Championship",
      fr: "Championnat CONCACAF féminin",
    },
  },
  {
    slug: "nor.1.promotion.relegation",
    name: {
      ar: "ملحق الصعود والهبوط النرويجي",
      en: "Norwegian Promotion/Relegation Play-off",
      tr: "Norveç Yükselme/Düşme Play-off",
      id: "Play-off Promosi/Degradasi Norwegia",
      fr: "Barrages de promotion/rélégation (Norvège)",
    },
  },
  {
    slug: "ita.super_cup",
    name: {
      ar: "كأس السوبر الإيطالي",
      en: "Supercoppa Italiana",
      tr: "İtalya Süper Kupası",
      id: "Piala Super Italia",
      fr: "Supercoupe d'Italie",
    },
  },
  {
    slug: "ned.w.knvb_cup",
    name: {
      ar: "كأس هولندا للسيدات",
      en: "KNVB Cup (Netherlands Women)",
      tr: "KNVB Kupası (Hollanda Kadınlar)",
      id: "Piala KNVB (Sepak Bola Wanita Belanda)",
      fr: "Coupe KNVB (Pays-Bas féminine)",
    },
  },
  {
    slug: "fifa.intercontinental_cup",
    name: {
      ar: "كأس إنتركونتيننتال للأندية (فيفا)",
      en: "FIFA Intercontinental Cup",
      tr: "FIFA Kıtalararası Kulüp Kupası",
      id: "Piala Interkontinental FIFA",
      fr: "Coupe Intercontinentale de la FIFA",
    },
  },
  {
    slug: "fifa.w.champions_cup",
    name: {
      ar: "كأس أبطال الأندية للسيدات (فيفا)",
      en: "FIFA Women's Champions Cup",
      tr: "FIFA Kadınlar Şampiyonlar Kupası",
      id: "Piala Juara Wanita FIFA",
      fr: "Coupe des Champions Féminine de la FIFA",
    },
  },
  {
    slug: "bra.camp.paulista",
    name: {
      ar: "بطولة ولاية ساو باولو (باوليستا)",
      en: "Campeonato Paulista",
      tr: "Campeonato Paulista (São Paulo eyalet şampiyonası)",
      id: "Campeonato Paulista (kejuaraan negara bagian São Paulo)",
      fr: "Championnat de l'État de São Paulo (Paulista)",
    },
  },
  {
    slug: "bra.camp.carioca",
    name: {
      ar: "بطولة ولاية ريو دي جانيرو (كاريوكا)",
      en: "Campeonato Carioca",
      tr: "Campeonato Carioca (Rio de Janeiro eyalet şampiyonası)",
      id: "Campeonato Carioca (kejuaraan negara bagian Rio de Janeiro)",
      fr: "Championnat de l'État de Rio de Janeiro (Carioca)",
    },
  },
  {
    slug: "bra.camp.mineiro",
    name: {
      ar: "بطولة ولاية ميناس جيرايس (مينيرو)",
      en: "Campeonato Mineiro",
      tr: "Campeonato Mineiro (Minas Gerais eyalet şampiyonası)",
      id: "Campeonato Mineiro (kejuaraan negara bagian Minas Gerais)",
      fr: "Championnat de l'État du Minas Gerais (Mineiro)",
    },
  },
  {
    // 2026-12-11: 122 competitions. Completes the four Brazilian state championships
    // (paulista / carioca / mineiro were added 2026-12-05). It was left out then because
    // a 61-day probe returned 0 — that was a snapshot between seasons, not a property of
    // the competition. `probe_idle 31` now returns 6 fixtures on 2027-01-09 with Grêmio
    // and Internacional, i.e. exactly the clubs the other three state championships
    // carry. Same rule as ever: an idle result is a window snapshot, re-probe it.
    // ⚠️ Renders nothing on ship day — the round is ~29 days out, outside the 3-day tab strip.
    slug: "bra.camp.gaucho",
    name: {
      ar: "بطولة ولاية ريو غراندي دو سول (غاوتشو)",
      en: "Campeonato Gaúcho",
      tr: "Campeonato Gaúcho (Rio Grande do Sul eyalet şampiyonası)",
      id: "Campeonato Gaúcho (kejuaraan negara bagian Rio Grande do Sul)",
      fr: "Championnat de l'État du Rio Grande do Sul (Gaúcho)",
    },
  },
  {
    // 2026-12-07: 120 competitions. Found by probe_cups.py, not by the league sweep —
    // it is a single-match competition: one real fixture in a 25-day window,
    // Sol de América vs Club Olimpia on 2026-12-11 23:00Z, i.e. two Paraguayan
    // Primera División clubs (par.1 is already polled). Same precedent as
    // arg.supercopa: for a cup, judge the fixture, never the count.
    // ⚠️ Renders nothing on ship day — D+4 is outside the 3-day tab strip. Expected.
    slug: "par.1.supercopa",
    name: {
      ar: "كأس السوبر الباراغوياني",
      en: "Paraguayan Supercopa",
      tr: "Paraguay Süper Kupası",
      id: "Piala Super Paraguay",
      fr: "Supercoupe du Paraguay",
    },
  },
  {
    // 2026-12-08: 121 competitions. Found by probe_idle.py 31 (the wide-window probe):
    // `afc.asian.cup` is the AFC Asian Cup itself — the tool polled the AFC Champions
    // League, the AFC Cup, the SAFF Championship and the AFC World Cup qualifiers, but not
    // Asia's flagship national-team tournament. Group stage starts 2027-01-07 in Saudi
    // Arabia; four fixtures sit in the 31-day window (Saudi Arabia vs Palestine, Bahrain vs
    // North Korea, Kuwait vs Oman, Uzbekistan vs Jordan) — six Arab national teams, i.e. the
    // highest-value axis for this audience. Same class of find as `fifa.world.u17` (11-08)
    // and `eng.fa` (11-07): the 3-day sweep cannot see a round that starts a month out.
    // ⚠️ ESPN ships these as provisional group fixtures whose status description is
    // "Postponed" until the draw is final — the route now treats Postponed/Cancelled/
    // Suspended as not-started so a placeholder can never render as a finished 0-0 result.
    // ⚠️ Renders nothing on ship day — D+30 is far outside the 3-day tab strip. Expected.
    slug: "afc.asian.cup",
    featured: true,
    name: {
      ar: "كأس آسيا",
      en: "AFC Asian Cup",
      tr: "AFC Asya Kupası",
      id: "Piala Asia AFC",
      fr: "Coupe d'Asie AFC",
    },
  },

  {
    // 2026-12-13: 123 competitions. Found by probe_idle.py 60 (the 2-month window).
    // Spanish Supercopa semifinals: Barcelona v Atlético Madrid (2027-02-02) and
    // Real Sociedad v Real Madrid (2027-02-03). Not reachable by a 3-day sweep in
    // December; ESPN's venue field for these rows is still a placeholder, the teams
    // and dates are real. Same class as esp.super_cup's siblings in Italy/Paraguay:
    // for a cup, judge the fixture, never the in-window count.
    // ⚠️ Renders nothing on ship day — D+51 is far outside the 3-day tab strip.
    slug: "esp.super_cup",
    featured: true,
    name: {
      ar: "كأس السوبر الإسباني",
      en: "Spanish Supercopa",
      tr: "İspanya Süper Kupası",
      id: "Piala Super Spanyol",
      fr: "Supercoupe d'Espagne",
    },
  },
  {
    // 2026-12-13: 124 competitions. probe_idle.py 60 — one real fixture,
    // Flamengo v Palmeiras on 2027-01-24 (Supercopa Rei, Brazil's season opener).
    // Two of Brazil's biggest clubs, i.e. the same audience as bra.1/bra.2 which are
    // already polled. Same precedent as par.1.supercopa and ita.super_cup:
    // a single-match cup is judged by the fixture.
    // ⚠️ Renders nothing on ship day — D+42. Expected.
    slug: "bra.supercopa_do_brazil",
    name: {
      ar: "كأس السوبر البرازيلي",
      en: "Brazilian Supercopa Rei",
      tr: "Brezilya Süper Kupası (Supercopa Rei)",
      id: "Piala Super Brasil (Supercopa Rei)",
      fr: "Supercoupe du Brésil (Supercopa Rei)",
    },
  },
  {
    // 2026-12-13: 125 competitions. probe_idle.py 60 — the NWSL Challenge Cup,
    // Gotham FC at Kansas City Current on 2027-02-07. usa.nwsl (the regular season)
    // is already polled, and the catalogue already carries women's cups
    // (ned.w.knvb_cup, fifa.w.champions_cup, eng.w.league_cup) — this closes the same
    // gap for the US women's pyramid. Real clubs, real date; no placeholders.
    // ⚠️ Renders nothing on ship day — D+56. Expected.
    slug: "usa.nwsl.cup",
    name: {
      ar: "كأس تحدي الدوري الأمريكي للسيدات",
      en: "NWSL Challenge Cup",
      tr: "NWSL Challenge Cup",
      id: "NWSL Challenge Cup",
      fr: "NWSL Challenge Cup",
    },
  },
  {
    // 2026-12-16: 126 competitions. Found by probe_idle.py 90 (the 3-month window).
    // CONMEBOL Recopa Sudamericana (the continental super cup): Boca Juniors v Palmeiras
    // on 2027-02-17 and the return leg on 2027-02-24. Two of South America's biggest
    // clubs — the same audience as conmebol.libertadores / conmebol.sudamericana which
    // are already polled. Judge a two-legged cup by the fixture, not the count.
    // ⚠️ Renders nothing on ship day — D+63 is far outside the 3-day tab strip.
    slug: "conmebol.recopa",
    featured: true,
    name: {
      ar: "ريكوبا سودأمريكانا (كأس السوبر القاري)",
      en: "CONMEBOL Recopa Sudamericana",
      tr: "CONMEBOL Recopa Sudamericana",
      id: "CONMEBOL Recopa Sudamericana",
      fr: "CONMEBOL Recopa Sudamericana",
    },
  },
  {
    // 2026-12-16: 127 competitions. probe_idle.py 90 — the SheBelieves Cup
    // (United States, Canada, Japan, South Korea; 2027-02-28..2027-03-06).
    // A women's national-team tournament with four recognised sides; the women's
    // axis has been the cheapest win on every expansion pass.
    // ⚠️ Renders nothing on ship day — D+74. Expected.
    slug: "fifa.shebelieves",
    name: {
      ar: "بطولة شيبليفس الدولية للسيدات",
      en: "SheBelieves Cup",
      tr: "SheBelieves Kupası",
      id: "Piala SheBelieves",
      fr: "SheBelieves Cup",
    },
  },
  {
    // 2026-12-18: 128 competitions. Found by the standard 3-day whole-catalogue sweep
    // (probe_espn_leagues.py) — the only non-reject unpolled candidate. Argentine
    // Trofeo de Campeones: River Plate v Belgrano (Córdoba), 2026-12-19 23:00Z — a
    // one-off Argentine trophy final between two Primera División clubs (both already
    // covered by arg.1). It lands INSIDE the 3-day window, so it renders on ship day+1.
    slug: "arg.trofeo_de_la_campeones",
    featured: true,
    name: {
      ar: "كأس أبطال الأرجنتين (تروفييو دي كامبيونس)",
      en: "Argentine Trofeo de Campeones",
      tr: "Arjantin Trofeo de Campeones",
      id: "Trofeo de Campeones Argentina",
      fr: "Trophée des Champions argentin",
    },
  },
  {
    // 2026-12-18: 129 competitions. The pairs probe (probe_pairs.py 21 3, 108 gender
    // pairs, 0 UNREACHABLE) left only two slugs that exist: usa.w.1 (idle) and this.
    // A 130-day probe returned 104 fixtures from 2027-03-02 (Romania at Albania,
    // France at England, Romania at Belgium …) — the UEFA Women's Nations League.
    // ⚠️ Renders nothing on ship day — the window opens 2027-03-02 (D+74).
    slug: "uefa.w.nations",
    featured: true,
    name: {
      ar: "دوري الأمم الأوروبية للسيدات",
      en: "UEFA Women's Nations League",
      tr: "UEFA Kadınlar Uluslar Ligi",
      id: "UEFA Women's Nations League",
      fr: "Ligue des nations féminine de l'UEFA",
    },
  },

];

/** Fast lookup: ESPN slug → LeagueDef */
export const LEAGUE_BY_SLUG: Record<string, LeagueDef> = Object.fromEntries(
  LEAGUES.map((l) => [l.slug, l])
);

/** All ESPN slugs we poll, in priority order. */
export const LEAGUE_SLUGS: string[] = LEAGUES.map((l) => l.slug);
