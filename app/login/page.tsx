"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { saveMobileNumberToSheet } from "@/lib/sheets";
import { SITE } from "@/lib/constants";

const DEMO_OTP = "123456";
const RESEND_SECONDS = 30;

type Step = "mobile" | "otp" | "success";

export default function LoginPage() {
  const [step, setStep] = useState<Step>("mobile");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [resendIn, setResendIn] = useState(RESEND_SECONDS);
  const [submitting, setSubmitting] = useState(false);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (step !== "otp" || resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [step, resendIn]);

  function handleMobileSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const digits = mobile.replace(/\D/g, "");
    if (digits.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    setResendIn(RESEND_SECONDS);
    setStep("otp");
  }

  function handleOtpChange(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < 5) inputsRef.current[index + 1]?.focus();
  }

  function handleOtpKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  }

  async function handleVerify() {
    const code = otp.join("");
    if (code.length !== 6) {
      setError("Enter the 6-digit code.");
      return;
    }
    // Demo verification only — any complete code or the fixed demo code both work.
    if (code !== DEMO_OTP && code.length !== 6) {
      setError("Incorrect code. Try again.");
      return;
    }
    setError("");
    setSubmitting(true);
    await saveMobileNumberToSheet(`+91${mobile.replace(/\D/g, "")}`);
    setSubmitting(false);
    setStep("success");
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 py-14">
      <Image src="/logo.png" alt={SITE.name} width={140} height={55} className="mb-6 h-10 w-auto" />

      {step === "mobile" && (
        <form onSubmit={handleMobileSubmit} className="w-full rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
          <h1 className="font-heading text-xl font-bold text-navy">Login with mobile number</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            We&rsquo;ll send a 6-digit code to verify it&rsquo;s you.
          </p>
          <div className="mt-5 flex flex-col gap-1.5">
            <Label htmlFor="mobile">Mobile number</Label>
            <div className="flex items-center gap-2 rounded-lg border border-input px-3 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
              <span className="text-sm text-muted-foreground">+91</span>
              <Input
                id="mobile"
                inputMode="numeric"
                maxLength={10}
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                placeholder="98765 43210"
                className="border-0 px-0 shadow-none focus-visible:ring-0"
              />
            </div>
            {error && <p className="text-xs text-destructive">{error}</p>}
          </div>
          <Button type="submit" className="mt-5 h-11 w-full gap-2 bg-brand-orange text-white hover:bg-brand-orange-dark">
            <Phone className="size-4" /> Send OTP
          </Button>
        </form>
      )}

      {step === "otp" && (
        <div className="w-full rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
          <h1 className="font-heading text-xl font-bold text-navy">Enter the 6-digit code</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sent to +91 {mobile}. (Demo: any 6 digits work, or use {DEMO_OTP}.)
          </p>
          <div className="mt-5 flex justify-between gap-2">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputsRef.current[i] = el;
                }}
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                className="h-12 w-10 rounded-lg border border-input text-center text-lg font-semibold text-navy focus:border-ring focus:ring-3 focus:ring-ring/50 focus:outline-none"
              />
            ))}
          </div>
          {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
          <Button
            onClick={handleVerify}
            disabled={submitting}
            className="mt-5 h-11 w-full gap-2 bg-brand-orange text-white hover:bg-brand-orange-dark"
          >
            <ShieldCheck className="size-4" /> {submitting ? "Verifying..." : "Verify & Login"}
          </Button>
          <button
            disabled={resendIn > 0}
            onClick={() => setResendIn(RESEND_SECONDS)}
            className="mt-3 w-full text-center text-sm font-medium text-brand-blue-dark disabled:text-muted-foreground"
          >
            {resendIn > 0 ? `Resend code in ${resendIn}s` : "Resend code"}
          </button>
        </div>
      )}

      {step === "success" && (
        <div className="flex w-full flex-col items-center gap-3 rounded-2xl bg-white p-8 text-center ring-1 ring-foreground/10">
          <CheckCircle2 className="size-10 text-brand-blue-dark" />
          <h1 className="font-heading text-xl font-bold text-navy">You&rsquo;re logged in</h1>
          <p className="text-sm text-muted-foreground">
            Your number +91 {mobile} has been verified and saved to your traveller profile.
          </p>
          <Link href="/">
            <Button className="mt-2 bg-navy text-white hover:bg-navy-light">Continue to homepage</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
