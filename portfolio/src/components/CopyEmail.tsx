"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard can be unavailable (permissions, insecure context).
      // The mailto link next to this button still works, so fail quietly.
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="mono inline-flex items-center gap-2 rounded-lg border border-line bg-white/[0.02] px-3.5 py-2.5 text-[0.75rem] text-muted transition-colors duration-200 hover:border-accent-line hover:text-ink"
    >
      {copied ? (
        <Check aria-hidden className="h-3.5 w-3.5 text-accent" />
      ) : (
        <Copy aria-hidden className="h-3.5 w-3.5" />
      )}
      <span>{email}</span>
      <span className="sr-only" role="status">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
}
