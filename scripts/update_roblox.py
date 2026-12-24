"""Refreshes frontend/public/data/roblox.json from Rolimons. Run by the GitHub Action."""
import json
import os
import time
import urllib.request

USER_ID = int(os.environ.get("ROBLOX_USER_ID", "437301890"))
OUT = os.path.join(os.path.dirname(__file__), "..", "frontend", "public", "data", "roblox.json")


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "dicey-bio/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


info = get(f"https://api.rolimons.com/players/v1/playerinfo/{USER_ID}")
assets = get(f"https://api.rolimons.com/players/v1/playerassets/{USER_ID}").get("playerAssets", {})
items = get("https://api.rolimons.com/items/v2/itemdetails").get("items", {})

limiteds = []
for aid, uaids in assets.items():
    d = items.get(aid)
    if d:
        limiteds.append({"id": int(aid), "name": d[0], "rap": d[2], "value": d[4] if d[4] > 0 else d[2], "qty": len(uaids)})
limiteds.sort(key=lambda x: x["value"], reverse=True)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w") as f:
    json.dump({"rap": info.get("rap"), "value": info.get("value"), "limiteds": limiteds, "fetchedAt": int(time.time())}, f, indent=2)
print(f"wrote {len(limiteds)} limiteds")
