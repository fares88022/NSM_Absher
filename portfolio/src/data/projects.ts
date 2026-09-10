/**
 * Selected work, written as engineering case studies.
 *
 * Content integrity rules applied throughout this file:
 *  - No credentials, production URLs, internal hostnames or IP addresses.
 *  - No customer, patient, employee or subscriber data; no real ICCIDs.
 *  - No proprietary endpoint names, payloads or confidential specifications.
 *  - No invented business metrics. The one figure quoted — 30+ automated
 *    workflows — was supplied directly and is real.
 *  - Where a project's detail is not known, the field is omitted rather than
 *    filled in. Optional sections simply do not render.
 */

export type ArchNodeKind = "entry" | "core" | "external" | "data" | "infra";

export type ArchNode = {
  id: string;
  label: string;
  kind?: ArchNodeKind;
};

export type Architecture = {
  caption: string;
  /** Each row is a horizontal band; bands are connected top to bottom. */
  rows: ArchNode[][];
};

/** Groupings used to organise the work into readable collections. */
export type CollectionId = "telecom" | "healthcare" | "automation";

/** Filter facets. A project can carry several. */
export type Domain =
  | "TELECOM"
  | "HEALTHCARE"
  | "ENTERPRISE"
  | "INTEGRATION"
  | "AUTOMATION"
  | "PORTALS"
  | "APIS"
  | "ROBOTICS"
  | "AI";

export type Project = {
  slug: string;
  name: string;
  /** Short display category, e.g. "Automation · Enterprise". */
  category: string;
  /** Organization context, where one has been supplied. */
  org?: string;
  collection: CollectionId;
  domains: Domain[];
  tier: "featured" | "additional";
  /** One sentence. This is all a card shows. */
  summary: string;
  technologies: string[];

  /* ---- detail page ---- */
  overview: string;
  problem: string;
  approach: string[];
  capabilities: string[];
  architecture: Architecture;
  /** A single headline figure, only where a real one exists. */
  scale?: { value: string; label: string };
  constraints?: string[];
  challenge?: { title: string; body: string };
  solution?: string;
  learned?: string[];
  /** Slugs of directly related case studies. */
  related?: string[];
};

export const collections: {
  id: CollectionId;
  title: string;
  description: string;
}[] = [
  {
    id: "telecom",
    title: "Telecom & Integration",
    description:
      "Activation platforms, subscriber and SIM workflows, and the APIs and integrations connecting them to external systems.",
  },
  {
    id: "healthcare",
    title: "Healthcare & Enterprise Applications",
    description:
      "Internal portals, HR and compliance systems, medical-centre services and the integrations behind them.",
  },
  {
    id: "automation",
    title: "Automation & Workflow Engineering",
    description:
      "Turning manual, email-driven business processes into structured, tracked digital workflows.",
  },
];

export const domains: Domain[] = [
  "TELECOM",
  "HEALTHCARE",
  "ENTERPRISE",
  "INTEGRATION",
  "AUTOMATION",
  "PORTALS",
  "APIS",
  "ROBOTICS",
  "AI",
];

