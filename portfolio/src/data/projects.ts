/**
 * Selected work, written as engineering case studies.
 *
 * Content integrity rules applied throughout this file:
 *  - No credentials, production URLs, internal hostnames or IP addresses.
 *  - No customer data, subscriber identifiers or national IDs.
 *  - No proprietary endpoint names or confidential API specifications.
 *  - No invented business metrics. Outcomes are described as capabilities.
 */

export type ArchNodeKind = "entry" | "core" | "external" | "data" | "infra";

export type ArchNode = {
  id: string;
  label: string;
  kind?: ArchNodeKind;
  note?: string;
};

export type Architecture = {
  caption: string;
  /** Each row is a horizontal band; bands are connected top to bottom. */
  rows: ArchNode[][];
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  problem: string;
  constraints: string[];
  approach: string[];
  technologies: string[];
  capabilities: string[];
  challenge: { title: string; body: string };
  solution: string;
  learned: string[];
  architecture: Architecture;
  featured: boolean;
  accentTerm: string;
};

export const projects: Project[] = [
  {
    slug: "telecom-activation-platform",
    name: "Telecom Activation & Integration Platform",
    category: "Enterprise Integration / Telecom",
    tagline:
      "Orchestrating customer activation across systems that were never designed to talk to each other.",
    summary:
      "Backend services and integration workflows supporting telecom customer activation processes across multiple external systems.",
    problem:
      "Activating a telecom customer is not one action — it is a sequence of steps owned by different systems. Identity has to be verified, a payment has to clear, a SIM or eSIM profile has to be provisioned, delivery has to be arranged, and a set of external platforms each has to acknowledge its part. Any one of those steps can fail, time out, or succeed slowly, and the customer is waiting on the other side of it.",
    constraints: [
      "External systems are owned by other teams and organisations; their contracts and availability are fixed inputs, not variables.",
      "Some downstream operations are effectively irreversible once accepted, so retries cannot be naive.",
      "Failures have to be explainable after the fact — support needs to know where a request stopped and why.",
      "Personal and payment-related data flows through the process and must be handled carefully at every hop.",
    ],
    approach: [
      "Modelled activation as an explicit sequence of steps with a recorded state per request, rather than a single long call that either works or does not.",
      "Built REST services in .NET that expose a stable internal contract while absorbing the differences between external API styles behind adapters.",
      "Separated authentication and token handling for each external integration so credential rotation in one system does not ripple into the others.",
      "Made every external call individually logged with a correlation identifier, so a single customer journey can be reconstructed end to end.",
      "Designed error handling around the distinction that matters operationally: retryable transport failures versus terminal business rejections.",
      "Deployed the services on Linux behind Nginx with TLS termination, keeping configuration environment-specific rather than baked into the build.",
    ],
    technologies: [
      ".NET",
      "C#",
      "REST API",
      "Linux",
      "Nginx",
      "SQL",
      "Integration",
    ],
    capabilities: [
      "Verification, payment and activation steps orchestrated as one traceable workflow",
      "Consistent internal API surface over inconsistent external ones",
      "Per-step logging that makes production investigation possible",
      "SIM and eSIM activation paths handled through the same orchestration model",
      "Delivery integration attached to the same request lifecycle",
    ],
    challenge: {
      title: "Partial success is the normal case",
      body: "The hard part of an activation flow is not the path where everything succeeds. It is the path where payment cleared, the activation call timed out, and the downstream system may or may not have processed it. Treating that as an error and stopping leaves the customer in a broken state; retrying blindly risks doing the same thing twice. The workflow had to be able to answer 'what is actually true right now' before deciding what to do next.",
    },
    solution:
      "Each step records its own outcome, and a request's state is derived from those recorded outcomes rather than from an in-memory assumption. Where a downstream system offers a way to confirm state, the workflow reconciles against it before retrying, so a repeat attempt is a checked decision rather than a duplicate action.",
    learned: [
      "Integration work is mostly about disagreement between systems, not about calling endpoints.",
      "Logging designed during development is cheaper than logging added during an incident.",
      "An internal contract that hides external inconsistency is worth the extra layer.",
    ],
    architecture: {
      caption: "Activation request path",
      rows: [
        [{ id: "customer", label: "Customer", kind: "entry" }],
        [{ id: "checkout", label: "Checkout", kind: "core" }],
        [{ id: "verification", label: "Verification", kind: "core" }],
        [{ id: "payment", label: "Payment", kind: "core" }],
        [{ id: "activation", label: "Activation API", kind: "core" }],
        [{ id: "telecom", label: "Telecom Systems", kind: "external" }],
      ],
    },
    featured: true,
    accentTerm: "orchestration",
  },
  {
    slug: "telecom-sim-management-platform",
    name: "Telecom SIM Management Platform",
    category: "Operational Tooling / Telecom",
    tagline:
      "Operational visibility over workflows that live in several systems at once.",
    summary:
      "A management platform for operational visibility and control over subscriber and SIM-related workflows.",
    problem:
      "Operational teams needed one place to see and act on subscriber and SIM state. Without it, answering a routine question meant checking several systems by hand, each with its own view of the truth and its own update rhythm.",
    constraints: [
      "The platform reads from and writes to systems it does not own.",
      "Different backends refresh at different intervals, so 'current' is not a single moment in time.",
      "Administrative actions are visible to customers, so the interface has to be explicit about what an action will do.",
    ],
    approach: [
      "Built an administrative interface over a service layer, so the UI never talks to an external system directly.",
      "Represented each displayed value with its source and freshness, rather than presenting everything as equally current.",
      "Grouped operational actions by intent, with confirmation on the ones that have downstream effects.",
      "Added SMS-related and status-synchronisation workflows through the same service layer used by the rest of the platform.",
      "Built reporting views on top of the same data model so numbers on a report match what an operator sees on screen.",
    ],
    technologies: [
      ".NET",
      "C#",
      "ASP.NET",
      "REST API",
      "SOAP",
      "SQL",
      "Integration",
    ],
    capabilities: [
      "Subscriber status lookup across integrated systems",
      "SIM management and operational actions from a single interface",
      "Status synchronisation between platforms",
      "SMS-related workflows",
      "Administrative tooling and reporting",
    ],
    challenge: {
      title: "Two systems, two versions of the truth",
      body: "Backend systems update on different schedules. A live query can return one state while a synchronised copy still holds the previous one, and both are technically correct at the moment they were read. Reported as a UI bug, this looks like the screen showing the wrong value. It is not: it is a data flow question. Fixing it in the interface would have hidden the disagreement instead of resolving it.",
    },
    solution:
      "The work started by mapping where each value originates, how often it is refreshed, and which system is authoritative for it. With that map, the platform can show the authoritative value, indicate when a synchronised value is lagging, and give operators a way to trigger a refresh rather than guess. The interface reflects the data flow instead of papering over it.",
    learned: [
      "A UI inconsistency is often a synchronisation question wearing a costume.",
      "Knowing which system is authoritative for a value is a design decision, not a detail.",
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
    featured: true,
    accentTerm: "reconciliation",
  },
  {
    slug: "enterprise-integration-gateway",
    name: "Enterprise Integration Gateway",
    category: "API Platform / Integration",
    tagline:
      "One controlled surface for external clients; internal systems stay internal.",
    summary:
      "A reusable API layer designed to expose controlled integrations to external clients while separating internal systems from consumer-facing APIs.",
    problem:
      "Every new external client meant another bespoke integration wired straight into an internal system. That approach couples the internal design to outside consumers, spreads credential handling across the estate, and makes it hard to answer basic questions like which client is allowed to call what.",
    constraints: [
      "Internal system shapes change for internal reasons and cannot be part of the public contract.",
      "Clients differ in maturity, so the gateway has to be strict without being hostile.",
      "Environments must be genuinely separated — a test client must never be able to reach production data.",
    ],
    approach: [
      "Put a single gateway in front of the integrations, so external consumers see one contract rather than several internal ones.",
      "Made client identity a first-class concept: each client is registered, issued its own credentials, and granted access per endpoint.",
      "Validated requests at the edge, so malformed input is rejected before it reaches any internal service.",
      "Abstracted each downstream integration behind a service interface, so the public contract survives internal change.",
      "Logged every request with its client, endpoint and outcome, giving both an audit trail and a debugging tool.",
      "Kept environment configuration external to the build so promotion between environments changes configuration, not code.",
    ],
    technologies: [
      ".NET",
      "C#",
      "REST API",
      "SOAP",
      "Authentication",
      "SQL",
      "Linux",
      "Nginx",
    ],
    capabilities: [
      "Client management and registration",
      "Per-client API credentials",
      "Endpoint-level access control",
      "Request validation at the edge",
      "Integration abstraction over internal and external systems",
      "Request logging and operational administration",
      "Environment separation",
    ],
    challenge: {
      title: "A public contract you have to keep",
      body: "Once an external client depends on an endpoint, its shape stops being yours to change casually. The gateway's value is exactly that constraint — but it only holds if the abstraction is real. Any internal detail that leaks into the public contract becomes something you have to keep supporting.",
    },
    solution:
      "Downstream systems are reached only through service interfaces that the gateway owns, and the response models are defined by the gateway rather than passed through. When an internal system changes, the change stops at that boundary.",
    learned: [
      "An abstraction is only worth its cost if nothing is allowed to bypass it.",
      "Access control is much easier to reason about when it is data, not code.",
      "Edge validation removes a surprising share of downstream failure modes.",
    ],
    architecture: {
      caption: "Gateway request path",
      rows: [
        [{ id: "client", label: "Client", kind: "entry" }],
        [{ id: "gateway", label: "API Gateway", kind: "core" }],
        [{ id: "auth", label: "Authentication", kind: "core" }],
        [{ id: "service", label: "Service Layer", kind: "core" }],
        [
          { id: "internal", label: "Internal Systems", kind: "data" },
          { id: "external", label: "External Systems", kind: "external" },
        ],
      ],
    },
    featured: true,
    accentTerm: "boundary",
  },
  {
    slug: "billing-data-investigation",
    name: "Billing & Data Investigation",
    category: "Data Engineering / Troubleshooting",
    tagline:
      "Finding out what the data actually says before deciding what went wrong.",
    summary:
      "Investigating large enterprise billing datasets to identify discrepancies, historical invoices, synchronisation problems, and operational anomalies.",
    problem:
      "Billing questions rarely arrive as well-formed bug reports. They arrive as a discrepancy someone noticed — a figure that does not match, a record that appears in one system and not another, a historical invoice that needs explaining. Answering them means working through large datasets across several systems without disturbing the systems that are still running.",
    constraints: [
      "The datasets are large and live; queries have to be written with their cost in mind.",
      "Records span years, so schema and process changes are part of the history.",
      "Findings are used to make operational decisions, so a plausible answer is not good enough — it has to be verifiable.",
    ],
    approach: [
      "Started from a precise statement of the discrepancy, then worked backwards to the records that could produce it.",
      "Wrote queries against Oracle SQL with attention to selectivity, join order and index use, so investigation did not become the next operational problem.",
      "Reconciled the same entity across systems to establish which side was actually wrong rather than assuming.",
      "Validated findings against a second, independent path through the data before reporting them.",
      "Documented each investigation as a repeatable query set, so recurring questions stop being research.",
    ],
    technologies: [
      "Oracle SQL",
      "SQL Server",
      "Data Warehousing",
      "Data Analysis",
      "Query Optimization",
    ],
    capabilities: [
      "Large-dataset investigation across systems",
      "Historical invoice and billing record analysis",
      "Cross-system reconciliation",
      "Performance-aware querying against live data",
      "Data validation and anomaly identification",
    ],
    challenge: {
      title: "The query is not the hard part",
      body: "Writing SQL against a billing warehouse is straightforward. Knowing which of six near-identical date columns represents the moment that matters, and why two systems disagree about a record that looks identical in both, is the actual work. That knowledge does not come from the schema; it comes from tracing how the record was produced.",
    },
    solution:
      "Investigations follow the record's life rather than its final row: where it was created, what transformed it, when each system saw it, and which process is authoritative for each field. Reconciliation then compares like with like, and the conclusion can be defended.",
    learned: [
      "Performance-aware querying is a courtesy to everyone else using the database.",
      "A finding you cannot reproduce twice is not yet a finding.",
      "Most 'data bugs' are process differences that nobody wrote down.",
    ],
    architecture: {
      caption: "Investigation path",
      rows: [
        [{ id: "report", label: "Reported Discrepancy", kind: "entry" }],
        [{ id: "scope", label: "Scope & Hypothesis", kind: "core" }],
        [
          { id: "billing", label: "Billing Records", kind: "data" },
          { id: "warehouse", label: "Data Warehouse", kind: "data" },
        ],
        [
          {
            id: "reconcile",
            label: "Cross-System Reconciliation",
            kind: "core",
          },
        ],
        [{ id: "finding", label: "Verified Finding", kind: "core" }],
      ],
    },
    featured: true,
    accentTerm: "reconciliation",
  },
  {
    slug: "linux-dotnet-deployment",
    name: "Production-Style .NET Deployment",
    category: "Infrastructure / Operations",
    tagline:
      "The application is only half the delivery. The other half is where it runs.",
    summary:
      "Deploying and operating .NET backend services on Linux infrastructure.",
    problem:
      "A service that only runs on a developer machine is not finished. Getting a .NET application onto Linux and keeping it running means dealing with process supervision, reverse proxying, certificates, configuration, permissions and logs — none of which the application code knows about.",
    constraints: [
      "Configuration and secrets must live outside the build artefact.",
      "The service has to come back on its own after a restart or a crash.",
      "Traffic must be terminated with TLS and never served unencrypted.",
    ],
    approach: [
      "Publish the application as a self-contained deployment artefact, keeping build output separate from environment configuration.",
      "Run the service under systemd so it starts on boot, restarts on failure, and logs to the journal like any other system service.",
      "Put Nginx in front as a reverse proxy, terminating TLS and forwarding to the service on a local port that is not exposed externally.",
      "Keep the service bound to localhost so the proxy is the only public entry point.",
      "Manage certificates and renewal as part of the deployment rather than as a manual task.",
      "Use the journal and proxy access logs together when investigating, since neither tells the whole story alone.",
    ],
    technologies: [
      "Ubuntu",
      ".NET",
      "systemd",
      "Nginx",
      "TLS",
      "Linux",
      "Networking",
    ],
    capabilities: [
      "Repeatable build → publish → deploy → configure → secure → monitor lifecycle",
      "Service supervision and automatic restart",
      "TLS termination and HTTPS-only traffic",
      "Environment-specific configuration outside the artefact",
      "Log access for production investigation",
    ],
    challenge: {
      title: "Everything works until permissions disagree",
      body: "Most deployment failures on Linux are not code failures. They are a service account that cannot read a file, a port that is already in use, a certificate path that resolves differently under systemd than under a login shell, or a proxy header the application was not expecting. Debugging them requires reading the system, not the application.",
    },
    solution:
      "Treating deployment as an engineering concern rather than a final step: explicit service definitions, explicit file ownership, explicit proxy configuration, and a habit of checking the journal first. Each deployment step is written down so the next environment is a repeat, not a rediscovery.",
    learned: [
      "Operational knowledge of Linux makes backend design decisions better.",
      "'It works locally' and 'it runs as a service' are different achievements.",
      "The reverse proxy is part of the application's behaviour, so it belongs in the design.",
    ],
    architecture: {
      caption: "Runtime topology",
      rows: [
        [{ id: "internet", label: "Internet", kind: "entry" }],
        [{ id: "nginx", label: "Nginx · TLS", kind: "infra" }],
        [{ id: "service", label: ".NET Service (systemd)", kind: "core" }],
        [{ id: "app", label: "Application", kind: "core" }],
        [
          { id: "db", label: "Database", kind: "data" },
          { id: "apis", label: "External APIs", kind: "external" },
        ],
      ],
    },
    featured: true,
    accentTerm: "lifecycle",
  },
];

export const deploymentLifecycle = [
  "BUILD",
  "PUBLISH",
  "DEPLOY",
  "CONFIGURE",
  "SECURE",
  "MONITOR",
] as const;

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
