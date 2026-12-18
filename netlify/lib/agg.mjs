// Shared helpers: daily aggregate stored in Netlify Blobs (store "skt-analytics").
import { getStore } from "@netlify/blobs";

export const store = () => getStore({ name: "skt-analytics", consistency: "strong" });

// Calendar day in India time (IST), e.g. "2026-12-18"
export const dayIST = (ts = Date.now()) => new Date(ts + 5.5 * 3600e3).toISOString().slice(0, 10);

export const emptyDay = () => ({
  pv: 0, apv: 0, uv: {}, nv: 0, sess: {},
  pages: {}, hosts: {}, refs: {}, countries: {}, devices: {}, browsers: {}, sources: {},
  consent: { accepted: 0, rejected: 0, custom: 0 },
  chat: { open: 0, msg: 0, unanswered: 0 }, leads: 0,
  dur: { s: 0, n: 0 }, unans: []
});

export function inc(map, key, by = 1, cap = 300) {
  if (key == null || key === "") return;
  key = String(key).slice(0, 120);
  if (!(key in map) && Object.keys(map).length >= cap) key = "(other)";
  map[key] = (map[key] || 0) + by;
}

export async function hash(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("skt:" + s));
  return [...new Uint8Array(b)].slice(0, 8).map(x => x.toString(16).padStart(2, "0")).join("");
}

// Read-modify-write with optimistic concurrency (retries if two visits land at once)
export async function updateDay(mutate, day = dayIST()) {
  const s = store(), key = "day/" + day;
  for (let i = 0; i < 6; i++) {
    const cur = await s.getWithMetadata(key, { type: "json" });
    const data = Object.assign(emptyDay(), cur ? cur.data : {});
    await mutate(data);
    const opts = cur && cur.etag ? { onlyIfMatch: cur.etag } : { onlyIfNew: true };
    const res = await s.setJSON(key, data, opts);
    if (!res || res.modified !== false) return;
    await new Promise(r => setTimeout(r, 40 + Math.random() * 120));
  }
}

export const cors = { "access-control-allow-origin": "*", "access-control-allow-methods": "POST, GET, OPTIONS", "access-control-allow-headers": "content-type, authorization" };
export const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...cors } });
export const preflight = () => new Response(null, { status: 204, headers: cors });

export const isBot = ua => /bot|crawl|spider|slurp|lighthouse|headless|preview|monitor|curl|wget|python/i.test(ua || "");
