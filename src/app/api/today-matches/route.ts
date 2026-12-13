import { NextResponse } from "next/server";
import { LEAGUE_BY_SLUG, LEAGUE_SLUGS } from "@/app/lib/today-matches/leagues";

/**
 * /api/today-matches
 *
 * Keyless proxy over ESPN's public soccer scoreboard.
 * Polls a curated league list across a 3-day UTC window (yesterday / today /
 * tomorrow) and returns a normalised, deduplicated fixture list.
 *
 * Why a 3-day window: the viewer's "today" is timezone-relative. A fixture at
 * 23:00 UTC is 02:00 the NEXT day in Cairo/Riyadh (UTC+3), so a UTC-only "today"
 * query would drop it from an Arab viewer's day. The client filters to its own
 * local date.
 *
 * No API key required. Cached for 5 minutes (fixtures move slowly, scores don't).
 */

export const dynamic = "force-dynamic";
export const revalidate = 300;
/**
 * Cold-path wall time grows linearly with the league count: 78 competitions × 3 UTC
 * dates = 234 upstream ESPN calls, measured 7.4s cold at CONCURRENCY=12 — worse
 * than the 3.84s measured at 207 calls, so the pool had to widen again (see below).
 * Pin the budget explicitly rather than inheriting the platform default so a slow
 * ESPN day cannot turn into a hard timeout.
 */
export const maxDuration = 30;

const ESPN = "https://site.api.espn.com/apis/site/v2/sports/soccer";

/**
 * Max simultaneous ESPN requests — avoids socket exhaustion on the edge.
 *
 * Raised 8 → 12 on 2026-10-22 (59 → 69 leagues): 207 calls at width 8 measured
 * 6.0s cold, too close to the function budget.
 * Raised 12 → 16 on 2026-10-23 (69 → 78 leagues, 234 calls): the route measured
 * 7.4s cold at width 12. Benchmarked the raw 234-call workload three times —
 * width 12: 6.27 / 6.42 / 6.28s; width 16: 4.60 / 4.45 / 5.71s. Width 24 was
 * within noise of 16 while using 50% more sockets, so 16 is the balance point.
 */
const CONCURRENCY = 16;
/** Per-request timeout. */
const TIMEOUT_MS = 9000;

/**
 * Subrequest budget per invocation.
 *
 * Cloudflare Workers allows ~50 `fetch()` subrequests per invocation on the free
 * plan. Keep each shard comfortably under that so no request is ever silently
 * rejected — 125 competitions × 3 dates split into 9 shards is 42 calls each.
 */
const MAX_JOBS_PER_INVOCATION = 45;
/** Shards the client asks for; the route raises this if the catalogue outgrows it. */
const DEFAULT_SHARDS = 9;
/** Hard ceiling — keeps a hostile `?shards=` from fanning out into the hundreds. */
const MAX_SHARDS = 16;

export interface MatchRow {
  id: string;
  leagueSlug: string;
  kickoff: string; // ISO 8601 UTC
  state: "pre" | "in" | "post";
  statusDetail: string;
  clock: string | null;
  home: { name: string; short: string; logo: string | null; score: string | null };
  away: { name: string; short: string; logo: string | null; score: string | null };
  venue: string | null;
  /** ESPN's international broadcast feed, when it publishes one. */
  broadcast: string | null;
}

function ymd(d: Date): string {
  return `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(
    d.getUTCDate()
  ).padStart(2, "0")}`;
}

function shiftDays(d: Date, days: number): Date {
  const n = new Date(d.getTime());
  n.setUTCDate(n.getUTCDate() + days);
  return n;
}

/** Run async tasks with a bounded pool. */
async function pool<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    for (;;) {
      const i = cursor++;
      if (i >= items.length) return;
      try {
        results[i] = await fn(items[i]);
      } catch {
        results[i] = undefined as unknown as R;
      }
    }
  });
  await Promise.all(workers);
  return results;
}

interface EspnCompetitor {
  homeAway?: string;
  score?: string;
  team?: {
    displayName?: string;
    shortDisplayName?: string;
    abbreviation?: string;
    logo?: string;
  };
}

