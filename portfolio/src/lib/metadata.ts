import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const siteTitle = `${profile.name} | ${profile.title}`;
export const siteDescription =
  "Application & Web Development Specialist based in Riyadh, working across enterprise applications, .NET development, APIs, system integration, telecom platforms, healthcare systems, and workflow automation.";

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title?: string;
  description?: string;
  path?: string;
}): Metadata {
  const resolvedTitle = title ? `${title} | ${profile.name}` : siteTitle;
  const resolvedDescription = description ?? siteDescription;
  const url = new URL(path, profile.siteUrl).toString();

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: profile.name,
      title: resolvedTitle,
      description: resolvedDescription,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
    },
  };
}

export function personJsonLd() {
  const sameAs = profile.socials
    .filter((social) => social.id !== "email" && social.url)
    .map((social) => social.url as string);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    // The current position sits inside a broader professional identity.
    hasOccupation: {
      "@type": "Occupation",
      name: profile.title,
      occupationalCategory: profile.discipline,
    },
    email: `mailto:${profile.email}`,
    url: profile.siteUrl,
    description: siteDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Riyadh",
      addressCountry: "SA",
    },
    knowsLanguage: profile.languages,
    knowsAbout: [
      ".NET",
      "C#",
      "ASP.NET",
      "REST APIs",
      "SOAP APIs",
      "Enterprise Applications",
      "Enterprise Integration",
      "Telecom Systems",
      "Healthcare Applications",
      "Workflow Automation",
      "Camunda",
      "BPMN",
      "SQL",
      "Linux",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Shaqra University",
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}
