export interface Principle {
  id: number;
  title: string;
  summary: string;
  description: string;
}

export const principles: Principle[] = [
  {
    "id": 1,
    "title": "Declare Agent Identity",
    "summary": "Name the owner and the limits of authority",
    "description": "Give every agent a stable identity, a purpose and an accountable owner. Spell out which decisions it can make alone, which need approval and which it must decline."
  },
  {
    "id": 2,
    "title": "Version the Agent",
    "summary": "Reconstruct what ran and how it was scored",
    "description": "Record the model, prompts, policies, tool contracts and memory schema for each release. Version evaluation cases, graders and rubrics separately so a scoring change cannot masquerade as an improvement."
  },
  {
    "id": 3,
    "title": "Make Behavior Configurable",
    "summary": "Make changes easy to isolate",
    "description": "Expose the settings that shape behavior, including model choice, retrieval depth, tool availability and spending limits. Give each setting a safe default and keep mandatory restrictions outside the agent’s control."
  },
  {
    "id": 4,
    "title": "Layer Intelligence Over Deterministic Systems",
    "summary": "Use judgment where the rules run out",
    "description": "Start with the parts you can specify exactly. Use code to enforce permissions, calculate values and apply state changes. Give the model room to interpret intent, resolve ambiguity and propose the next action. As the model improves, revisit which decisions the harness needs to make for it."
  },
  {
    "id": 5,
    "title": "Engineer Context and Memory",
    "summary": "Decide what to remember and when to forget",
    "description": "Keep authoritative state outside the model. Distinguish temporary observations from durable knowledge. Record where a memory came from, who may use it and what evidence should cause it to expire or change."
  },
  {
    "id": 6,
    "title": "Verify Outcomes Independently",
    "summary": "Define what would prove the task is done",
    "description": "An agent’s claim of success is a hypothesis. Define the acceptance criteria before the run and verify them against evidence the agent cannot rewrite. Use executable tests, direct observations or formal proofs for precisely specified properties."
  },
  {
    "id": 7,
    "title": "Enforce Containment Boundaries",
    "summary": "Limit the damage a mistake can cause",
    "description": "Enforce access controls where actions happen. Restrict credentials, file access and network destinations to what the task requires. A tool should refuse an unauthorized operation even when the model asks for it confidently."
  },
  {
    "id": 8,
    "title": "Optimize With Budgets",
    "summary": "Measure the cost of a verified result",
    "description": "Set limits for time, tokens, retries and tool calls across the entire task, including delegated work. Compare cost per verified success so cheap failures cannot make a release look efficient."
  },
  {
    "id": 9,
    "title": "Make Decisions Traceable",
    "summary": "Connect actions to evidence",
    "description": "Record which inputs, permissions and observations led to consequential actions. Capture tool results, state changes and verification evidence. Redact sensitive fields and keep private reasoning out of the record."
  },
  {
    "id": 10,
    "title": "Package Tools as Components",
    "summary": "Make side effects predictable",
    "description": "Give each tool a typed interface and document what it changes. Specify timeouts, failure modes and whether retrying is safe. When a request times out after a write, the agent needs a way to discover what actually happened."
  },
  {
    "id": 11,
    "title": "Enable Human Override",
    "summary": "Let people pause, inspect and resume",
    "description": "Give operators a way to halt work, review pending actions and change direction. A handoff should show what has already changed, what remains uncertain and which decisions need approval."
  },
  {
    "id": 12,
    "title": "Build Continuous Feedback Loops",
    "summary": "Turn failures into regression tests",
    "description": "Review real failures and human corrections. With appropriate permission, convert representative cases into sanitized evaluations. Track repeated trials, regressions and unexpected side effects across releases."
  }
];
