/**
 * Stub WhatsApp sender. To wire up a real, approved WhatsApp Business API
 * provider (e.g. Meta Cloud API via a business-verified number):
 * 1. Get a phone number ID + permanent access token, set WHATSAPP_TOKEN
 *    and WHATSAPP_PHONE_NUMBER_ID in .env.
 * 2. Uncomment the fetch() call below and remove the console.log stub.
 */
import { prisma } from "@/lib/db";

const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN ?? "";
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID ?? "";

export async function sendWhatsAppMessage({
  to,
  template,
  vars,
  customerId,
}: {
  to: string;
  template: string;
  vars: Record<string, string>;
  customerId?: string | null;
}) {
  // eslint-disable-next-line prefer-const -- reassigned once the real fetch() call below is uncommented
  let ok = true;

  if (!WHATSAPP_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) {
    console.log(`[whatsapp stub] to=${to} template="${template}" vars=${JSON.stringify(vars)}`);
  } else {
    // const res = await fetch(`https://graph.facebook.com/v21.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    //   method: "POST",
    //   headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    //   body: JSON.stringify({
    //     messaging_product: "whatsapp",
    //     to,
    //     type: "template",
    //     template: { name: template, language: { code: "en" }, components: [] },
    //   }),
    // });
    // ok = res.ok;
  }

  await prisma.communicationLog.create({
    data: {
      customerId: customerId ?? null,
      channel: "WHATSAPP",
      to,
      subject: template,
      body: JSON.stringify(vars),
      status: ok ? "SENT" : "FAILED",
    },
  });

  return { ok };
}
