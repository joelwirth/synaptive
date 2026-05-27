import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(4).max(40),
  company: z.string().trim().max(120).optional(),
  position: z.string().trim().max(120).optional(),
  message: z.string().trim().min(1).max(2000),
});

const TO_EMAIL = "fabio@synaptive.studio";

export const sendContactEmail = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
    if (!LOVABLE_API_KEY) {
      console.error("[contact] LOVABLE_API_KEY is missing");
      throw new Error("Email service is not configured yet.");
    }

    const fromAddress =
      process.env.CONTACT_FROM_EMAIL ?? "Synaptive Website <notify@synaptive.studio>";

    const subject = `Neue Anfrage von ${data.firstName} ${data.lastName}`;
    const lines = [
      `Name: ${data.firstName} ${data.lastName}`,
      `E-Mail: ${data.email}`,
      `Telefon: ${data.phone}`,
      data.company ? `Unternehmen: ${data.company}` : null,
      data.position ? `Position: ${data.position}` : null,
      "",
      "Nachricht:",
      data.message,
    ].filter(Boolean);
    const text = lines.join("\n");

    const html = `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; color:#0d0d0d; line-height:1.55">
        <h2 style="margin:0 0 16px;font-size:18px;color:#0d0d0d">Neue Anfrage über synaptive.studio</h2>
        <table cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:14px">
          <tr><td style="color:#666">Name</td><td>${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}</td></tr>
          <tr><td style="color:#666">E-Mail</td><td><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td></tr>
          <tr><td style="color:#666">Telefon</td><td>${escapeHtml(data.phone)}</td></tr>
          ${data.company ? `<tr><td style="color:#666">Unternehmen</td><td>${escapeHtml(data.company)}</td></tr>` : ""}
          ${data.position ? `<tr><td style="color:#666">Position</td><td>${escapeHtml(data.position)}</td></tr>` : ""}
        </table>
        <h3 style="margin:24px 0 8px;font-size:14px">Nachricht</h3>
        <p style="white-space:pre-wrap;background:#f5f5f3;padding:16px;border-left:3px solid #D7FF3F">${escapeHtml(data.message)}</p>
      </div>
    `;

    const res = await fetch("https://email.lovable.app/v1/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
      },
      body: JSON.stringify({
        from: fromAddress,
        to: TO_EMAIL,
        reply_to: data.email,
        subject,
        text,
        html,
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error(`[contact] email send failed: ${res.status} ${body}`);
      throw new Error("Email delivery failed.");
    }

    return { success: true };
  });

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
