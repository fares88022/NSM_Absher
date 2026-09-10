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
| `src/data/projects.ts`   | Case studies, their collection, filter domains, tier and architecture    |
| `src/data/playground.ts` | Playground projects, hexapod leg labels, kinematics chain                |
| `src/data/workflow.ts`   | The conceptual BPMN workflow shown on the automation case study          |

### Before deploying

1. **Social links.** `profile.socials` in `src/data/profile.ts` still holds a
   placeholder URL for LinkedIn (it points at the platform root). Replace it
   with the real profile URL. Setting an entry's `url` to `null` hides that
   link everywhere on the site.
2. **Resume.** `profile.resumeUrl` is `null`, so no Resume link is rendered. Drop
   a PDF in `public/` and set it to e.g. `"/resume.pdf"` to show the link. Note
   the CV this site was written from contains a phone number, which is
   deliberately not published anywhere on the site.
3. **Site URL.** `profile.siteUrl` feeds canonical URLs, `sitemap.xml`,
   `robots.txt`, OpenGraph metadata and the JSON-LD Person schema. Point it at
   the real domain.

## Deploying

The site is a normal Next.js app by default and a plain static export when asked,
so it fits either kind of host.

### Vercel — keeps the repository private

Import the repository at [vercel.com/new](https://vercel.com/new). Everything is
detected automatically; no settings need changing. Works on the free plan with a
private repository, and redeploys on every push to `main`.

### GitHub Pages — repository must be public on the free plan

`.github/workflows/deploy-pages.yml` builds a static export and publishes it.
Enable it once under **Settings → Pages → Build and deployment → Source:
"GitHub Actions"**, then push to `main`. The site lands at
`https://<user>.github.io/<repo>`.

GitHub Pages only serves a private repository on a paid plan, so on the free
tier the repository has to be public first.

### Building the static export locally

```
STATIC_EXPORT=true BASE_PATH=/faris-portfolio npm run build   # -> out/
```

`BASE_PATH` is the sub-path the site is served from, and is needed only for a
GitHub project page. Drop it when serving from a domain root.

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
  The single figure quoted anywhere — 30+ automated workflows — was supplied
  directly. The BPMN workflow on the automation case study is labelled on the
  page as conceptual and is not a real company process.

  The current position's employer has not been supplied, so the timeline
  renders that role without one rather than guessing. `src/data/experience.ts`
  documents the one inference made: the previous role's end date is closed at
  2026 because the current position starts in February 2026.

## Checks run against this build

- Lighthouse (desktop): Performance / Accessibility / Best Practices / SEO — 100 across the board.
- Lighthouse (mobile): Performance 96–98, everything else 100.
- axe-core (WCAG 2.1 A + AA): 0 violations on `/`, `/about`, `/projects`,
  a project page, and the 404 route.
- No horizontal overflow at 375, 430, 768 or 1024 px.
