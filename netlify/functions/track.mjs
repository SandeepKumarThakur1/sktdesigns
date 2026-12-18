// POST /api/track — page views, cookie choices, chat events.
import { updateDay, inc, hash, json, isBot, preflight } from "../lib/agg.mjs";

export default async (req, context) => {
  if (req.method === "OPTIONS") return preflight();
  if (req.method !== "POST") return json({ ok: false }, 405);
  if (isBot(req.headers.get("user-agent"))) return json({ ok: true, skipped: "bot" });
  let e;
  try { const txt = await req.text(); if (txt.length > 4000) return json({ ok: false }, 413); e = JSON.parse(txt); } catch { return json({ ok: false }, 400); }
  const country = context.geo?.country?.name || "Unknown";
  const consented = e.consent === "accepted" && e.vid;
  const vh = consented ? await hash(e.vid) : null;
  const sh = consented && e.sid ? await hash(e.sid) : null;

  await updateDay(d => {
    switch (e.t) {
      case "pageview":
        if (!e.upgrade) {               // upgrade = same view re-sent after the visitor clicked Accept
          d.pv++; if (!consented) d.apv++;
          inc(d.pages, String(e.page || "/").slice(0, 100));
          inc(d.hosts, String(e.host || "sktdesign.netlify.app").slice(0, 80), 1, 20);
          inc(d.refs, e.ref || "Direct");
          inc(d.countries, country, 1, 120);
          inc(d.devices, e.device);
          inc(d.browsers, e.browser);
        }
        if (consented) {
          if (!d.uv[vh] && Object.keys(d.uv).length < 50000) d.uv[vh] = 1;
          if (sh && !d.sess[sh] && Object.keys(d.sess).length < 50000) d.sess[sh] = 1;
          if (e.nv) d.nv++;
          if (e.utm && e.utm.source) inc(d.sources, e.utm.source + (e.utm.campaign ? " / " + e.utm.campaign : ""));
        }
        break;
      case "consent":
        if (e.choice === "accepted" || e.choice === "rejected") d.consent[e.choice]++;
        if (e.custom) d.consent.custom++;
        break;
      case "leave":
        if (consented && e.sec > 0) { d.dur.s += Math.min(1800, +e.sec || 0); d.dur.n++; }
        break;
      case "chat_open": d.chat.open++; break;
      case "chat_msg": d.chat.msg++; break;
      case "chat_unanswered":
        d.chat.unanswered++;
        d.unans.push({ q: String(e.q || "").slice(0, 200), ts: Date.now() });
        d.unans = d.unans.slice(-100);
        break;
    }
  });
  return json({ ok: true });
};

export const config = { path: "/api/track" };
