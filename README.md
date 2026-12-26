# IP Observation History

The time dimension for IP classification. For every address it keeps the first and last moment a
source listed it and, where the source has one, the upstream commit that said so. This is data, not
a plugin.

## Data sources

The same sources the [IP Classification](https://github.com/Vineyard-Intelligence/pluginpack-ip-classification)
pack uses, including the exposed-agent history at the end of this list.
Sources hosted on GitHub can be replayed through their commit history; the rest publish current state
only. offensive.agency publishes the observation days themselves, so those are imported as stated
rather than inferred from when a line appeared.

Every tag belongs to a `bucket` in `index.json`. A new tag inside an existing bucket needs nothing
from a reader, and a new bucket is still stored: a reader that does not know it writes one field of
that name, with its source and first/last day. Knowing a bucket is only needed to do more than store
it — a linked Tool node, a scope — which is the classification pack's category table.

<!-- sources:start -->
Sources whose content changes often are fetched on every run; the rest ship inside the
bundled snapshot.

### Scanners

| Name | Value | Source |
|---|---|---|
| Stretchoid | `stretchoid` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/strechoid_v4.txt> |
| Hunter | `hunter` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/hunter_v4.txt> |
| BinaryEdge | `binaryedge` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/binaryedge_v4.txt> |
| Quake | `quake` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/quake_v4.txt> |
| FOFA | `fofa` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/fofa_v4.txt> |
| Mandiant | `mandiant` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/mandiantasm_v4.txt> |
| LeakIX | `leakix` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/leakix_v4.txt> |
| Tenable | `tenable` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/tenableasm_v4.txt> |
| Shodan | `shodan` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/shodan_v4.txt> |
| VirusTotal | `virustotal` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/virustotal_v4.txt> |
| Netlas | `netlas` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/netlas_v4.txt> |
| Group-IB | `group_ib` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/groupib_v4.txt> |
| Censys | `censys` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/censys_v4.txt> |
| ZoomEye | `zoomeye` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/zoomeye_v4.txt> |
| ONYPHE | `onyphe` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/onyphe_v4.txt> |
| Shadowserver | `shadowserver` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/shadowserver_v4.txt> |
| Rapid7 | `rapid7` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/rapid7_v4.txt> |
| Palo Alto Expanse | `palo_alto_expanse` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/paloaltonetworks_v4.txt> |
| Recorded Future | `recorded_future` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/recordedfuture_v4.txt> |
| Bitsight | `bitsight` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/bitsight_v4.txt> |
| Intrinsec | `intrinsec` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/intrinsec_v4.txt> |
| Criminal IP | `criminal_ip` | <https://raw.githubusercontent.com/OpenFilters/internet-scanners/main/cidr/criminalip_v4.txt> |
| Coalition Signals Intelligence | `coalition_intel` | <https://raw.githubusercontent.com/MISP/misp-warninglists/main/lists/coalition-signals-intelligence-nt-scanning/list.json> |
| Shodan Internet Census | `internet_census` | <https://raw.githubusercontent.com/MISP/misp-warninglists/main/lists/internet-census-nt-scanning/list.json> |
| Check-Host.net | `check_host_net` | <https://raw.githubusercontent.com/MISP/misp-warninglists/main/lists/check-host-net/list.json> |
| MODAT | `modat` | <https://raw.githubusercontent.com/MISP/misp-warninglists/main/lists/modat-scanner/list.json> |
| BufferOver | `bufferover` | <https://raw.githubusercontent.com/MISP/misp-warninglists/main/lists/bufferover-nt-scanning/list.json> |
| IPIP.net | `ipip` | <https://raw.githubusercontent.com/MISP/misp-warninglists/main/lists/ipip-nt-scanning/list.json> |
| Qualys | `qualys` | <https://docs.qualys.com/en/pci/merchant/getting_started/check_scanner_ip_addresses.htm> |
| VirusTotal ASM | `virustotal_asm` | <https://gtidocs.virustotal.com/docs/asm-scan-ranges.md> |

`coalition_intel`, `internet_census`, `check_host_net`, `modat`, `bufferover` and `ipip` are
[MISP warninglists](https://github.com/MISP/misp-warninglists), published under CC0 1.0.

### C2 / malware

| Name | Value | Source |
|---|---|---|
| GoPhish | `gophish` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/GoPhish%20IPs.txt> |
| Sliver | `sliver` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Sliver%20C2%20IPs.txt> |
| Metasploit | `metasploit` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Metasploit%20Framework%20C2%20IPs.txt> |
| Viper | `viper` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Viper%20C2%20IPs.txt> |
| Cobalt Strike | `cobalt_strike` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Cobalt%20Strike%20C2%20IPs.txt> |
| PANDA | `panda` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/PANDA%20C2%20IPs.txt> |
| Hak5 Cloud C2 | `hak5_cloud_c2` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Hak5%20Cloud%20C2%20IPs.txt> |
| BurpSuite | `burpsuite` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/BurpSuite%20IPs.txt> |
| Mythic | `mythic` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Mythic%20C2%20IPs.txt> |
| XMRig | `xmrig` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/XMRig%20Monero%20Cryptominer%20IPs.txt> |
| Havoc | `havoc` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Havoc%20C2%20IPs.txt> |
| Sectop | `sectop` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Sectop%20RAT%20IPs.txt> |
| Supershell | `supershell` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Supershell%20C2%20IPs.txt> |
| ShadowPad | `shadowpad` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/ShadowPad%20IPs.txt> |
| RedGuard | `redguard` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/RedGuard%20C2%20IPs.txt> |
| AsyncRAT | `asyncrat` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/AsyncRAT%20IPs.txt> |
| XtremeRAT | `xtremerat` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/XtremeRAT%20Trojan%20IPs.txt> |
| Unam Web Panel | `unam_web_panel` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Unam%20Web%20Panel%20IPs.txt> |
| Gh0st | `gh0st` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Gh0st%20RAT%20Trojan%20IPs.txt> |
| DarkComet | `darkcomet` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/DarkComet%20Trojan%20IPs.txt> |
| Brute Ratel C4 | `brute_ratel_c4` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Brute%20Ratel%20C4%20IPs.txt> |
| NanoCore | `nanocore` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/NanoCore%20RAT%20Trojan%20IPs.txt> |
| njRAT | `njrat` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/njRAT%20Trojan%20IPs.txt> |
| Posh | `posh` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Posh%20C2%20IPs.txt> |
| Covenant | `covenant` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Covenant%20C2%20IPs.txt> |
| DcRAT | `dcrat` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/DcRAT%20IPs.txt> |
| NimPlant | `nimplant` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/NimPlant%20C2%20IPs.txt> |
| Quasar | `quasar` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Quasar%20RAT%20IPs.txt> |
| Remcos | `remcos` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Remcos%20RAT%20IPs.txt> |
| Caldera | `caldera` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Caldera%20C2%20IPs.txt> |
| Hookbot | `hookbot` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Hookbot%20IPs.txt> |
| NetBus | `netbus` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/NetBus%20Trojan%20IPs.txt> |
| Deimos | `deimos` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Deimos%20C2%20IPs.txt> |
| Empire | `empire` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Empire%20C2%20IPs.txt> |
| MobSF | `mobsf` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/MobSF%20IPs.txt> |
| Villain | `villain` | <https://raw.githubusercontent.com/HL-SOC/C2-Tracker/main/data/Villain%20C2%20IPs.txt> |

### Crawlers / AI bots

| Name | Value | Source |
|---|---|---|
| Google User-Triggered | `google_user_triggered` | <https://developers.google.com/static/search/apis/ipranges/user-triggered-fetchers.json> |
| ChatGPT-User | `chatgpt_user` | <https://openai.com/chatgpt-user.json> |
| Googlebot | `googlebot` | <https://developers.google.com/static/search/apis/ipranges/googlebot.json> |
| Google Special Crawlers | `google_special_crawlers` | <https://developers.google.com/static/search/apis/ipranges/special-crawlers.json> |
| OAI-SearchBot | `oai_searchbot` | <https://openai.com/searchbot.json> |
| Bingbot | `bingbot` | <https://www.bing.com/toolbox/bingbot.json> |
| Applebot | `applebot` | <https://search.developer.apple.com/applebot.json> |
| GPTBot | `gptbot` | <https://openai.com/gptbot.json> |
| ClaudeBot | `claudebot` | <https://claude.com/crawling/bots.json> |
| PerplexityBot | `perplexitybot` | <https://www.perplexity.com/perplexitybot.json> |

### Anonymizers (VPN / Tor / iCloud Relay)

| Name | Value | Source |
|---|---|---|
| NordVPN | `nordvpn_entry` | <https://api.nordvpn.com/v2/servers?limit=0> |
| iCloud Private Relay | `icloud_private_relay` | <https://raw.githubusercontent.com/hroost/icloud-private-relay-iplist/main/ipv4/ipv4-ranges.txt> |
| Tor exit | `tor_exit` | <https://raw.githubusercontent.com/firehol/blocklist-ipsets/master/tor_exits.ipset> |
| Tor entry | `tor_entry` | <https://onionoo.torproject.org/details?type=relay&amp;running=true&amp;flag=Guard&amp;fields=or_addresses> |
| AirVPN | `airvpn_entry` | <https://airvpn.org/api/status/> |
| Mullvad | `mullvad_entry` | <https://api.mullvad.net/www/relays/all/> |
| SOCKS proxy | `socks_proxy` | <https://raw.githubusercontent.com/firehol/blocklist-ipsets/master/socks_proxy.ipset> |
| Surfshark | `surfshark_entry` | <https://api.surfshark.com/v4/server/clusters/generic> |
| IVPN | `ivpn_entry` | <https://api.ivpn.net/v4/servers/stats> |
| Privado | `privado_entry` | <https://privadovpn.com/apps/servers_export.json> |
| SSL proxy | `ssl_proxy` | <https://raw.githubusercontent.com/firehol/blocklist-ipsets/master/sslproxies.ipset> |
| VyprVPN | `vyprvpn_entry` | <https://support.vyprvpn.com/hc/article_attachments/46761120489229> |
| TorGuard | `torguard_entry` | <https://torguard.net/downloads/OpenVPN-TCP-Linux.zip> |
| Private Internet Access | `pia_ranges` | <https://raw.githubusercontent.com/X4BNet/lists_vpn/main/input/vpn/ips/pia.txt> |
| ProtonVPN | `protonvpn_ranges` | <https://raw.githubusercontent.com/X4BNet/lists_vpn/main/input/vpn/ips/protonvpn.txt> |

`_entry` values are the providers' own connection endpoints, not their egress addresses. The Tor
entry (guard) and exit lists come from the Tor Project, whose metrics data is CC0.
`pia_ranges` and `protonvpn_ranges` are
[X4BNet/lists_vpn](https://github.com/X4BNet/lists_vpn) input lists — provider-owned networks, MIT
licence, © 2024 X4B (Mathew Heard).

### Mobile carriers (Korea)

| Name | Value | Source |
|---|---|---|
| Mobile Carrier (KT) | `kr-kt` | `data/carrier/kt.txt` |
| Mobile Carrier (SKT) | `kr-skt` | `data/carrier/skt.txt` |
| Mobile Carrier (LGU+) | `kr-lgu` | `data/carrier/lgu.txt` |

Mobile cellular (3G/LTE/5G) CGNAT address pools for the three Korean carriers, curated from public
carrier documentation and cross-checked against KISA/KRNIC WHOIS and live BGP (`AS4766` for KT,
`AS9644` for SKT, `AS17853` for LGU+). Shared `/16` blocks are trimmed to each carrier's routed
mobile boundary, and wired broadband, IDC, corporate, CDN, government, and military ranges are left
out. These are snapshots, not fetches, so the collector reads the files from the repository. A
`carrier` value says the address sits in a shared mobile cellular pool — dynamic CGNAT space shared
by many subscribers, not a fixed endpoint.

### Shared runners

| Name | Value | Source |
|---|---|---|
| GitHub Actions | `github_actions` | <https://api.github.com/meta> |
| GitHub Codespaces | `github_codespaces` | <https://api.github.com/meta> |

Addresses GitHub publishes for Actions and Codespaces. They are shared: any workflow or dev container
runs on one, so an address here is not the actor's own infrastructure. `pages` and `hooks` are left
out — those are GitHub's own serving and webhook addresses, not somewhere an attacker runs code.

### Non-routable

| Name | Value | Source |
|---|---|---|
| Unallocated / bogon | `unallocated_bogon` | <https://www.team-cymru.org/Services/Bogons/fullbogons-ipv4.txt> |

<!-- sources:end -->

### Exposed offensive AI agents

Addresses running an exposed console of an offensive AI agent: autonomous penetration-testing
frameworks driven by language models. Unlike everywhere else above, these days are the publisher's
own observations, per agent — `first_seen_at`/`last_seen_at` are the first and last day it saw that
agent on the address.

| Name | Value | Source |
|---|---|---|
| AgenticPentest | `agenticpentest` | <https://www.offensive.agency/api/v1/agents/agenticpentest> |
| AIDA | `aida` | <https://www.offensive.agency/api/v1/agents/aida> |
| AIRecon | `airecon` | <https://www.offensive.agency/api/v1/agents/airecon> |
| AiScan-N | `aiscan-n` | <https://www.offensive.agency/api/v1/agents/aiscan-n> |
| ARTEX | `artex` | <https://www.offensive.agency/api/v1/agents/artex> |
| ARTEX-CC | `artex-cc` | <https://www.offensive.agency/api/v1/agents/artex-cc> |
| AutoCVE | `autocve` | <https://www.offensive.agency/api/v1/agents/autocve> |
| BugTraceAI | `bugtraceai` | <https://www.offensive.agency/api/v1/agents/bugtraceai> |
| Cairn | `cairn` | <https://www.offensive.agency/api/v1/agents/cairn> |
| Chufeng Agent Core | `chufeng-agent-core` | <https://www.offensive.agency/api/v1/agents/chufeng-agent-core> |
| CyberStrike | `cyberstrike` | <https://www.offensive.agency/api/v1/agents/cyberstrike> |
| CyberStrikeAI | `cyberstrikeai` | <https://www.offensive.agency/api/v1/agents/cyberstrikeai> |
| Decepticon | `decepticon` | <https://www.offensive.agency/api/v1/agents/decepticon> |
| DeepAudit | `deepaudit` | <https://www.offensive.agency/api/v1/agents/deepaudit> |
| Hermes Agent | `hermes-agent` | <https://www.offensive.agency/api/v1/agents/hermes-agent> |
| HexStrike AI | `hexstrike` | <https://www.offensive.agency/api/v1/agents/hexstrike> |
| LuaN1aoAgent | `luan1aoagent` | <https://www.offensive.agency/api/v1/agents/luan1aoagent> |
| Muteki | `muteki` | <https://www.offensive.agency/api/v1/agents/muteki> |
| NeuroSploit | `neurosploit` | <https://www.offensive.agency/api/v1/agents/neurosploit> |
| NyxStrike | `nyxstrike` | <https://www.offensive.agency/api/v1/agents/nyxstrike> |
| open-kritt | `open-kritt` | <https://www.offensive.agency/api/v1/agents/open-kritt> |
| PentAGI | `pentagi` | <https://www.offensive.agency/api/v1/agents/pentagi> |
| Pentest-Swarm-AI | `pentestswarm` | <https://www.offensive.agency/api/v1/agents/pentestswarm> |
| RedAmon | `redamon` | <https://www.offensive.agency/api/v1/agents/redamon> |
| REDCELL | `redcell` | <https://www.offensive.agency/api/v1/agents/redcell> |
| sapper-v2 | `sapper-v2` | <https://www.offensive.agency/api/v1/agents/sapper-v2> |
| StrikeAgent AtkBrain-Flash | `strikeagent-atkbrain` | <https://www.offensive.agency/api/v1/agents/strikeagent-atkbrain> |
| Strix | `strix` | <https://www.offensive.agency/api/v1/agents/strix> |
| T3MP3ST | `t3mp3st` | <https://www.offensive.agency/api/v1/agents/t3mp3st> |
| Viper | `viper_agent` | <https://www.offensive.agency/api/v1/agents/viper> |
| VulnClaw | `vulnclaw` | <https://www.offensive.agency/api/v1/agents/vulnclaw> |
| Vulnerator AI | `vulnerator-ai` | <https://www.offensive.agency/api/v1/agents/vulnerator-ai> |
| WormXGPT | `wormxgpt` | <https://www.offensive.agency/api/v1/agents/wormxgpt> |
| Xalgorix | `xalgorix` | <https://www.offensive.agency/api/v1/agents/xalgorix> |
| Z3r0 | `z3r0` | <https://www.offensive.agency/api/v1/agents/z3r0> |

Data by [offensive.agency](https://www.offensive.agency), from ONYPHE, under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); the credit is a condition of the licence.
A listed address runs an exposed instance and says nothing about who runs it. CDN fronts are left
out — an address there is shared by thousands of unrelated sites, so only the domain would mean
anything — and IPv6 is out of range for the shards. `viper_agent` carries the suffix because the C2
bucket already owns `viper` (the same product, a different claim); tags are keys, and two claims need
two keys.

## ASN layer

`asn/<first octet>.json` maps every IPv4 range to its origin ASN, country and organization, from
[iptoasn.com](https://iptoasn.com/) (PDDL 1.0 — public domain dedication, rebuilt there hourly). The
ASN's **category** (`isp`, `hosting`, `business`, `education_research`, `government_admin`) and
**network role** (`tier1_transit` … `stub`) come from
[ipverse/as-metadata](https://github.com/ipverse/as-metadata) (CC0). It is
not a source tag: a reader fetches the file for the address's /8 together with the shard, and ranges
are clipped at /8 boundaries so a short prefix is present in every file it reaches. The layer covers
only the ranges this dataset tracks — an address no list names is the AS-lookup plugin's question —
which keeps it at about 1.5 MB instead of the full 23 MB table.

```
{"r": [[17072128, 17104895, 4766]], "o": {"4766": ["KR", "KIXS-AS-KR-KR - Korea Telecom", "isp", "major_transit"]}}
```

## Record

```json
{"146.70.163.90": [["airvpn_entry", null, null, 1792835308, null, 1792835308]]}
```

```
[tag, ref_first, ref_last, first_observed_at, first_seen_at, last_seen_at]
```

Epoch seconds, UTC. `null` means unknown. The source URL is `index.json.sources[tag]`; a link to the
exact commit is `source.replace("/main/", "/blob/" + ref_last + "/")`. Rows in the `offensive_agent`
bucket have no commit to point at: the source is an API, and the days are the publisher's
observations. `first_observed_at` stays null there for the same reason — the rows were imported, not
seen by our own collection.

| Field | Meaning |
|---|---|
| `ref_first` / `ref_last` | commit where the address first appeared / was last seen (null if the source has no history) |
| `first_observed_at` | when **this dataset** first recorded the address |
| `first_seen_at` | earliest existence confirmed by any evidence |
| `last_seen_at` | last confirmed presence |

## Layout

```
sources.json   source definitions
state/         working state, one file per bucket (human readable)
shards/        lookup shards, keyed by the address's first octet (/8)
index.json     source URLs, display names, shard list, empty-/8 bitmap
deltas/        per-day changes
archive/       rows dormant longer than the retention window
data/          local snapshots a source is read from (Korean carrier ranges)
asn/           origin ASN, country and organization, one file per /8 (iptoasn, PDDL)
```

A lookup fetches exactly one shard:

```js
const shard = await fetch(`shards/${String(o1).padStart(3, "0")}.json`).then((r) => r.json());
```

## Operations

- Collected every 12 hours (00:15 / 12:15 UTC). The run timestamp is captured once and reused for
  every record.
- The exposed-agent bucket is imported after the tracker's own collection: `npm run import-exposure`.
  It re-reads the last day it read, because the tracker publishes that day while it is still in
  progress, and writes only when a row or the data day moved.
- Rows are dropped 180 days after `last_seen_at`; commit history is squashed after 30 days. The
  exposure bucket is not pruned — the tracker still publishes every one of those days.
- `npm run backfill` once, then `npm run update`.

An empty `first_seen_at` means the address disappeared before collection started. Presence in a source
list is not proof that the address answered.
