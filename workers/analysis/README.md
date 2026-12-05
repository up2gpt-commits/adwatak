# adwatak-analysis Worker — Phase 2A

A standalone Cloudflare Worker for the daily gold analysis. It is intentionally
separate from the OpenNext site worker.

**Phase 2A scope**
- D1 schema + migrations.
- KV cache design.
- API routes + seed data.
- Cron skeleton with New York timezone / DST / NYSE–COMEX holiday checks.
- Yahoo Finance + Google News fetchers with fallbacks and KV cache.
- Deterministic fallback report when `DEEPSEEK_API_KEY` is missing or AI fails.
- Idempotency locks + generation runs.
- Small admin status/retry API.
- Tests.

**Not in this phase:** DeepSeek secret, FCM, site proxy, Android changes, D1/KV
production creation, deployment. The public site remains on sample data +
`noindex` + the trial banner until real generation is verified.

---

## Architecture

```text
Cloudflare Cron (14:30 / 15:30 / 16:30 UTC, Mon–Fri)
        │
        ▼
adwatak-analysis Worker
  1. checks America/New_York (10:30 primary, 11:30 retry)
  2. checks NYSE/COMEX full-day holidays
  3. acquires a D1 lock for (date, ar)
  4. loads Yahoo GC=F + EGP=X + Google News RSS
  5. computes snapshot / indicators / pivot levels
  6. calls DeepSeek once (if key exists)
  7. validates JSON, falls back deterministically if needed
        │
        ├── D1 daily_reports + generation_runs
        ├── KV analysis:latest:ar / analysis:date:*
        └── future: FCM push
        │
        ▼
adwatak.cloud/api/analysis (site proxy — phase 2B)
        │
        ▼
Gramak Android app (phase 2B)
```

---

## Files

```text
workers/analysis/
├─ migrations/0001_initial.sql
├─ scripts/build-seed.mjs
├─ seed/latest.json
├─ seed/date-2026-12-03.json
├─ src/
│  ├─ index.ts                  # fetch + scheduled handlers
│  ├─ config.ts
│  ├─ types.ts
│  ├─ schema.ts                 # Zod AI/report schemas
│  ├─ http.ts                   # JSON, CORS, ETag, auth helpers
│  ├─ routes/
│  │  ├─ analysis.ts
│  │  └─ admin.ts
│  └─ lib/
│     ├─ time.ts                # NY wall clock / DST-safe conversion
│     ├─ holidays.ts            # NYSE + COMEX 2026–2027
│     ├─ market-data.ts         # Yahoo / gold worker / FX / Google News
│     ├─ indicators.ts          # snapshot, RSI, SMA, volatility, levels
│     ├─ prompt.ts
│     ├─ deepseek.ts
│     ├─ fallback.ts
│     ├─ repository.ts          # D1 + KV + idempotency
│     └─ generator.ts
├─ test/                        # 32 unit tests
├─ wrangler.jsonc
├─ tsconfig.json
├─ vitest.config.ts
├─ .dev.vars.example
└─ package.json
```

The only changes outside this folder are two isolation entries:

```json
// tsconfig.json
"exclude": ["node_modules", "workers"]

// eslint.config.mjs
"workers/**"
```

They keep the Next.js typecheck/lint from compiling the separate Worker package.
No site route/page was modified.

---

## API

All endpoints are served by this Worker. The public site proxy will expose them
at `https://adwatak.cloud/api/analysis/...` in phase 2B.

| Method | Path | Notes |
|---|---|---|
| GET | `/api/analysis/latest?lang=ar` | latest published report |
| GET | `/api/analysis/{YYYY-MM-DD}?lang=ar` | report by date |
| GET | `/api/analysis/archive?lang=ar&page=1&limit=8` | archive + pagination |
| GET | `/api/analysis/health` | DB/KV/last run/next expected |
| GET | `/api/admin/analysis/status` | protected status |
| POST | `/api/admin/analysis/run` | protected retry/force run |

