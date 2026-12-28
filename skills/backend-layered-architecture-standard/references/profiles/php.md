# PHP Backend Profile

```text
Route / Controller → Action / use-case service → persistence adapter → DB
```

## Mapping

For an approved Laravel feature layout, `app/Features/Orders/` might contain `Http/`, `Actions/`, `Contracts/` and `Persistence/`. Keep framework bootstrap/routes/migrations in their established locations unless the design explicitly changes discovery/loading. Composer namespace/autoload configuration must match the chosen structure. Symfony or other PHP frameworks use their existing wiring conventions; the language alone does not select Laravel.

- Controller/Form Request handles transport parsing and shape validation; Actions/services own business operations. Keep business rules testable outside HTTP and do not create a ServiceImpl class merely to copy Java naming.
- Use container bindings for an interface when it protects a real port; concrete actions and adapter classes are otherwise sufficient. Keep public feature APIs narrow; namespace folders alone do not prevent sibling access.
- Eloquent models represent a framework-coupled persistence boundary. A repository can isolate those details and compose meaningful access operations; avoid a generic wrapper for every model. An existing Active Record architecture must document coupling rather than calling Eloquent models a persistence-independent domain.
- Keep request data, business values and stored models distinct where trust/lifecycle differs; use an explicit response/resource representation rather than serializing an internal model wholesale. Converter functions/classes translate data, not policy.
- Define transaction ownership around the intended use case and connection. An implicit commit caused by certain database statements can break transactional assumptions; validate relevant driver/database behavior. Callbacks or retries must not repeat irreversible external effects contrary to the approved design. Long-lived workers must not retain request-specific state.

## Result and verification

Return namespace/container/feature contract mapping, model ownership and transaction boundary. Verify autoloading/routes/bindings, public response shape and real persistence behavior in applicable project checks. Generating a folder does not establish enforcement.

## Primary references

[Laravel directory structure](https://laravel.com/docs/12.x/structure) illustrates framework conventions and Composer flexibility; [database transactions](https://laravel.com/docs/database) explains transaction mechanics. These links are reference starting points: use documentation matching the installed version. The feature/action/adapter layout is architectural guidance, not mandatory Laravel structure.
