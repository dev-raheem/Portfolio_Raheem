import { identity } from "@/lib/content";

/**
 * Contact form → email to Raheem, sent with Resend (https://resend.com).
 *
 * Needs the secret RESEND_API_KEY on the Worker:  npx wrangler secret put RESEND_API_KEY
 * CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL come from wrangler.jsonc "vars".
 * Without the key it answers 503, and the form falls back to opening the visitor's email app.
 */
export const dynamic = "force-dynamic";

const LIMITS = { name: 100, email: 200, phone: 30, message: 1500 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 3000; // humans take longer than this to fill the form

// Best-effort rate limit, per Worker isolate: 5 messages per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return json({ error: "bad-request" }, 400);
  }
  const str = (k: string) => (typeof data[k] === "string" ? (data[k] as string).trim() : "");
  const name = str("name").replace(/[\r\n]+/g, " ");
  const email = str("email");
  const phone = str("phone");
  const message = str("message");

  // Bots fill the hidden field or submit instantly: say "sent" and drop it.
  const elapsed = Number(data.elapsed);
  if (str("company") || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return json({ ok: true });

  if (!name || name.length > LIMITS.name) return json({ error: "invalid", field: "name" }, 400);
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) return json({ error: "invalid", field: "email" }, 400);
  if (phone.length > LIMITS.phone) return json({ error: "invalid", field: "phone" }, 400);
  if (message.length < 2 || message.length > LIMITS.message) return json({ error: "invalid", field: "message" }, 400);

  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return json({ error: "rate-limited" }, 429);

  const key = process.env.RESEND_API_KEY;
  if (!key) return json({ error: "not-configured" }, 503);

  const to = process.env.CONTACT_TO_EMAIL || identity.email;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio enquiry <onboarding@resend.dev>";
  const site = new URL(req.url).host;

  const text = [
    `New enquiry from your portfolio (${site})`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    "",
    message,
    "",
    "Reply to this email to answer them directly.",
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#6b6862;font:600 12px/1.4 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.12em;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:6px 0;font:15px/1.5 system-ui,sans-serif;color:#0d0d0d">${value}</td></tr>`;
  const html = `<div style="max-width:560px;margin:0 auto;padding:24px;background:#f3f1ec;border-radius:16px">
  <p style="margin:0 0 4px;font:700 12px/1.4 system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#ff2e1f">New enquiry · ${escapeHtml(site)}</p>
  <h1 style="margin:0 0 16px;font:800 24px/1.2 system-ui,sans-serif;color:#0d0d0d">${escapeHtml(name)} wants to talk</h1>
  <table style="border-collapse:collapse;margin-bottom:16px">
    ${row("Name", escapeHtml(name))}
    ${row("Email", `<a href="mailto:${escapeHtml(email)}" style="color:#0d0d0d">${escapeHtml(email)}</a>`)}
    ${phone ? row("Phone", `<a href="tel:${escapeHtml(phone.replace(/[^\d+]/g, ""))}" style="color:#0d0d0d">${escapeHtml(phone)}</a>`) : ""}
  </table>
  <div style="padding:16px;background:#fff;border-radius:12px;font:15px/1.6 system-ui,sans-serif;color:#0d0d0d;white-space:pre-wrap">${escapeHtml(message)}</div>
  <p style="margin:16px 0 0;font:13px/1.5 system-ui,sans-serif;color:#6b6862">Reply to this email to answer ${escapeHtml(name)} directly.</p>
</div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New enquiry from ${name} — Portfolio`,
      text,
      html,
    }),
  });
  if (!res.ok) {
    console.error("contact: Resend refused the email", res.status, (await res.text().catch(() => "")).slice(0, 300));
    return json({ error: "send-failed" }, 502);
  }
  return json({ ok: true });
}