- `lang=en` returns `400 INVALID_LANG` until Phase 3.
- Reports include `ETag`, `Cache-Control`, CORS and `If-None-Match` → 304.
- The report schema matches `docs/analysis/API_CONTRACT.md`; the Worker adds the
  full app snapshot fields (`sma7Egp21`, `rsi14`, `change7dPercent`, etc.).

### Admin examples

```bash
curl -s -H "Authorization: Bearer $CRON_SECRET" \
  http://localhost:8787/api/admin/analysis/status

curl -s -X POST \
  -H "Authorization: Bearer $CRON_SECRET" \
  -H "content-type: application/json" \
  -d '{"force":true}' \
  http://localhost:8787/api/admin/analysis/run
```

`force` bypasses an existing published report for the same date; it does not
bypass the lock safety of a concurrent run.

---

## Data sources and fallback

| Data | Primary | Fallback 1 | Fallback 2 |
|---|---|---|---|
| Gold candles | Yahoo `GC=F` (`query1`, then `query2`) | adwatak gold Worker `/history` (SAR/g 24K converted to USD/oz) | KV `market:gold:latest` |
| USD/EGP | Yahoo `EGP=X` | `open.er-api.com/v6/latest/USD` | `@fawazahmed0/currency-api` then KV |
| News | Google News RSS (Arabic) | SNA Business RSS (Sky News Arabia economy) | Argaam Market Pulse, then KV |

- Google News returns `503` to Cloudflare egress IPs while the same URL works
  from a normal network. The two Arabic financial feeds above were verified
  from inside a Cloudflare Worker, so they fill the news section when Google
  is unavailable. Fallback items are ranked by gold/macro relevance.
- All fetches have a 15s timeout and a browser User-Agent.
- Successful market data is cached in KV for 3 days.
- If gold or FX completely fail, the run is marked failed and retried by the
  cron retry window; no stale report is published as today's report.
- If `DEEPSEEK_API_KEY` is missing or the AI fails after 2 attempts, a
  deterministic fallback report is published with `isFallback: true`.
- Data quality (`ok` / `degraded`) is stored in D1 `daily_reports` and
  `generation_runs`, not exposed as a new app field yet.

---

## Cron, DST and holidays

`wrangler.jsonc` has three UTC triggers on weekdays:

```text
30 14 * * 1-5   # 10:30 EDT primary / 09:30 EST skip
30 15 * * 1-5   # 10:30 EST primary / 11:30 EDT retry
30 16 * * 1-5   # 11:30 EST retry
```

The Worker checks `America/New_York` itself:

- `10:30` New York → primary generation.
- `11:30` New York → retry only if no published report exists.
- Weekend or NYSE/COMEX full-day holiday → skip.
- The report date is the New York date, not the UTC date.
- `nextExpectedAt` is computed at 10:30 New York on the next COMEX trading day.

Holiday lists are in `src/lib/holidays.ts` for 2026 and 2027. Early-close days
are not included because 10:30 is before every early close.

---

## D1

Tables created by `migrations/0001_initial.sql`:

- `daily_reports` — one row per `(report_date, lang)`, payload JSON, status,
  fallback flag, data quality, tokens, lock, published time.
- `generation_runs` — every cron/admin attempt with status, duration, tokens
  and error.

Idempotency:

1. `INSERT OR IGNORE` acquires a 15-minute lock.
2. An existing published row is skipped unless `force`.
3. A live `generating` lock is skipped; an expired lock is reclaimed.
4. The unique `(report_date, lang)` constraint is the final guard.

---

## KV

| Key | Value |
|---|---|
| `analysis:latest:ar` | latest published report JSON |
| `analysis:date:YYYY-MM-DD:ar` | report JSON |
| `market:gold:latest` | last good gold series (3-day TTL) |
| `market:fx:latest` | last good FX series (3-day TTL) |
| `market:news:ar:latest` | last good news list (3-day TTL) |

D1 is authoritative; KV is the fast read path.

