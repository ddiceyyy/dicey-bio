import { ROBLOX, ROLIMONS_PROXY } from "../config";

const withTimeout = (url, ms = 9000) => {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms);
  return fetch(url, { signal: c.signal, cache: "no-store" }).finally(() => clearTimeout(t));
};

const getJson = async (url) => {
  const r = await withTimeout(url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
};

// Rolimons blocks browser CORS, so it goes through a proxy (your own worker if set).
const rolimons = async (path) => {
  const target = encodeURIComponent(`https://api.rolimons.com/${path}?t=${Date.now()}`);
  if (ROLIMONS_PROXY) return getJson(`${ROLIMONS_PROXY}${target}`);
  const wrapped = await getJson(`https://api.allorigins.win/get?url=${target}`);
  return JSON.parse(wrapped?.contents ?? "null");
};

// Refreshed every 30 min by the GitHub Action.
const cached = () => getJson(`${process.env.PUBLIC_URL}/data/roblox.json?t=${Date.now()}`);

const settle = async (p) => {
  try {
    return await p;
  } catch {
    return null;
  }
};

export async function loadRoblox() {
  const id = ROBLOX.userId;
  const snap = ROBLOX.snapshot;
  const [user, avatar, info, assets, items, cache] = await Promise.all([
    settle(getJson(`https://users.roproxy.com/v1/users/${id}`)),
    settle(getJson(`https://thumbnails.roproxy.com/v1/users/avatar?userIds=${id}&size=720x720&format=Png&isCircular=false`)),
    settle(rolimons(`players/v1/playerinfo/${id}`)),
    settle(rolimons(`players/v1/playerassets/${id}`)),
    settle(rolimons("items/v2/itemdetails")),
    settle(cached()),
  ]);

  const owned = assets?.playerAssets;
  const catalog = items?.items;
  let limiteds = Array.isArray(cache?.limiteds) && cache.limiteds.length ? cache.limiteds : snap.limiteds;
  if (owned && catalog) {
    limiteds = Object.entries(owned)
      .map(([aid, uaids]) => {
        const d = catalog[aid];
        if (!d) return null;
        return { id: Number(aid), name: d[0], rap: d[2], value: d[4] > 0 ? d[4] : d[2], qty: uaids?.length ?? 1 };
      })
      .filter(Boolean)
      .sort((a, b) => b.value - a.value);
  }

  const ids = limiteds.map((l) => l.id).join(",");
  const thumbs = ids
    ? await settle(getJson(`https://thumbnails.roproxy.com/v1/assets?assetIds=${ids}&size=420x420&format=Png&isCircular=false`))
    : null;
  const thumbMap = Object.fromEntries((thumbs?.data ?? []).map((t) => [t.targetId, t.imageUrl]));

  return {
    username: user?.name ?? ROBLOX.username,
    displayName: user?.displayName ?? snap.displayName,
    avatar: avatar?.data?.[0]?.imageUrl ?? null,
    rap: info?.rap ?? cache?.rap ?? snap.rap,
    value: info?.value ?? cache?.value ?? snap.value,
    limiteds: limiteds.map((l) => ({ ...l, thumb: thumbMap[l.id] ?? null })),
    source: info?.success ? "Live" : cache?.rap ? "Synced" : "Snapshot",
    updatedAt: info?.success ? new Date() : cache?.fetchedAt ? new Date(cache.fetchedAt * 1000) : new Date(),
  };
}

export const fmt = (n) => (Number.isFinite(n) ? n.toLocaleString("en-US") : "—");
