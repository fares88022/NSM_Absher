/**
 * Central profile configuration.
 *
 * Everything visitor-facing about Faris lives here so the site can be updated
 * without touching a single UI component.
 *
 * NOTE ON LINKS: `github` and `linkedin` below are PLACEHOLDERS pointing at the
 * platform root. Replace them with the real profile URLs before deploying.
 * Any social entry whose `url` is `null` is hidden everywhere on the site, so
 * nothing is ever rendered as a broken or invented link.
 */

export type Social = {
  id: "github" | "linkedin" | "email";
  label: string;
  url: string | null;
  handle?: string;
};

export const profile = {
  name: "Faris Alotaibi",
  shortName: "Faris",
  title: "Software Engineer",
  positioning:
    "Full-Stack .NET · APIs · System Integration · Telecom · Automation",
  heroLabel: "Software Engineer · Riyadh, Saudi Arabia",
  heroHeadline: "I build systems that connect, automate, and scale.",
  heroDescription:
    "I work across full-stack development, backend services, APIs, enterprise integrations, data, infrastructure, automation, and emerging technology.",
  status: "Building, learning & experimenting",
  location: "Riyadh, Saudi Arabia",
  languages: ["Arabic", "English"],
  email: "fares88022@gmail.com",

  /** Set to a public path (e.g. "/resume.pdf") to show the Resume link. */
  resumeUrl: null as string | null,

  /** Used for canonical URLs, sitemap and OpenGraph. */
  siteUrl: "https://farisalotaibi.com",

  about: {
    heading: "Beyond the code",
    paragraphs: [
      "I started in application development — building web applications in the Microsoft/.NET ecosystem and learning what it takes to keep them fast, secure and maintainable once real people depend on them.",
      "Over time my work expanded outward. Full-stack engineering led to APIs, APIs led to integrations, and integrations led to everything sitting behind them: enterprise platforms, telecom workflows, large operational datasets, and the Linux infrastructure the whole thing runs on.",
      "What I enjoy most is the part where the layers meet. Tracing a request from a browser, through an API, across an integration boundary, into a database, and back out again — and understanding why the system behaves the way it does rather than only where the code broke.",
      "That means I spend as much time reading logs, query plans, network behaviour and third-party API contracts as I do writing application code. Ambiguous operational problems are usually the most interesting ones: they rarely arrive with a specification attached.",
    ],
    closing:
      "I'm most interested in the problems where software, infrastructure, data, and real-world operations meet.",
  },

  personal: {
    heading: "Outside production systems",
    body: "When I'm not working on enterprise software, I'm usually experimenting with something — AI models, Raspberry Pi hardware, robotics, automation, networking, or a tool that probably started with the thought: “I wonder if I can build this myself.”",
  },

  contact: {
    heading: "Let's build something useful.",
    body: "I'm always interested in discussing software engineering, integrations, architecture, AI, automation, and interesting technical problems.",
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      // PLACEHOLDER — replace with the real profile URL, or set to null to hide.
      url: "https://github.com/",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      // PLACEHOLDER — replace with the real profile URL, or set to null to hide.
      url: "https://www.linkedin.com/",
    },
    {
      id: "email",
      label: "Email",
      url: "mailto:fares88022@gmail.com",
      handle: "fares88022@gmail.com",
    },
  ] as Social[],
} as const;

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Work", href: "/#work" },
  { label: "Playground", href: "/#playground" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
] as const;

export const philosophy = [
  {
    title: "Understand the system",
    body: "Before changing code, understand how the data, services, dependencies, and users interact.",
  },
  {
    title: "Build for reality",
    body: "Production systems have failures, legacy dependencies, incomplete documentation, and operational constraints. Design accordingly.",
  },
  {
    title: "Automate repetition",
    body: "If an engineering task repeatedly consumes time, look for a way to automate it.",
  },
  {
    title: "Keep exploring",
    body: "Software engineering increasingly intersects with AI, infrastructure, networking, data, and hardware. Learn across boundaries.",
  },
] as const;

export const exploration = [
  {
    title: "AI Agents",
    body: "Building workflows where AI can reason over tools, APIs, and engineering tasks.",
    tags: ["LLMs", "Tooling", "Workflows"],
  },
  {
    title: "Local AI",
    body: "Exploring running capable AI models locally and understanding the hardware/software trade-offs.",
    tags: ["Inference", "Hardware", "Trade-offs"],
  },
  {
    title: "Robotics",
    body: "Experimenting with Raspberry Pi, movement control, sensors, networking, and autonomous behaviour.",
    tags: ["Raspberry Pi", "Servos", "Sensors"],
  },
  {
    title: "Architecture",
    body: "Continuously improving knowledge of distributed systems, integration architecture, reliability, and scalable software design.",
    tags: ["Distributed", "Reliability", "Design"],
  },
] as const;
