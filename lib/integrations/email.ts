/**
 * Stub email sender. To wire up Resend for real:
 * 1. `npm install resend`, get an API key, set RESEND_API_KEY in .env.
 * 2. Uncomment the Resend call below and remove the console.log stub.
 */
const RESEND_API_KEY = process.env.RESEND_API_KEY ?? "";

export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  if (!RESEND_API_KEY) {
    console.log(`[email stub] to=${to} subject="${subject}" bodyLength=${html.length}`);
    return { ok: true };
  }

  // const { Resend } = await import("resend");
  // const resend = new Resend(RESEND_API_KEY);
  // const { error } = await resend.emails.send({
  //   from: "TheTripi <no-reply@thetripi.com>",
  //   to,
  //   subject,
  //   html,
  // });
  // return { ok: !error };

  return { ok: true };
}
