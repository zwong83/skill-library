# TypeScript / JavaScript Backend Profile

```text
Route / Controller → use-case function or service → persistence adapter → DB
```

## Mapping

An illustrative feature is `features/orders/` with `routes.ts`, `service.ts`, `contracts.ts` and `persistence/`; a NestJS feature may instead use `orders.module.ts`, controller and provider files. Use `.js` for JavaScript. Retain the selected framework; adding a profile does not select NestJS or an ORM.

- Delivery validates untrusted input at runtime and maps outcomes to HTTP. TypeScript types disappear at runtime and do not validate request JSON; JavaScript can use runtime schemas and explicit contracts without fabricated interfaces.
- Use classes or functions according to project idioms. TypeScript interfaces are compile-time contracts; Nest injection needs a runtime token such as a class, symbol or string when no concrete class token exists.
- In Nest, explicitly import/export the providers forming a feature's public boundary. In other Node frameworks, compose and inject adapter objects/functions at startup. Avoid circular imports and application-wide mutable request state.
- Persistence uses the confirmed ORM/query/driver behind the selected adapter boundary. A transaction-scoped client must reach all participating calls; using the default client inside the operation can escape the intended transaction. Await work before committing; keep external side-effect handling consistent with the approved design.
- Separate wire schemas, application values and persistence records only where their semantics differ. Converters remain boundary functions, not a central business service. Avoid mandatory Service/ServiceImpl pairs and duplicate DAO/ORM wrappers.

## Result and verification

Record feature exports, runtime DI/validation, async lifecycle and transaction-client ownership. Check unauthorized sibling imports, startup wiring, input validation and real adapter behavior separately. Mocked promises do not prove transactional effects.

## Primary references

[Nest providers](https://docs.nestjs.com/providers) and [dynamic module imports/exports](https://docs.nestjs.com/fundamentals/dynamic-modules) explain framework wiring. The feature layout and adapter choices above are this profile's guidance; verify transaction APIs against the selected driver's version.
