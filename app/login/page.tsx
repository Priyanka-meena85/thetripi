"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { requestOtp, verifyOtp } from "@/lib/actions/otp";
import { SITE } from "@/lib/constants";

const RESEND_SECONDS = 30;

type Step = "mobile" | "otp" | "success";

export default function LoginPage() {
  const [step, setStep] = useState<Step>("mobile");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [resendIn, setResendIn] = useState(RESEND_SECONDS);
  const [submitting, setSubmitting] = useState(false);
  const [comingSoon, setComingSoon] = useState(false);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (step !== "otp" || resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [step, resendIn]);

  async function sendCode() {
    setSubmitting(true);
    const res = await requestOtp(mobile);
    setSubmitting(false);
    if (!res.ok) {
      setComingSoon(!!res.comingSoon);
      setError(res.error);
      return false;
    }
    setError("");
    setOtp(Array(6).fill(""));
    setResendIn(RESEND_SECONDS);
    return true;
  }

  async function handleMobileSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (await sendCode()) setStep("otp");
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
    setSubmitting(true);
    const res = await verifyOtp(mobile, code);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setError("");
    setStep("success");
  }

  const transition = { duration: prefersReducedMotion ? 0 : 0.35, ease: "easeOut" as const };

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-gradient-to-br from-navy via-navy to-brand-blue-dark px-4 py-14">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-20 size-72 rounded-full bg-brand-blue/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -bottom-24 size-80 rounded-full bg-brand-orange/20 blur-3xl"
      />

      <div className="relative w-full max-w-md">
        <div className="mb-6 flex flex-col items-center text-center">
          <Image src="/logo.png" alt={SITE.name} width={140} height={55} className="mb-3 h-10 w-auto brightness-0 invert" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-blue ring-1 ring-white/10">
            <Sparkles className="size-3.5" />
            Quick, secure sign-in
          </span>
        </div>

        <AnimatePresence mode="wait">
          {step === "mobile" && (
            <motion.form
              key="mobile"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -16 }}
              transition={transition}
              onSubmit={handleMobileSubmit}
              className="rounded-2xl bg-white p-6 shadow-xl sm:p-8"
            >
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
                {error && (
                  <p role="alert" className={comingSoon ? "rounded-lg bg-muted px-3 py-2 text-sm text-navy" : "text-xs text-destructive"}>
                    {error}
                    {comingSoon && " You can still enquire or plan a trip without an account."}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="mt-5 h-11 w-full gap-2 bg-brand-orange-ink text-white hover:bg-brand-orange-dark"
              >
                <Phone className="size-4" /> {submitting ? "Sending..." : "Send OTP"}
              </Button>
            </motion.form>
          )}

          {step === "otp" && (
            <motion.div
              key="otp"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -16 }}
              transition={transition}
              className="rounded-2xl bg-white p-6 shadow-xl sm:p-8"
            >
              <h1 className="font-heading text-xl font-bold text-navy">Enter the 6-digit code</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Sent to +91 {mobile}. It&rsquo;s valid for 10 minutes.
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
                className="mt-5 h-11 w-full gap-2 bg-brand-orange-ink text-white hover:bg-brand-orange-dark"
              >
                <ShieldCheck className="size-4" /> {submitting ? "Verifying..." : "Verify & Login"}
              </Button>
              <button
                disabled={resendIn > 0 || submitting}
                onClick={() => sendCode()}
                className="mt-3 w-full text-center text-sm font-medium text-brand-blue-dark disabled:text-muted-foreground"
              >
                {resendIn > 0 ? `Resend code in ${resendIn}s` : "Resend code"}
              </button>
            </motion.div>
          )}

          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={transition}
              className="flex flex-col items-center gap-3 rounded-2xl bg-white p-8 text-center shadow-xl"
            >
              <CheckCircle2 className="size-12 text-emerald-500" />
              <h1 className="font-heading text-xl font-bold text-navy">You&rsquo;re logged in</h1>
              <p className="text-sm text-muted-foreground">
                Your number +91 {mobile} is verified.
              </p>
              <Link href="/account">
                <Button className="mt-2 bg-navy text-white hover:bg-navy-light">Go to my account</Button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
