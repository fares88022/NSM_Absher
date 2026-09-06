import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Terminal } from "@/components/Terminal";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70svh] flex-col justify-center py-32">
      <p className="label-mono">Error 404</p>
      <h1 className="mt-4 text-[2rem] font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
        This route does not resolve.
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
        The page you asked for is not here. The rest of the system is still
        running.
      </p>
      <div className="mt-8 max-w-sm">
        <Terminal
          command="route.lookup --path $REQUEST"
          output="No handler registered."
        />
      </div>
      <Link
        href="/"
        className="mt-8 inline-flex w-fit items-center gap-2 rounded-lg border border-line px-5 py-3 text-[0.875rem] text-muted transition-colors duration-200 hover:border-accent-line hover:text-ink"
      >
        <ArrowLeft aria-hidden className="h-4 w-4" />
        Back home
      </Link>
    </section>
  );
}
