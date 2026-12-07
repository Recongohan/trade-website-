import { NextResponse } from "next/server";
import { buyerSchema, supplierSchema, messageSchema, FILE_LIMIT, FILE_TYPES } from "@/lib/schema";

export const runtime = "nodejs";

// shortcut: per-instance memory; move to a shared store (Upstash/Valkey) if spam appears.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Could not read the form." }, { status: 400 });
  }
  if (form.get("website")) return NextResponse.json({ ok: true }); // honeypot

  const type = form.get("type");
  const raw: Record<string, unknown> = {};
  for (const [k, v] of form.entries()) if (typeof v === "string") raw[k] = v;
  for (const k of ["privacy", "whatsappConsent"]) raw[k] = raw[k] === "true";

  const schema = { buyer: buyerSchema, supplier: supplierSchema, message: messageSchema }[String(type)];
  const parsed = schema ? schema.safeParse(raw) : null;
  if (!parsed) return NextResponse.json({ error: "Unknown form." }, { status: 400 });
  if (!parsed.success) return NextResponse.json({ error: "Please check the highlighted fields.", issues: parsed.error.issues }, { status: 422 });

  const attachments: { filename: string; content: string }[] = [];
  if (type === "supplier") {
    let total = 0;
    for (const key of ["certifications", "catalogue"]) {
      for (const f of form.getAll(key)) {
        if (!(f instanceof File) || f.size === 0) continue;
        if (!FILE_TYPES.includes(f.type)) return NextResponse.json({ error: `${f.name}: use PDF, JPG or PNG.` }, { status: 422 });
        total += f.size;
        if (total > FILE_LIMIT) return NextResponse.json({ error: "Files must total 5 MB or less." }, { status: 422 });
        attachments.push({ filename: f.name.slice(0, 100), content: Buffer.from(await f.arrayBuffer()).toString("base64") });
      }
    }
  }

  const data = parsed.data as Record<string, unknown>;
  const rows = Object.entries(data)
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(String(v ?? ""))}</td></tr>`)
    .join("");
  const subject =
    type === "buyer"
      ? `Buyer enquiry: ${data.company} (${data.country})`
      : type === "supplier"
        ? `Supplier registration: ${data.company}`
        : `Website message from ${data.name}`;

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) {
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "The form is not connected yet. Please use WhatsApp or email." }, { status: 503 });
    }
    console.log("[enquiry:dev]", subject, data, attachments.map((a) => a.filename));
    return NextResponse.json({ ok: true, dev: true });
  }

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL ?? "R Group Global Trade <onboarding@resend.dev>",
      to: [to],
      reply_to: typeof data.email === "string" ? data.email : undefined,
      subject,
      html: `<table>${rows}</table>`,
      attachments,
    }),
  });
  if (!sent.ok) return NextResponse.json({ error: "We could not send this just now. Please try WhatsApp or email." }, { status: 502 });

  const { AIRTABLE_TOKEN: at, AIRTABLE_BASE_ID: base, AIRTABLE_TABLE: table = "Enquiries" } = process.env;
  if (at && base) {
    // Best effort: the email already went out, so a storage failure does not fail the request.
    await fetch(`https://api.airtable.com/v0/${base}/${encodeURIComponent(table)}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${at}`, "Content-Type": "application/json" },
      body: JSON.stringify({ records: [{ fields: { Type: type, Company: data.company ?? data.name, Payload: JSON.stringify(data) } }] }),
    }).catch(() => undefined);
  }

  return NextResponse.json({ ok: true });
}
