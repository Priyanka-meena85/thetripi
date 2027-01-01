import type { Metadata } from "next";
import Image from "next/image";
import { loginAction } from "@/lib/actions/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Admin login",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string; retry?: string }>;
}) {
  const { next, error, retry } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
        <Image src="/logo.png" alt="TheTripi" width={140} height={55} className="h-9 w-auto" priority />
        <h1 className="mt-4 font-heading text-xl font-bold text-navy">Admin sign in</h1>
        <p className="mt-1 text-sm text-muted-foreground">Sign in to manage leads and content.</p>

        {error === "locked" && (
          <p className="mt-4 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            Too many failed attempts. Try again in {retry ?? "15"} minute{retry === "1" ? "" : "s"}.
          </p>
        )}
        {error === "throttled" && (
          <p className="mt-4 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            Too many sign-in attempts from this network. Wait 15 minutes and try again.
          </p>
        )}
        {error === "1" && (
          <p className="mt-4 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            Invalid email or password.
          </p>
        )}

        <form action={loginAction} className="mt-6 flex flex-col gap-4">
          <input type="hidden" name="next" value={next ?? "/admin"} />
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required autoFocus />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" autoComplete="current-password" required />
          </div>
          <Button type="submit" className="mt-2 h-11 w-full bg-navy text-white hover:bg-navy-light">
            Sign in
          </Button>
        </form>
      </div>
    </div>
  );
}
