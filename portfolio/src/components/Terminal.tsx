"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type TerminalProps = {
  command: string;
  output: string;
  className?: string;
  /** Type the command out once when it scrolls into view. */
  typed?: boolean;
};

export function Terminal({
  command,
  output,
  className,
  typed = true,
}: TerminalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [chars, setChars] = useState(typed ? 0 : command.length);
  const [done, setDone] = useState(!typed);

  useEffect(() => {
    if (!typed) return;
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      setChars(command.length);
      setDone(true);
      return;
    }

    let interval: ReturnType<typeof setInterval>;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        let i = 0;
        interval = setInterval(() => {
          i += 1;
          setChars(i);
          if (i >= command.length) {
            clearInterval(interval);
            setTimeout(() => setDone(true), 260);
          }
        }, 42);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, [command, typed]);

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden rounded-xl border border-line bg-[#0c0c0e]",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span aria-hidden className="h-2 w-2 rounded-full bg-white/15" />
        <span aria-hidden className="h-2 w-2 rounded-full bg-white/15" />
        <span aria-hidden className="h-2 w-2 rounded-full bg-white/15" />
        <span className="mono ml-2 text-[0.625rem] tracking-wide text-faint">
          shell
        </span>
      </div>
      <div className="mono px-4 py-4 text-[0.8125rem] leading-relaxed">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span aria-hidden className="text-accent">
            &gt;
          </span>
          <span className="text-ink">
            {command.slice(0, chars)}
            {!done && (
              <span
                aria-hidden
                className="animate-caret ml-0.5 inline-block text-accent"
              >
                _
              </span>
            )}
          </span>
        </p>
        <p
          className={cn(
            "mt-2 text-muted transition-opacity duration-500",
            done ? "opacity-100" : "opacity-0",
          )}
        >
          {output}
        </p>
      </div>
    </div>
  );
}
