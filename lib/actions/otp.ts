"use server";

import { createHash, randomInt, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { otpProvider, sendOtp } from "@/lib/otp/provider";
import { endCustomerSession, startCustomerSession } from "@/lib/customer-session";

const CODE_MINUTES = 10;
const MAX_ATTEMPTS = 5;
const RESEND_SECONDS = 30;
const MAX_PER_HOUR = 5;

type Result = { ok: true } | { ok: false; error: string; comingSoon?: boolean };

function normalise(mobile: string) {
  const d = String(mobile).replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(d) ? `+91${d}` : null;
}

function hash(phone: string, code: string) {
  return createHash("sha256").update(`${phone}:${code}:${process.env.AUTH_SECRET ?? ""}`).digest("hex");
}

export async function requestOtp(mobile: string): Promise<Result> {
  const phone = normalise(mobile);
  if (!phone) return { ok: false, error: "Enter a valid 10-digit Indian mobile number." };
  if (!otpProvider()) return { ok: false, comingSoon: true, error: "Login by OTP is coming soon." };

  const now = Date.now();
  const recent = await prisma.otpCode.findMany({
    where: { phone, createdAt: { gte: new Date(now - 60 * 60 * 1000) } },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });
  if (recent[0] && now - recent[0].createdAt.getTime() < RESEND_SECONDS * 1000) {
    return { ok: false, error: `Please wait ${RESEND_SECONDS} seconds before asking for a new code.` };
  }
  if (recent.length >= MAX_PER_HOUR) return { ok: false, error: "Too many codes requested. Try again in an hour." };

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  // A new code replaces any earlier one.
  await prisma.otpCode.updateMany({ where: { phone, consumedAt: null }, data: { consumedAt: new Date() } });
  await prisma.otpCode.create({ data: { phone, codeHash: hash(phone, code), expiresAt: new Date(now + CODE_MINUTES * 60 * 1000) } });

  const sent = await sendOtp(phone, code);
  if (!sent.ok) {
    return sent.reason === "not-configured"
      ? { ok: false, comingSoon: true, error: "Login by OTP is coming soon." }
      : { ok: false, error: "We couldn't send the code. Please try again." };
  }
  return { ok: true };
}

export async function verifyOtp(mobile: string, code: string): Promise<Result> {
  const phone = normalise(mobile);
  if (!phone || !/^\d{6}$/.test(String(code))) return { ok: false, error: "Enter the 6-digit code." };

  const otp = await prisma.otpCode.findFirst({ where: { phone, consumedAt: null }, orderBy: { createdAt: "desc" } });
  if (!otp || otp.expiresAt.getTime() < Date.now()) return { ok: false, error: "This code has expired. Ask for a new one." };
  if (otp.attempts >= MAX_ATTEMPTS) return { ok: false, error: "Too many wrong tries. Ask for a new code." };

  const a = Buffer.from(otp.codeHash, "hex");
  const b = Buffer.from(hash(phone, String(code)), "hex");
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    await prisma.otpCode.update({ where: { id: otp.id }, data: { attempts: { increment: 1 } } });
    const left = MAX_ATTEMPTS - otp.attempts - 1;
    return { ok: false, error: left > 0 ? `Incorrect code. ${left} ${left === 1 ? "try" : "tries"} left.` : "Too many wrong tries. Ask for a new code." };
  }

  await prisma.otpCode.update({ where: { id: otp.id }, data: { consumedAt: new Date() } });
  // Leads and admin store numbers as typed (usually 10 digits); match any common form.
  const ten = phone.slice(3);
  const customer =
    (await prisma.customer.findFirst({ where: { phone: { in: [ten, phone, `91${ten}`, `0${ten}`] } } })) ??
    (await prisma.customer.create({ data: { phone: ten, name: "Traveller" } }));
  if (customer.isArchived) return { ok: false, error: "This account is closed. Please contact us." };
  await startCustomerSession(customer.id);
  return { ok: true };
}

export async function logoutCustomer() {
  await endCustomerSession();
  redirect("/login");
}
