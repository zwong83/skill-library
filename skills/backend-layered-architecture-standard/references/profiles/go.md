# Go Backend Profile

```text
HTTP handler → use-case function / struct method → store adapter → database/sql or chosen driver
```

## Mapping

```text
cmd/server/main.go             composition
internal/orders/handler.go    delivery
internal/orders/service.go    business operation
internal/orders/model.go      business values
internal/orders/sqlstore/     persistence adapter when separately useful
```

File names illustrate responsibilities inside packages; each file is not a separate Go layer. Keep simple features in one cohesive package with unexported implementation details. `internal` restricts imports outside its parent tree, not access between all sibling features. Use narrowly exported APIs and dependency checks for sibling boundaries.

- Use small consumer-owned interfaces when substitution or dependency inversion matters. Structural satisfaction avoids Java-style Impl naming. Plain functions and concrete structs are appropriate when no abstraction boundary is needed.
- Prevent package cycles by locating public business contracts inward. An SQL adapter may implement an interface owned by the use case; avoid importing concrete adapter packages from pure policy code.
- Construct resources and dependencies in main/bootstrap. Propagate context and cancellation rather than storing request state globally. Keep HTTP request/response structs and driver-specific nullable/row types at their boundary when semantics differ.
- Select the transaction owner and pass the transaction-capable dependency explicitly through all participating persistence calls. Using sql.DB during a sql.Tx operation can run outside that transaction. Ensure rollback/commit and rows/resource cleanup follow every path.
- Use the existing driver/query tooling; this profile does not mandate an ORM, generated queries or Repository/DAO wrappers.

## Result and verification

Record package/export rules, use-case/store mapping, composition, context propagation and transaction ownership. Check import cycles and forbidden sibling dependencies, policy tests and real SQL adapter tests as applicable. A fake store does not prove isolation or transaction behavior.

## Primary references

[Go module organization](https://go.dev/doc/modules/layout) and [executing transactions](https://go.dev/doc/database/execute-transactions) describe package structure and SQL transaction mechanics. The feature layout and interface choices are this profile's guidance.
