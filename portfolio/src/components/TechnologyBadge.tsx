import { cn } from "@/lib/cn";

export function TechnologyBadge({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: "default" | "accent";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "mono inline-flex items-center rounded-md border px-2.5 py-1 text-[0.6875rem] leading-none tracking-wide transition-colors duration-200",
        tone === "accent"
          ? "border-accent-line bg-accent-soft text-accent"
          : "border-line bg-white/[0.02] text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
