#!/usr/bin/env python3
"""Technify competitor and trend monitor. Standard library only.
Reads public RSS/Atom feeds and public sitemaps, keeps state in state.json,
writes digest.md and digest.json. Honest limits: it reads only what sites publish
openly, one request per source per run, with a descriptive User-Agent."""
import json, os, re, sys, time, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime

UA = "Mozilla/5.0 (compatible; TechnifyMonitor/1.0; +https://technify.blog)"
OUT = sys.argv[1] if len(sys.argv) > 1 else "."
NOW = datetime.now(timezone.utc)
os.makedirs(OUT, exist_ok=True)

FEEDS = [  # (name, kind, url)
    ("BleepingComputer", "trend", "https://www.bleepingcomputer.com/feed/"),
    ("The Hacker News", "trend", "https://feeds.feedburner.com/TheHackersNews"),
    ("Krebs on Security", "trend", "https://krebsonsecurity.com/feed/"),
    ("SecurityWeek", "trend", "https://www.securityweek.com/feed/"),
    ("Malwarebytes Labs", "trend", "https://www.malwarebytes.com/blog/feed/index.xml"),
    ("Wired Security", "trend", "https://www.wired.com/feed/category/security/latest/rss"),
    ("How-To Geek", "competitor", "https://www.howtogeek.com/feed/"),
    ("Comparitech", "competitor", "https://www.comparitech.com/feed/"),
    ("PCMag", "competitor", "https://www.pcmag.com/feeds/rss/latest"),
    ("Tom's Guide", "competitor", "https://www.tomsguide.com/feeds/all"),
]
SITEMAPS = [  # competitor pages whose lastmod we can see
    ("security.org pages", "competitor", "https://www.security.org/page-sitemap.xml"),
    ("security.org resources", "competitor", "https://www.security.org/resources-sitemap.xml"),
]
TOPICS = {  # topic -> regex, weight
    "password manager": (r"password manager|bitwarden|1password|dashlane|keeper|proton pass|lastpass|passkey", 3),
    "vpn": (r"\bvpn\b|virtual private network|nordvpn|proton vpn|windscribe|expressvpn|surfshark", 3),
    "antivirus": (r"antivirus|anti-virus|malware|ransomware|defender|endpoint protection", 2),
    "windows": (r"windows 11|windows 10|windows update|microsoft 365|entra|outlook|office 365", 2),
    "2fa/authenticator": (r"two-factor|2fa|mfa|authenticator|multi-factor", 2),
    "backup": (r"\bbackup\b|cloud storage|external drive", 2),
    "home network": (r"router|wi-?fi|home network|mesh", 2),
    "scams/phishing": (r"phishing|scam|fraud|identity theft|data breach|breach", 2),
    "ai tools": (r"chatgpt|copilot|gemini|claude|ai tool|generative ai", 1),
    "zero-day/patch": (r"zero-day|cve-\d{4}|patch tuesday|security update|exploited", 2),
}

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/xml,text/xml,*/*"})
    with urllib.request.urlopen(req, timeout=25) as r:
        return r.read()

def strip(tag):
    return tag.split("}", 1)[-1]

def parse_date(s):
    if not s: return None
    s = s.strip()
    try:
        d = parsedate_to_datetime(s)
    except Exception:
        try:
            d = datetime.fromisoformat(s.replace("Z", "+00:00"))
        except Exception:
            return None
    if d.tzinfo is None: d = d.replace(tzinfo=timezone.utc)
    return d.astimezone(timezone.utc)

def feed_items(xml):
    root = ET.fromstring(xml)
    items = []
    for el in root.iter():
        if strip(el.tag) in ("item", "entry"):
            f = {strip(c.tag): (c.text or "") for c in el if c.text}
            link = f.get("link", "")
            if not link:
                for c in el:
                    if strip(c.tag) == "link" and c.attrib.get("href"):
                        link = c.attrib["href"]; break
            else:
                pass
            title = re.sub(r"\s+", " ", f.get("title", "")).strip()
            date = parse_date(f.get("pubDate") or f.get("published") or f.get("updated") or f.get("date"))
            summ = re.sub(r"<[^>]+>", " ", f.get("description", "") or f.get("summary", ""))[:300]
            if link and title:
                items.append({"title": title, "url": link.strip(), "date": date, "summary": re.sub(r"\s+", " ", summ).strip()})
    return items

def sitemap_urls(xml):
    root = ET.fromstring(xml)
    out = []
    for el in root.iter():
        if strip(el.tag) == "url":
            d = {strip(c.tag): (c.text or "") for c in el}
            if d.get("loc"):
                out.append((d["loc"].strip(), parse_date(d.get("lastmod"))))
    return out

def slug_title(url):
    parts = [x for x in url.split("//", 1)[-1].split("/")[1:] if x]
    return " / ".join(x.replace("-", " ") for x in parts[-3:]).title() or url

NOISE = re.compile(r"how to watch|live ?stream|\bdeals?\b|discount|coupon|black friday|cyber monday|\bsale\b|premier league|\bufc\b|\bf1\b|world cup", re.I)

def score(text):
    hits, sc = [], 0
    low = text.lower()
    if NOISE.search(low): return 0, []
    for name, (rx, w) in TOPICS.items():
        if re.search(rx, low):
            hits.append(name); sc += w
    return sc, hits

state_path = os.path.join(OUT, "state.json")
state = json.load(open(state_path)) if os.path.exists(state_path) else {"seen": {}, "sitemaps": {}, "runs": 0}
first_run = state["runs"] == 0
found, errors, status = [], [], []

for name, kind, url in FEEDS:
    try:
        items = feed_items(get(url))
        new = 0
        for it in items:
            if it["url"] in state["seen"]: continue
            state["seen"][it["url"]] = NOW.isoformat()
            age_ok = it["date"] is None or (NOW - it["date"]) <= timedelta(hours=72)
            sc, hits = score(it["title"] + " " + it["summary"])
            if age_ok and sc > 0:
                new += 1
                found.append({"source": name, "kind": kind, "how": "rss", "title": it["title"], "url": it["url"],
                              "date": it["date"].isoformat() if it["date"] else None, "score": sc, "topics": hits})
        status.append((name, "ok", len(items), new))
    except Exception as e:
        errors.append((name, str(e)[:120])); status.append((name, "error", 0, 0))

for name, kind, url in SITEMAPS:
    try:
        urls = sitemap_urls(get(url))
        prev = state["sitemaps"].get(url, {})
        cur, new = {}, 0
        for loc, lm in urls:
            cur[loc] = lm.isoformat() if lm else None
            old = prev.get(loc, "missing")
            is_new_url = (old == "missing") and bool(prev)
            changed = (old not in ("missing", None)) and lm and cur[loc] != old
            recent = (not prev) and lm and (NOW - lm) <= timedelta(days=7)
            if is_new_url or changed or recent:
                sc, hits = score(loc.replace("-", " ").replace("/", " "))
                if sc > 0:
                    new += 1
                    why = "new page" if is_new_url else ("page updated" if changed else "updated in the last 7 days (baseline run)")
                    found.append({"source": name, "kind": kind, "how": "sitemap: " + why, "title": slug_title(loc), "url": loc,
                                  "date": cur[loc], "score": sc, "topics": hits})
        state["sitemaps"][url] = cur
        status.append((name, "ok", len(urls), new))
    except Exception as e:
        errors.append((name, str(e)[:120])); status.append((name, "error", 0, 0))

# keep state small: drop seen entries older than 30 days
cut = (NOW - timedelta(days=30)).isoformat()
state["seen"] = {k: v for k, v in state["seen"].items() if v >= cut}
state["runs"] += 1
state["last_run"] = NOW.isoformat()
json.dump(state, open(state_path, "w"), indent=1)

found.sort(key=lambda x: (-x["score"], x["date"] or ""), reverse=False)
found.sort(key=lambda x: (x["score"], x["date"] or ""), reverse=True)
json.dump({"generated": NOW.isoformat(), "run": state["runs"], "items": found, "errors": errors}, open(os.path.join(OUT, "digest.json"), "w"), indent=1)

lines = [f"# Technify monitor digest", "", f"Run {state['runs']} at {NOW.strftime('%Y-%m-%d %H:%M')} UTC. {len(found)} matching items.", ""]
for kind, title in (("trend", "Trend articles (last 72 hours)"), ("competitor", "Competitor articles and page updates")):
    lines += [f"## {title}", ""]
    rows = [f for f in found if f["kind"] == kind]
    if not rows: lines += ["None this run.", ""]
    for f in rows[:25]:
        d = (f["date"] or "")[:10]
        lines.append(f"- [{f['title']}]({f['url']}) | {f['source']} | {d} | {', '.join(f['topics'])} | score {f['score']} | {f['how']}")
    lines.append("")
lines += ["## Source status", ""]
for n, s, total, new in status: lines.append(f"- {n}: {s}, {total} entries read, {new} matched")
if errors:
    lines += ["", "## Errors", ""] + [f"- {n}: {e}" for n, e in errors]
open(os.path.join(OUT, "digest.md"), "w").write("\n".join(lines) + "\n")
print("\n".join(lines[:60]))
