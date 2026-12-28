---
name: log-trace-standard
description: Design, implement or troubleshoot structured logs, tracing, redaction, sampling and correlation.
---

# Log and Trace Standard

## Input and output contract

Trace affected rules, exceptions and gaps by source ID/version and status. Read only applicable guidance.

- **Required inputs:** Diagnostic/audit/operational questions, affected operations and telemetry/privacy requirements.
- **Conditional inputs:** Existing events/spans/correlation/sinks and runtime evidence for diagnosis; code/target scope for changes.
- **Optional context:** Incident examples and dashboard preferences.
- **Outputs:** Event/span/correlation/handling rules, diagnostic changes or findings and verification.
- **Destination and consumer:** Caller’s assigned or default output.
- **Completion:** Complete seven outcomes; telemetry must support the diagnostic claim without exposing restricted data.

When used by `diagnostics-agent`, honor its explicit skill allowlist. Cross-skill routing outside that list becomes a request for evidence or a handoff through the backend coordinator, not permission to load another skill or its references. Standalone use retains the applicable routing below.

Identify the diagnostic, operational, or audit question. Logs record meaningful events at the owning boundary. Traces explain causal paths and latency across operations. Select logging, tracing, or their shared context based on the task. Follow the project's approved telemetry contract and existing libraries. For metrics-only work, use the applicable operability skill.

## Mandatory workflow

**Complete steps 1 through 7 in order for every logging or tracing task.** Record mode, scope and each outcome. Verify reuse against current requirements, design, dependencies and evidence. Justify `Not applicable`. Mark missing inputs or decisions `Blocked` and stop dependent work.

1. Identify the diagnostic, audit, or operational question. Select logging, tracing, or both based on the requirement.
2. Confirm the applicable service boundaries, telemetry contract, runtime, libraries, collectors, and current evidence. Select the references that address the affected signal and requirement.
3. Define or confirm the logging contract when logging is in scope. Establish event ownership, schema, severity, privacy, and sink or retention policy as applicable.
4. Define or confirm the tracing contract when tracing is in scope. Establish span ownership, naming, lifecycle, status, attributes, sampling, and cost controls as applicable.
5. Define or confirm any context propagation, trust boundaries, and log-to-trace correlation the task requires. Check the impact on consumers of the existing telemetry.
6. Define or implement the applicable configuration and instrumentation. For reviews or investigations, assess the implementation and isolate the cause or gap.
7. Verify the behaviors affected by the task. Run the relevant checks for implementation, specify them for design, and assess available evidence for review.

## Logging

- Define stable event names, levels, outcomes, structured attributes, and the layer that owns each event. Log failures once at the owning boundary, preserving the original cause through safe structured exception handling.
- Keep variable data in bounded fields. Use stable service and operation identifiers, and a low-cardinality feature field when useful. Preserve the `【Service/Operation】` message prefix where the project uses or requires it. Keep the structured fields available for filtering and correlation.
- Separate operational and audit sinks when access, integrity, retention, or failure requirements differ. Prefer platform collection for containers and managed runtimes. Configure levels, sinks, sampling, rotation, and retention for the deployment.
- Sanitize untrusted fields and exclude secrets and unapproved sensitive data. Keep logging failure from disrupting business operations unless the approved audit contract requires fail-closed behavior.

## Tracing

- Prefer maintained automatic instrumentation and approved semantic conventions. Add custom spans for meaningful operations that existing instrumentation does not expose.
- Define stable, low-cardinality span names, kinds, attributes, status, and ownership. End each span exactly once, including cancellation, timeouts, and failures. Follow the operation's contract for error and success status.
- Preserve parent/child causality. Use links for fan-in, batches, scheduled work, or other relationships with multiple causal inputs.
- Propagate standard context across HTTP/RPC, messages, jobs, and async boundaries. Validate context at trust boundaries and keep it separate from authorization and business state.
- Define sampling and retention with investigation needs, privacy, cardinality, and cost in mind. Exclude secrets, raw payloads, and unapproved sensitive data from spans and baggage.

## Correlation and verification

Attach active trace and span IDs to structured logs through the instrumentation. Keep request, correlation, business, and message IDs distinct. Logs must still work without an active span. Prefer correlated named log events for new OpenTelemetry instrumentation where supported, and preserve existing span-event contracts when compatibility requires them.

In System Design, define the applicable event and span ownership, schemas, propagation, volume, privacy, routing, and investigation requirements. During implementation, inspect the runtime, library, collector, and existing configuration. Verify the behaviors affected by the task, such as event emission and redaction, sink behavior, context propagation, span lifecycle and status, sampling, or telemetry failure. Report concrete contracts, findings, and observed verification evidence.

## Readiness and output

Claim completion only after every workflow step has a recorded outcome. A blocked applicable step prevents a readiness claim. Report planned checks as pending verification until they run.

Include a brief numbered record of steps 1 through 7 with the outcome and evidence or next action for each step. Explain any `Not applicable` or `Blocked` outcomes.

## Choose references for the task

Start with the best matching reference. Add another only for a distinct requirement or finding. Use the runtime selector only when the implementation, transport, or deployed configuration affects the answer.

| Decision | Read relevant sections |
|---|---|
| Event fields | [Event schema](references/event-schema.md) |
| Noise and levels | [Severity and noise](references/severity-and-noise.md) |
| Files and rotation | [Sink routing and files](references/sink-routing-and-files.md) |
| Sensitive data | [Security and privacy](references/security-and-privacy.md) |
| Span boundaries | [Span design](references/span-design.md) |
| Broken propagation | [Context and correlation](references/context-and-correlation.md) |
| Cost | [Sampling and cost](references/sampling-and-cost.md) |
| Runtime or sink details | [Runtime implementation selector](references/runtime-implementation.md) |
| Formal review by affected signal | [Logging review](references/logging-review-checklist.md), [tracing review](references/tracing-review-checklist.md) |
