// GET /api/stats?days=30 — private numbers for /stats.html.
// Requires header  Authorization: Bearer <STATS_KEY>  (set STATS_KEY in Netlify → Site configuration → Environment variables)
import { store, dayIST, emptyDay, inc, json } from "../lib/agg.mjs";

const top = (m, n = 10) => Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n);

export default async (req) => {
  const KEY = Netlify.env.get("STATS_KEY");
  if (!KEY) return json({ error: "STATS_KEY is not set in Netlify environment variables." }, 500);
  const auth = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (auth !== KEY) { await new Promise(r => setTimeout(r, 600)); return json({ error: "Wrong key" }, 401); }

  const url = new URL(req.url);
  const days = Math.min(365, Math.max(1, parseInt(url.searchParams.get("days") || "30", 10)));
  const s = store();

  const dates = [];
  for (let i = days - 1; i >= 0; i--) dates.push(dayIST(Date.now() - i * 864e5));
  const docs = await Promise.all(dates.map(d => s.get("day/" + d, { type: "json" }).then(x => Object.assign(emptyDay(), x || {}))));

  const T = { pv: 0, apv: 0, nv: 0, sessions: 0, leads: 0, chatOpen: 0, chatMsg: 0, unanswered: 0, accepted: 0, rejected: 0, custom: 0, durS: 0, durN: 0 };
  const uvAll = new Set(), maps = { hosts: {}, pages: {}, refs: {}, countries: {}, devices: {}, browsers: {}, sources: {} };
  let unans = [];
  const series = docs.map((d, i) => {
    const uv = Object.keys(d.uv).length, ss = Object.keys(d.sess).length;
    Object.keys(d.uv).forEach(k => uvAll.add(k));
    T.pv += d.pv; T.apv += d.apv; T.nv += d.nv; T.sessions += ss; T.leads += d.leads;
    T.chatOpen += d.chat.open; T.chatMsg += d.chat.msg; T.unanswered += d.chat.unanswered;
    T.accepted += d.consent.accepted; T.rejected += d.consent.rejected; T.custom += d.consent.custom;
    T.durS += d.dur.s; T.durN += d.dur.n;
    for (const m in maps) for (const [k, v] of Object.entries(d[m] || {})) inc(maps[m], k, v, 1000);
    unans = unans.concat(d.unans || []);
    return { date: dates[i], pv: d.pv, uv, anon: d.apv, sessions: ss, accepted: d.consent.accepted, rejected: d.consent.rejected, leads: d.leads };
  });

  const { blobs } = await s.list({ prefix: "lead/" });
  const keys = blobs.map(b => b.key).sort().reverse().slice(0, 200);
  const leads = (await Promise.all(keys.map(k => s.get(k, { type: "json" })))).filter(Boolean);

  return json({
    days, generated: Date.now(),
    totals: { ...T, uv: uvAll.size, avgSec: T.durN ? Math.round(T.durS / T.durN) : 0 },
    series,
    top: Object.fromEntries(Object.entries(maps).map(([k, m]) => [k, top(m)])),
    unanswered: unans.sort((a, b) => b.ts - a.ts).slice(0, 40),
    leads
  });
};

export const config = { path: "/api/stats" };
