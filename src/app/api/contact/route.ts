/**
 * Contact form → e-mail to info@sanadiqi.com, sent through Resend (https://resend.com).
 *
 * Set on the host:
 *   RESEND_API_KEY      the API key
 *   CONTACT_TO          optional, defaults to info@sanadiqi.com
 *   CONTACT_FROM        optional, defaults to "Sanadiqi website <website@sanadiqi.com>"
 *                       (the sanadiqi.com domain must be verified in Resend)
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Honeypot: people leave it empty, bots fill it in.
  if (clip(body.website, 200)) return Response.json({ ok: true });

  const name = clip(body.name, 120);
  const email = clip(body.email, 254);
  const phone = clip(body.phone, 40);
  const message = clip(body.message, 5000);
  const lang = body.lang === "en" ? "en" : "ar";
  if (!EMAIL.test(email) || !message) return Response.json({ ok: false }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ ok: false, error: "not-configured" }, { status: 503 });

  const to = process.env.CONTACT_TO ?? "info@sanadiqi.com";
  const from = process.env.CONTACT_FROM ?? "Sanadiqi website <website@sanadiqi.com>";
  const subject = `${lang === "ar" ? "رسالة من الموقع" : "Website message"}: ${name || email}`;
  const rows = [
    ["الاسم / Name", name || "—"],
    ["البريد / E-mail", email],
    ["الهاتف / Phone", phone || "—"],
  ];
  const html = `<div dir="${lang === "ar" ? "rtl" : "ltr"}" style="font-family:Tahoma,Arial,sans-serif;color:#14252B;line-height:1.7">
<h2 style="color:#0F4C5C;margin:0 0 12px">${esc(subject)}</h2>
<table style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:4px 0;color:#3f5157;padding-inline-end:16px">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join("")}</table>
<p style="white-space:pre-wrap;background:#FFF7ED;border:1px solid #CDE5E4;border-radius:10px;padding:14px;margin-top:14px">${esc(message)}</p>
</div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject, html, text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}` }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true });
}
