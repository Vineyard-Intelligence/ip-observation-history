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
import { writeFileSync, mkdirSync, rmSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT = join(ROOT, "asn");
const SOURCE = "https://iptoasn.com/data/ip2asn-v4-u32.tsv.gz";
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
  for (let o1 = start >>> 24; o1 <= end >>> 24; o1++) {
    const base = o1 * 2 ** 24;
    let shard = shards.get(o1);
    if (!shard) {
      shard = { r: [], o: {} };
      shards.set(o1, shard);
    }
    shard.r.push([Math.max(start, base), Math.min(end, base + 2 ** 24 - 1), Number(asn)]);
    if (!shard.o[asn]) shard.o[asn] = [country || "", org || ""];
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
  JSON.stringify({ built_at: BUILT, source: SOURCE, license: LICENSE, shards: shards.size, rows }) + "\n",
);

const bytes = [...shards.values()].reduce((n, s) => n + JSON.stringify(s).length, 0);
console.log(`asn: ${shards.size} shards, ${rows} rows, ${(bytes / 1024 / 1024).toFixed(1)} MB`);
