---
name: clean-code-standard
description: Write, refactor or review maintainable code, object models, SOLID, patterns and documentation.
---

# Clean Code Standard

## Input and output contract

Trace affected rules, exceptions and gaps by source ID/version and status. Read only applicable guidance.

- **Required inputs:** Mode, code/design scope, expected behavior/contracts and language/repository conventions.
- **Conditional inputs:** Current code and verification baseline for changes/review; explicit exploratory assumptions when authoritative design inputs are absent.
- **Optional context:** Alternative idioms/patterns.
- **Outputs:** Scoped improvements or actionable findings, rationale and verification evidence.
- **Destination and consumer:** Caller’s assigned or default output.
- **Completion:** Preserve behavior and seven-step readiness; separate correctness defects, maintainability risks and preferences.

Frontend specialists must honor their skill limits transitively. Route adjacent decisions via `frontend-design-agent`. Standalone routing follows below.

Use this skill for code writing, refactoring, review, and focused object or module design. Prefer the simplest language-appropriate design that expresses the required behavior and preserves its contracts.

## Core rules

- Preserve correctness, contracts, compatibility, security, performance, concurrency, and observability before improving style.
- Follow the target language, paradigm, framework, formatter/linter, and repository conventions unless a concrete defect justifies a local change.
- Prefer clear names, types, data structures, function boundaries, and control flow over explanatory comments.
- Keep abstractions cohesive and at a useful level. Do not optimize for arbitrary line counts, argument counts, or nesting limits without context.
- Make dependencies, mutation, side effects, resource ownership, nullability/absence, failure, cancellation, and lifecycle visible in contracts.
- Remove accidental duplication, dead code, misleading indirection, speculative abstractions, and stale comments; preserve intentional repetition when abstraction would couple unrelated concepts.
- Do not broaden a focused change into an unauthorized architecture rewrite. Route structural concerns to the owning design skill and update approved artifacts before changing architecture.

## Mandatory workflow

**Follow steps 1 through 7 in order whenever this skill is used.** Record each outcome before moving on. A focused task can make a step brief. Explain any `Not applicable` outcome. Mark a step `Blocked` when a missing requirement or decision prevents completion and stop dependent work. Use [reference routing](#reference-routing) at each step as its questions arise.

1. **Establish behavior.** Confirm the governing requirements, expected behavior, contracts, and consumers. Identify the task mode, affected scope, language and paradigm, repository conventions, and verification baseline. For standalone design consultation with missing authoritative inputs, state material assumptions and label the work exploratory.
2. **Set responsibilities.** Confirm or assign the functions, modules, or objects that own the rules, dependencies, state, and resources. Use object modeling when identity, lifecycle, invariants, or polymorphic collaboration justify it.
3. **Review the design with SOLID where applicable.** Use concrete evidence to identify responsibility, extension, substitution, interface, or dependency problems. Apply only the principles that address those problems. Compare the current design with a minimal correction or a simpler language-native option.
4. **Choose a pattern if needed.** Compare a suitable pattern with the simplest direct approach for a recurring construction, coupling, variation, state, or coordination problem. Record the choice and tradeoffs. If the choice changes responsibilities or contracts, revisit the affected decisions in steps 2 and 3 before proceeding.
5. **Clean up the implementation.** Write or refactor only authorized code. Improve names, types, functions, and control flow, and make errors, nullability, side effects, and resource ownership explicit. Preserve the contracts established above. In design or review, describe the proposed implementation or report the finding with evidence and impact. Record when the current code already meets the requirement.
6. **Write or update comments.** With the implementation or proposed approach clear, document public contracts and remaining non-obvious rationale, invariants, or constraints. Check the documentation against the applicable code paths and remove comments made stale by the change.
7. **Verify and report.** Run project-required checks and the checks relevant to the change, such as formatting, linting, static analysis, behavior tests, or dependency checks. For review, assess available evidence. For design, specify verification and acceptance criteria. Apply the readiness gate and record outcomes, checks run, pending verification, residual risks, and next actions.

## Reference routing

Step 1 uses requirements, contracts, code and tests. Reuse guidance. Read a reference only when the step needs it.

| Decision | Read relevant sections |
|---|---|
| 2. Identity, lifecycle, invariants | [Object modeling](references/object-modeling/object-modeling.md) |
| 2. Cohesion and contracts | [Class responsibilities](references/object-modeling/class-responsibilities.md) |
| 2. Delegation or inheritance | [Composition and inheritance](references/object-modeling/composition-and-inheritance.md) |
| 2. Structural changes | [Object refactoring](references/object-modeling/refactoring-guide.md) |
| 2. Language mapping | [object design language mapping](references/object-modeling/language-mapping.md) |
| 3. SOLID and abstraction costs | [SOLID catalog](references/solid/principle-catalog.md), [limitations](references/solid/limitations.md) |
| 3. Matching ecosystem only | [Java/JVM](references/solid/java-jvm.md), [Python](references/solid/python.md), [JavaScript/TypeScript](references/solid/javascript-typescript.md), [C#](references/solid/csharp.md), [SOLID language mapping](references/solid/language-mapping.md) |
| 4. Pattern and language fit | [pattern catalog](references/patterns/pattern-catalog.md), [pattern language mapping](references/patterns/language-mapping.md) |
| 5. Naming | [Naming](references/naming.md) |
| 5. Logic and resource safety | [Functions and control flow](references/functions-and-control-flow.md) |
| 6. Intent and invariants | [comment types](references/comments/comment-types.md) |
| 6. Public docs | [API docs and docstrings](references/comments/api-docs-and-docstrings.md) |
| 7. Broad review | [General review checklist](references/review-checklist.md) |
| 7. Documentation review | [Comment review checklist](references/comments/review-checklist.md) |

Invoke `exception-error-standard` for material failure taxonomy, typed outcomes, translation, recovery, or error boundaries. Invoke `backend-layered-architecture-standard` for changes to backend module layering, dependencies, ports/adapters, or transaction ownership. Invoke `log-trace-standard` when the task concerns runtime events or spans.

## Readiness gate

Claim completion only after all seven steps have outcomes. Implementation and refactoring require the governing behavior, the target code, and verification appropriate to the change. Review or exploration may continue with stated limits. Material architecture or contract changes belong in the owning SD/SDD artifact. Blocked steps and pending verification prevent a readiness claim when they affect the requested outcome.

## Lifecycle position

In System Design, use the applicable object-modeling, pattern, or SOLID references for material design decisions. In SDD/OpenSpec and implementation, use the relevant references to translate approved decisions into language-appropriate code and verification.

## Expected output

Report the seven workflow outcomes in order and identify the references used where relevant. For implementation, include scoped changes and verification evidence. For design, include the chosen responsibilities or pattern, material alternatives, tradeoffs, and verification. For review, distinguish correctness defects, maintainability risks, and optional preferences. Give actionable findings with locations, impact, minimal corrections, and checks.
