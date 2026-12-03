"""Fetch recent reels of every source in state.json via Apify and rank them by
views relative to each account's own median. Writes hunt/latest.json."""
import json, os, statistics, urllib.request, datetime
token = os.environ["APIFY_TOKEN"].strip(); limit = int(os.environ.get("LIMIT", "24"))
state = json.load(open("state.json"))
used = {r["shortcode"] for r in state.get("used_reels", [])}
url = ("https://api.apify.com/v2/acts/apify~instagram-reel-scraper/run-sync-get-dataset-items"
       "?timeout=280")
body = json.dumps({"username": state["sources"], "resultsLimit": limit}).encode()
req = urllib.request.Request(url, body, {"Content-Type": "application/json", "Authorization": f"Bearer {token}"})
items = json.load(urllib.request.urlopen(req, timeout=300))
by = {}
for it in items:
    acc = it.get("ownerUsername") or it.get("inputUrl", "").rstrip("/").split("/")[-1]
    v = it.get("videoPlayCount") or it.get("videoViewCount") or 0
    by.setdefault(acc, []).append({"shortcode": it.get("shortCode"), "views": v,
        "likes": it.get("likesCount"), "comments": it.get("commentsCount"),
        "date": it.get("timestamp"), "caption": (it.get("caption") or "")[:600],
        "url": it.get("url"), "duration": it.get("videoDuration"), "videoUrl": it.get("videoUrl")})
ranked = []
for acc, rs in by.items():
    med = statistics.median([r["views"] for r in rs if r["views"]] or [1]) or 1
    for r in rs:
        r.update(account=acc, median=med, multiple=round(r["views"] / med, 2), used=r["shortcode"] in used)
        ranked.append(r)
ranked.sort(key=lambda r: (r["used"], -r["multiple"], -r["views"]))
os.makedirs("hunt", exist_ok=True)
json.dump({"generated": datetime.datetime.utcnow().isoformat() + "Z", "count": len(ranked), "reels": ranked},
          open("hunt/latest.json", "w"), ensure_ascii=False, indent=1)
print(len(ranked), "reels;", [(r["account"], r["shortcode"], r["views"], r["multiple"]) for r in ranked[:8]])
