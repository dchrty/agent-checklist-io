# Agent Checklist

This is an agent-specific set of principles that builds on established software and operational best practices. It focuses on what makes agents durable, inspectable, and safe to evolve over time.

---

## 1. Declare Agent Identity

*Name the owner and the limits of authority*

Give every agent a stable identity, a purpose and an accountable owner. Spell out which decisions it can make alone, which need approval and which it must decline.

---

## 2. Version the Agent

*Reconstruct what ran and how it was scored*

Record the model, prompts, policies, tool contracts and memory schema for each release. Version evaluation cases, graders and rubrics separately so a scoring change cannot masquerade as an improvement.

---

## 3. Make Behavior Configurable

*Make changes easy to isolate*

Expose the settings that shape behavior, including model choice, retrieval depth, tool availability and spending limits. Give each setting a safe default and keep mandatory restrictions outside the agent’s control.

---

## 4. Layer Intelligence Over Deterministic Systems

*Use judgment where the rules run out*

Start with the parts you can specify exactly. Use code to enforce permissions, calculate values and apply state changes. Give the model room to interpret intent, resolve ambiguity and propose the next action. As the model improves, revisit which decisions the harness needs to make for it.

---

## 5. Engineer Context and Memory

*Decide what to remember and when to forget*

Keep authoritative state outside the model. Distinguish temporary observations from durable knowledge. Record where a memory came from, who may use it and what evidence should cause it to expire or change.

---

## 6. Verify Outcomes Independently

*Define what would prove the task is done*

An agent’s claim of success is a hypothesis. Define the acceptance criteria before the run and verify them against evidence the agent cannot rewrite. Use executable tests, direct observations or formal proofs for precisely specified properties.

---

## 7. Enforce Containment Boundaries

*Limit the damage a mistake can cause*

Enforce access controls where actions happen. Restrict credentials, file access and network destinations to what the task requires. A tool should refuse an unauthorized operation even when the model asks for it confidently.

---

## 8. Optimize With Budgets

*Measure the cost of a verified result*

Set limits for time, tokens, retries and tool calls across the entire task, including delegated work. Compare cost per verified success so cheap failures cannot make a release look efficient.

---

## 9. Make Decisions Traceable

*Connect actions to evidence*

Record which inputs, permissions and observations led to consequential actions. Capture tool results, state changes and verification evidence. Redact sensitive fields and keep private reasoning out of the record.

---

## 10. Package Tools as Components

*Make side effects predictable*

Give each tool a typed interface and document what it changes. Specify timeouts, failure modes and whether retrying is safe. When a request times out after a write, the agent needs a way to discover what actually happened.

---

## 11. Enable Human Override

*Let people pause, inspect and resume*

Give operators a way to halt work, review pending actions and change direction. A handoff should show what has already changed, what remains uncertain and which decisions need approval.

---

## 12. Build Continuous Feedback Loops

*Turn failures into regression tests*

Review real failures and human corrections. With appropriate permission, convert representative cases into sanitized evaluations. Track repeated trials, regressions and unexpected side effects across releases.
