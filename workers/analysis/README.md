# adwatak-analysis Worker — Phase 2B

A standalone Cloudflare Worker for the daily gold analysis. It is intentionally
separate from the OpenNext site worker.

**What it does**
- D1 schema + migrations.
- KV cache.
- API routes + seed data.
- Cron with New York timezone / DST / NYSE–COMEX holiday checks.
- Yahoo Finance + Google News fetchers with fallbacks and KV cache.
- Deterministic fallback report when `DEEPSEEK_API_KEY` is missing or AI fails.
- Idempotency locks + generation runs.
- Event-based FCM push once per published report (HTTP v1, topic message).
- Small admin status / retry / push API.
- Tests.

The public API is proxied at `https://adwatak.cloud/api/analysis/...`; the
Gramak Android app reads that stable URL. English is still Phase 3.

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
        ├── D1 daily_reports + generation_runs + push state
        ├── KV analysis:latest:ar / analysis:date:* / fcm token
        └── FCM HTTP v1 topic push (Arabic + English topics)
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
├─ migrations/0002_push.sql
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
│     ├─ repository.ts          # D1 + KV + idempotency + push state
│     ├─ fcm.ts                 # FCM HTTP v1 JWT, token cache, message
│     ├─ push.ts                # publish-time push idempotency
│     ├─ advisor.ts             # server-side AI advisor + daily quota
│     └─ generator.ts
├─ test/                        # 51 unit tests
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
| POST | `/api/analysis/advisor` | server-side AI advisor (rate-limited) |
| GET | `/api/admin/analysis/status` | protected status + FCM/push state |
| POST | `/api/admin/analysis/run` | protected retry/force run |
| POST | `/api/admin/analysis/push` | protected send/resend latest report push |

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

