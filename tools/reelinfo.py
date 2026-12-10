"""Look up specific reels (e.g. the ones Abbas sends in DMs) through Apify and
write hunt/reels_info.json with views, caption, duration and a fresh videoUrl
(download it with the fetch Action soon: CDN links expire in hours)."""
import json, os, urllib.request
token = os.environ["APIFY_TOKEN"].strip()
codes = [c.strip() for c in os.environ["CODES"].replace(",", " ").split() if c.strip()]
body = json.dumps({"directUrls": [f"https://www.instagram.com/reel/{c}/" for c in codes], "resultsType": "posts", "resultsLimit": 1, "addParentData": False}).encode()
req = urllib.request.Request("https://api.apify.com/v2/acts/apify~instagram-scraper/run-sync-get-dataset-items?timeout=280", body,
                             {"Content-Type": "application/json", "Authorization": f"Bearer {token}"})
items = json.load(urllib.request.urlopen(req, timeout=300))
out = {}
path = "hunt/reels_info.json"
if os.path.exists(path): out = json.load(open(path))
for it in items:
    sc = it.get("shortCode")
    if not sc: continue
    out[sc] = {"account": it.get("ownerUsername"), "views": it.get("videoPlayCount") or it.get("videoViewCount"), "likes": it.get("likesCount"),
               "comments": it.get("commentsCount"), "duration": it.get("videoDuration"), "caption": (it.get("caption") or "")[:800],
               "videoUrl": it.get("videoUrl"), "audioUrl": it.get("audioUrl") or (it.get("musicInfo") or {}).get("audio_url") or (it.get("musicInfo") or {}).get("uri"), "music": {k: v for k, v in (it.get("musicInfo") or {}).items() if k in ("song_name", "artist_name", "uses_original_audio", "should_mute_audio")}, "fetched": it.get("timestamp")}
os.makedirs("hunt", exist_ok=True); json.dump(out, open(path, "w"), ensure_ascii=False, indent=1)
print({k: (v["account"], v["views"], v["duration"], bool(v["videoUrl"])) for k, v in out.items() if k in codes})

# Fallback: the post scraper sometimes returns a video-only stream with no audio URL.
# The reel scraper usually returns a separate audioUrl.
missing = [c for c in codes if c in out and not out[c].get("audioUrl")]
if missing:
    try:
        body = json.dumps({"username": [f"https://www.instagram.com/reel/{c}/" for c in missing], "resultsLimit": 1}).encode()
        req = urllib.request.Request("https://api.apify.com/v2/acts/apify~instagram-reel-scraper/run-sync-get-dataset-items?timeout=280", body,
                                     {"Content-Type": "application/json", "Authorization": f"Bearer {token}"})
        for it in json.load(urllib.request.urlopen(req, timeout=300)):
            sc = it.get("shortCode")
            if sc in out:
                out[sc]["audioUrl"] = it.get("audioUrl") or out[sc].get("audioUrl")
                out[sc]["videoUrl2"] = it.get("videoUrl")
                print("reel scraper", sc, bool(it.get("audioUrl")), sorted(k for k in it if "url" in k.lower()))
        json.dump(out, open(path, "w"), ensure_ascii=False, indent=1)
    except Exception as e:
        print("reel scraper failed", e)
