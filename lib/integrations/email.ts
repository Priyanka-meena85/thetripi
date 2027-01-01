/**
 * Stub email sender. To wire up Resend for real:
 * 1. `npm install resend`, get an API key, set RESEND_API_KEY in .env.
 * 2. Uncomment the Resend call below and remove the console.log stub.
 */
import { prisma } from "@/lib/db";

const RESEND_API_KEY = process.env.RESEND_API_KEY ?? "";

export async function sendEmail({
  to,
  subject,
  html,
  customerId,
}: {
  to: string;
  subject: string;
  html: string;
  customerId?: string | null;
}) {
  // eslint-disable-next-line prefer-const -- reassigned once the real Resend call below is uncommented
  let ok = true;

  if (!RESEND_API_KEY) {
    console.log(`[email stub] to=${to} subject="${subject}" bodyLength=${html.length}`);
  } else {
    // const { Resend } = await import("resend");
    // const resend = new Resend(RESEND_API_KEY);
    // const { error } = await resend.emails.send({
    //   from: "TheTripi <no-reply@thetripi.com>",
    //   to,
    //   subject,
    //   html,
    // });
    // ok = !error;
  }

  await prisma.communicationLog.create({
    data: { customerId: customerId ?? null, channel: "EMAIL", to, subject, body: html, status: ok ? "SENT" : "FAILED" },
  });

  return { ok };
}
