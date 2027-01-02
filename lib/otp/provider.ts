/**
 * Sends a login code. The client is choosing between WhatsApp and SMS; set OTP_PROVIDER and
 * that provider's variables in .env / Vercel and nothing else changes.
 *
 *   OTP_PROVIDER=whatsapp  WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_OTP_TEMPLATE
 *                          (an approved "Authentication" template with a copy-code button)
 *   OTP_PROVIDER=msg91     MSG91_AUTH_KEY, MSG91_OTP_TEMPLATE_ID (DLT-approved SMS template)
 *
 * With no provider, local development prints the code in the server terminal; production
 * reports "not configured" so the login page can say OTP login is coming soon.
 */
export type SendResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

export function otpProvider(): "whatsapp" | "msg91" | "console" | null {
  const p = process.env.OTP_PROVIDER;
  if (p === "whatsapp" && process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID && process.env.WHATSAPP_OTP_TEMPLATE) return "whatsapp";
  if (p === "msg91" && process.env.MSG91_AUTH_KEY && process.env.MSG91_OTP_TEMPLATE_ID) return "msg91";
  if (process.env.NODE_ENV !== "production") return "console";
  return null;
}

/** `phone` is +91XXXXXXXXXX. */
export async function sendOtp(phone: string, code: string): Promise<SendResult> {
  const provider = otpProvider();
  const digits = phone.replace(/\D/g, ""); // 91XXXXXXXXXX
  try {
    switch (provider) {
      case "console":
        console.log(`[otp] code for ${phone}: ${code} (dev only: no OTP_PROVIDER set)`);
        return { ok: true };
      case "whatsapp": {
        const res = await fetch(`https://graph.facebook.com/v21.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
          method: "POST",
          headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: digits,
            type: "template",
            template: {
              name: process.env.WHATSAPP_OTP_TEMPLATE,
              language: { code: process.env.WHATSAPP_OTP_LANGUAGE ?? "en" },
              components: [
                { type: "body", parameters: [{ type: "text", text: code }] },
                { type: "button", sub_type: "url", index: "0", parameters: [{ type: "text", text: code }] },
              ],
            },
          }),
        });
        if (!res.ok) console.error(`[otp] WhatsApp send failed: HTTP ${res.status}`);
        return res.ok ? { ok: true } : { ok: false, reason: "failed" };
      }
      case "msg91": {
        const url = new URL("https://control.msg91.com/api/v5/otp");
        url.searchParams.set("template_id", process.env.MSG91_OTP_TEMPLATE_ID!);
        url.searchParams.set("mobile", digits);
        url.searchParams.set("otp", code);
        const res = await fetch(url, { method: "POST", headers: { authkey: process.env.MSG91_AUTH_KEY!, "Content-Type": "application/json" } });
        if (!res.ok) console.error(`[otp] MSG91 send failed: HTTP ${res.status}`);
        return res.ok ? { ok: true } : { ok: false, reason: "failed" };
      }
      default:
        return { ok: false, reason: "not-configured" };
    }
  } catch (err) {
    console.error("[otp] send error:", err);
    return { ok: false, reason: "failed" };
  }
}
