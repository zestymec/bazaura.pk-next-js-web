import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";

export const metadata: Metadata = { title: "Create Account", robots: { index: false } };

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Create your account</h1>
      <p className="mt-2 text-ink-muted">Join Bazaura for exclusive deals and faster checkout.</p>

      {/* TODO: connect to registration API */}
      <form className="mt-8 space-y-5">
        <Field label="Full name" htmlFor="name">
          <Input id="name" name="name" required autoComplete="name" />
        </Field>
        <Field label="Phone number" htmlFor="phone">
          <Input id="phone" name="phone" type="tel" placeholder="03xx xxxxxxx" required autoComplete="tel" />
        </Field>
        <Field label="Email" htmlFor="email">
          <Input id="email" name="email" type="email" required autoComplete="email" />
        </Field>
        <Field label="Password" htmlFor="password">
          <Input id="password" name="password" type="password" minLength={8} required autoComplete="new-password" />
        </Field>
        <Button type="submit" size="lg" className="w-full">
          Create account
        </Button>
        <p className="text-xs text-ink-muted">
          By signing up you agree to our{" "}
          <Link href="/policies/terms" className="underline">Terms</Link> and{" "}
          <Link href="/policies/privacy" className="underline">Privacy Policy</Link>.
        </p>
      </form>

      <p className="mt-8 text-center text-sm text-ink-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand-700 hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}
