---
name: db-standard
description: Select stores and design, implement or troubleshoot schemas, DDL/DML, queries, transactions and migrations.
---

# Database Standard

## Input and output contract

Trace affected rules, exceptions and gaps by source ID/version and status. Read only applicable guidance.

- **Required inputs:** Source of truth, data owners/consumers, classification, invariants and lifecycle.
- **Conditional inputs:** Engine/schema/query/workload evidence for existing systems; relevant migration/recovery/transaction constraints and target authorization for execution.
- **Optional context:** Candidate datastores and benchmark history.
- **Outputs:** Models, applicable DDL/DML, access paths, transaction/migration/recovery decisions or scoped changes/findings.
- **Destination and consumer:** Caller’s assigned or default output.
- **Completion:** Apply ten-step readiness; generated migration assets do not imply migration execution authority.

When used by `architecture-agent`, honor its explicit skill allowlist. Cross-skill routing outside that list becomes a request for evidence or a handoff through the backend coordinator, not permission to load another skill or its references. Standalone use retains the applicable routing below.

Use this skill when a change introduces or modifies durable state, a datastore, schema, query, index, transaction, migration, backfill, retention policy, or recovery behavior.

## Core Rules

1. Begin with data ownership, invariants, access patterns, volume, growth, latency, consistency, availability, retention, and recovery objectives.
2. Select a datastore from workload and operational requirements. Do not introduce polyglot persistence without a clear benefit and ownership plan.
3. Define the logical model independently from framework entities. Make identity, units, nullability, defaults, lifecycle, tenant scope, and audit fields explicit.
4. Enforce critical invariants with appropriate database constraints as well as application validation. Do not rely on comments or UI validation for data integrity.
5. Design access paths from real queries. Add indexes deliberately and verify plans; every index consumes storage and write capacity.
6. Keep transactions as small as correctness permits. State isolation needs, tolerated anomalies, locking strategy, deadlock handling, and concurrent-write behavior.
7. Use optimistic or pessimistic concurrency only with a documented conflict model and caller behavior.
8. Make queries bounded. Prevent full scans, unbounded lists, accidental fan-out, and N+1 access on critical paths.
9. Treat migrations as production changes. Use compatible staged evolution, resumable backfills, validation, observability, and a realistic recovery plan.
10. Treat backups as unproven until restore has been tested against stated recovery objectives.
11. Use parameterized queries and least-privilege database identities. Protect sensitive fields through `software-security-standard`.
12. Keep persistence errors and models behind stable application boundaries; coordinate failure translation with `exception-error-standard`.

## Mandatory workflow

**Complete steps 1 through 10 in order for every database task.** Record mode, scope and each outcome. Verify reuse against current requirements, design, dependencies and evidence. Justify `Not applicable`. Mark missing inputs or decisions `Blocked` and stop dependent work.

Identify whether the task is selection, design, implementation, troubleshooting, or review. For an existing system, start with the affected operation and inspect the relevant datastore version, driver, pool, framework, SQL conventions, migrations, query plans, or transaction mechanism. Preserve established architecture and conventions. Reconsider the datastore only when the task or workload calls for it. Use intentional predicates for updates and deletes, and check affected row counts when correctness depends on them.

For destructive changes, large writes or backfills, or changes to transaction and lock behavior, identify affected data, performance and concurrency impact, and recovery before acting. Separate proposing or preparing a change from running it on a live database.

1. Identify the source of truth, owning component, data classification, invariants, lifecycle, and consumers.
2. Capture read/write patterns, cardinality, volume, growth, hotspots, latency, availability, consistency, RPO, and RTO.
3. Select the datastore and record the requirement-based rationale, operational dependencies, consequences, and portability assumptions without requiring a solution-comparison table.
4. Define the logical schema, relationships, constraints, keys, tenant boundary, retention, and deletion behavior.
5. Define queries, access paths, indexes, pagination, batching, and plan-verification evidence.
6. Define transaction boundaries, isolation, locks, conflict handling, idempotency, and multi-resource consistency.
7. Define migration, backfill, rollout, mixed-version compatibility, validation, and recovery.
8. Define pooling, timeouts, replication, backup/restore, monitoring, capacity, and operational ownership.
9. Verify the applicable cases with unit, integration, concurrency, migration, performance, or restore checks. Run the relevant checks for implementation, specify them for design, and assess available evidence for review.
10. Review against the readiness gate.

