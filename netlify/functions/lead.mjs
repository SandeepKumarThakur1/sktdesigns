// POST /api/lead — project briefs sent from the chatbot.
import { store, updateDay, json, isBot, preflight } from "../lib/agg.mjs";

const clean = (v, n = 200) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);

export default async (req, context) => {
  if (req.method === "OPTIONS") return preflight();
  if (req.method !== "POST") return json({ ok: false }, 405);
  if (isBot(req.headers.get("user-agent"))) return json({ ok: true });
  let b;
  try { const t = await req.text(); if (t.length > 6000) return json({ ok: false }, 413); b = JSON.parse(t); } catch { return json({ ok: false }, 400); }
  const lead = {
    ts: Date.now(),
    name: clean(b.name, 80), contact: clean(b.contact, 120), type: clean(b.type, 60),
    budget: clean(b.budget, 40), timeline: clean(b.timeline, 40), details: clean(b.details, 600),
    page: clean(b.page, 120), country: context.geo?.country?.name || "", city: context.geo?.city || ""
  };
  if (!lead.name || !lead.contact) return json({ ok: false, error: "name and contact required" }, 400);
  const id = new Date(lead.ts).toISOString().replace(/[:.]/g, "-") + "-" + Math.random().toString(36).slice(2, 7);
  await store().setJSON("lead/" + id, lead);
  await updateDay(d => { d.leads++; });
  return json({ ok: true });
};

export const config = { path: "/api/lead" };
