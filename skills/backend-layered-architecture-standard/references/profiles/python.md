# Python Backend Profile

```text
Router / View → use-case function or service → persistence adapter → DB
```

## Mapping

An illustrative package is `features/orders/` containing `api.py`, `service.py`, `schemas.py`, optional `domain.py` and `persistence/`. FastAPI can compose feature APIRouters; Django can use an application package with views, URLs and models. Preserve existing framework discovery and avoid renaming packages simply to resemble Java.

- Delivery parses runtime schemas and maps HTTP outcomes. Type hints alone do not validate untrusted values. Keep business decisions callable without a request object.
- Use functions, ordinary classes or a Protocol for a real seam. Do not require abstract base classes, ServiceImpl or a repository interface for every function. Inject dependencies explicitly through the selected framework or composition code.
- With SQLAlchemy, place sessions/ORM queries in the selected persistence/transaction boundary. Scope sessions to the operation; Session/AsyncSession must not be shared across concurrent threads/tasks. Dependency cleanup is not an implicit business commit policy: identify who begins, commits and rolls back the unit of work.
- For Django, distinguish framework model/persistence code from pure business policy. If an existing Active Record design couples orchestration to models, record that tradeoff; do not claim an isolated domain. Add an adapter boundary where the approved architecture needs it.
- Keep database records, runtime validation schemas and domain dataclasses distinct where lifecycle/trust differs. Conversion can be a small function. Avoid returning lazy/session-dependent objects after their required resources are gone.

## Result and verification

Return feature exports/import rules, dependency/session lifecycle, model mapping and transaction ownership. Verify isolated policy separately from ORM/transaction behavior. Confirm async/sync boundaries and cleanup, rather than treating an async function declaration as evidence that database work is nonblocking.

## Primary references

[FastAPI multi-file applications](https://fastapi.tiangolo.com/tutorial/bigger-applications/) and [SQLAlchemy session basics](https://docs.sqlalchemy.org/en/20/orm/session_basics.html) cover router composition and session mechanics. The feature/service layout is profile guidance; use matching Django/ORM documentation when that is the selected stack.
