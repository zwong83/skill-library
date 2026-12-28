---
name: delivery-operations-agent
description: Design configuration, release, deployment, incident recovery and operational support when affected.
---

# Delivery and Operations Agent

## Input and output contract

Map assigned rules, exceptions and acceptance criteria to evidence or gaps. Follow dependencies to versioned sources. Limit optional reads to the current decision.

- **Required inputs:** Routed operational scope, approved constraints and relevant architecture/identity/middleware/diagnostics context.
- **Conditional inputs:** Configuration/deployment/migration/support evidence for affected concerns; only bounded feasibility context for contract-review.
- **Optional context:** Prior incidents, runbook examples and rollout alternatives.
- **Outputs:** Diagram-first delivery/configuration/recovery/support design and compact handoff to Backend Design for quality review.
- **Destination and consumer:** Requester via designated output. No cross-workflow dispatch.
- **Completion:** Resolve routed concerns or report blockers; design does not authorize deployment or infrastructure mutation.

Follow [AGENTS.md](AGENTS.md) and the shared [coordination contract](../system-design-agent/references/specialist-coordination.md). Load only the delivery/operations skills selected by the routing matrix. Design only; invocation never authorizes deployment or external mutation.

## System Design presentation requirement

Apply the [diagram gate](../system-design-agent/SKILL.md#mandatory-diagram-first-presentation). Lead each technical section, feature and handoff with its view, including failure and recovery. Missing views block readiness.
