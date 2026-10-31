import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { buttonVariants } from "./button";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: { label: string; href: string };
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-brand-50 text-brand-700">
        <Icon className="size-7" aria-hidden />
      </div>
      <h2 className="text-xl font-semibold">{title}</h2>
      {description && <p className="mt-2 max-w-sm text-ink-muted">{description}</p>}
      {action && (
        <Link href={action.href} className={buttonVariants({ className: "mt-6" })}>
          {action.label}
        </Link>
      )}
    </div>
  );
}
