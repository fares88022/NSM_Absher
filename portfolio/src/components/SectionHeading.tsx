import { cn } from "@/lib/cn";
import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  index?: string;
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {(index || label) && (
        <div
          className={cn(
            "mb-4 flex items-center gap-3",
            align === "center" && "justify-center",
          )}
        >
          {index && <span className="label-mono text-accent">{index}</span>}
          {index && label && (
            <span aria-hidden className="h-px w-6 bg-line-strong" />
          )}
          {label && <span className="label-mono">{label}</span>}
        </div>
      )}
      <h2 className="text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[0.975rem] leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
    </Reveal>
  );
}