interface EspnEvent {
  id?: string;
  date?: string;
  name?: string;
  status?: { type?: { state?: string; description?: string; detail?: string } };
  competitions?: Array<{
    competitors?: EspnCompetitor[];
    status?: { displayClock?: string };
    venue?: { fullName?: string };
    broadcasts?: Array<{ names?: string[] }>;
    geoBroadcasts?: Array<{ media?: { shortName?: string } }>;
  }>;
}

/**
 * ESPN marks undrawn ties with literal placeholder competitors ("TBD Home", "TBD Away").
 * A row carrying one is not a fixture — drop it rather than render "TBD Home vs TBD Away".
 */
function isPlaceholderTeam(name: string): boolean {
  return /^TBD\b/i.test(name.trim());
}

/**
 * Reserve, amateur and youth sides — filtered out of `club.friendly` only.
 *
 * ESPN's club-friendly feed is the sole source of pre-season matches between the
 * big European clubs, which is why that league is polled at all. Outside the
 * summer window the same feed fills with reserve and amateur fixtures: the live
 * page on 2026-11-28 showed "FC Basel II vs Servette II" and "FSC Eggendorf vs
 * Wolfsberger AC Amateure" next to the real senior ties. Those rows are not what
 * this page is for, and the previous coverage judgement had already rejected
 * college and semi-pro feeds on exactly that basis.
 *
 * Scoped to `club.friendly` on purpose: a competitive-league team whose name
 * happens to end in a bare "B" or "C" must never be dropped.
 */
const RESERVE_OR_AMATEUR_SIDE =
  /(?:^|\s)(?:II|III|IV|B|C|U-?1[5-9]|U-?2[0-3]|Amat\w*|Reserves?|Academy|Youth)\s*$/i;

function isReserveOrAmateurSide(name: string): boolean {
  return RESERVE_OR_AMATEUR_SIDE.test(name.trim());
}

function normalise(raw: EspnEvent, leagueSlug: string): MatchRow | null {
  const comp = raw.competitions?.[0];
  if (!comp || !raw.id || !raw.date) return null;

  const competitors = comp.competitors ?? [];
  const home = competitors.find((c) => c.homeAway === "home");
  const away = competitors.find((c) => c.homeAway === "away");
  if (!home?.team?.displayName || !away?.team?.displayName) return null;

  // Some competitions publish undrawn ties as literal "TBD Home" / "TBD Away" competitors
  // (seen on fifa.friendly.w: 4 of 6 rows over a 14-day window). They pass the existence
  // check above and would render as "TBD Home vs TBD Away" in the UI — a placeholder row,
  // not a fixture. Drop them.
  if (isPlaceholderTeam(home.team.displayName) || isPlaceholderTeam(away.team.displayName)) {
    return null;
  }

  const stateRaw = raw.status?.type?.state;
  const statusDetail = raw.status?.type?.description ?? "";
  // A postponed / cancelled / suspended fixture can still be published with state "post"
  // (seen on afc.asian.cup: its 2027 group fixtures are provisional and carry the
  // description "Postponed"). Without this guard such a row renders as a finished 0-0
  // result — fabricated data. Treat it as not-started instead: no score, no "finished".
  const isVoidFixture = /postponed|cancel|suspend|abandon/i.test(statusDetail);
  const state: MatchRow["state"] = isVoidFixture
    ? "pre"
    : stateRaw === "in"
      ? "in"
      : stateRaw === "post"
        ? "post"
        : "pre";

  // ESPN publishes broadcasts under `broadcasts` (names[]) and/or `geoBroadcasts`.
  const bcNames = comp.broadcasts?.flatMap((b) => b.names ?? []).filter(Boolean) ?? [];
  const geo = comp.geoBroadcasts?.map((g) => g.media?.shortName).filter(Boolean) ?? [];
  const broadcastList = Array.from(new Set([...bcNames, ...geo])) as string[];

  return {
    id: String(raw.id),
    leagueSlug,
    kickoff: raw.date,
    state,
    statusDetail,
    clock: comp.status?.displayClock ?? null,
    home: {
      name: home.team.displayName,
      short: home.team.abbreviation ?? home.team.shortDisplayName ?? home.team.displayName,
      logo: home.team.logo ?? null,
      score: state === "pre" ? null : (home.score ?? null),
    },
    away: {
      name: away.team.displayName,
      short: away.team.abbreviation ?? away.team.shortDisplayName ?? away.team.displayName,
      logo: away.team.logo ?? null,
      score: state === "pre" ? null : (away.score ?? null),
    },
    venue: comp.venue?.fullName ?? null,
    broadcast: broadcastList.length ? broadcastList.slice(0, 3).join(", ") : null,
  };
}

