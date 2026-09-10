/**
 * Experience, education and certifications.
 *
 * CONTENT INTEGRITY: employers, titles and dates here are either taken from
 * Faris's CV or explicitly supplied. Nothing is inferred beyond one thing —
 * the Senior Programmer role, which the CV recorded as open-ended, is closed
 * at 2026 because the current position begins in February 2026.
 *
 * The current position's employer has not been supplied, so `company` is
 * omitted rather than guessed; the timeline renders the role without it.
 */

export type Role = {
  id: string;
  title: string;
  company?: string;
  /** Organization context for the systems delivered, where supplied. */
  context?: string;
  period: string;
  phase: string;
  track: string;
  summary: string;
  highlights: string[];
  focus: string[];
  /** Named systems worked on during the role, for the current position. */
  systems?: string[];
  current?: boolean;
};

export const roles: Role[] = [
  {
    id: "application-web-development-specialist",
    title: "Application & Web Development Specialist",
    period: "February 2026 — Present",
    phase: "Telecom Technology",
    track: "Enterprise Applications · Telecom · Integration",
    current: true,
    summary:
      "Application and web development across telecom platforms — activation, SIM and eSIM workflows, subscriber management, and the APIs and integrations connecting them to internal and external systems.",
    highlights: [
      "Develop backend APIs and enterprise applications supporting telecom activation and subscriber workflows.",
      "Build and troubleshoot integrations with external platforms, including delivery services, AAA interfaces and vendor systems.",
      "Translate supplied regulatory and operational requirements into concrete application and integration changes.",
      "Implement authentication for internal platforms, including directory-backed sign-in and multi-factor flows.",
      "Deploy applications and support them in production, investigating issues across application, integration and infrastructure layers.",
      "Contribute to solution design, working through how a requirement lands across the systems it touches.",
    ],
    focus: [
      "Enterprise Applications",
      "Telecom Platforms",
      ".NET Development",
      "API Development",
      "System Integration",
      "Automation",
      "Solution Design",
      "Deployment & Production Support",
    ],
    systems: [
      "Activation Platform",
      "Subscriber Management",
      "Attendance Platform",
      "AAA Integration",
      "Delivery Integration",
      "SIM/eSIM",
    ],
  },
  {
    id: "senior-programmer",
    title: "Senior Programmer",
    company: "Integrated Solutions for Business",
    period: "2024 — 2026",
    phase: "Healthcare Technology",
    track: "Enterprise Applications · Workflow Automation",
    summary:
      "Leading design, development and deployment of large-scale ASP.NET applications, alongside enterprise portals, external integrations and workflow automation built around real organizational processes.",
    highlights: [
      "Lead the design, development and deployment of large-scale ASP.NET web applications, with attention to performance and security.",
      "Own the full software development lifecycle — requirements gathering and analysis through implementation and support.",
      "Mentor junior developers, providing technical guidance and conducting code reviews to maintain coding standards.",
      "Work with cross-functional teams, including UI/UX designers and product managers, to improve application functionality.",
      "Drive the integration of new technologies and frameworks into existing systems to improve scalability and efficiency.",
      "Troubleshoot complex technical issues and implement solutions that keep systems reliable and available.",
      "Tune and optimise database queries and server-side logic to improve system responsiveness.",
    ],
    focus: [
      "ASP.NET",
      "Enterprise Portals",
      "Workflow Automation",
      "Camunda",
      "System Integration",
      "HR & Compliance Systems",
      "Application Architecture",
      "Mentoring",
    ],
  },
  {
    id: "programmer",
    title: "Programmer",
    company: "Integrated Solutions for Business · 2P",
    period: "2021 — 2024",
    phase: "Healthcare Technology",
    track: "Full-Stack Application Development",
    summary:
      "Full-stack application development in the Microsoft/.NET ecosystem — building and maintaining web applications end to end, from interface to database.",
    highlights: [
      "Developed and maintained web applications using ASP.NET.",
      "Collaborated with cross-functional teams to enhance system functionality and performance.",
      "Implemented UI/UX designs, working towards a clean and predictable user experience.",
      "Strengthened system security through advanced authentication mechanisms and regular code reviews to identify and fix vulnerabilities.",
    ],
    focus: [
      "ASP.NET",
      "C#",
      "Backend Development",
      "Web Applications",
      "SQL",
      "Application Architecture",
      "Performance",
      "Security",
    ],
  },
];

/** Ordered phase labels, used to group the timeline. */
export const phases = [
  {
    id: "telecom",
    label: "Telecom Technology",
    note: "Telecom platforms, activation, APIs and enterprise integration.",
  },
  {
    id: "healthcare",
    label: "Healthcare Technology",
    note: "Enterprise healthcare applications, internal portals, integrations and workflow automation.",
  },
] as const;

export const education = [
  {
    institution: "Shaqra University",
    location: "Saudi Arabia",
    credential: "Bachelor's Degree in Computer Science",
    period: "2016 — 2020",
  },
];

export const certifications = [
  { name: "PCAP: Programming Essentials in Python", issuer: "Cisco" },
  { name: "CompTIA Linux+", issuer: "Global Knowledge" },
  { name: "Oracle Java SE 8 Fundamentals", issuer: "Global Knowledge" },
  { name: "M20483: Programming in C#", issuer: "Global Knowledge" },
  {
    name: "M20486: Developing ASP.NET MVC 4 Web Applications",
    issuer: "Global Knowledge",
  },
  {
    name: "Certified Application Security Engineer (CASE) — .NET",
    issuer: "EC-Council",
  },
  { name: "AI & Data Science Bootcamp", issuer: "SDAIA" },
];
