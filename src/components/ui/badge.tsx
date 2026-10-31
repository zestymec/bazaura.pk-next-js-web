import { cn } from "@/lib/utils";

const tones = {
  brand: "bg-brand-700 text-white",
  sale: "bg-danger text-white",
  accent: "bg-accent-500 text-ink",
  neutral: "bg-surface-muted text-ink-muted border border-line",
  success: "bg-brand-50 text-brand-800",
} as const;

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: keyof typeof tones;
}

export function Badge({ tone = "brand", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
