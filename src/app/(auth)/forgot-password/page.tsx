import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";

export const metadata: Metadata = { title: "Reset Password", robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Reset your password</h1>
      <p className="mt-2 text-ink-muted">Enter your email and we&apos;ll send you a reset link.</p>

      <form className="mt-8 space-y-5">
        <Field label="Email" htmlFor="email">
          <Input id="email" name="email" type="email" required autoComplete="email" />
        </Field>
        <Button type="submit" size="lg" className="w-full">
          Send reset link
        </Button>
      </form>

      <p className="mt-8 text-center text-sm">
        <Link href="/login" className="font-semibold text-brand-700 hover:underline">
          ← Back to sign in
        </Link>
      </p>
    </>
  );
}
