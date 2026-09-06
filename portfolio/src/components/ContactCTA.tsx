import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

import { profile } from "@/data/profile";
import { CopyEmail } from "@/components/CopyEmail";
import { Reveal } from "@/components/Reveal";

const icons = { github: Github, linkedin: Linkedin, email: Mail } as const;

export function ContactCTA() {
  const links = profile.socials.filter((social) => social.url);

  return (
    <Reveal className="max-w-3xl">
      <h2 className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-5xl">
        {profile.contact.heading}
      </h2>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
        {profile.contact.body}
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-3">
        {links.map((social) => {
          const Icon = icons[social.id];
          const isEmail = social.id === "email";
          return (
            <a
              key={social.id}
              href={social.url as string}
              target={isEmail ? undefined : "_blank"}
              rel={isEmail ? undefined : "noreferrer noopener"}
              className={
                isEmail
                  ? "inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-[0.875rem] font-medium text-ground transition-opacity duration-200 hover:opacity-90"
                  : "inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-[0.875rem] text-muted transition-colors duration-200 hover:border-accent-line hover:text-ink"
              }
            >
              <Icon aria-hidden className="h-4 w-4" />
              {social.label}
              {!isEmail && <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />}
            </a>
          );
        })}
      </div>

      <div className="mt-6">
        <CopyEmail email={profile.email} />
      </div>
    </Reveal>
  );
}
