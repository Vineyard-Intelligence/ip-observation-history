// The ASN layer: every IPv4 range with its origin ASN, country and organization.
//
//   node scripts/build-asn.mjs
//
// This is not a source tag — it is a fact about the address, so it lives beside the shards instead
// of inside them: the pack fetches asn/<first octet>.json together with the shard. Splitting on the
// first octet is what keeps a lookup to one small file, exactly like the tags do.
//
// The source is iptoasn.com (PDDL 1.0, public domain dedication), rebuilt hourly upstream. Ranges
// are clipped at /8 boundaries: a prefix shorter than /8 would otherwise be missing from the file
// its second half lands in.
import { writeFileSync, mkdirSync, rmSync, readFileSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT = join(ROOT, "asn");
const STATE_DIR = join(ROOT, "state");
const SOURCE = "https://iptoasn.com/data/ip2asn-v4-u32.tsv.gz";
// ASN category and routing-graph role: ipverse's own derivation (CC0). One 67 MB JSON a build; only
// the ASNs this layer keeps are copied into it.
const METADATA = "https://raw.githubusercontent.com/ipverse/as-metadata/master/as.json";
const LICENSE = "PDDL 1.0 (public domain dedication)";
const BUILT = Math.floor(Date.now() / 1000);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchBytes(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { "user-agent": "ip-classification-history/1.0" } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return Buffer.from(await r.arrayBuffer());
    } catch (e) {
      if (i === tries - 1) throw new Error(`${url}: ${e.message}`);
      await sleep(2000 * (i + 1));
    }
  }
}

const toInt = (addr) => {
  const o = addr.split(".").map(Number);
  return ((o[0] << 24) >>> 0) + (o[1] << 16) + (o[2] << 8) + o[3];
};

// The layer covers the addresses this dataset tracks: an address no list names is the AS-lookup
// plugin's question, not this repository's. An upstream range is kept when it overlaps any tracked
// range, so a matched address always finds its ASN.
const intervals = [];
for (const file of readdirSync(STATE_DIR).filter((f) => f.endsWith(".json"))) {
  const state = JSON.parse(readFileSync(join(STATE_DIR, file), "utf8"));
  for (const source of Object.values(state.sources ?? {})) {
    for (const cidr of Object.keys(source.entries ?? {})) {
      const [addr, bitsRaw] = cidr.split("/");
      const bits = Number(bitsRaw ?? 32);
      if (!Number.isInteger(bits) || bits < 0 || bits > 32) continue;
      const start = toInt(addr);
      intervals.push([start, start + 2 ** (32 - bits) - 1]);
    }
  }
}
intervals.sort((a, b) => a[0] - b[0]);
const tracked = [];
for (const [start, end] of intervals) {
  const last = tracked[tracked.length - 1];
  if (last && start <= last[1] + 1) last[1] = Math.max(last[1], end);
  else tracked.push([start, end]);
}
const trackedStarts = tracked.map(([start]) => start);
const isTracked = (start, end) => {
  let lo = 0;
  let hi = trackedStarts.length - 1;
  let hit = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (trackedStarts[mid] <= end) {
      hit = mid;
      lo = mid + 1;
    } else hi = mid - 1;
  }
  return hit >= 0 && tracked[hit][0] <= end && tracked[hit][1] >= start;
};
if (!tracked.length) console.warn("no tracked ranges in state/ — keeping the whole layer");

// ASN -> [category, network_role]. Absent for an ASN means ipverse has no verdict for it.
const meta = new Map();
try {
  const res = await fetch(METADATA, { headers: { "user-agent": "ip-classification-history/1.0" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  for (const entry of await res.json()) {
    if (entry?.asn == null) continue;
    meta.set(String(entry.asn), [entry.metadata?.category ?? null, entry.metadata?.networkRole ?? null]);
  }
} catch (e) {
  // The layer's first job is the origin itself; a missing category is not a reason to empty it.
  console.warn(`ipverse metadata unavailable: ${e.message}`);
}

const text = gunzipSync(await fetchBytes(SOURCE)).toString("utf8");

/** o1 -> { r: [[start, end, asn]], o: { asn: [country, org] } } */
const shards = new Map();
let rows = 0;

for (const line of text.split("\n")) {
  if (!line) continue;
  const [startRaw, endRaw, asn, country, org] = line.split("\t");
  const start = Number(startRaw);
  const end = Number(endRaw);
  // ASN 0 is iptoasn's "not routed": an origin that does not exist is not an origin.
  if (!Number.isInteger(start) || !Number.isInteger(end) || !asn || Number(asn) === 0) continue;
  if (tracked.length && !isTracked(start, end)) continue;
  for (let o1 = start >>> 24; o1 <= end >>> 24; o1++) {
    const base = o1 * 2 ** 24;
    let shard = shards.get(o1);
    if (!shard) {
      shard = { r: [], o: {} };
      shards.set(o1, shard);
    }
    shard.r.push([Math.max(start, base), Math.min(end, base + 2 ** 24 - 1), Number(asn)]);
    if (!shard.o[asn]) {
      const [category, role] = meta.get(asn) ?? [null, null];
      shard.o[asn] = [country || "", org || "", category, role];
    }
    rows++;
  }
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

for (const [o1, shard] of [...shards.entries()].sort((a, b) => a[0] - b[0])) {
  writeFileSync(join(OUT, `${String(o1).padStart(3, "0")}.json`), JSON.stringify({ r: shard.r, o: shard.o }) + "\n");
}

writeFileSync(
  join(OUT, "index.json"),
  JSON.stringify({
    built_at: BUILT,
    source: SOURCE,
    license: LICENSE,
    shards: shards.size,
    rows,
    tracked_ranges: tracked.length,
    metadata_source: METADATA,
  }) + "\n",
);

const bytes = [...shards.values()].reduce((n, s) => n + JSON.stringify(s).length, 0);
console.log(`asn: ${shards.size} shards, ${rows} rows, ${(bytes / 1024 / 1024).toFixed(1)} MB`);
