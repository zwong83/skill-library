---
name: cache-standard
description: Select, implement or troubleshoot cache layers, placement, keys, invalidation and consistency.
---

# Cache Standard

## Input and output contract

Trace affected rules, exceptions and gaps by source ID/version and status. Read only applicable guidance.

- **Required inputs:** Mode, workload, source/target SLOs, sharing, staleness and failure/privacy constraints.
- **Conditional inputs:** Existing topology/configuration/evidence for review or diagnosis; affected client/datastore context and authorization for changes.
- **Optional context:** Candidate technologies and prior measurements.
- **Outputs:** Cache necessity/technology/pattern decision, key/TTL/consistency design or scoped changes/findings.
- **Destination and consumer:** Caller’s assigned or default output.
- **Completion:** Apply seven-step readiness; missing decision-critical evidence blocks dependent work.

When used by `middleware-engineering-agent`, honor its explicit skill allowlist. Cross-skill routing outside that list becomes a request for evidence or a handoff through the backend coordinator, not permission to load another skill or its references. Standalone use retains the applicable routing below.

Use this skill to treat caching as an explicit consistency and failure design. A cache is not automatically required because Redis or an in-memory store is available.

## Core rules

- Prove the cache's purpose with a latency, throughput, dependency-load, availability, or cost requirement. Prefer no cache when the source can meet the requirement directly.
- Name the authoritative source of truth and the tolerated staleness for every cached value.
- For application-managed read caching, prefer cache-aside when the app owns cache population and can tolerate bounded staleness. For browser and CDN response caching, define HTTP cache policy and validation behavior.
- Define key namespace, version, tenant scope, value schema, serialization, TTL, jitter, maximum size, invalidation owner, and behavior on cache failure.
- Treat cache misses, eviction, expiration, restart, and partial outage as normal conditions. Correctness must not depend on cache persistence unless the component is intentionally designed as an authoritative datastore.
- Prevent penetration, stampede, avalanche, and hot-key overload with bounded mechanisms suited to the workload; do not add distributed locks by reflex.
- Never cache secrets, authorization decisions, sensitive data, or negative results without explicit classification, scope, lifetime, and invalidation decisions.
- Cache keys and values must not cross tenant/user boundaries. Avoid embedding raw sensitive identifiers where a scoped opaque representation is sufficient.
- Observe hit/miss/stale/error rates, latency, evictions, memory pressure, key cardinality, refresh behavior, and source fallback load.

## Mandatory workflow

**Complete steps 1 through 7 in order for every cache task.** Record mode, scope and each outcome. Verify reuse against current requirements, design, dependencies and evidence. Justify `Not applicable`. Mark missing inputs or decisions `Blocked` and stop dependent work.

For troubleshooting, inspect cache and client versions, eviction policy, access distribution, value sizes, and fallback load as applicable. Use hit rate, evictions, payload size, and source latency to distinguish invalidation faults from capacity or expiry problems.

1. Define the workload, source SLO, target SLO, sharing scope, tolerated staleness, privacy boundary, and failure tolerance.
2. For each distinct workload, use [technology selection](references/patterns-and-placement.md#choose-the-cache-technology) to choose one primary cache technology or decide the source can serve it directly. Rule out options that cannot meet a hard requirement. Among viable choices, prefer the one that meets the target with the least operational and consistency cost. For work on an existing cache, start with the deployed technology and reconsider it only if the requirements call for it.
3. Select the [pattern](references/patterns-and-placement.md#choose-the-pattern) that meets the read, write, freshness, and failure requirements on the chosen technology. If a required pattern needs a capability the technology cannot provide, revisit the technology choice. Add another cache layer only when it solves a distinct requirement the primary cannot meet, with separate freshness, invalidation, and failure rules for each layer.
4. Specify key and value contracts, TTL/refresh, eviction assumptions, capacity, and tenant/security boundaries.
5. Design cache-miss, source failure, cache failure, stampede, hot-key, mass-expiry, and deployment behavior.
6. Define observability, operations, rollout, warmup, migration, and rollback.
7. Verify the applicable cases, such as cold or empty cache, stale entries, concurrent misses, partial failure, eviction, schema changes, and invalidation races. Run the relevant checks for an implementation. For a design, specify how each applicable case will be verified. For a review, assess the available evidence and identify gaps.

## Readiness gate

Require a named source of truth, measurable cache objective, tolerated staleness, read/write behavior, data classification, tenant scope, source capacity, and cache/source failure expectations. For SDD, require the approved cache decision plus deployed cache/client constraints. Do not declare a cache implementation ready while invalidation ownership, correctness on cache loss, or sensitive-data handling is unresolved.

Claim completion only after every workflow step has a recorded outcome. A blocked applicable step prevents a readiness claim. Report checks that have been planned but not run as pending verification.

## Choose references for the task

For undecided stacks, start with [technology selection](references/patterns-and-placement.md#choose-the-cache-technology). Verify viable candidates only. Locate the serving or stale layer first. For Redis incidents start with operations. For coordination identify the protected resource and failure contract.

| Decision | Read relevant sections |
|---|---|
| Local memory/expiry | [In-process caching](references/in-process.md) |
| HTTP freshness or stale assets | [Browser caching](references/browser.md) |
| Edge variants or purge | [CDN caching](references/cdn.md) |
| Redis behavior or latency/memory incident | [Redis mechanism selector](references/redis.md), [Redis operations](references/redis-operations.md) |
| Memcached | [Memcached](references/memcached.md) |

| Decision | Read relevant sections |
|---|---|
| Placement or pattern | [Patterns and placement](references/patterns-and-placement.md) |
| Keys, TTL, invalidation | [Keys, TTL, and consistency](references/keys-ttl-and-consistency.md) |
| Stale reads, races or failed invalidation | [Cache consistency](references/cache-consistency.md) |
| Hot keys, stampedes, protection or capacity | [Resilience, security, and operations](references/resilience-security-and-operations.md) |
| Lease, fencing, refill or deduplication | [coordination and idempotency](references/coordination-and-idempotency.md) |
| Formal review | [Review checklist](references/review-checklist.md) |

## SD and SDD boundary

System Design defines why caching exists, placement/topology, technology/version decision, source of truth, key namespace and schema pattern, value schema/version, TTL/jitter and refresh contract, consistency/staleness, invalidation ownership, failure/fallback, resilience, security, capacity, observability, operations, rollout, and per-feature read/write/invalidate sequences. SDD/OpenSpec implements the approved keys, values, adapters, configuration, algorithms, rollout tasks, telemetry, and tests without redefining the cache contract.

## Expected output

Include a brief numbered record of steps 1 through 7 with each outcome, evidence or next action, and reasons for any `Not applicable` or `Blocked` steps.

For a selection task, state the primary technology, the requirements that drove the choice, the selected pattern or HTTP policy, and what needs verification. If a second layer is justified, name the separate requirement it meets. For a full design, document applicable ownership, key/value/TTL or HTTP policy, invalidation, failure behavior, isolation, capacity, observability, rollout, and verification. For a focused task, report the affected decision or behavior and its evidence.