export const projects: Project[] = [
  /* ------------------------------------------------------------------ */
  /* Featured                                                            */
  /* ------------------------------------------------------------------ */
  {
    slug: "enterprise-workflow-automation",
    name: "Enterprise Workflow Automation",
    category: "Automation · Enterprise",
    org: "SFH",
    collection: "automation",
    domains: ["AUTOMATION", "ENTERPRISE", "INTEGRATION"],
    tier: "featured",
    summary:
      "Automated more than 30 internal business workflows using Camunda and structured BPMN processes.",
    technologies: ["Camunda", "BPMN", ".NET", "C#", "Integration"],
    scale: { value: "30+", label: "Business workflows automated" },
    overview:
      "Designed and implemented workflow automation solutions using Camunda to digitize and automate more than 30 internal business processes.",
    problem:
      "Enterprise processes tend to live in email. An approval is a message to a manager, a handover is a message to another department, and the status of a request is whatever the last person to touch it remembers. Nobody can answer where a request currently sits, how long that step usually takes, or what happens when the approver is away — because none of that exists anywhere except in inboxes.",
    constraints: [
      "The processes already existed and had owners; automation had to match how the work actually runs, not an idealised version of it.",
      "Approval chains depend on roles and organizational structure, which change over time.",
      "Every process has exceptions, and the exceptions are usually the reason the manual version survived so long.",
      "Automated steps touch other systems, so a workflow can be blocked by something outside itself.",
    ],
    approach: [
      "Started from process analysis rather than diagrams — who initiates, who decides, what conditions change the route, and where the process currently stalls.",
      "Modelled each process in BPMN so the route, its decision points and its alternate paths became explicit and reviewable by the people who own the process.",
      "Ran the models on Camunda, separating human decisions (user tasks) from system work (automated tasks) so each could fail and be retried on its own terms.",
      "Built the application and service layer behind the tasks — forms, business rules, validation, and the calls into other systems a step depends on.",
      "Designed the alternate routes deliberately: rejection, return-for-update and escalation are first-class paths, not error states.",
      "Added notifications and status tracking so a request's position in the process is a fact the system knows rather than something a person has to chase.",
    ],
    capabilities: [
      "Business process automation across more than 30 internal processes",
      "BPMN process design and orchestration",
      "Approval workflows with role-based routing",
      "User tasks and automated system tasks in one process",
      "Business rules, conditions and exception paths",
      "Notifications, process tracking and workflow status",
      "Escalation paths where a process requires them",
      "Integration with the applications and services each step depends on",
    ],
    challenge: {
      title: "Drawing the diagram is the easy part",
      body: "A BPMN model is a small fraction of the work. Automating a process means pinning down things the manual version never had to state: exactly who approves what, what happens when a condition is ambiguous, which exceptions are legitimate, what a step does when the system it calls is unavailable, and how a request that has gone wrong gets back on track. Most of that is not written down anywhere — it lives with the people who run the process.",
    },
    solution:
      "Each process was worked through with its owners before it was modelled, so the exceptions surfaced during design rather than during rollout. The workflow then carries the full lifecycle — including the paths where something is rejected, returned or escalated — and the application layer behind it handles the validation, business rules and system calls each step needs.",
    learned: [
      "The value of workflow automation is visibility as much as speed — knowing where something is turns out to matter more than shaving minutes off it.",
      "A process that cannot describe its own exceptions is not ready to be automated yet.",
      "Modelling in BPMN gives non-engineers a way to review the logic, which catches misunderstandings far earlier than code review would.",
    ],
    architecture: {
      caption: "From manual process to automated workflow",
      rows: [
        [{ id: "manual", label: "Manual Process", kind: "entry" }],
        [{ id: "analysis", label: "Process Analysis", kind: "core" }],
        [{ id: "bpmn", label: "BPMN Design", kind: "core" }],
        [{ id: "camunda", label: "Camunda", kind: "core" }],
        [{ id: "services", label: "Application / Services", kind: "core" }],
        [{ id: "automated", label: "Automated Workflow", kind: "external" }],
      ],
    },
  },
  {
    slug: "telecom-activation-api",
    name: "Telecom Activation API",
    category: "Telecom · Backend · Integration",
    collection: "telecom",
    domains: ["TELECOM", "APIS", "INTEGRATION"],
    tier: "featured",
    summary:
      "A backend API platform supporting customer activation and orchestration across multiple telecom and external services.",
    technologies: [".NET", "C#", "REST APIs", "Linux", "Nginx", "HTTPS"],
    overview:
      "Backend services and integration workflows supporting telecom customer activation across multiple external systems, from eligibility through to a SIM or eSIM in the customer's hands.",
    problem:
      "Activating a customer is not one action. Eligibility has to be checked, a basket has to be paid for, identity has to be verified, a SIM or eSIM profile has to be provisioned, delivery has to be arranged, and several external platforms each have to acknowledge their part. Any one step can fail, time out, or succeed slowly — while the customer waits on the other side of it.",
    constraints: [
      "External systems are owned by other teams and organizations; their contracts and availability are fixed inputs.",
      "Some downstream operations are effectively irreversible once accepted, so retries cannot be naive.",
      "Failures have to be explainable afterwards — support needs to know where a request stopped and why.",
      "Personal and payment-related data crosses several boundaries and has to be handled carefully at each one.",
    ],
    approach: [
      "Modelled activation as an explicit sequence of steps with recorded state per request, rather than one long call that either works or does not.",
      "Built REST services in .NET exposing a stable internal contract while adapters absorb the differences between external API styles.",
      "Separated authentication and token handling per integration, so credential rotation in one system does not ripple into the others.",
      "Gave every external call a correlation identifier, so a single customer journey can be reconstructed end to end from logs.",
      "Split error handling along the line that matters operationally: retryable transport failures versus terminal business rejections.",
      "Deployed on Linux behind Nginx with TLS termination, the service bound to localhost so the proxy is the only public entry point, and configuration kept outside the build artefact.",
    ],
    capabilities: [
      "Eligibility, checkout, verification and payment steps orchestrated as one traceable workflow",
      "SIM and eSIM activation paths through a shared orchestration model",
      "Delivery integration attached to the same request lifecycle",
      "A consistent internal API surface over inconsistent external ones",
      "Per-step logging that makes production investigation possible",
      "Repeatable build, deploy and configuration on Linux",
    ],
    challenge: {
      title: "Partial success is the normal case",
      body: "The hard path is not the one where everything succeeds. It is the one where payment cleared, the activation call timed out, and the downstream system may or may not have processed it. Treating that as a failure strands the customer; retrying blindly risks doing the same thing twice. The workflow has to establish what is actually true before deciding what to do next.",
    },
    solution:
      "Each step records its own outcome, and a request's state is derived from those records rather than from an in-memory assumption. Where a downstream system offers a way to confirm state, the workflow reconciles against it before retrying — so a repeat attempt is a checked decision, not a duplicate action.",
    learned: [
      "Integration work is mostly about disagreement between systems, not about calling endpoints.",
      "Logging designed during development is far cheaper than logging added during an incident.",
      "An internal contract that hides external inconsistency earns the extra layer it costs.",
    ],
    architecture: {
      caption: "Activation request path",
      rows: [
        [{ id: "customer", label: "Customer", kind: "entry" }],
        [{ id: "eligibility", label: "Eligibility", kind: "core" }],
        [{ id: "checkout", label: "Checkout", kind: "core" }],
        [{ id: "verification", label: "Verification", kind: "core" }],
        [{ id: "payment", label: "Payment", kind: "core" }],
        [{ id: "activation", label: "Activation API", kind: "core" }],
        [{ id: "telecom", label: "Telecom Systems", kind: "external" }],
      ],
    },
    related: [
      "sim-delivery-tracking",
      "esim-integration",
      "activation-management-portal",
    ],
  },
  {
    slug: "sick-leave-external-integration",
    name: "Sick Leave External Integration",
    category: "Healthcare · System Integration",
    org: "SFH",
    collection: "healthcare",
    domains: ["HEALTHCARE", "INTEGRATION", "APIS"],
    tier: "featured",
    summary:
      "An integration connecting internal healthcare systems with an external sick-leave service to streamline how sick-leave information is exchanged and processed.",
    technologies: [".NET", "C#", "REST APIs", "Integration", "Authentication"],
    overview:
      "An integration solution connecting internal healthcare systems with an external sick-leave service, so sick-leave information could be exchanged and processed without manual re-entry between systems.",
    problem:
      "Sick-leave information existed on both sides of an organizational boundary — inside internal healthcare systems and inside an external service — and the two had to agree. Without an integration, that agreement is maintained by people copying information between systems, which is slow and goes wrong quietly.",
    constraints: [
      "The external service is owned by another organization; its contract and availability are fixed inputs.",
      "The information involved is sensitive, so it is handled only where it has to be and never logged in the clear.",
      "A failed exchange cannot be allowed to leave the two sides silently disagreeing.",
    ],
    approach: [
      "Built an integration layer between the internal systems and the external service, so neither side has to know the other's shape.",
      "Handled service communication and authentication in one place, keeping credential handling out of the calling applications.",
      "Validated data on the way out and on the way back, so a malformed exchange is caught at the boundary rather than downstream.",
      "Processed responses explicitly, distinguishing an accepted request from a rejected one and from a call that simply did not complete.",
      "Built error handling around what an operator can act on, with enough logged context to explain a failure after the fact.",
      "Tested the integration against the external service's behaviour rather than only against its documentation, and supported it in production afterwards.",
    ],
    capabilities: [
      "External service integration over API/service communication",
      "Request and response processing with explicit outcomes",
      "Data validation at the integration boundary",
      "Authentication handling where required",
      "Error handling and traceable failures",
      "Integration testing and ongoing production support",
    ],
    challenge: {
      title: "Two systems, one agreement",
      body: "An integration across an organizational boundary is a promise that both sides hold the same view. The failure mode that matters is not an error — it is the exchange that half-succeeded and left the two sides disagreeing, with nobody aware until someone notices a discrepancy much later.",
    },
    solution:
      "Every exchange has a recorded outcome, and responses are interpreted rather than assumed. A call that does not complete is treated as unknown rather than as either success or failure, which keeps the two sides from silently drifting apart.",
    learned: [
      "Documentation describes what an external service intends; testing reveals what it does.",
      "The boundary is the right place for validation — everything past it is more expensive to fix.",
      "An unknown outcome is a distinct state, and pretending otherwise is where data drift starts.",
    ],
    architecture: {
      caption: "Request path, and the response back",
      rows: [
        [
          {
            id: "internal",
            label: "Internal Healthcare System",
            kind: "entry",
          },
        ],
        [{ id: "layer", label: "Integration Layer", kind: "core" }],
        [
          {
            id: "external",
            label: "External Sick Leave Service",
            kind: "external",
          },
        ],
        [{ id: "response", label: "Validated Response", kind: "core" }],
        [{ id: "back", label: "Internal System Updated", kind: "data" }],
      ],
    },
    related: ["sick-leave-internal-portal"],
  },
  {
    slug: "sick-leave-internal-portal",
    name: "Sick Leave Internal Portal",
    category: "Healthcare · Internal Portal",
    org: "SFH",
    collection: "healthcare",
    domains: ["HEALTHCARE", "PORTALS", "ENTERPRISE"],
    tier: "featured",
    summary:
      "An internal portal giving employees and authorized teams one interface for organizational sick-leave processes.",
    technologies: ["ASP.NET", ".NET", "C#", "SQL", "Authentication"],
    overview:
      "An internal portal supporting organizational sick-leave processes, giving employees and authorized teams a centralized interface for handling sick-leave information — and sitting directly on top of the external sick-leave integration.",
    problem:
      "Even with systems connected underneath, the people involved had no single place to work. Employees and authorized teams needed one interface that reflected the real process, applied the right rules, and showed only what each person is permitted to see.",
    constraints: [
      "Different people see different things, so access control is part of the design rather than a layer on top.",
      "The portal depends on an external service through the integration layer, so it cannot assume an immediate answer.",
      "The business rules belong to the organization's process and had to be implemented as stated.",
    ],
    approach: [
      "Built the employee-facing workflows around the actual process, so the interface follows the steps people already take.",
      "Kept the portal on top of application services rather than talking to the integration directly, so the process logic lives in one place.",
      "Implemented access control by role, so employees, authorized teams and administrators each see a different surface.",
      "Validated input at the point of entry, with messages that say what is wrong rather than that something is.",
      "Handled status explicitly, so a request in progress is visibly different from one that is complete or returned.",
      "Added administrative functionality for the teams that manage the process rather than participate in it.",
    ],
    capabilities: [
      "Employee-facing sick-leave workflows",
      "Centralized interface for authorized teams",
      "Role-based access control",
      "Data validation and business rule enforcement",
      "Status handling across the request lifecycle",
      "Administrative functionality",
      "Integration with backend services and the external sick-leave service",
    ],
    challenge: {
      title: "An interface over a boundary it does not control",
      body: "The portal presents a process that partly runs inside another organization's system. It cannot promise an immediate answer, and it should not pretend to have one. The design question was how to keep the interface honest about what is settled and what is still in flight.",
    },
    solution:
      "Status is a first-class part of the model rather than a derived label. The portal shows where a request actually is, including when it is waiting on something outside the organization, so people can act on what they see instead of re-checking elsewhere.",
    learned: [
      "A portal is only as trustworthy as its status field.",
      "Putting process logic in services rather than screens pays off the first time a second interface needs it.",
      "Access control designed in is much simpler than access control retrofitted.",
    ],
    architecture: {
      caption: "Portal through to external service",
      rows: [
        [{ id: "employee", label: "Employee / Staff", kind: "entry" }],
        [{ id: "portal", label: "Internal Portal", kind: "core" }],
        [{ id: "services", label: "Application Services", kind: "core" }],
        [{ id: "integration", label: "Sick Leave Integration", kind: "core" }],
        [{ id: "external", label: "External Service", kind: "external" }],
      ],
    },
    related: ["sick-leave-external-integration"],
  },
  {
    slug: "mawjood-attendance-platform",
    name: "Mawjood Attendance Platform",
    category: "Enterprise Application",
    collection: "telecom",
    domains: ["ENTERPRISE", "PORTALS", "INTEGRATION"],
    tier: "featured",
    summary:
      "An enterprise attendance platform covering employee attendance, authentication, administration and location-based workflows.",
    technologies: ["ASP.NET", ".NET", "C#", "LDAP", "MFA"],
    overview:
      "An enterprise attendance platform supporting employee attendance, authentication, administrative functionality, and location-based workflows.",
    problem:
      "An attendance platform is used by everyone in an organization, every day, and it records something people care about. That puts unusual weight on two things that are easy to underestimate: sign-in has to be both secure and frictionless, and the rules about where and when attendance counts have to be enforced consistently.",
    constraints: [
      "Identity comes from the organization's existing directory, not from a separate user store.",
      "The platform is used daily by non-technical staff, so an authentication step that is confusing is an outage in practice.",
      "Location-based rules have to be applied consistently, including at the edges.",
    ],
    approach: [
      "Integrated authentication with the organization's directory over LDAP, so accounts and credentials stay in one place.",
      "Added multi-factor authentication to the sign-in flow, balancing the extra step against daily use.",
      "Implemented location-based validation so attendance is checked against where it is recorded.",
      "Built administrative functionality and configuration so the rules can be adjusted without a code change.",
      "Handled deployment and supported the platform in production, investigating issues as they surfaced.",
    ],
    capabilities: [
      "Employee attendance workflows",
      "Directory-backed authentication over LDAP",
      "Multi-factor authentication",
      "Location-based validation",
      "Administrative functionality and configuration",
      "Deployment and production support",
    ],
    challenge: {
      title: "Security that people use every morning",
      body: "Authentication on a daily-use platform is a usability problem as much as a security one. A flow that is technically sound but awkward gets worked around, and every extra step is multiplied by everyone in the organization, every day.",
    },
    solution:
      "Identity stays in the directory the organization already runs, so there is no second set of credentials to manage, and the additional factor sits on a flow designed around the daily path rather than the exceptional one.",
    learned: [
      "Directory integration removes a whole class of account-management problems before they start.",
      "Anything a whole organization does daily deserves a disproportionate amount of design attention.",
      "Configuration that can be changed without a deployment is worth building early.",
    ],
    architecture: {
      caption: "Sign-in and attendance path",
      rows: [
        [{ id: "employee", label: "Employee", kind: "entry" }],
        [{ id: "app", label: "Attendance Platform", kind: "core" }],
        [
          { id: "ldap", label: "LDAP Directory", kind: "external" },
          { id: "mfa", label: "MFA", kind: "core" },
        ],
        [{ id: "rules", label: "Location & Rules", kind: "core" }],
        [{ id: "admin", label: "Administration & Records", kind: "data" }],
      ],
    },
  },
  {
    slug: "internal-vacancy-portal",
    name: "Internal Vacancy Portal",
    category: "HR · Enterprise Application",
    org: "SFH",
    collection: "healthcare",
    domains: ["ENTERPRISE", "PORTALS", "AUTOMATION"],
    tier: "featured",
    summary:
      "An internal HR portal letting employees discover and apply for job opportunities inside the organization.",
    technologies: ["ASP.NET", ".NET", "C#", "SQL", "Workflow"],
    overview:
      "An internal HR portal enabling employees to discover and apply for job opportunities available within the organization, and giving HR a place to publish those opportunities and review who applied.",
    problem:
      "Internal opportunities are easy to miss. When vacancies circulate by email or word of mouth, the people best placed to apply often never hear about them, and HR ends up tracking applications across inboxes and spreadsheets with no reliable view of who applied for what.",
    constraints: [
      "Two audiences with opposite needs share the same system: employees browsing, HR administering.",
      "Application data is personal, so visibility is restricted by role.",
      "The process had to match how HR actually runs internal recruitment.",
    ],
    approach: [
      "Modelled the full flow rather than a form: HR creates a vacancy, publishes it, employees apply, HR reviews.",
      "Built the employee side around discovery — job details presented clearly enough to decide whether to apply.",
      "Built the HR side around administration — publishing, reviewing candidates, and moving applications through their statuses.",
      "Implemented role-based access so candidate information is visible only to the people who need it.",
      "Made application status explicit and visible, so applicants are not left guessing and HR is not fielding follow-ups.",
      "Digitized the process as it exists, rather than requiring HR to change how they work to fit the software.",
    ],
    capabilities: [
      "Internal vacancy publishing",
      "Job details and employee discovery",
      "Application submission",
      "Candidate information for HR review",
      "Application status tracking",
      "HR administration",
      "Role-based access",
    ],
    challenge: {
      title: "One system, two opposite users",
      body: "An employee wants to find something quickly and know where their application stands. HR wants control, review and a reliable record. Those are different products sharing a database, and building them as one undifferentiated interface would have served neither.",
    },
    solution:
      "The two sides were designed separately on top of shared data and rules — an employee-facing surface built for discovery and application, and an administrative surface built for publishing and review, with role-based access deciding which one a person gets.",
    learned: [
      "Digitizing a process works best when it follows the existing process closely enough that people recognise it.",
      "Status visibility removes more follow-up work than any other single feature.",
      "Two audiences usually means two interfaces, even when it is one system.",
    ],
    architecture: {
      caption: "Vacancy lifecycle",
      rows: [
        [{ id: "hr", label: "HR", kind: "entry" }],
        [{ id: "create", label: "Create Internal Vacancy", kind: "core" }],
        [{ id: "publish", label: "Publish", kind: "core" }],
        [{ id: "portal", label: "Employee Portal", kind: "core" }],
        [{ id: "apply", label: "Application", kind: "core" }],
        [{ id: "review", label: "HR Review", kind: "data" }],
      ],
    },
  },
  {
    slug: "sim-subscriber-management",
    name: "SIM & Subscriber Management Platform",
    category: "Telecom Application",
    collection: "telecom",
    domains: ["TELECOM", "ENTERPRISE", "INTEGRATION"],
    tier: "featured",
    summary:
      "Enterprise tooling for subscriber, SIM, status, messaging and operational telecom workflows.",
    technologies: [".NET", "C#", "ASP.NET", "REST APIs", "SQL"],
    overview:
      "A management platform giving operational teams visibility and control over subscriber and SIM-related workflows, across systems that each hold part of the picture.",
    problem:
      "Answering a routine operational question meant checking several systems by hand, each with its own view of the truth and its own update rhythm. Without one place to look, the answer depended on which system you asked and when.",
    constraints: [
      "The platform reads from and writes to systems it does not own.",
      "Different backends refresh at different intervals, so 'current' is not a single moment in time.",
      "Administrative actions are visible to customers, so the interface has to be explicit about what an action will do.",
    ],
    approach: [
      "Built an administrative interface on a service layer, so the UI never talks to an external system directly.",
      "Represented each displayed value with its source and freshness, rather than presenting everything as equally current.",
      "Grouped operational actions by intent, with confirmation on those that have downstream effects.",
      "Added status synchronization and messaging workflows through the same service layer.",
      "Supported the platform in production, tracing issues across the application, its integrations and the systems behind them.",
    ],
    capabilities: [
      "Subscriber management and status lookup",
      "SIM management and operational actions",
      "System synchronization between platforms",
      "Messaging workflows",
      "Administrative functionality",
      "Production troubleshooting across integrated systems",
    ],
    challenge: {
      title: "Two systems, two versions of the truth",
      body: "Backend systems update on different schedules. A live query can return one state while a synchronized copy still holds the previous one, and both are correct at the moment they were read. Reported as a UI bug, this looks like the screen showing the wrong value. It is not — it is a data flow question, and fixing it in the interface would have hidden the disagreement instead of resolving it.",
    },
    solution:
      "The work started by mapping where each value originates, how often it refreshes, and which system is authoritative for it. With that map, the platform shows the authoritative value, indicates when a synchronized one is lagging, and lets operators trigger a refresh rather than guess.",
    learned: [
      "A UI inconsistency is often a synchronization question wearing a costume.",
      "Which system is authoritative for a value is a design decision, not a detail.",
      "Operators trust a screen that admits what it does not know yet.",
    ],
    architecture: {
      caption: "Management platform data flow",
      rows: [
        [{ id: "operator", label: "Operator", kind: "entry" }],
        [{ id: "admin", label: "Admin Interface", kind: "core" }],
        [{ id: "service", label: "Service Layer", kind: "core" }],
        [
          { id: "live", label: "Live APIs", kind: "external" },
          { id: "sync", label: "Sync Store", kind: "data" },
        ],
        [{ id: "backend", label: "Backend Systems", kind: "external" }],
      ],
    },
    related: ["sim-inventory-allocation", "esim-integration"],
  },

  /* ------------------------------------------------------------------ */
  /* Additional professional projects                                    */
  /* ------------------------------------------------------------------ */
  {
    slug: "water-quality-management",
    name: "Water Quality Management System",
    category: "Healthcare · Enterprise Application",
    org: "SFH",
    collection: "healthcare",
    domains: ["HEALTHCARE", "ENTERPRISE"],
    tier: "additional",
    summary:
      "An internal application for managing and monitoring water-quality processes across the organization.",
    technologies: ["ASP.NET", ".NET", "C#", "SQL"],
    overview:
      "An internal healthcare application designed to manage and monitor water-quality processes across the organization — an operational system built around a recurring process, its records and the people who review them.",
    problem:
      "A recurring operational process run across an organization needs somewhere consistent to live. Records captured on paper or in scattered files are hard to review, hard to compare against previous periods, and hard to report on — and the process itself drifts as different teams do it slightly differently.",
    approach: [
      "Implemented the business requirements as an operational system: records, the process that produces them, and the review that follows.",
      "Built the web interface around the people entering and reviewing records, rather than around the database tables.",
      "Standardized the process in software, so each entry follows the same steps and captures the same fields.",
      "Kept historical records queryable, so periods can be compared rather than just filed.",
      "Provided reporting and monitoring views over the collected data, with notifications where the process calls for them.",
      "Tested the application and supported it after release.",
    ],
    capabilities: [
      "Water-quality record management",
      "Monitoring and operational tracking",
      "Structured data entry",
      "Review workflows for internal users",
      "Historical records",
      "Reporting and notifications where applicable",
      "Process standardization",
    ],
    architecture: {
      caption: "Operational data flow",
      rows: [
        [{ id: "ops", label: "Operations Team", kind: "entry" }],
        [{ id: "web", label: "Web Application", kind: "core" }],
        [{ id: "logic", label: "Business Logic", kind: "core" }],
        [{ id: "data", label: "Data", kind: "data" }],
        [{ id: "report", label: "Reporting / Monitoring", kind: "external" }],
      ],
    },
  },
  {
    slug: "medical-center-portal",
    name: "Medical Center Portal",
    category: "Healthcare · Enterprise Portal",
    org: "SFH",
    collection: "healthcare",
    domains: ["HEALTHCARE", "PORTALS", "ENTERPRISE"],
    tier: "additional",
    summary:
      "An internal web portal supporting medical-centre services and operational workflows within the organization.",
    technologies: ["ASP.NET", ".NET", "C#", "SQL", "Integration"],
    overview:
      "An internal web portal supporting medical-centre services and operational workflows — an enterprise portal for the organization's own staff, covering requests, statuses and the administrative work behind them.",
    problem:
      "Internal services generate requests, and requests generate follow-up. Without a portal, coordination happens over email and phone, statuses live in people's heads, and the administrative teams spend their time answering questions the system should be able to answer.",
    approach: [
      "Built the portal full-stack, from the interface through to the backend functionality and data behind it.",
      "Structured the application around the services offered and the requests they generate.",
      "Implemented the business rules governing who can request what, and what happens next.",
      "Added role-based access so staff and administrators see appropriate surfaces.",
      "Made request status trackable, with notifications where the workflow calls for them.",
      "Integrated with the surrounding systems the portal depends on, then tested and maintained it in service.",
    ],
    capabilities: [
      "Internal medical-centre services",
      "Employee access to those services",
      "Request management and status tracking",
      "Administrative workflows",
      "Notifications",
      "Role-based access",
      "Operational coordination",
    ],
    architecture: {
      caption: "Portal request flow",
      rows: [
        [{ id: "staff", label: "Employee / Staff", kind: "entry" }],
        [{ id: "portal", label: "Medical Center Portal", kind: "core" }],
        [{ id: "rules", label: "Business Rules", kind: "core" }],
        [{ id: "workflow", label: "Administrative Workflow", kind: "core" }],
        [{ id: "records", label: "Records & Status", kind: "data" }],
      ],
    },
    related: ["medical-appointment-system"],
  },
  {
    slug: "medical-appointment-system",
    name: "Medical Appointment System",
    category: "Healthcare Application",
    org: "SFH",
    collection: "healthcare",
    domains: ["HEALTHCARE", "ENTERPRISE"],
    tier: "additional",
    summary:
      "A web-based solution supporting appointment workflows for internal medical-centre services.",
    technologies: ["ASP.NET", ".NET", "C#", "SQL"],
    overview:
      "A web-based solution supporting appointment-related workflows for internal medical-centre services — requesting, managing and tracking appointments through to the medical-centre workflow behind them.",
    problem:
      "Appointment handling without a system is a queue of messages. Requests arrive through several channels, the current schedule lives in one place that only some people can see, and confirming or changing an appointment means someone checking manually.",
    approach: [
      "Built appointment requests as a structured flow rather than an unstructured message.",
      "Implemented the scheduling logic the service requires, applied consistently to every request.",
      "Gave users visibility of their appointment status instead of requiring them to ask.",
      "Built administrative management for the teams running the schedule.",
      "Connected the flow through to the wider medical-centre workflow it feeds.",
    ],
    capabilities: [
      "Appointment requests",
      "Appointment management",
      "Scheduling",
      "Status tracking",
      "User interaction",
      "Administrative management",
    ],
    architecture: {
      caption: "Appointment flow",
      rows: [
        [{ id: "user", label: "User", kind: "entry" }],
        [{ id: "portal", label: "Appointment Portal", kind: "core" }],
        [{ id: "logic", label: "Scheduling Logic", kind: "core" }],
        [
          {
            id: "workflow",
            label: "Medical Center Workflow",
            kind: "external",
          },
        ],
      ],
    },
    related: ["medical-center-portal"],
  },
  {
    slug: "compliance-portal",
    name: "Compliance Portal",
    category: "Enterprise Application · Compliance",
    org: "SFH",
    collection: "healthcare",
    domains: ["ENTERPRISE", "PORTALS", "AUTOMATION"],
    tier: "additional",
    summary:
      "An internal portal centralizing compliance-related processes that previously ran as fragmented manual work.",
    technologies: ["ASP.NET", ".NET", "C#", "SQL", "Workflow"],
    overview:
      "An internal enterprise portal supporting compliance-related processes — centralizing workflows that had been running as fragmented manual work, and giving the teams involved visibility of where things stand.",
    problem:
      "Compliance processes spread across departments tend to fragment. Each team keeps its own record, requests move by email, and assembling an overall picture means asking several people and hoping their answers are current.",
    approach: [
      "Centralized the workflow so a request follows one route through the organization instead of several parallel ones.",
      "Implemented the business rules that decide how a request is processed and by whom.",
      "Built status tracking so the current position of a request is a property of the system, not a question.",
      "Added administrative controls for the teams that own the processes.",
      "Provided reporting over the collected records, with an auditable history where the process requires one.",
    ],
    capabilities: [
      "Centralized compliance workflows",
      "Request processing for internal users",
      "Business rules",
      "Status tracking",
      "Administrative controls",
      "Reporting where applicable",
      "Auditability where applicable",
    ],
    architecture: {
      caption: "Compliance request flow",
      rows: [
        [{ id: "user", label: "Internal User", kind: "entry" }],
        [{ id: "portal", label: "Compliance Portal", kind: "core" }],
        [{ id: "rules", label: "Business Rules", kind: "core" }],
        [{ id: "review", label: "Review & Controls", kind: "core" }],
        [{ id: "record", label: "Records & Reporting", kind: "data" }],
      ],
    },
  },
  {
    slug: "telecom-aaa-integration",
    name: "Telecom AAA Integration",
    category: "Telecom Integration",
    collection: "telecom",
    domains: ["TELECOM", "INTEGRATION"],
    tier: "additional",
    summary:
      "Integration work across subscriber network services and telecom AAA interfaces.",
    technologies: ["SOAP", "XML", ".NET", "C#", "Integration"],
    overview:
      "Integration work involving subscriber network services and telecom AAA interfaces — connecting application-level needs to network-level services that speak a different language.",
    problem:
      "Network-side services are not built for application developers. They expose SOAP and XML interfaces shaped by network operations, with their own vocabulary and their own constraints, and getting application-level answers out of them means understanding both sides.",
    approach: [
      "Worked with the SOAP and XML interfaces the network services expose, rather than assuming a REST-shaped contract.",
      "Mapped subscriber and session information onto what the application layer actually needs.",
      "Handled APN-related and network-service integration as part of the same subscriber picture.",
      "Coordinated with vendors to establish real behaviour where documentation was incomplete.",
      "Tested the integration against the live interface behaviour before relying on it.",
    ],
    capabilities: [
      "SOAP and XML service integration",
      "Subscriber service integration",
      "Session information retrieval",
      "APN-related services",
      "Network-service integration",
      "Vendor coordination and integration testing",
    ],
    architecture: {
      caption: "Application to network services",
      rows: [
        [{ id: "app", label: "Application", kind: "entry" }],
        [{ id: "layer", label: "Integration Layer", kind: "core" }],
        [{ id: "soap", label: "SOAP / XML Interface", kind: "core" }],
        [{ id: "aaa", label: "Telecom AAA Services", kind: "external" }],
      ],
    },
    related: ["ipv6-subscriber-integration"],
  },
  {
    slug: "ipv6-subscriber-integration",
    name: "IPv6 Subscriber Integration",
    category: "Telecom · Integration",
    collection: "telecom",
    domains: ["TELECOM", "INTEGRATION", "APIS"],
    tier: "additional",
    summary:
      "Making subscriber IPv6 information available through the application and backend integration layers.",
    technologies: ["IPv6", "SOAP", "REST APIs", ".NET", "Integration"],
    overview:
      "Technical integration work focused on making subscriber IPv6 information available through application and backend integration layers — establishing what was actually retrievable before designing anything on top of it.",
    problem:
      "Making a piece of subscriber information available sounds like an API call. It is usually a question of whether the information exists in a retrievable form at all, which system holds it, whether static and dynamic cases behave the same way, and what the backend can actually answer.",
    approach: [
      "Separated the static and dynamic IPv6 cases early, since they do not behave the same way and cannot share one assumption.",
      "Established what the backend systems could genuinely provide before designing the integration around it.",
      "Analysed the available APIs against the requirement rather than the other way round.",
      "Coordinated with vendors where behaviour was undocumented or inconsistent.",
      "Worked the result into an integration architecture, with the deployment path planned alongside it.",
    ],
    capabilities: [
      "Static and dynamic IPv6 handling",
      "Backend availability analysis",
      "API analysis against requirements",
      "Vendor coordination",
      "Integration architecture",
      "Deployment planning",
    ],
    architecture: {
      caption: "Availability to application",
      rows: [
        [{ id: "req", label: "Requirement", kind: "entry" }],
        [{ id: "analysis", label: "Backend & API Analysis", kind: "core" }],
        [
          { id: "static", label: "Static IPv6", kind: "core" },
          { id: "dynamic", label: "Dynamic IPv6", kind: "core" },
        ],
        [{ id: "layer", label: "Integration Layer", kind: "core" }],
        [{ id: "app", label: "Application", kind: "external" }],
      ],
    },
    related: ["telecom-aaa-integration"],
  },
  {
    slug: "sim-delivery-tracking",
    name: "SIM Delivery & Tracking Integration",
    category: "Telecom · Integration",
    collection: "telecom",
    domains: ["TELECOM", "INTEGRATION", "APIS"],
    tier: "additional",
    summary:
      "Integration of physical SIM ordering workflows with external logistics and delivery services.",
    technologies: ["REST APIs", ".NET", "C#", "Integration"],
    overview:
      "Integration of physical SIM ordering workflows with external logistics and delivery services — extending an activation flow past the point where software usually stops.",
    problem:
      "A physical SIM has to reach a person. That takes the process out of software and into logistics, where the delivery provider owns the timeline, the statuses are theirs, and the order can change state long after the application has finished its part.",
    approach: [
      "Created deliveries from the ordering workflow, so a physical order is part of the same request lifecycle.",
      "Mapped the provider's delivery statuses onto states the platform and its users can act on.",
      "Handled address information as part of the order rather than as an afterthought at dispatch.",
      "Tracked the delivery lifecycle through to completion, including home delivery.",
      "Orchestrated the provider's API alongside the other steps in the activation flow.",
    ],
    capabilities: [
      "Delivery creation from the ordering workflow",
      "Order management",
      "Tracking and delivery statuses",
      "Address information handling",
      "Home delivery",
      "Delivery lifecycle and API orchestration",
    ],
    architecture: {
      caption: "Order to doorstep",
      rows: [
        [{ id: "order", label: "SIM Order", kind: "entry" }],
        [{ id: "platform", label: "Activation Platform", kind: "core" }],
        [{ id: "delivery", label: "Delivery Integration", kind: "core" }],
        [{ id: "logistics", label: "Logistics Provider", kind: "external" }],
        [{ id: "tracking", label: "Tracking & Status", kind: "data" }],
      ],
    },
    related: ["telecom-activation-api"],
  },
  {
    slug: "activation-management-portal",
    name: "Activation Management Portal",
    category: "Enterprise · Telecom",
    collection: "telecom",
    domains: ["TELECOM", "ENTERPRISE", "PORTALS", "APIS"],
    tier: "additional",
    summary:
      "A management platform for activation clients, users, SIM inventory, API access and integration onboarding.",
    technologies: [".NET", "C#", "ASP.NET", "REST APIs", "Authentication"],
    overview:
      "A management platform for telecom activation clients — covering client and user administration, SIM inventory, API access and credentials, sandbox testing, and the operational workflows around onboarding an integration.",
    problem:
      "Every external client integrating with an activation platform needs credentials, endpoint access, test inventory and someone to answer questions. Handled ad hoc, that becomes a support burden with no reliable record of which client is allowed to do what.",
    approach: [
      "Made client identity a first-class concept: each client registered, issued its own credentials, and granted access per endpoint.",
      "Built separate surfaces for the roles involved — administration, sales and the clients themselves.",
      "Gave clients a sandbox to test against, so integration work does not start in production.",
      "Tied SIM inventory into the same platform, so what a client can test with is managed alongside their access.",
      "Added reporting over client activity for the teams supporting the integrations.",
    ],
    capabilities: [
      "Client management",
      "User management across admin, sales and client roles",
      "API management and credentials",
      "Access management per endpoint",
      "SIM inventory",
      "Sandbox testing",
      "Reporting and integration onboarding",
    ],
    architecture: {
      caption: "Roles and access",
      rows: [
        [
          { id: "admin", label: "Admin", kind: "entry" },
          { id: "sales", label: "Sales", kind: "entry" },
          { id: "client", label: "Client", kind: "entry" },
        ],
        [{ id: "portal", label: "Management Portal", kind: "core" }],
        [{ id: "access", label: "Access & Credentials", kind: "core" }],
        [
          { id: "sandbox", label: "Sandbox", kind: "core" },
          { id: "inventory", label: "SIM Inventory", kind: "data" },
        ],
        [{ id: "api", label: "Activation API", kind: "external" }],
      ],
    },
    related: ["telecom-activation-api", "sim-inventory-allocation"],
  },
  {
    slug: "sim-inventory-allocation",
    name: "SIM Inventory & Allocation",
    category: "Telecom",
    collection: "telecom",
    domains: ["TELECOM", "ENTERPRISE"],
    tier: "additional",
    summary:
      "Operational workflows for allocating and moving SIM inventory across digital platforms, test environments and operational teams.",
    technologies: [".NET", "C#", "SQL", "Integration"],
    overview:
      "Operational workflows supporting allocation and movement of SIM inventory across digital platforms, testing environments and operational teams — keeping track of which stock belongs where.",
    problem:
      "SIM inventory is finite, physical, and claimed by several parties at once — digital channels, warehouses, test environments and UAT all draw from the same pool. Without deliberate allocation, stock intended for one purpose quietly gets consumed by another.",
    approach: [
      "Modelled inventory as pools with an owner, rather than one undifferentiated stock figure.",
      "Tracked allocation across channels, warehouses and environments so movements are recorded rather than assumed.",
      "Separated test and UAT inventory from production stock, so testing cannot consume live inventory.",
      "Supported the operational teams moving stock between pools as demand shifts.",
    ],
    capabilities: [
      "SIM pools",
      "ICCID inventory tracking",
      "Channel allocation",
      "Warehouse allocation",
      "Test inventory",
      "UAT inventory",
    ],
    architecture: {
      caption: "Inventory allocation",
      rows: [
        [{ id: "pool", label: "SIM Pool", kind: "entry" }],
        [{ id: "alloc", label: "Allocation", kind: "core" }],
        [
          { id: "channel", label: "Digital Channels", kind: "core" },
          { id: "warehouse", label: "Warehouse", kind: "core" },
          { id: "test", label: "Test / UAT", kind: "core" },
        ],
        [{ id: "records", label: "Inventory Records", kind: "data" }],
      ],
    },
    related: ["activation-management-portal"],
  },
  {
    slug: "esim-integration",
    name: "eSIM Integration",
    category: "Telecom",
    collection: "telecom",
    domains: ["TELECOM", "INTEGRATION"],
    tier: "additional",
    summary:
      "Provisioning, inventory, certificate validation and activation workflows for eSIM.",
    technologies: [
      "eSIM",
      "REST APIs",
      ".NET",
      "Authentication",
      "Integration",
    ],
    overview:
      "Integration and troubleshooting work involving eSIM provisioning, inventory, certificate validation and activation workflows — where a failure is rarely where it first appears.",
    problem:
      "eSIM replaces a physical object with a provisioning process, and that process has more places to fail. A profile that will not install can be an inventory problem, a provisioning problem, a certificate problem or an authentication problem, and the symptom looks similar in every case.",
    approach: [
      "Worked provisioning and inventory together, since an eSIM profile is only useful if both agree it exists.",
      "Treated certificate validation as a first-class failure mode rather than an infrastructure detail.",
      "Traced activation failures across the chain instead of stopping at the first error surfaced to the user.",
      "Handled authentication between the systems involved in provisioning.",
    ],
    capabilities: [
      "eSIM provisioning workflows",
      "ICCID and profile inventory",
      "Certificate validation",
      "Authentication between provisioning systems",
      "Activation workflow integration",
      "Integration troubleshooting",
    ],
    architecture: {
      caption: "eSIM provisioning chain",
      rows: [
        [{ id: "request", label: "Activation Request", kind: "entry" }],
        [{ id: "inventory", label: "Profile Inventory", kind: "data" }],
        [{ id: "provision", label: "Provisioning", kind: "core" }],
        [{ id: "cert", label: "Certificate Validation", kind: "core" }],
        [{ id: "device", label: "Device Profile", kind: "external" }],
      ],
    },
    related: ["telecom-activation-api", "sim-subscriber-management"],
  },
  {
    slug: "telecom-regulatory-requirements",
    name: "Telecom Regulatory Requirements",
    category: "Telecom · Enterprise",
    collection: "telecom",
    domains: ["TELECOM", "ENTERPRISE", "INTEGRATION"],
    tier: "additional",
    summary:
      "Translating supplied telecom regulatory and operational requirements into concrete application and integration changes.",
    technologies: [".NET", "C#", "REST APIs", "SQL", "Integration"],
    overview:
      "Translating provided telecom regulatory and operational requirements into application and integration changes — working from requirements as given, and turning them into specific changes across systems.",
    problem:
      "Requirements handed to engineering describe an outcome, not an implementation. Working out which systems are affected, how existing states map onto required ones, and what has to change in each place is the actual task — and getting the mapping wrong is expensive to discover later.",
    approach: [
      "Worked from the requirements as supplied, without interpreting them beyond what they state.",
      "Mapped existing SIM statuses and classifications onto what the requirements call for, including the cases that do not map cleanly.",
      "Identified the data the requirements depend on and where it would have to come from.",
      "Aligned API output so downstream consumers receive what is required of them.",
      "Extended logging to cover what needs to be recorded.",
      "Worked the resulting changes into the operational workflows that use them.",
    ],
    capabilities: [
      "SIM status mapping",
      "SIM classification",
      "Logging to requirement",
      "Data requirements analysis",
      "API output alignment",
      "Operational workflow changes",
    ],
    architecture: {
      caption: "Requirement to implementation",
      rows: [
        [{ id: "req", label: "Supplied Requirements", kind: "entry" }],
        [{ id: "mapping", label: "Status & Data Mapping", kind: "core" }],
        [
          { id: "api", label: "API Output", kind: "core" },
          { id: "logging", label: "Logging", kind: "core" },
        ],
        [{ id: "ops", label: "Operational Workflows", kind: "external" }],
      ],
    },
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const additionalProjects = projects.filter(
  (p) => p.tier === "additional",
);

export function projectsIn(collection: CollectionId) {
  return projects.filter((project) => project.collection === collection);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
