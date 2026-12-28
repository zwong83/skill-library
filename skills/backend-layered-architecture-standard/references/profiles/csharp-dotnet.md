# C# / .NET Backend Profile

```text
Endpoint / Controller → use-case service → persistence adapter → DB
```

## Mapping

An illustrative capability is `Features/Orders/` with `Endpoints/`, `Application/`, optional `Domain/`, `Persistence/` and `Contracts/`. Preserve existing project/assembly conventions; folders and namespaces alone do not enforce visibility. Use assembly boundaries or dependency checks when stronger isolation is required.

- Delivery can be ASP.NET Core controllers or minimal API handlers. Keep protocol mapping at delivery and business operations in a service/handler.
- An interface such as `IOrderStore` is useful for an inward port; its implementation may use EF Core, Dapper or SQL according to the approved stack. Do not require ServiceImpl naming or a generic Repository wrapper around every DbSet. A small module may use a concrete persistence adapter without a ceremonial interface pair.
- Keep API contracts and public feature results explicit. Map EF entities to domain types only where the chosen boundary requires it; do not expose tracked entities or IQueryable across a protected feature contract.
- Compose dependencies at startup. Align persistence adapter/service lifetimes: DbContext is normally scoped in ASP.NET Core DI and is not safe for concurrent operations. A background job needs its own appropriate scope; never capture a request-scoped context in a singleton.
- Assign transaction/save ownership to the use case or its transaction adapter. Verify the intended atomic work across SaveChanges calls and connections; a request scope alone is not a transaction. Keep provider-specific details in database work.

## Result and verification

Return the endpoint/service/store mapping, any assembly/visibility rule, DI lifetimes, model boundary and transaction owner. Check dependency direction, scope disposal and persistence rollback at the boundary that actually runs. In-memory fakes do not prove database behavior.

## Primary references

See [DI lifetimes](https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection/service-lifetimes) and [DbContext lifecycle and concurrency](https://learn.microsoft.com/en-us/ef/core/dbcontext-configuration/). Folder and repository choices here are architectural guidance, not mandatory .NET scaffolding.
