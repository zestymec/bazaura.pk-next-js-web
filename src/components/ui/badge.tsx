import { cn } from "@/lib/utils";

const tones = {
  brand: "bg-brand-500 text-white",
  sale: "bg-brand-600 text-white",
  accent: "bg-accent-500 text-ink",
  dark: "bg-ink text-white",
  neutral: "bg-surface-muted text-ink-muted border border-line",
  success: "bg-success-soft text-success",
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
