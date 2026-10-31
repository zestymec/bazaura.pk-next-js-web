"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { accountNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function AccountNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Account" className="scrollbar-none flex gap-1 overflow-x-auto lg:flex-col">
      {accountNav.map((item) => {
        const active = item.href === "/account" ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors",
              active ? "bg-brand-50 text-brand-800" : "text-ink-muted hover:bg-surface-muted hover:text-ink",
            )}
          >
            {item.title}
          </Link>
        );
      })}
      {/* TODO: call sign-out action once auth is integrated */}
      <Link
        href="/login"
        className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap text-danger hover:bg-red-50"
      >
        <LogOut className="size-4" /> Sign out
      </Link>
    </nav>
  );
}
