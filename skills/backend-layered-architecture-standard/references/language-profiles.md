# Language and Framework Profile Selector

```text
Confirmed stack + selected module architecture
  → matching profile when concrete guidance is needed
  → feature/package and responsibility mapping
  → wiring, transaction/model boundaries and verification
```

## Inputs and result

Require the selected module architecture, confirmed language/framework and affected boundary. Read relevant versions and current project conventions before prescribing APIs, visibility or transaction behavior. Return the concrete role/package map, public module contract, permitted dependencies, composition/lifetime rules, transaction owner, model/converter decisions and applicable checks to the invoking architecture/implementation owner. Retain the main skill's eight-step outcome record; profiles do not add a second workflow or report.

| Confirmed stack | Read only the relevant profile |
|---|---|
| Java or Kotlin, with Spring and optional MyBatis | [Java / Kotlin](profiles/java-kotlin.md) |
| C# / ASP.NET Core, optional EF Core or SQL adapter | [C# / .NET](profiles/csharp-dotnet.md) |
| TypeScript or JavaScript / Node.js, including NestJS | [TypeScript / JavaScript](profiles/typescript-javascript.md) |
| Python, including FastAPI or Django | [Python](profiles/python.md) |
| Go HTTP services and SQL adapters | [Go](profiles/go.md) |
| PHP, including Laravel | [PHP](profiles/php.md) |
| Ruby, including Rails | [Ruby](profiles/ruby.md) |

## Application rules

- These are optional mappings to common stacks, not a language popularity ranking or framework mandate. Use the existing approved framework/driver; verify version-sensitive details against matching official documentation. Unsupported stacks continue with the language-independent rules and explicit local conventions, without guessing equivalents.
- Feature modules can contain delivery, business/use-case and persistence/adapters. Add richer domain boundaries only where selected. ServiceImpl is an implementation, converters translate boundaries, models are data/behavior types and MyBatis is tooling; none automatically requires another sequential layer.
- Runtime invocation and source dependencies differ: an application may invoke a repository contract whose adapter depends on that contract. Show implementation/port ownership when that inversion is selected.
- Abstract only meaningful boundaries. Prefer a small function/module adapter over a one-method interface plus pass-through implementation when it offers no isolation or contract value. Keep schema/DDL/query tuning details with the supplied database design and db-standard's owned work; these profiles define architectural placement.
- Framework-native Active Record or ORM-heavy designs may couple business orchestration to persistence. Identify that coupling and its tradeoff explicitly; do not call it framework-independent policy. Keep reusable business rules and public feature contracts free of transport/vendor types. If an approved boundary would materially change, return the decision to its architecture owner before coding.
- Completion requires consistent dependency, lifecycle and transaction ownership for the selected scope. Report missing material stack/context as a blocker for concrete prescriptions while allowing independent conceptual design to continue. Profiles do not authorize installs, production changes, migrations or extra skill invocations.
