/**
 * Technologies grouped by engineering domain.
 * Deliberately no proficiency percentages — a bar chart tells a reader nothing.
 */

export type SkillGroupData = {
  id: string;
  title: string;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroupData[] = [
  {
    id: "backend",
    title: "Backend",
    description: "Services, contracts and the logic behind them.",
    items: [
      "C#",
      ".NET",
      "ASP.NET",
      "REST APIs",
      "SOAP APIs",
      "XML",
      "Authentication",
      "Service Architecture",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces that stay predictable under real use.",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "ASP.NET Web Interfaces",
      "UI/UX Implementation",
    ],
  },
  {
    id: "data",
    title: "Data",
    description: "Querying, validating and reconciling enterprise datasets.",
    items: [
      "SQL",
      "SQL Server",
      "Oracle",
      "MySQL",
      "Data Analysis",
      "Enterprise Data Investigation",
      "Query Optimization",
    ],
  },
  {
    id: "integration",
    title: "Integration",
    description: "Making independent systems agree with each other.",
    items: [
      "REST",
      "SOAP",
      "XML",
      "Third-party APIs",
      "Enterprise Systems",
      "Telecom Systems",
      "AAA Interfaces",
      "Authentication Flows",
    ],
  },
  {
    id: "automation",
    title: "Workflow Automation",
    description: "Turning business processes into systems that run themselves.",
    items: [
      "Camunda",
      "BPMN",
      "Process Orchestration",
      "Approval Workflows",
      "Business Rules",
      "User & Automated Tasks",
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    description: "Where the application actually runs.",
    items: [
      "Linux",
      "Ubuntu",
      "Nginx",
      "systemd",
      "HTTPS/TLS",
      "Networking",
      "IPv6",
      "LDAP",
      "MFA",
    ],
  },
  {
    id: "tools",
    title: "Engineering Tools",
    description: "The daily loop.",
    items: ["Git", "GitHub", "Postman", "Visual Studio", "API Testing"],
  },
  {
    id: "ai",
    title: "AI & Automation",
    description: "Active exploration rather than claimed mastery.",
    items: [
      "Python",
      "LLMs",
      "AI-assisted development",
      "Automation",
      "Local AI experimentation",
    ],
  },
  {
    id: "hardware",
    title: "Hardware",
    description: "Software that has to move something physical.",
    items: ["Raspberry Pi", "Robotics", "Servo Control", "Networking"],
  },
];

/** Layers of the "How I Think About Systems" map. */
export const systemLayers = [
  {
    id: "user",
    label: "USER",
    detail: "Real operational workflows, not idealised happy paths.",
  },
  {
    id: "interface",
    label: "INTERFACE",
    detail: "State, forms, validation feedback, accessibility, error surfaces.",
  },
  {
    id: "api",
    label: "API",
    detail:
      "Contracts, validation, authentication, orchestration, error handling.",
  },
  {
    id: "logic",
    label: "BUSINESS LOGIC",
    detail: "Rules, workflows, idempotency, state transitions, edge cases.",
  },
  {
    id: "integration",
    label: "INTEGRATION",
    detail:
      "External services, enterprise platforms, telecom systems, SOAP/REST.",
  },
  {
    id: "data",
    label: "DATA",
    detail: "Schemas, queries, indexes, reconciliation, historical records.",
  },
  {
    id: "infrastructure",
    label: "INFRASTRUCTURE",
    detail: "Linux, reverse proxies, TLS, services, networking.",
  },
] as const;

export const systemAspects = [
  {
    id: "security",
    label: "SECURITY",
    detail: "Authentication, authorisation, secrets handling, secure coding.",
  },
  {
    id: "observability",
    label: "OBSERVABILITY",
    detail:
      "Logging, correlation, traceable requests, useful failure messages.",
  },
  {
    id: "automation",
    label: "AUTOMATION",
    detail: "Removing repeated manual steps from engineering and operations.",
  },
  {
    id: "networking",
    label: "NETWORKING",
    detail: "DNS, ports, proxies, certificates, connectivity between systems.",
  },
] as const;
