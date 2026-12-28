# Ruby Backend Profile

```text
Route / Controller → use-case object / method → persistence boundary → DB
```

## Mapping

In Rails, retain configured autoload roots: examples include `app/controllers/orders_controller.rb`, `app/services/orders/create.rb`, `app/models/order_record.rb` and `app/repositories/orders/store.rb` when a repository is justified. Capability ownership can use namespaces across these conventional roots; a custom feature root requires intentional loader configuration and verification. Do not assume every new folder establishes the desired constant namespace.

- Controllers handle protocol input/output; a use-case object or method makes business orchestration explicit. Ruby duck typing usually suffices for an injected collaborator; avoid mandatory Service/ServiceImpl and interface classes.
- Keep an explicit public capability contract even where Ruby visibility cannot enforce all architectural boundaries. Avoid reaching into another feature's model/repository internals.
- Active Record is a persistence-coupled model. In an inward-isolated design, an adapter maps records to business values; a simple existing Active Record design may deliberately accept coupling. Record the tradeoff and return material architecture changes to the owner before implementation.
- Use dedicated serializers/presenters or explicit response construction when API and stored data differ. Map values only where needed; Converter need not be a class or separate folder.
- Own transactions at the use-case/persistence boundary. Keep orchestration visible: callbacks can hide writes or external effects. after_commit runs after the database commits, but does not by itself guarantee reliable external delivery; use the approved delivery design for that obligation. Do not assume atomicity across distinct database connections.

## Result and verification

Return namespace/autoload rules, public feature entry points, model/adapter choices, transaction owner and callback effects. Verify eager loading, forbidden dependencies, use-case rules and persistence/callback behavior as applicable. An autoload or unit test pass alone does not establish cross-feature isolation.

## Primary references

[Rails autoloading](https://guides.rubyonrails.org/autoloading_and_reloading_constants.html) and [Active Record callbacks](https://guides.rubyonrails.org/active_record_callbacks.html) explain framework mechanics. The capability boundaries and service/repository choices above are profile guidance, not required Rails scaffolding.
