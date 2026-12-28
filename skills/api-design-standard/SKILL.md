---
name: api-design-standard
description: Select protocols and define, implement or review API contracts, OpenAPI, compatibility and error semantics.
---

# API Design Standard

## Input and output contract

Trace affected rules, exceptions and gaps by source ID/version and status. Read only applicable guidance.

- **Required inputs:** Mode, consumers/use cases, ownership and interface requirements.
- **Conditional inputs:** Existing contract/compatibility policy for evolution; security, traffic and latency constraints when relevant.
- **Optional context:** Consumer examples and alternative proposals.
- **Outputs:** Versioned contract/design or findings, operation/schema/error/security decisions and validation evidence.
- **Destination and consumer:** Caller’s assigned or default output.
- **Completion:** Apply eight-step readiness; recommendations and planned checks are not approval or execution.

Use this skill when an API is introduced, changed, reviewed, or implemented. Produce a contract that callers and providers can evolve independently without guessing.

## System Design coordinator mode

For `system-design-agent`, use only this standard and its own references, including transitive routing. Request security, data, errors, resilience, logs, messaging and verification evidence through branches by operation/decision ID. Other modes retain normal routing.

Confirm approved journeys and domain ownership. Confirm accepted HTTP in step 2 unless requirements change. Keep non-HTTP schemas and obtain branch feasibility and compatibility evidence. Only the main coordinator authors and versions shared OpenAPI YAML/JSON. Check declared version, references, operation IDs, schemas including errors, parameters, field presence/nullability/constraints, security and examples with matching Swagger-compatible tools where available. Record actual checks and limits.

Reconcile every approved action, permission, input, result, effect and recovery path independently of syntax. Preserve server enforcement. Record business semantics, authorization outcomes, concurrency/idempotency, limits, compatibility and verification in Integration SD by schema/operation ID.

Require both affected reviews on one version. Return proposed changes with IDs, rationale and consumer/provider impact. Only the coordinator reconciles, records `Contract-Ready` and distributes version/hash. Reopen affected decisions, examples/mocks, verification and readiness on material changes.

## Core Rules

1. Select the API design from caller needs, interaction shape, latency, compatibility, and operational constraints. Step 2 governs the choice for each interaction.
2. Define every operation's purpose, caller, authorization subject/action/resource, input, output, side effects, consistency, and completion semantics.
3. For every field, specify type, format, constraints, required/optional status, nullable status, default behavior, omission semantics, repetition, and unknown-field behavior.
4. Follow protocol semantics. For HTTP, use methods, status codes, headers, caching, and conditional requests consistently. For gRPC, define service methods, protobuf compatibility, status mapping, deadlines, and cancellation.
5. Use stable, machine-readable errors; do not expose stack traces or internal implementation details. Obtain internal error-model decisions from branch evidence in coordinator mode, or use `exception-error-standard` in other modes.
6. Define duplicate handling, idempotency, concurrency behavior, deadlines, cancellation, safe retry conditions, rate limits, and partial-success behavior.
7. Prefer backward-compatible additive evolution. State versioning, support, deprecation, migration, and removal rules before the first breaking change.
8. Keep transport DTOs separate from domain and persistence models when their responsibilities or evolution differ.
9. Treat authentication, authorization, tenant isolation, input limits, sensitive-field handling, and audit requirements as contract properties.
10. Make pagination, filtering, sorting, batching, and query limits deterministic and bounded.

## Mandatory Workflow

**Complete steps 1 through 8 in order for every API design, implementation, or review task.** Record mode, scope and each outcome. Verify reuse against current requirements, design, dependencies and evidence. Justify `Not applicable`. Mark missing inputs or decisions `Blocked` and stop dependent work.

