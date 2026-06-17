// Netlify Function: emails the NON-sensitive ambassador onboarding summary via Resend.
//
// Required environment variables (set in Netlify → Site settings → Environment):
//   RESEND_API_KEY         your Resend API key (kept server-side; never in the browser)
//   ONBOARDING_NOTIFY_EMAIL  where onboarding summaries are sent (e.g. ops@yourdomain.com)
//   ONBOARDING_FROM_EMAIL    a verified Resend sender, e.g. "Cellar Ambassadors <onboarding@yourdomain.com>"
//
// Banking/direct-deposit details are intentionally NOT handled here — those are
// collected on the separate secure form. Any banking-looking fields are stripped
// defensively before the email is built.

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  let data;
  try {
    data = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: "Invalid JSON" }) };
  }

  // Defensive: never accept or forward banking fields by email.
  for (const k of ["account", "routing", "bankName", "accountNumber", "routingNumber", "sig"]) {
    delete data[k];
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ONBOARDING_NOTIFY_EMAIL;
  const from = process.env.ONBOARDING_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return { statusCode: 500, body: JSON.stringify({ error: "Email not configured. Set RESEND_API_KEY, ONBOARDING_NOTIFY_EMAIL, and ONBOARDING_FROM_EMAIL." }) };
  }

  const esc = (v) =>
    String(v ?? "—").replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]));
  const row = (label, value) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#888;white-space:nowrap;">${label}</td><td style="padding:6px 0;"><strong>${esc(value)}</strong></td></tr>`;

  const fullName = `${data.first || ""} ${data.last || ""}`.trim() || "—";
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:580px;color:#1a1a1a;">
      <h2 style="margin:0 0 4px;">New Cellar Ambassador Onboarding</h2>
      <p style="color:#888;margin:0 0 18px;">Submitted ${new Date().toLocaleString("en-US")}</p>
      <table style="border-collapse:collapse;font-size:14px;">
        ${row("Name", fullName)}
        ${row("Email", data.email)}
        ${row("Phone", data.phone)}
        ${row("Effective date", data.effective)}
        ${row("Acknowledgment", data.ackName ? `${data.ackName}${data.ackDate ? " · " + data.ackDate : ""}` : "—")}
        ${row("Terms accepted", data.ackCount != null ? `${data.ackCount} of ${data.ackTotal}` : "—")}
        ${row("Commission scope disclosed", data.disclosureScope)}
        ${row("Client disclosure agreed", data.disclosureAgree ? "Yes" : "No")}
        ${row("Direct deposit form", data.directDepositConfirmed ? "Submitted via secure form" : "Not confirmed")}
      </table>
      <p style="color:#888;font-size:12px;margin-top:18px;line-height:1.5;">
        Banking / direct-deposit details are <strong>not</strong> included in this email.
        The ambassador submits those separately through the secure direct-deposit form.
      </p>
    </div>`;

  try {
    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `New Ambassador Onboarding — ${fullName}`,
        html,
        reply_to: data.email || undefined,
      }),
    });

    if (!resp.ok) {
      const detail = await resp.text();
      return { statusCode: 502, body: JSON.stringify({ error: "Resend send failed", detail }) };
    }
    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    return { statusCode: 502, body: JSON.stringify({ error: "Send failed", detail: String(err) }) };
  }
};
