import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="max-w-xl">
      <h2 className="mb-6 text-xl font-semibold">Profile settings</h2>
      {/* TODO: wire to update-profile server action */}
      <form className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" htmlFor="firstName">
          <Input id="firstName" name="firstName" autoComplete="given-name" />
        </Field>
        <Field label="Last name" htmlFor="lastName">
          <Input id="lastName" name="lastName" autoComplete="family-name" />
        </Field>
        <Field label="Email" htmlFor="email" className="sm:col-span-2">
          <Input id="email" name="email" type="email" autoComplete="email" />
        </Field>
        <Field label="Phone" htmlFor="phone" className="sm:col-span-2">
          <Input id="phone" name="phone" type="tel" autoComplete="tel" />
        </Field>
        <Button type="submit" className="sm:col-span-2 sm:justify-self-start">
          Save changes
        </Button>
      </form>
    </div>
  );
}