# Send the latest report push now (no regeneration).
curl -s -X POST \
  -H "Authorization: Bearer $CRON_SECRET" \
  -H "content-type: application/json" \
  -d '{"force":true}' \
  http://localhost:8787/api/admin/analysis/push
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
30 14 * * MON-FRI   # 10:30 EDT primary / 09:30 EST skip
30 15 * * MON-FRI   # 10:30 EST primary / 11:30 EDT retry
30 16 * * MON-FRI   # 11:30 EST retry
```

Use `MON-FRI`, never `1-5`: Cloudflare numbers weekdays 1 = Sunday through
7 = Saturday, so `1-5` fires Sunday–Thursday and skips every Friday.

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

Tables created by `migrations/0001_initial.sql`, plus the push columns added by
`migrations/0002_push.sql`:

- `daily_reports` — one row per `(report_date, lang)`, payload JSON, status,
  fallback flag, data quality, tokens, lock, published time, push time/error.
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
| `fcm:token:<service-account-email>` | cached Google OAuth token (expires with the token) |

D1 is authoritative; KV is the fast read path.

---

## AI advisor (server-side)

`POST /api/analysis/advisor` keeps the DeepSeek key off Android. The app sends:

```json
{
  "question": "أشتري سبيكة ولا جنيه؟",
  "lang": "ar",
  "current21": 5750,
  "ounce": 3800
}
```

The Worker answers with `{ "answer", "source", "remaining", "disclaimer" }`.
`source` is `ai` when DeepSeek answered and `fallback` when the key is missing
or the provider failed. The deterministic fallback still includes the
investment disclaimer.

- Limit: 15 questions per IP per UTC day (KV, best-effort).
- Question length: 3–500 characters.
- `lang=en` is supported for the advisor even though the daily report is still
  Arabic-only.
- `DEEPSEEK_API_KEY` stays a Cloudflare secret; it is never shipped in the APK.

---

## FCM push (event-based)

A notification is sent once per language, immediately after a report is
published. Arabic uses `daily-analysis-ar` and English uses
`daily-analysis-en`; the app subscribes only to its current UI language. The
same topic message covers both app states:

- **App closed / background:** FCM displays the notification in the
  `dahabak_daily_analysis` channel.
- **App open:** `GramakMessagingService` receives the message and displays the
  notification itself.
- **Tap:** the `com.example.OPEN_ANALYSIS` action opens the Analysis tab.

### Server configuration

> **Current deployment:** Firebase project `testers-ar`, Android app
> `com.aistudio.goldlive.egp` (app id
> `1:653000480123:android:75932464122c1cb41e59de`), topics
> `daily-analysis-ar` and `daily-analysis-en`. To move to a dedicated Gramak project later, replace
> both `app/google-services.json` and the Worker's
> `FCM_SERVICE_ACCOUNT_JSON` secret; no code change is needed.

1. Create/select a Firebase project and add an Android app with package
   `com.aistudio.goldlive.egp`.
2. Enable **Cloud Messaging**.
3. In Google Cloud, create a service account with the **Firebase Cloud
   Messaging API Admin** role.
4. Download its JSON key. Do not paste it into chat or commit it.
5. Store the entire JSON as a Cloudflare secret:

   ```bash
   cd workers/analysis
   npx wrangler secret put FCM_SERVICE_ACCOUNT_JSON < /path/to/service-account.json
   ```

   `FCM_PROJECT_ID` is optional; the Worker reads `project_id` from the service
   account. If you prefer to set it explicitly:
   `npx wrangler secret put FCM_PROJECT_ID`.
6. Apply the new migration and deploy:

   ```bash
   npm run db:migrate:remote
   npm run deploy
   ```

7. Verify configuration and send a test push without regenerating a report:

   ```bash
   curl -s -H "Authorization: Bearer $CRON_SECRET" \
     https://adwatak-analysis.adwatak.workers.dev/api/admin/analysis/status

   curl -s -X POST \
     -H "Authorization: Bearer $CRON_SECRET" \
     -H "content-type: application/json" \
     -d '{"force":true}' \
     https://adwatak-analysis.adwatak.workers.dev/api/admin/analysis/push
   ```

   A successful response includes `"status":"sent"` and an FCM message ID.

### Android configuration

1. Download `google-services.json` for package `com.aistudio.goldlive.egp` from
   the same Firebase project.
2. Place it at `app/google-services.json` in the Gramak repo. It stays
   client-side and is gitignored.
3. Rebuild and install the app. The app subscribes to the topic matching the
   current UI language (`daily-analysis-ar` or `daily-analysis-en`) and switches
   topics when the language changes; the notification channel is created by
   `GoldApplication`.
4. Test with the admin push endpoint above while the app is open and
   backgrounded. Android does not deliver FCM to a force-stopped app until the
   user opens it again.

If `google-services.json` is missing, Gradle prints a warning and the app still
builds; Firebase messaging stays inactive until the file is added.

If a test emulator logs `SERVICE_VERSION_UPDATE_REQUIRED` for Google Play
services, update Play Services on that image; FCM delivery needs a current GMS.
Real devices normally update it through the Play Store.

### Push idempotency

`daily_reports.push_sent_at` is written only after FCM accepts the message.
`push_sent_at` being non-NULL is the "already sent" guard, so a cron retry or a
forced report regeneration will not notify users twice. If FCM fails,
`push_error` is recorded and `push_sent_at` stays NULL; the admin push endpoint
can retry it.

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
npx wrangler secret put FCM_SERVICE_ACCOUNT_JSON < /path/to/service-account.json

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

- [x] Create D1 + KV and update `wrangler.jsonc`.
- [x] Apply migration + seed (local first, then remote).
- [x] Set `CRON_SECRET` and `DEEPSEEK_API_KEY` secrets.
- [x] Deploy the Worker.
- [x] Verify `/api/analysis/latest`, `/archive`, `/health` on the Worker URL.
- [x] Verify an admin force run writes a published report.
- [x] Add the site proxy at `/api/analysis/...`.
- [x] Switch the site from sample data to the proxy.
- [x] Apply `0002_push.sql` to remote D1.
- [x] Set `FCM_SERVICE_ACCOUNT_JSON` (and `FCM_PROJECT_ID`).
- [x] Place `app/google-services.json` with package
      `com.aistudio.goldlive.egp` in the Gramak repo.
- [x] Deploy the Worker with FCM.
- [x] Send an admin test push on the local Worker; verify open, background
      and killed app (force-stopped apps resume FCM only after a manual open).
- [x] Verify notification tap opens the Analysis tab, including cold start.
- [ ] Confirm the first real production publish arrives automatically.

---

## Known boundaries

- `lang=en` is intentionally rejected until Phase 3.
- FCM is Android-only; there is no iOS client.
- Topic push reaches devices that have opened the app at least once and
  subscribed to `daily-analysis-ar` or `daily-analysis-en`; there is no
  per-user targeting yet.
- The fallback report is deliberately conservative and marked `isFallback`.
- Cloudflare free-plan CPU limits may be tight for the AI path; verify on the
  target plan before production.
