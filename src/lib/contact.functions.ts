import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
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
const SENDER_DOMAIN = "notify.synaptive.studio";
const FROM_ADDRESS = "Synaptive Website <notify@synaptive.studio>";

export const sendContactEmail = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !serviceKey) {
      console.error("[contact] Supabase env missing");
      throw new Error("Email service is not configured yet.");
    }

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
      <div style="font-family:'Helvetica Neue',Arial,sans-serif;color:#0d0d0d;line-height:1.55">
        <h2 style="margin:0 0 16px;font-size:18px">Neue Anfrage über synaptive.studio</h2>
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

    const supabase = createClient(supabaseUrl, serviceKey);
    const messageId = `contact-${crypto.randomUUID()}`;

    // Get or create unsubscribe token for recipient (required by email API)
    let unsubscribeToken: string | null = null;
    const { data: existingToken } = await supabase
      .from("email_unsubscribe_tokens")
      .select("token")
      .eq("email", TO_EMAIL)
      .maybeSingle();
    if (existingToken?.token) {
      unsubscribeToken = existingToken.token;
    } else {
      const newToken = crypto.randomUUID();
      const { data: inserted } = await supabase
        .from("email_unsubscribe_tokens")
        .insert({ email: TO_EMAIL, token: newToken })
        .select("token")
        .single();
      unsubscribeToken = inserted?.token ?? newToken;
    }

    const payload = {
      to: TO_EMAIL,
      from: FROM_ADDRESS,
      sender_domain: SENDER_DOMAIN,
      reply_to: data.email,
      subject,
      html,
      text,
      purpose: "transactional",
      label: "contact-form",
      idempotency_key: messageId,
      message_id: messageId,
      unsubscribe_token: unsubscribeToken,
      queued_at: new Date().toISOString(),
    };

    const { error } = await supabase.rpc("enqueue_email", {
      queue_name: "transactional_emails",
      payload,
    });

    if (error) {
      console.error(`[contact] enqueue failed: ${error.message}`);
      throw new Error("Email delivery failed.");
    }

    await supabase.from("email_send_log").insert({
      message_id: messageId,
      template_name: "contact-form",
      recipient_email: TO_EMAIL,
      status: "pending",
    });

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
