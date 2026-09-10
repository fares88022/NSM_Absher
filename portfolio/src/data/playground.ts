/**
 * Engineering Playground — things built out of curiosity rather than requirement.
 * Framed honestly as exploration, not as claimed professional expertise.
 */

export type PlaygroundProject = {
  id: string;
  name: string;
  kind: "hardware" | "software";
  /** Filter facets, shared with the professional projects. */
  domains: ("ROBOTICS" | "AI")[];
  status: string;
  description: string;
  technologies: string[];
  notes: string[];
};

export const playground: PlaygroundProject[] = [
  {
    id: "hexapod",
    name: "Six-Legged Robot",
    kind: "hardware",
    domains: ["ROBOTICS"],
    status: "Ongoing experiment",
    description:
      "Experimenting with robotics, servo control, inverse kinematics, camera systems, networking, and Raspberry Pi.",
    technologies: [
      "Raspberry Pi",
      "Python",
      "Servo Control",
      "Linux",
      "Networking",
      "Computer Vision",
    ],
    notes: [
      "Eighteen servos means eighteen chances for a small calibration error to become a visible one.",
      "Turning a target position into joint angles is the point where the maths stops being theoretical.",
      "Running it over the network turns a robot into a distributed system with a latency budget.",
    ],
  },
  {
    id: "ai-lab",
    name: "AI & Automation Lab",
    kind: "software",
    domains: ["AI"],
    status: "Active exploration",
    description:
      "Exploring how modern AI models and automation tools can accelerate development, research, system analysis, and engineering workflows.",
    technologies: [
      "LLMs",
      "Local AI",
      "AI-assisted development",
      "Automation",
      "Agents",
      "Developer tooling",
    ],
    notes: [
      "Most of the value so far has been in narrowing search space, not in generating finished code.",
      "Running models locally makes the hardware and memory trade-offs concrete instead of abstract.",
      "An agent is only as useful as the tools and boundaries you give it.",
    ],
  },
  {
    id: "local-ai",
    name: "Local AI Experimentation",
    kind: "software",
    domains: ["AI"],
    status: "Ongoing experiment",
    description:
      "Running capable models on my own hardware to understand what the trade-offs actually are, rather than reading about them.",
    technologies: ["Local AI", "LLMs", "Python", "Linux", "Hardware"],
    notes: [
      "Memory is the constraint that decides everything else about which model you can run.",
      "Quantisation is a quality decision disguised as a storage decision.",
      "Owning the whole stack makes the cost of each layer obvious in a way an API call never does.",
    ],
  },
];

/** Legs of the hexapod illustration, with what each hover reveals. */
export const hexapodLegs = [
  {
    id: "l1",
    label: "Servo Control",
    detail: "PWM signals driving three joints per leg.",
  },
  {
    id: "l2",
    label: "Coordinate Calculation",
    detail: "Target foot position in body-relative space.",
  },
  {
    id: "l3",
    label: "Calibration",
    detail: "Per-servo offsets so neutral really is neutral.",
  },
  {
    id: "l4",
    label: "Gait Timing",
    detail: "Which legs move together, and when.",
  },
  {
    id: "l5",
    label: "Load & Balance",
    detail: "Keeping the support polygon under the body.",
  },
  {
    id: "l6",
    label: "Telemetry",
    detail: "Reading back state over the network.",
  },
] as const;

export const kinematicsChain = [
  { id: "target", label: "(x, y, z)", note: "Desired foot position" },
  { id: "ik", label: "Inverse Kinematics", note: "Solve for the joint chain" },
  { id: "angles", label: "Joint Angles", note: "Coxa · femur · tibia" },
  { id: "servo", label: "Servo Movement", note: "PWM out, leg moves" },
] as const;