## Readiness Gate

Persistence design is implementation-ready only when:

- ownership, source of truth, classification, lifecycle, and invariants are explicit;
- datastore choice and operational responsibility are justified;
- schema, keys, constraints, tenant boundaries, and deletion semantics are defined;
- critical queries, indexes, limits, and plan-verification method are known;
- transactions, isolation, concurrency, deadlocks, and retries are defined;
- migrations and backfills are compatible, bounded, observable, and recoverable;
- capacity, connection limits, retention, backup, restore, RPO, and RTO are addressed;
- security and verification evidence are planned;
- unresolved decisions are assigned and block affected implementation.

Claim completion only after every workflow step has a recorded outcome. A blocked applicable step prevents a readiness claim. Report planned checks as pending verification until they run.

## Choose references for the task

Use the readiness gate for a full design or readiness review and assess the items affected by a focused change.

| Decision | Read relevant sections |
|---|---|
| Select store or record SD choice | [Database selection](references/selection.md), [store selection](references/data-model-and-access.md#store-selection) |
| Model, tenant, ownership or retention | [Database design](references/design.md), [ownership](references/data-model-and-access.md#ownership-and-source-of-truth), [logical and physical model](references/data-model-and-access.md#logical-and-physical-model) |
| Index, query or paging | [Queries and access paths](references/data-model-and-access.md#queries-and-access-paths), [pagination and batching](references/data-model-and-access.md#pagination-and-batching) |
| SQL, tests or driver issues | [Implementation and DML](references/implementation.md), [connections and drivers](references/data-model-and-access.md#connections-and-drivers) |
| Locks or cross-resource writes | [Transactions and isolation](references/transactions-migrations-and-operations.md#transactions-and-isolation), [multi-resource consistency](references/transactions-migrations-and-operations.md#multi-resource-consistency) |
| Schema or data change | [Migration lifecycle](references/transactions-migrations-and-operations.md#migration-lifecycle), [backfills](references/transactions-migrations-and-operations.md#backfills) |
| Restore or operations | [Backup, restore, and recovery](references/transactions-migrations-and-operations.md#backup-restore-and-recovery), [operational review](references/transactions-migrations-and-operations.md#operational-review) |

### Related skills

Use these when the task crosses the corresponding boundary.

- Invoke `backend-layered-architecture-standard` for repository, port, adapter, dependency, and transaction-boundary placement.
- Invoke `message-standard` when consistency crosses a message broker or requires outbox/inbox behavior.
- Invoke `cache-standard` when cached state changes consistency or invalidation behavior.
- Invoke `software-security-standard` for access, encryption, secrets, privacy, audit, and destructive-data controls.
- Invoke `backend-resilience-standard` for database dependency timeouts, overload, degradation, and recovery behavior.

## System Design and SDD Boundary

- In System Design, decide ownership, datastore, conceptual/logical/physical schema, invariants, access paths, transaction and consistency strategy, migration approach, retention, and recovery objectives. Produce dialect/version-specific proposed DDL for affected structures plus a parameterized DML/query catalog for state-changing operations and critical reads; these are reviewed design artifacts, not applied migrations.
- In SDD, validate those artifacts against the actual datastore/toolchain and implement approved entities or records, executable migrations, repositories, queries, indexes, transaction code, pool settings, backfills, telemetry, and tests without silently changing the approved data contract.
- If implementation reveals a material ownership, datastore, schema, invariant, transaction, consistency, migration, or recovery change, return it to System Design before coding proceeds.

## Standards Basis

Use the official documentation for the selected datastore and driver. The bundled PostgreSQL references illustrate mature relational behavior but are not universal rules; verify semantics against the deployed product and version.

## Expected Output

Include a brief numbered record of steps 1 through 10 with the outcome and evidence or next action for each step. Explain any `Not applicable` or `Blocked` outcomes.

Report the affected decisions, artifacts, risks, and verification. For a full design, include applicable datastore and ownership decisions, models, proposed DDL and parameterized DML, access paths, transaction and concurrency behavior, migration and recovery, operations, security, and unresolved decisions.