async function fetchLeagueDate(leagueSlug: string, date: string): Promise<MatchRow[]> {
  const url = `${ESPN}/${encodeURIComponent(leagueSlug)}/scoreboard?dates=${date}`;
  const res = await fetch(url, {
    headers: {
      // ESPN's edge rejects some default agent strings.
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    next: { revalidate: 300 },
  });
  if (!res.ok) return [];
  const json = (await res.json()) as { events?: EspnEvent[] };
  const events = json.events ?? [];
  return events
    .map((e) => normalise(e, leagueSlug))
    .filter((m): m is MatchRow => m !== null)
    .filter((m) => LEAGUE_BY_SLUG[m.leagueSlug] !== undefined)
    .filter(
      (m) =>
        m.leagueSlug !== "club.friendly" ||
        (!isReserveOrAmateurSide(m.home.name) && !isReserveOrAmateurSide(m.away.name))
    );
}

export async function GET(req: Request) {
  try {
    const now = new Date();
    const dates = [shiftDays(now, -1), now, shiftDays(now, 1)].map(ymd);

    // (league × date) work units
    const allJobs: Array<{ slug: string; date: string }> = [];
    for (const slug of LEAGUE_SLUGS) {
      for (const date of dates) allJobs.push({ slug, date });
    }

    /**
     * Sharded fan-out.
     *
     * Cloudflare Workers caps `fetch()` subrequests per invocation (50 on the free
     * plan, 1000 paid). This feed needs leagues × 3 dates — 348 calls at 116
     * competitions — so a single unsharded invocation is silently truncated: the
     * runtime rejects the surplus fetches, `pool()`'s catch discards them, and the
     * API answers with only the first ~17 competitions. That is exactly what
     * happened on 2026-12-02 after the Vercel → Workers migration: 207 real
     * fixtures across 35 competitions existed, the site served 16 across 4.
     *
     * So the catalogue is split into shards small enough to fit the cap
     * (MAX_JOBS_PER_INVOCATION), the client requests every shard in parallel and
     * merges them. Total upstream load is unchanged — it is the same 348 calls,
     * simply spread over several invocations instead of truncated inside one.
     */
    const params = new URL(req.url).searchParams;
    const needed = Math.ceil(allJobs.length / MAX_JOBS_PER_INVOCATION);
    const requested = Number(params.get("shards")) || DEFAULT_SHARDS;
    const shards = Math.max(1, Math.min(MAX_SHARDS, Math.max(requested, needed)));
    const shard = Math.max(
      0,
      Math.min(shards - 1, Number(params.get("shard")) || 0)
    );
    const jobs =
      shards === 1 ? allJobs : allJobs.filter((_, i) => i % shards === shard);

    const batches = await pool(jobs, CONCURRENCY, (j) => fetchLeagueDate(j.slug, j.date));

    // Flatten + dedupe (same event can appear via overlapping date queries)
    const seen = new Map<string, MatchRow>();
    for (const batch of batches) {
      for (const m of batch ?? []) {
        if (!seen.has(m.id)) seen.set(m.id, m);
      }
    }

    const events = Array.from(seen.values()).sort((a, b) =>
      a.kickoff.localeCompare(b.kickoff)
    );

    return NextResponse.json(
      {
        ok: true,
        updatedAt: new Date().toISOString(),
        window: { from: dates[0], to: dates[2] },
        // Shard geometry — lets the client detect a catalogue that needs more shards.
        shard,
        shards,
        jobs: jobs.length,
        // Only leagues that actually returned fixtures — keeps the response lean.
        leagues: Array.from(new Set(events.map((e) => e.leagueSlug))),
        count: events.length,
        events,
      },
      {
        headers: {
          // Edge-cache for 5 min, allow stale for 10 min while revalidating.
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (err) {
    console.error("today-matches error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to fetch fixtures", events: [], count: 0 },
      { status: 502 }
    );
  }
}
