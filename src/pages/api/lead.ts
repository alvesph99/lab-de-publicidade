import type { APIRoute } from "astro";
import { validate } from "../../lead.ts";
export const prerender = false;
export const POST: APIRoute = async ({ request }) => {
  const reply = (status: number) =>
    Response.json({ ok: status === 200 }, { status });
  if (Number(request.headers.get("content-length")) > 24000) return reply(413);
  const data = await request.formData().catch(() => null);
  if (!data || data.get("website") || Object.keys(validate(data)).length)
    return reply(400);
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return reply(503);
  const keys = [
    "nome",
    "email",
    "telefone",
    "empresa",
    "investimento",
    "desafio",
    "parceria",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "referrer",
  ];
  const payload = {
    ...Object.fromEntries(
      keys.map((k) => [k, String(data.get(k) || "").slice(0, 2000)]),
    ),
    necessidade: data.getAll("necessidade"),
  };
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    return reply(response.ok ? 200 : 502);
  } catch {
    return reply(502);
  }
};
