import { cn } from "@/lib/cn";

type SectionProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
  bordered?: boolean;
  "aria-label"?: string;
};

export function Section({
  id,
  children,
  className,
  bordered = true,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={rest["aria-label"]}
      className={cn(
        "scroll-mt-24 py-20 sm:py-24 lg:py-28",
        bordered && "border-t border-line",
        className,
      )}
    >
      <div className="shell">{children}</div>
    </section>
  );
}
