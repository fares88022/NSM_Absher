/**
 * Central profile configuration.
 *
 * Everything visitor-facing about Faris lives here so the site can be updated
 * without touching a single UI component.
 *
 * NOTE ON LINKS: `linkedin` below is still a PLACEHOLDER pointing at the
 * platform root. Replace it with the real profile URL before deploying.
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

  /** Current position. Drives the hero, footer, SEO metadata and JSON-LD. */
  title: "Application & Web Development Specialist",
  titleSince: "February 2026",

  /** The broader professional identity the current position sits inside. */
  discipline: "Software Engineer",

  positioning:
    "Enterprise Applications · .NET · APIs · System Integration · Telecom · Automation",
  specializationLine:
    ".NET · Enterprise Applications · APIs · Integration · Automation · Telecom",

  heroLabel: "Application & Web Development Specialist · Riyadh, Saudi Arabia",
  heroHeadline:
    "I build applications, integrations, and systems that solve real operational problems.",
  heroDescription:
    "I'm Faris Alotaibi, an Application & Web Development Specialist working across enterprise applications, .NET development, APIs, system integration, telecom platforms, workflow automation, and technical solution design.",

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
      "My work has run through two environments, and the second was built on the first. It started in healthcare technology: enterprise applications, internal portals, HR and compliance systems, medical-centre services, external integrations, and the workflow automation that tied them together.",
      "That work was rarely about a single screen. A sick-leave request crosses an internal portal, an application service, an integration layer and an external service before anyone sees a result — so the interesting engineering sat in how those pieces agreed with each other, and in the approval chains, roles, exceptions and failure paths behind them.",
      "Since February 2026, as an Application & Web Development Specialist, that has carried into telecom: activation platforms, SIM and eSIM workflows, subscriber management, AAA and IPv6 integration, delivery orchestration, regulatory requirements, and the APIs and internal platforms holding them together.",
      "The constant across both is the same instinct — understand the whole system before changing part of it, and design for how the process actually runs rather than how the diagram says it should.",
    ],
    closing:
      "I'm most interested in the problems where software, infrastructure, data, and real-world operations meet.",
  },

  /**
   * The career arc, rendered as a progression strip. Each step is a capability
   * that carried into the next rather than a job title.
   */
  progression: [
    { id: "healthcare", label: "Healthcare Applications" },
    { id: "portals", label: "Enterprise Portals" },
    { id: "automation", label: "Workflow Automation" },
    { id: "integration", label: "System Integration" },
    { id: "telecom", label: "Telecom Platforms" },
    { id: "api", label: "API & Solution Engineering" },
  ],

  /** Breadth summary for the healthcare-era overview section. */
  healthcareOverview: {
    heading: "Building software around real business processes",
    body: "My healthcare technology experience involved more than building individual web pages. I worked on internal platforms, external integrations, HR applications, medical-centre services, compliance systems, and workflow automation designed around real organizational processes.",
    groups: [
      {
        id: "healthcare",
        label: "Healthcare",
        items: [
          "Medical Center",
          "Sick Leave",
          "Water Quality",
          "Appointments",
        ],
      },
      {
        id: "enterprise",
        label: "Enterprise",
        items: ["HR", "Compliance", "Internal Portals"],
      },
      {
        id: "automation",
        label: "Automation",
        items: ["30+ Camunda Workflows"],
      },
      {
        id: "integration",
        label: "Integration",
        items: ["External Services"],
      },
    ],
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
      url: "https://github.com/fares88022",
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