1. Confirm consumers, use cases, trust boundaries, data classification, expected traffic, latency goals, and compatibility commitments. Distinguish hard requirements from preferences.
2. **Select or confirm the best-fit API design for each interaction.** Use [API design selection](references/contracts-and-protocols.md#api-design-selection) to compare plausible interaction styles, protocols, and contract shapes against the requirements. Eliminate options that fail a hard requirement and select the simplest viable design that fits the remaining priorities. Record the deciding requirements and tradeoffs. Confirm an approved design against the current requirements and route material changes through System Design.
3. Define resources or operations and their state transitions, side effects, consistency, and ownership.
4. Specify request, response, event, and error schemas field by field.
5. Define authentication, authorization, validation, idempotency, concurrency, pagination, limits, deadlines, and cancellation.
6. Define compatibility, versioning, deprecation, and consumer migration behavior.
7. Define the applicable metrics, structured logs, and traces. Plan contract, compatibility, and negative tests with evidence criteria.
8. Apply the readiness gate and relevant review checks before starting affected implementation. Record evidence, gaps, and pending verification. For implementation and review tasks, also report the checks actually run and their results.

## Readiness Gate

Claim implementation readiness only after all eight steps have a recorded outcome and every applicable criterion below is satisfied. Assign unresolved decisions to an owner. A blocked step prevents readiness for the affected work.

- consumers and ownership are known;
- operations, schemas, validation, and side effects are unambiguous;
- authorization and tenant boundaries are explicit;
- errors, idempotency, concurrency, deadlines, and retry safety are defined;
- list operations are bounded and deterministic;
- compatibility, versioning, and deprecation are defined;
- rate and payload limits are specified;
- observability and contract verification are planned.

## Reference Routing

In coordinator mode, read only this skill's applicable references and request specialist evidence through the branches. The following cross-skill invocation routes apply only outside coordinator mode; this restriction also governs invocation wording in the references.

- Start step 2 with [API design selection](references/contracts-and-protocols.md#api-design-selection). Read and apply the rules listed for each selected candidate. Consult another candidate's rules during selection only when they resolve a decision. Read [operation contracts](references/contracts-and-protocols.md#operation-contract) or [shared security and data boundaries](references/contracts-and-protocols.md#shared-security-and-data-boundaries) for the contract question at hand.
- Read the relevant sections of [evolution and operations](references/evolution-and-operations.md) for compatibility, pagination, limits, observability, or deprecation. Apply the relevant [review checklist](references/evolution-and-operations.md#review-checklist) items in step 8.
- Invoke `software-security-standard` for identity, authorization, isolation, sensitive data, validation, secrets, cryptography, audit, abuse controls, and security evidence.
- Invoke `contract-testing-standard` for provider/consumer conformance and compatibility verification of the approved contract.
- Invoke `exception-error-standard` for the internal error model and public error translation.
- Invoke `backend-resilience-standard` for deadlines, retries, circuit breakers, overload control, degradation, and recovery.
- Invoke `log-trace-standard` when event and span contracts are needed.

## System Design and SDD Boundary

- In System Design, decide protocol, ownership, operation semantics, schemas, authorization boundaries, compatibility, idempotency, consistency, limits, and failure behavior.
- In SDD, implement the approved contract with concrete framework mappings, serializers, validators, handlers, middleware, client settings, and tests.
- If implementation reveals a material contract, ownership, protocol, security, compatibility, or consistency change, return the decision to System Design before coding proceeds.

## Standards Basis

Use the current official protocol specification and deployed framework documentation. HTTP semantics should align with RFC 9110; HTTP problem responses may use RFC 9457. gRPC APIs should align with official gRPC guidance and protobuf compatibility rules. Do not treat framework defaults as the contract.

## Expected Output

Return a brief numbered record of the eight steps with the outcome and evidence or next action for each. For a full design, include the selection rationale, operation catalogue, schemas, authorization matrix, validation and errors, idempotency and concurrency, pagination and limits, compatibility and deprecation, observability, and verification plan. For focused work, report the affected contract and cite existing decisions that still apply.