---

## Local setup

```bash
cd /home/ops123/adwatak/workers/analysis
npm install
cp .dev.vars.example .dev.vars
# .dev.vars is gitignored; leave DEEPSEEK_API_KEY empty for a fallback test.

npm run db:migrate:local
npm run db:seed:local
npm run dev
```

Then:

```bash
curl -s http://localhost:8787/api/analysis/latest?lang=ar | jq
curl -s http://localhost:8787/api/analysis/2026-12-03?lang=ar | jq
curl -s http://localhost:8787/api/analysis/archive?lang=ar | jq
curl -s http://localhost:8787/api/analysis/health | jq
```

Manual generation without an AI key produces a deterministic fallback report:

```bash
curl -s -X POST \
  -H "Authorization: Bearer local-dev-secret" \
  -H "content-type: application/json" \
  -d '{"force":true}' \
  http://localhost:8787/api/admin/analysis/run | jq
```

Tests:

```bash
npm run typecheck
npm test
```

---

## Cloudflare setup

Run these from `workers/analysis` with a scoped token. Do not put secrets in
the repo or in chat.

```bash
npx wrangler d1 create adwatak-analysis
npx wrangler kv namespace create CACHE
```

Update `wrangler.jsonc` with the returned `database_id` and KV `id`.

```bash
npm run db:migrate:remote

# Demo seed only. It overwrites reports for the same dates, so never run it
# against a database that already has real published reports.
SEED_CONFIRM=yes npm run db:seed:remote

npx wrangler secret put DEEPSEEK_API_KEY
npx wrangler secret put CRON_SECRET

npm run deploy
```

The deploy creates the separate `adwatak-analysis` Worker and its cron triggers.
`workers_dev: true` gives a `*.workers.dev` URL for testing.

For a custom API origin, uncomment in `wrangler.jsonc`:

```jsonc
"routes": [{ "pattern": "analysis.adwatak.cloud", "custom_domain": true }]
```

Then point the site proxy to `https://analysis.adwatak.cloud`.

### Site proxy (phase 2B, not implemented)

The public API should stay at `https://adwatak.cloud/api/analysis/...`. Add a
small Next.js route later that proxies to this Worker, either with a service
binding or a fetch to the custom origin. The app then uses one stable URL.

Example fetch proxy (after the Worker has a custom origin):

```ts
// src/app/api/analysis/[...path]/route.ts (phase 2B)
const ORIGIN = process.env.ANALYSIS_API_ORIGIN || "https://analysis.adwatak.cloud";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const incoming = new URL(request.url);
  const target = new URL(`/api/analysis/${path.join("/")}`, ORIGIN);
  target.search = incoming.search;
  const response = await fetch(target, {
    headers: { "if-none-match": request.headers.get("if-none-match") || "" },
  });
  return new Response(response.body, response);
}
```

Do not add this route until the Worker is deployed and seeded; the site must
remain on sample data until then.

---

## Deployment checklist

- [ ] Create D1 + KV and update `wrangler.jsonc`.
- [ ] Apply migration + seed (local first, then remote).
- [ ] Set `CRON_SECRET` and `DEEPSEEK_API_KEY` secrets.
- [ ] Deploy the Worker.
- [ ] Verify `/api/analysis/latest`, `/archive`, `/health` on the Worker URL.
- [ ] Verify an admin force run writes a published report.
- [ ] Add the site proxy at `/api/analysis/...`.
- [ ] Switch the site from sample data to the proxy and remove `noindex` + the
      trial banner only after the first real report is verified.
- [ ] Add FCM in Phase 2B.

---

## Known Phase 2A boundaries

- `lang=en` is intentionally rejected.
- No FCM/service account yet.
- No site proxy yet; the public site is unchanged.
- No production D1/KV yet; commands above are for the local agent/operator.
- The fallback report is deliberately conservative and marked `isFallback`.
- Cloudflare free-plan CPU limits may be tight for the AI path; verify on the
  target plan before production.
