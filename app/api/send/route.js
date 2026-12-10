import { Resend } from "resend";
// Instantiated lazily so a missing key is a request-time error rather than a
// build-time crash (the reason for the upstream `a0392f8` fix).
let resend;

function getResend() {
  if (!resend) {
    resend = new Resend(process.env.RESEND_API_KEY);
  }
  return resend;
}

const LIMITS = { name: 100, email: 200, message: 5000 };

/**
 * Submitted values land inside an HTML email, so they have to be escaped.
 * Without this, anything a visitor types is live markup in the inbox.
 */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function reply(request, payload, status) {
  if (!request.headers.get("content-type")?.includes("application/x-www-form-urlencoded")) {
    return Response.json(payload, { status });
  }

  const success = status === 200;
  const heading = success ? "Your call request was sent" : "We could not send your request";
  const detail = success
    ? "We will reply by email about the next step."
    : `${payload.error || "Please try again."} You can email us directly instead.`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${heading} | Grid &amp; Logic</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;box-sizing:border-box;background:#05070b;color:#eef2f7;font:16px/1.6 system-ui,sans-serif}main{max-width:520px;padding:36px;border:1px solid #1a2130;border-radius:16px;background:#0a0e15}h1{margin:0 0 12px;font-size:2rem;line-height:1.1}p{color:#9aa6b8}a{color:#00e6e6}</style></head><body><main><h1>${heading}</h1><p>${escapeHtml(detail)}</p><p><a href="mailto:info@gridandlogic.com">Email info@gridandlogic.com</a> · <a href="/#contact">Back to the website</a></p></main></body></html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

function validate(body) {
  const name = typeof body?.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) return { error: "Please fill in every field." };
  if (name.length > LIMITS.name) return { error: "That name is too long." };
  if (email.length > LIMITS.email) return { error: "That email address is too long." };
  if (message.length > LIMITS.message) return { error: "That message is too long." };
  if (message.length < 10) return { error: "Please add a little more about what you want to discuss." };
  // Deliberately loose: enough to catch typos without rejecting valid addresses.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  return { data: { name, email, message } };
}

export async function POST(request) {
  let body;
  try {
    if (Number(request.headers.get("content-length")) > 10000) {
      return reply(request, { error: "That message is too long." }, 413);
    }
    body = request.headers.get("content-type")?.includes("application/x-www-form-urlencoded")
      ? Object.fromEntries(await request.formData())
      : await request.json();
  } catch {
    return reply(request, { error: "Invalid request." }, 400);
  }

  // This field is hidden from visitors and catches simple automated submissions.
  if (body?.company) return reply(request, { ok: true }, 200);

  const { data: fields, error: invalid } = validate(body);
  if (invalid) return reply(request, { error: invalid }, 400);

  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL || !process.env.RESEND_TO_EMAIL) {
    console.error("[contact] email configuration is incomplete");
    return reply(request,
      { error: "The online form is not configured yet." },
      503
    );
  }

  const { name, email, message } = fields;
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    message: escapeHtml(message).replace(/\n/g, "<br />"),
  };

  try {
    const { data, error } = await getResend().emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: process.env.RESEND_TO_EMAIL,
      subject: `Call request from ${name}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="font-family:system-ui,sans-serif;line-height:1.6">
          <p><strong>Name:</strong> ${safe.name}</p>
          <p><strong>Email:</strong> ${safe.email}</p>
          <p><strong>Message:</strong></p>
          <p>${safe.message}</p>
        </div>
      `,
    });

    if (error) {
      // Resend's error can carry provider detail; log it, don't return it.
      console.error("[contact] resend error", error);
      return reply(request,
        { error: "The online form is temporarily unavailable." },
        error.statusCode === 401 ? 503 : 502
      );
    }

    return reply(request, { id: data?.id ?? null }, 200);
  } catch (err) {
    console.error("[contact] unexpected error", err);
    return reply(request,
      { error: "We could not send your request." },
      500
    );
  }
}
