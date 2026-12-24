// Optional: deploy as a free Cloudflare Worker for the most reliable live Rolimons data.
// Then set ROLIMONS_PROXY in frontend/src/config.js to "https://<your-worker>.workers.dev/?url=".
export default {
  async fetch(request) {
    const target = new URL(request.url).searchParams.get("url") || "";
    if (!target.startsWith("https://api.rolimons.com/")) return new Response("Forbidden", { status: 403 });
    const res = await fetch(target, { headers: { "User-Agent": "dicey-bio/1.0" }, cf: { cacheTtl: 60 } });
    return new Response(res.body, {
      status: res.status,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  },
};
