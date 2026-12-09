// Imports the exposed-agent history from offensive.agency (data by ONYPHE).
//
//   node scripts/import-offensive-agency.mjs [--dry-run] [--from=YYYY-MM-DD] [--days=N]
//
// The tracker publishes, for every IP running an exposed AI agent, the days it was seen — per agent
// and per day. That is the reason this does not go through collect.mjs: the collector derives dates
// from when an address appears in a list, and this source states them. A cumulative list fed to the
// presence diff would set last_seen to today on every run; the 7-day "active" feed would overstate it
// by up to six days. Here every row keeps the publisher's own first/last day.
//
// Idempotent: a row only ever widens (earliest first, latest last), so re-reading a day changes
// nothing. `ref_day` can name a day still in progress — the tracker publishes after each collection
// and the day's list keeps growing until midnight — so the cursor marks the last day READ, not the
// last day finished, and the next run reads that day again. Skipping past it would drop whatever was
// observed after the first read. A failed run leaves the cursor where it was for the same reason.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const STATE_PATH = join(ROOT, "state", "offensive_agent.json");
const API = "https://www.offensive.agency/api/v1";
const BUCKET = "offensive_agent";
// A tag is the name of the thing, so an agent is its slug. Tags are global, though: the C2 list
// already owns `viper` (the same product, a different claim), so a slug another bucket uses gets
// `_agent` instead of a prefix on all of them.
const TAKEN = new Set(JSON.parse(readFileSync(join(ROOT, "sources.json"), "utf8")).map((s) => s.label));
const ATTRIBUTION = "offensive.agency, data by ONYPHE (CC BY 4.0)";
const UA = "ip-classification-history/1.0";
const DAY = 86_400_000;

const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");
const fromArg = args.find((a) => a.startsWith("--from="))?.split("=")[1] ?? null;
const maxDays = Number(args.find((a) => a.startsWith("--days="))?.split("=")[1] ?? Infinity);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function request(url, as = "json", tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(120_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return as === "json" ? await res.json() : await res.text();
    } catch (e) {
      if (i === tries - 1) throw new Error(`${url}: ${e.message}`);
      await sleep(2000 * (i + 1));
    }
  }
}

const dayAfter = (day) => new Date(Date.parse(`${day}T00:00:00Z`) + DAY).toISOString().slice(0, 10);

function daysBetween(from, to, limit) {
  const out = [];
  for (let d = from; d <= to && out.length < limit; d = dayAfter(d)) out.push(d);
  return out;
}

/** Strict dotted quad. The shards are IPv4 (/8) and the tracker also lists 29 IPv6 hosts. */
function isIpv4(value) {
  const parts = String(value).split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) <= 255);
}

function loadState() {
  if (existsSync(STATE_PATH)) return JSON.parse(readFileSync(STATE_PATH, "utf8"));
  return { coverage_start: null, sources: {} };
}

