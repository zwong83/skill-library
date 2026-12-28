---
name: backend-resilience-standard
description: Design and review bounded retries, timeouts, overload controls, degradation and recovery.
---

# Backend Resilience Standard

## Input and output contract

Trace affected rules, exceptions and gaps by source ID/version and status. Read only applicable guidance.

- **Required inputs:** Affected journeys/dependencies, failure domains and required service/recovery behavior.
- **Conditional inputs:** Budgets, consistency/topology and failure evidence for affected decisions; target authorization for actual changes/runs.
- **Optional context:** Prior incidents and alternative controls.
- **Outputs:** Failure model, time/resource budgets, control ownership, recovery behavior and evidence/plans.
- **Destination and consumer:** Caller’s assigned or default output.
- **Completion:** Apply ten-step readiness; unresolved material budgets or failure semantics block affected readiness.

When used by `middleware-engineering-agent`, honor its explicit skill allowlist. Cross-skill routing outside that list becomes a request for evidence or a handoff through the backend coordinator, not permission to load another skill or its references. Standalone use retains the applicable routing below.

Use this skill when a system depends on remote services, databases, brokers, caches, shared resources, or capacity-sensitive work, or when failure, overload, degradation, and recovery behavior must be explicit.

## Core Rules

1. Start with criticality, SLOs, dependency map, failure modes, blast radius, consistency needs, and recovery objectives. Do not add resilience patterns by checklist.
2. Bound every remote or blocking operation with a time budget. Propagate deadlines and cancellation where supported.
3. Retry only failures that are transient and operations that are safe to repeat or protected by idempotency. Bound attempts, elapsed time, backoff, jitter, and retry budget.
4. Assign one retry owner across layers. Prevent nested retries and retry storms.
5. Use circuit breakers only when stopping calls creates useful recovery time and a safe open-state behavior exists.
6. Isolate critical resources with bulkheads, bounded concurrency, bounded queues, and separate capacity where failure domains justify it.
7. Apply backpressure, admission control, rate limits, and load shedding before overload exhausts shared resources.
8. Choose fail-open or fail-closed behavior from safety, security, correctness, and business requirements; never from convenience.
9. A fallback must be safer than failure. Do not serve stale authorization, inventory, payment, or other critical truth without explicit acceptance.
10. Health probes must support orchestration decisions without turning every transient dependency issue into a restart cascade.
11. Design recovery, reconciliation, replay, and manual intervention as first-class flows.
12. Instrument every control so operators can distinguish normal protection from hidden failure.

## Mandatory Workflow

**Complete steps 1 through 10 in order for every resilience design, implementation, or review.** Record mode, scope and each outcome. Verify reuse against current requirements, design, dependencies and evidence. Justify `Not applicable`. Mark missing inputs or decisions `Blocked` and stop dependent work.

