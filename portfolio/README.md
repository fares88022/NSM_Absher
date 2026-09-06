# Faris Alotaibi — Personal Site

A personal engineering portfolio: a single-page site with dedicated case-study
pages, built with Next.js (App Router), TypeScript and Tailwind CSS v4.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Updating content without touching components

All visitor-facing content lives in `src/data/`. Editing these files is enough
to change the site — no component needs to be modified.

| File                     | What it controls                                                        |
| ------------------------ | ----------------------------------------------------------------------- |
| `src/data/profile.ts`    | Name, titles, hero copy, about copy, links, philosophy, exploration cards |
| `src/data/experience.ts` | Timeline roles, education, certifications                                |
| `src/data/skills.ts`     | Skill groups, and the layers of the "How I think about systems" map      |
| `src/data/projects.ts`   | Case studies, including each project's architecture diagram              |
| `src/data/playground.ts` | Playground projects, hexapod leg labels, kinematics chain                |

### Before deploying

1. **Social links.** `profile.socials` in `src/data/profile.ts` currently holds
   placeholder URLs for GitHub and LinkedIn (they point at the platform root).
   Replace them with the real profile URLs. Setting an entry's `url` to `null`
   hides that link everywhere on the site.
2. **Resume.** `profile.resumeUrl` is `null`, so no Resume link is rendered. Drop
   a PDF in `public/` and set it to e.g. `"/resume.pdf"` to show the link. Note
   the CV this site was written from contains a phone number, which is
   deliberately not published anywhere on the site.
3. **Site URL.** `profile.siteUrl` feeds canonical URLs, `sitemap.xml`,
   `robots.txt`, OpenGraph metadata and the JSON-LD Person schema. Point it at
   the real domain.

## Structure

```
src/
  app/          routes (/, /about, /projects, /projects/[slug]), sitemap, robots, OG image
  components/   reusable UI (Navigation, ProjectCard, Terminal, …)
    diagrams/   original SVG/CSS diagrams — no diagram library
    sections/   home page sections
  data/         all editable content
  lib/          metadata builders, small helpers
  styles/       Tailwind theme tokens and base styles
```

## Notes on the implementation

- **Diagrams** are hand-built SVG and CSS. There is no charting or diagram
  dependency, and every diagram is keyboard reachable with a live text panel
  rather than a hover-only tooltip.
- **Motion** is CSS keyframes plus SVG `animateMotion`, gated behind
  `prefers-reduced-motion` (see `src/lib/useReducedMotion.ts`). No animation
  library is used.
- **Runtime dependencies** are `next`, `react`, `react-dom` and `lucide-react`.
- **Content integrity.** Employers, dates, education and certifications come
  from the CV verbatim. Case studies are written generically: no credentials,
  production URLs, internal hostnames, customer or subscriber data, or
  proprietary API specifications. The SQL preview uses fictional sample rows.
  No business metrics are claimed.

## Checks run against this build

- Lighthouse (desktop): Performance / Accessibility / Best Practices / SEO — 100 across the board.
- Lighthouse (mobile): Performance 96–98, everything else 100.
- axe-core (WCAG 2.1 A + AA): 0 violations on `/`, `/about`, `/projects`,
  a project page, and the 404 route.
- No horizontal overflow at 375, 430, 768 or 1024 px.