async function main() {
  const status = await request(`${API}/status`);
  const data = status?.data ?? {};
  const firstDay = data.first_day;
  const refDay = data.ref_day;
  if (!firstDay || !refDay) throw new Error("status has no first_day/ref_day");
  if (data.store && data.store !== "up") throw new Error(`tracker store is ${data.store}`);

  const state = loadState();
  state.coverage_start ??= firstDay;

  const cursor = state.import?.last_day_read ?? null;
  // Re-read the cursor day: it may have been in progress when it was first read.
  let from = fromArg ?? cursor ?? firstDay;
  if (from < firstDay) from = firstDay;
  if (from > refDay) {
    console.log(`up to date: ${refDay} (cursor ${cursor}), nothing to import`);
    return;
  }

  const days = daysBetween(from, refDay, maxDays);
  if (!days.length) {
    console.log(`nothing to import: ${from}..${refDay}`);
    return;
  }
  // The CDN flag only exists in the full host feed (7.7 MB), which is why the up-to-date check above
  // runs first: a second run on the same day usually has one day to read and still needs the feed.
  process.stdout.write(`reading ${days.length} day(s) ${days[0]}..${days.at(-1)} …`);
  const kind = new Map();
  for (const line of (await request(`${API}/feeds/hosts.ndjson?scope=all`, "text")).split("\n")) {
    if (!line.trim()) continue;
    const host = JSON.parse(line);
    kind.set(host.ip, host.network?.kind ?? null);
  }
  process.stdout.write(` ${kind.size} hosts\n`);

  // The shard record carries a tag, not a title: `artex` says nothing a reader can show. The
  // tracker knows each agent's display name, and index.json carries it so the pack never has to
  // keep its own copy of a list that grows.
  const agents = await request(`${API}/agents`);
  const names = new Map(
    (agents?.data ?? []).flatMap((a) => (a?.slug && a?.name ? [[a.slug, a.name]] : [])),
  );
  const labels = new Map([...names.keys()].map((slug) => [slug, TAKEN.has(slug) ? `${slug}_agent` : slug]));
  const slugOf = new Map([...labels].map(([slug, label]) => [label, slug]));
  const labelOf = (slug) => labels.get(slug) ?? (TAKEN.has(slug) ? `${slug}_agent` : slug);

  const skipped = { ipv6: 0, cdn: 0 };
  let added = 0;
  let widened = 0;
  let named = 0;

  // Names are refreshed for every tag, not only for the agents seen in the days read: a source
  // that went quiet would otherwise keep a stale title for as long as it stays quiet.
  for (const [label, source] of Object.entries(state.sources)) {
    const name = names.get(slugOf.get(label));
    if (name && source.name !== name) {
      source.name = name;
      named++;
    }
  }

  for (const day of days) {
    const doc = await request(`${API}/days/${day}`);
    for (const [slug, ips] of Object.entries(doc?.data?.agents ?? {})) {
      const label = labelOf(slug);
      let source = state.sources[label];
      if (!source) {
        source = state.sources[label] = { url: `${API}/agents/${slug}`, entries: {} };
        const name = names.get(slug);
        if (name) {
          source.name = name;
          named++;
        }
      }
      for (const ip of ips) {
        if (!isIpv4(ip)) {
          skipped.ipv6++;
          continue;
        }
        // A CDN front is shared by thousands of unrelated sites: an address alone proves nothing,
        // and this bucket is read as "this address runs an agent". The tracker says the same.
        if (kind.get(ip) === "cdn") {
          skipped.cdn++;
          continue;
        }
        const key = `${ip}/32`;
        const row = source.entries[key];
        if (!row) {
          // [first_seen, last_seen, prov, ref_first, ref_last, first_observed]
          // first_observed stays null: these days are the publisher's observations, not ours.
          source.entries[key] = [day, day, "a", null, null, null];
          added++;
        } else if (day < row[0] || day > row[1]) {
          if (day < row[0]) row[0] = day;
          if (day > row[1]) row[1] = day;
          widened++;
        }
      }
    }
  }

  const prev = state.import ?? {};
  // A timestamp alone must not create a commit: the second run of a day re-reads the same list.
  const changed =
    added > 0 || widened > 0 || named > 0 || prev.ref_day !== refDay || prev.last_day_read !== days.at(-1);
  const nextImport = {
    at: new Date().toISOString(),
    source: `${API}/`,
    attribution: ATTRIBUTION,
    ref_day: refDay,
    first_day: firstDay,
    last_day_read: days.at(-1),
    days_this_run: days.length,
  };

  const rows = Object.values(state.sources).reduce((n, s) => n + Object.keys(s.entries).length, 0);
  const tags = Object.keys(state.sources).length;

  if (!DRY && changed) {
    state.import = nextImport;
    mkdirSync(dirname(STATE_PATH), { recursive: true });
    writeFileSync(STATE_PATH, JSON.stringify(state) + "\n");
  }

  console.log(
    `${DRY ? "(dry run) " : ""}${BUCKET}: ${rows} rows in ${tags} tags, ` +
      `+${added} new, ${widened} widened, ${named} renamed, cursor ${nextImport.last_day_read}, ` +
      `skipped ${skipped.ipv6} IPv6 / ${skipped.cdn} CDN` +
      (DRY || changed ? "" : " · no change, not written"),
  );
}

main().catch((e) => {
  // Nothing was written: the cursor still names the last day read, so the next run retries it.
  console.error(e);
  process.exit(1);
});
