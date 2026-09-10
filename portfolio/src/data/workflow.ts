/**
 * A CONCEPTUAL workflow used to illustrate how an automated business process
 * is shaped. It is deliberately generic and does not represent any real
 * company process, approval chain or internal procedure.
 */

export type WorkflowNodeType = "event" | "task" | "user" | "service" | "end";

export type WorkflowBranch = {
  id: string;
  label: string;
  detail: string;
  /** Where the branch goes: out of the process, or back to an earlier step. */
  direction: "exit" | "return";
};

export type WorkflowStep = {
  id: string;
  label: string;
  type: WorkflowNodeType;
  detail: string;
  branches?: WorkflowBranch[];
};

export const workflowLegend: { type: WorkflowNodeType; label: string }[] = [
  { type: "event", label: "Start event" },
  { type: "task", label: "Automatic step" },
  { type: "user", label: "Human decision" },
  { type: "service", label: "System action" },
  { type: "end", label: "End event" },
];

export const workflowSteps: WorkflowStep[] = [
  {
    id: "request",
    label: "Request",
    type: "event",
    detail:
      "A request enters the process — submitted through a form, or raised by another system.",
  },
  {
    id: "validation",
    label: "Validation",
    type: "task",
    detail:
      "Input and business rules are checked before anyone is asked to spend time on it.",
  },
  {
    id: "manager-approval",
    label: "Manager Approval",
    type: "user",
    detail:
      "A human decision, routed by role rather than by name, so the process survives people changing jobs.",
    branches: [
      {
        id: "rejected",
        label: "Rejected",
        detail:
          "A decision, not an error. The request ends here with the outcome recorded.",
        direction: "exit",
      },
      {
        id: "returned",
        label: "Returned for update",
        detail:
          "Sent back to the requester with what needs changing, then re-enters the process.",
        direction: "return",
      },
    ],
  },
  {
    id: "department-review",
    label: "Department Review",
    type: "user",
    detail:
      "A second review where the process requires one, often in a different department to the approver.",
    branches: [
      {
        id: "escalated",
        label: "Escalated",
        detail:
          "Where a step stalls or exceeds its expected time, the process escalates rather than waiting silently.",
        direction: "exit",
      },
    ],
  },
  {
    id: "system-action",
    label: "Automated System Action",
    type: "service",
    detail:
      "The step no person needs to perform — a record created, a system updated, an integration called.",
  },
  {
    id: "notification",
    label: "Notification",
    type: "task",
    detail:
      "The people involved are told the outcome, so nobody has to chase the process for its status.",
  },
  {
    id: "completed",
    label: "Completed",
    type: "end",
    detail:
      "The process closes with its full history intact: who decided what, when, and what the system did.",
  },
];
