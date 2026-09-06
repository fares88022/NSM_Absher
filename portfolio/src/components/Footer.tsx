import Link from "next/link";

import { profile } from "@/data/profile";
import { Terminal } from "@/components/Terminal";

export function Footer() {
  const year = new Date().getFullYear();
  const links = profile.socials.filter((social) => social.url);

  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="shell py-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-ink">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.title}</p>
            <p className="mt-1 text-sm text-muted">{profile.location}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              {links.map((social, index) => (
                <span key={social.id} className="flex items-center gap-3">
                  {index > 0 && (
                    <span aria-hidden className="text-faint">
                      ·
                    </span>
                  )}
                  <a
                    href={social.url as string}
                    target={social.id === "email" ? undefined : "_blank"}
                    rel={
                      social.id === "email" ? undefined : "noreferrer noopener"
                    }
                    className="text-muted underline-offset-4 transition-colors duration-200 hover:text-accent hover:underline"
                  >
                    {social.label}
                  </a>
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8125rem] text-faint">
              <Link
                href="/about"
                className="transition-colors hover:text-muted"
              >
                About
              </Link>
              <Link
                href="/projects"
                className="transition-colors hover:text-muted"
              >
                Projects
              </Link>
              <span>© {year}</span>
            </div>
          </div>

          <div className="w-full max-w-sm">
            <Terminal command="system.status" output="Always learning." />
            <p className="mono mt-4 text-[0.6875rem] tracking-wide text-faint">
              Built with curiosity.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