1. Identify the affected scope and task mode. Map critical user journeys, components, dependencies, shared resources, and failure domains.
2. Define SLOs, latency budgets, availability targets, consistency requirements, RPO, RTO, and acceptable degraded modes.
3. Identify the failure modes that matter to the scope, including slow or failed dependencies, partial or unknown outcomes, overload, stale or inconsistent data, infrastructure loss, and operator error. For each material failure, identify the affected requirement and shortlist controls using [control selection and reference routing](#control-selection-and-reference-routing).
4. Allocate deadlines and cancellation behavior across the call chain.
5. Decide whether retries are safe and useful for each affected operation. Where selected, define eligibility, ownership, backoff, jitter, maximum attempts, elapsed budget, and idempotency.
6. Select the circuit, isolation, and overload controls that fit the failure and resource constraints. Define applicable thresholds, limits, placement, and rejection behavior.
7. Select safe failure, degradation, and recovery behavior. Define fallback, reconciliation, failover, and failback where the requirements justify them.
8. Define applicable health, readiness, liveness, metrics, logs, traces, alerts, runbooks, and control-plane safety.
9. Specify scenarios and acceptance criteria for the selected controls, covering normal behavior and the relevant failure and recovery paths. For implementation, run the applicable authorized checks. For review, assess the available evidence. Report checks that have yet to run as pending.
10. Apply the readiness gate. Record the decision, evidence, unresolved gaps, and the owner and next action for each blocker.

## Readiness Gate

Claim implementation readiness only after all ten steps have recorded outcomes and the applicable criteria below are satisfied. A blocked step prevents readiness for the affected work.

- critical journeys, dependencies, shared resources, failure domains, and SLOs are known;
- deadline and cancellation budgets are allocated end to end;
- retry eligibility is explicit, including ownership, idempotency, backoff, jitter, and budgets where retries are enabled;
- selected circuit, isolation, queue, overload, and rate controls have thresholds and safe behavior;
- degraded modes and fail-open or fail-closed decisions are approved where applicable;
- health probes, recovery, reconciliation, failover, and failback are defined;
- observability, alerts, runbooks, and verification scenarios exist;
- unresolved safety or correctness decisions block affected implementation.

## Control Selection and Reference Routing

Compare controls against deadline, correctness, safety, failure domain and recovery goals. Choose the simplest sufficient set. Check retry load, queue time and probe effects. Retain proven controls. Apply selected sections as verification criteria. Record failure, rationale, owner, triggers/limits, behavior and checks.

| Decision | Read relevant sections |
|---|---|
| Deadline overrun | [Deadlines and cancellation](references/dependency-failure-controls.md#deadlines-and-cancellation) |
| Safe transient retry within budget | [Retries](references/dependency-failure-controls.md#retries) |
| Sustained failure, safe rejection | [Circuit breakers](references/dependency-failure-controls.md#circuit-breakers) |
| Resource starvation | [Bulkheads and resource isolation](references/dependency-failure-controls.md#bulkheads-and-resource-isolation) |
| Bursts, queues or capacity | [Overload control](references/overload-health-and-recovery.md#overload-control) |
| Per-caller, tenant or operation limits | [Rate limiting](references/overload-health-and-recovery.md#rate-limiting) |
| Unknown outcome or public failure | [Failure translation](references/dependency-failure-controls.md#failure-translation) |
| Safe reduced service | [Degradation and fallback](references/overload-health-and-recovery.md#degradation-and-fallback) |
| Admission, startup or restart | [Health, readiness, and liveness](references/overload-health-and-recovery.md#health-readiness-and-liveness) |
| Partial outcome, loss or outage | [Recovery and reconciliation](references/overload-health-and-recovery.md#recovery-and-reconciliation) |

- Use [dependency policy](references/dependency-failure-controls.md#dependency-policy) when recording the combined policy for a dependency.
- Use [verification scenarios](references/overload-health-and-recovery.md#verification-scenarios) for the failure paths covered by step 9.
- Invoke `api-design-standard` for public deadline, cancellation, idempotency, throttling, and error semantics.
- Invoke `exception-error-standard` for typed failures, retry classification, translation, compensation, and terminal handling.
- Invoke `cache-standard` for cache consistency or fallback and `message-standard` for broker replay or delivery behavior when the respective dependency is in scope.
- Invoke `log-trace-standard` for concrete protection, degradation, and recovery telemetry.
- Invoke `software-security-standard` when fail-open behavior, abuse controls, identity, authorization, or sensitive data are involved.

## System Design and SDD Boundary

- In System Design, decide failure model, end-to-end budgets, retry ownership, isolation, overload policy, degraded modes, health semantics, and recovery strategy.
- In SDD, implement approved client settings, policies, concurrency controls, queues, probes, fallbacks, metrics, alerts, runbooks, and tests.
- If implementation reveals a material SLO, failure, safety, retry, isolation, overload, degradation, or recovery change, return it to System Design before coding proceeds.

## Standards Basis

Use official client, protocol, runtime, orchestrator, and dependency documentation. The bundled gRPC and Azure architecture references describe common principles; verify exact behavior for the selected stack.

## Expected Output

Return a numbered record of the ten workflow outcomes. For each affected failure, record the requirement, selected controls and rationale, operating limits, owner, and verification evidence or pending checks. For a full design, include the dependency and failure model, budgets, recovery and degraded behavior, observability, runbooks, and readiness verdict.
