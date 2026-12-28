# Default System Design layout

Use project conventions, otherwise:

| Artifact | Default path | Authority |
|---|---|---|
| SD Index | `output/SD/SD-<project>-index.md` | Sources, version/hash register, branch routing/status, feature/diagram coverage, readiness, review and approvals |
| Backend SD | `output/SD/SD-<project>-backend.md` | Backend internals, data semantics and server enforcement |
| Frontend SD | `output/SD/SD-<project>-frontend.md` | Client internals and behavior |
| Integration SD | `output/SD/SD-<project>-integration.md` | Cross-boundary semantics, identity exchange, failures, compatibility and verification |
| API contracts | `output/SD/contracts/openapi.yaml` or the existing contract layout | HTTP operation, field and protocol structure; retain other applicable schema formats |
| Database design | `output/SD/database/` | Affected physical schema, proposed DDL, DML/query catalog and related artifacts |
| Diagrams | `output/SD/diagrams/` | Maintained sources and available rendered views linked from their owning documents |
| Optional open decisions | `output/SD/work/<project>/open-decisions.md` | Unresolved material coordination only |

Create only applicable artifacts. Use stable feature, operation, diagram, decision and verification IDs. Approved requirements govern intended behavior; any disagreement among contract structure, integration semantics, database artifacts and branch internals blocks affected readiness until reconciled.
