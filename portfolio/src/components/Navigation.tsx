"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { FileText, Github, Linkedin, Menu, X } from "lucide-react";

import { navLinks, profile } from "@/data/profile";
import { cn } from "@/lib/cn";

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
} as const;

export function Navigation() {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (pathname !== "/") {
      setActive("");
      return;
    }
    const ids = navLinks.map((link) => link.href.split("#")[1]);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  const socials = profile.socials.filter(
    (social) => social.id !== "email" && social.url,
  );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[height,background-color,border-color] duration-300",
          compact
            ? "h-14 border-line bg-ground/80 backdrop-blur-xl"
            : "h-[4.5rem] border-transparent bg-ground/40 backdrop-blur-md",
        )}
      >
        <nav
          aria-label="Primary"
          className="shell flex h-full items-center justify-between gap-6"
        >
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-sm font-medium tracking-[-0.01em] text-ink"
          >
            <span
              aria-hidden
              className="grid h-6 w-6 place-items-center rounded-[5px] border border-line-strong bg-card text-[0.625rem] font-semibold text-accent transition-colors duration-200 group-hover:border-accent-line"
            >
              FA
            </span>
            <span>{profile.name}</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const id = link.href.split("#")[1];
              const isActive = active === id;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "rounded-md px-3 py-2 text-[0.8125rem] transition-colors duration-200",
                      isActive ? "text-accent" : "text-muted hover:text-ink",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-1 lg:flex">
            {socials.map((social) => {
              const Icon = socialIcons[social.id as keyof typeof socialIcons];
              return (
                <a
                  key={social.id}
                  href={social.url as string}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${profile.name} on ${social.label}`}
                  className="grid h-9 w-9 place-items-center rounded-md text-muted transition-colors duration-200 hover:bg-white/[0.04] hover:text-ink"
                >
                  <Icon aria-hidden className="h-4 w-4" />
                </a>
              );
            })}
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-[0.8125rem] text-muted transition-colors duration-200 hover:border-accent-line hover:text-ink"
              >
                <FileText aria-hidden className="h-3.5 w-3.5" />
                Resume
              </a>
            )}
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-9 w-9 place-items-center rounded-md border border-line text-muted transition-colors duration-200 hover:text-ink lg:hidden"
          >
            <Menu aria-hidden className="h-4 w-4" />
          </button>
        </nav>
      </header>

      {/*
        The slide-out lives outside <header> on purpose: the header's
        backdrop-filter creates a containing block, which would otherwise trap
        this position:fixed panel inside the header's own box.
      */}
      <div
        className={cn(
          // overflow-hidden keeps the off-canvas panel from widening the page
          "fixed inset-0 z-50 overflow-hidden lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none invisible",
        )}
        aria-hidden={!open}
      >
        <div
          onClick={close}
          className={cn(
            "absolute inset-0 bg-ground/80 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal={open || undefined}
          aria-label="Site menu"
          className={cn(
            "absolute right-0 top-0 flex h-full w-[min(20rem,86vw)] flex-col border-l border-line bg-surface transition-transform duration-300",
            open ? "translate-x-0" : "translate-x-full",
          )}
          style={{ transitionTimingFunction: "var(--ease-out-technical)" }}
        >
          <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-6">
            <span className="label-mono">Menu</span>
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="grid h-9 w-9 place-items-center rounded-md border border-line text-muted transition-colors duration-200 hover:text-ink"
            >
              <X aria-hidden className="h-4 w-4" />
            </button>
          </div>

          <ul className="flex flex-col gap-1 px-4 py-6">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  className="flex items-baseline gap-3 rounded-lg px-3 py-3 text-base text-ink transition-colors duration-200 hover:bg-white/[0.03]"
                >
                  <span className="mono text-[0.625rem] text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/projects"
                onClick={close}
                className="flex items-baseline gap-3 rounded-lg px-3 py-3 text-base text-ink transition-colors duration-200 hover:bg-white/[0.03]"
              >
                <span className="mono text-[0.625rem] text-faint">
                  {String(navLinks.length + 1).padStart(2, "0")}
                </span>
                All projects
              </Link>
            </li>
          </ul>

          <div className="mt-auto border-t border-line px-6 py-6">
            <p className="label-mono mb-3">Elsewhere</p>
            <div className="flex flex-wrap gap-2">
              {socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url as string}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-md border border-line px-3 py-2 text-[0.8125rem] text-muted transition-colors duration-200 hover:border-accent-line hover:text-ink"
                >
                  {social.label}
                </a>
              ))}
              <a
                href={`mailto:${profile.email}`}
                className="rounded-md border border-line px-3 py-2 text-[0.8125rem] text-muted transition-colors duration-200 hover:border-accent-line hover:text-ink"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
