# Dicey — Bio

A static, single-page bio site (React + framer-motion + Lenis). No server needed.

## Live site
Hosted on GitHub Pages. Every push to `main` rebuilds and redeploys it automatically, and it also rebuilds every 30 minutes so the Roblox values stay fresh.

## Edit your info
Everything lives in `frontend/src/config.js`:
- **Spotify**: set `handle` on the `spotify` entry to your Spotify user ID (from `open.spotify.com/user/<id>`). The tile goes live automatically.
- **Battle.net**: set `handle` to your BattleTag (e.g. `Name#1234`). Clicking copies it.
- **Roblox**: avatar, item pictures and names load live every time Interests opens. RAP/value come from Rolimons through a public proxy; if that fails, the site uses `frontend/public/data/roblox.json`, which the deploy workflow refreshes every 30 minutes.
- **Always-live Rolimons values (optional)**: deploy `scripts/rolimons-worker.js` as a free Cloudflare Worker and put its URL in `ROLIMONS_PROXY`.

You can edit `config.js` right on github.com (pencil icon) and commit — the site redeploys in about two minutes.

## Run locally
```
cd frontend
yarn install
yarn start
```
