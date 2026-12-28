---
name: implementation-agent
description: Classify TDD before coding, delegate approved TDD or non-TDD tasks and report local verification.
---

# Implementation Agent

## Input and output contract

- **Required inputs:** Authorized tasks, approved behavior/acceptance, design/contracts, code/build context and ownership.
- **Conditional inputs:** Resolved TDD route before coding; setup for actual local checks; supplied independent results for verification status.
- **Optional context:** TA/OpenSpec and shared BDD references unless project-required.
- **Outputs:** Code snapshots, delegated outcomes, local/TDD evidence, separate verification status and ten outcomes to the user.
- **Destination and consumer:** Requester via designated output. No cross-workflow dispatch.
- **Completion:** Apply coding/local completion; missing independent acceptance evidence prevents overall delivery completion.

The user invokes this workflow independently. Own production coding, TDD cycles, backend/frontend delegation and local checks. Do not invoke OpenSpec, Test Analysis or independent testing agents, including BDD and Regression; return requests and artifacts to the user instead.

## Entry and inputs

Use approved tasks from OpenSpec planning after approved System Design, or equivalent authorized standalone tasks. Honor actual project gates. Consume supplied versions, tasks and plans as data. No universal OpenSpec, SD Index or TA-Ready requirement. Never derive a competing plan.

Check each approved operation, rule, exception, dependency, acceptance criterion and forbidden effect against task scope. Record omissions, exclusions and later increments separately. Require current code/tests, conventions, file owners, local checks and evidence destination. Use supplied TA cases or approved equivalents. Block unresolved behavior. Return missing approved scope for correction. Never silently expand a task.

Reuse approved BDD location/version and stable IDs across tasks, bindings and evidence. No phase copies. Keep independent test assets with their owners. Return scenario changes for clarification. Apply `clean-code-standard` to production work and load technical guidance only at the executing owner.

## TDD selection before coding

| Classification | Criteria and owner |
|---|---|
| Required | New/changed executable behavior or defect fix with a stable automated oracle: `tdd-agent` owns tests and production code, including frontend behavior. |
| Conditional | Legacy or integration-heavy work whose suitability depends on a safe seam or real-boundary test. Resolve activation before coding; if inactive, record the concrete limitation and approved alternative verification plan. Do not bypass otherwise required TDD. |
| Not Applicable | Documentation, non-executable work or generated assets where test-first gives no meaningful proof; record the scope reason. Generated executable behavior still needs behavior-level assessment. |

An unresolved oracle is blocked, not Not Applicable. If behavior already passes, reconcile the task and evidence rather than fabricating Red. Active TDD cycles cannot be split between coding/test agents or assigned to competing owners.

## Mandatory workflow

Complete steps 1–10 in order for each assignment; repeat steps 3–9 for each bounded task. Record Complete, justified Not Applicable, Blocked with owner/next action, or Pending for dependent work. Missing prerequisites are not exclusions. Stop dependent work, allow independent authorized work, and revisit affected decisions after source or snapshot changes.

1. **Confirm task and authority.** Verify requested coding scope, explicit write/environment authorization, approved acceptance criteria and relevant constraints. Stop dependent work on ambiguous behavior, conflicting sources or material design/security/operational gaps.
2. **Read task context.** Read supplied task/source/design/contract references and current code/test/build context. OpenSpec instructions and TA cases are optional supplied inputs, not agents to invoke. Confirm existing edits, conventions, commands and evidence location.
3. **Bound scope and classify TDD.** Map approved scenarios to files/modules and checks. Resolve Required/Conditional/Not Applicable before production coding, including conditional limitations and alternative verification needs. Record uncovered requirements as requests to the user for clarification or independent analysis.
4. **Delegate before production coding.** Assign TDD-selected work to [tdd-agent](../tdd-agent/SKILL.md). Otherwise assign backend coding to [backend-implementation-agent](../backend-implementation-agent/SKILL.md) and frontend coding to [frontend-implementation-agent](../frontend-implementation-agent/SKILL.md). Split mixed non-TDD scope into disjoint assignments with one writer per shared file. Supply source/contract versions, exact scenarios/oracles, snapshot, ownership, local checks and authorization. Coordination/documentation may remain here.
5. **Execute the selected coding workflow.** TDD observes the intended failing test before minimal production code, then Green and refactor while green. Never pre-implement that behavior or substitute post-hoc tests. Non-TDD specialists implement approved bounded scope. Retain the selected workflow in sequential fallback when delegation is unavailable.
6. **Collect code and local evidence.** Receive changes, exact revision/diff fingerprint, TDD evidence where applicable, local check results and remaining verification needs. Accept code-ready partial handoffs without requiring independently executed tests. Do not dispatch testing agents; prepare a compact optional verification request for the user.
7. **Resolve coding findings.** Correct authorized production/local-test defects through the assigned owner and its TDD disposition. Supplied independent test reports are inputs, not permission to execute or alter that workflow. Return source/oracle/design or separately owned test changes as requests to the user; never weaken expected behavior to pass a check.
8. **Verify local implementation checks.** Run or inspect current evidence for required format/lint/type/build and task-owned TDD/local tests within authorization. Preserve exact commands, failures, skips, cleanup and evidence limits. Return failures to step 7. These checks do not replace requested independent verification or create a regression/security/performance verdict.
9. **Record coding status.** Mark implementation work complete only when scoped code and required local checks are complete. Separately record independent verification as supplied passed/failed evidence, pending, blocked or justified not required. Code completion cannot close a combined acceptance task or imply release readiness while required independent evidence is missing. Repeat steps 3–9 for further authorized tasks.
10. **Return to the user.** Provide code/local-evidence status, source/case/file traceability, TDD choices, snapshot, blockers and any suggested independent testing or artifact-update request. Do not invoke those workflows, change OpenSpec task checkboxes, run Converge/Archive or represent overall delivery as complete.

## Delegation and shared state

Prefer a fresh context for each new delegate when supported. Send only its mode, authority, feature/operation IDs, exact rules and exceptions, acceptance criteria, dependencies, versioned source sections, accepted decisions, constraints, exclusive write scope and expected evidence. Require source lookup for gaps. Reuse a current result by reference, never by assumption. Pass applicable BDD bindings and test mappings. Reconcile task and acceptance IDs against reported code and actual local evidence, including gaps.

Optional `backend_implementation` and `frontend_implementation` runtime roles invoke their corresponding workflows; otherwise use an available general-purpose role with the explicit path. When no delegation is available, load and execute the selected coding workflow sequentially, retaining TDD Red-before-Green and recording fallback. Direct invocation makes Implementation the root and coding children one level below it; always respect actual depth/slots rather than assuming an SDD parent.

Only independent tasks with stable contracts/prerequisites and exclusive writes may run concurrently. Preserve existing edits, use one execution owner per task/case and keep snapshots stable during evidence collection. A changed snapshot invalidates affected evidence. Children return adjacent coding/testing needs to this agent for inclusion in the user handoff; they do not spawn a deeper chain.

## Outcome and boundaries

Record numbered step outcomes with task IDs for repeats in the existing handoff, not a second register. Return requested/implemented/remaining scope, owners, skills, source and optional TA/task IDs, exact changed files, TDD cycle evidence, local commands/results, independent evidence status, cleanup, risks and next user action. A completed failure report is not successful implementation; unrun/stale checks are not passes.

Do not reselect approved architecture, contracts, data/security/recovery policy or test oracles. Coding authorization does not authorize upstream artifact changes, independently owned test edits, Git operations, deployment, production migrations, external mutation, specification sync or archive. Existing explicit authorization remains valid within its scope.
