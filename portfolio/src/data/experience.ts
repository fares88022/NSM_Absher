/**
 * Experience, education and certifications.
 *
 * Every entry here is taken directly from Faris's CV. Nothing is invented —
 * no metrics, no fabricated employers, no embellished dates. Edit this file to
 * update the timeline; no UI change is required.
 */

export type Role = {
  id: string;
  title: string;
  company: string;
  period: string;
  track: string;
  summary: string;
  highlights: string[];
  focus: string[];
  current?: boolean;
};

export const roles: Role[] = [
  {
    id: "senior-programmer",
    title: "Senior Programmer",
    company: "Integrated Solutions for Business",
    period: "2024 — Present",
    track: "Enterprise & Telecom Engineering",
    current: true,
    summary:
      "Leading design, development and deployment of large-scale ASP.NET applications, with an increasing focus on API integrations, enterprise and telecom workflows, and production issue investigation.",
    highlights: [
      "Lead the design, development and deployment of large-scale ASP.NET web applications, with attention to performance and security.",
      "Own the full software development lifecycle — requirements gathering and analysis through implementation and support.",
      "Mentor junior developers, providing technical guidance and conducting code reviews to maintain coding standards.",
      "Work with cross-functional teams, including UI/UX designers and product managers, to improve application functionality.",
      "Drive the integration of new technologies and frameworks into existing systems to improve scalability and efficiency.",
      "Troubleshoot complex technical issues and implement solutions that keep systems reliable and available.",
      "Tune and optimise database queries and server-side logic to improve system responsiveness.",
      "Advocate for solid coding practices and agile ways of working across development teams.",
    ],
    focus: [
      "API Integrations",
      "Telecom Workflows",
      "Activation Systems",
      "External Platforms",
      "Integration Troubleshooting",
      "System Design",
      "Operational Tooling",
      "Production Investigation",
      "Data Analysis",
    ],
  },
  {
    id: "programmer",
    title: "Programmer",
    company: "Integrated Solutions for Business · 2P",
    period: "2021 — 2024",
    track: "Software Engineering",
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
