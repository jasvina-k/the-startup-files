/*
  Newsletter signup: adds the email to the Beehiiv publication.
  Needs two environment variables in Netlify (Site configuration > Environment variables):
    BEEHIIV_API_KEY          from Beehiiv: Settings > API
    BEEHIIV_PUBLICATION_ID   starts with pub_
  Until both are set it answers 503 "not_configured" and the page falls back to the Netlify form.
*/
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const env = k => (globalThis.Netlify && Netlify.env.get(k)) || process.env[k];

export default async req => {
  if (req.method !== "POST") return json(405, { error: "method" });
  const { email = "", hp = "", page = "" } = await req.json().catch(() => ({}));
  if (hp) return json(200, { ok: true });                                   // honeypot filled: a bot, pretend success
  const e = String(email).trim().toLowerCase();
  if (e.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) return json(400, { error: "invalid_email" });

  const key = env("BEEHIIV_API_KEY"), pub = env("BEEHIIV_PUBLICATION_ID");
  if (!key || !pub) return json(503, { error: "not_configured" });

  const r = await fetch(`https://api.beehiiv.com/v2/publications/${encodeURIComponent(pub)}/subscriptions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      email: e, reactivate_existing: false, send_welcome_email: true,
      utm_source: "startupfiles.in", utm_medium: "website", utm_campaign: String(page).slice(0, 100) || "/",
      referring_site: "https://startupfiles.in" + String(page).slice(0, 200)
    })
  }).catch(() => null);
  if (!r || !r.ok) { console.log("beehiiv error", r && r.status, r && (await r.text()).slice(0, 300)); return json(502, { error: "upstream" }); }
  return json(200, { ok: true, via: "beehiiv" });
};
