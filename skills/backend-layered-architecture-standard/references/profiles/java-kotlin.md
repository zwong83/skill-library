# Java / Kotlin Backend Profile

```text
HTTP → Controller → Service implementation → Repository boundary → MyBatis Mapper → DB
```

Use this mapping only for the confirmed JVM framework/persistence choice. MyBatis is optional; JPA, JDBC or another approved adapter occupies the same persistence boundary. The arrows show runtime calls, not inheritance or compilation dependencies.

## Feature-local example

```text
orders/
  controller/OrderController.java
  service/OrderService.java
  service/impl/OrderServiceImpl.java
  repository/OrderRepository.java
  repository/impl/MyBatisOrderRepository.java
  dao/OrderMapper.java
  converter/OrderPersistenceConverter.java
  model/request/CreateOrderRequest.java
  model/response/OrderResponse.java
  model/domain/Order.java
  model/dataobject/OrderDO.java
resources/mapper/orders/OrderMapper.xml
```

This is an illustrative expanded structure; omit roles not justified by the selected design. Kotlin can use `.kt`, data classes and ordinary classes/functions instead of mirroring every Java file.

## Decisions and checks

- Controller owns HTTP validation/mapping; Service owns the use case, policy orchestration and intended transaction. ServiceImpl implements Service rather than adding a layer. A concrete service is sufficient unless an interface protects a contract/test seam or established convention.
- Repository exposes business-oriented persistence operations and hides DO/SQL/mapper details. DAO and MyBatis Mapper normally denote the same SQL access role. Add no second DAO wrapper without a distinct responsibility. A small module may use one persistence adapter rather than Repository plus DAO wrappers.
- With inward ports, the use-case-facing repository contract is owned inward and the MyBatis implementation depends on it. Do not expose mapper/session/DO types through public feature APIs.
- Define DO as Data Object explicitly; distinguish it from a domain object. Request/response DTOs, business objects and DOs differ only where semantics require it. Keep transport and persistence converters near their respective boundaries; converters carry no business decisions.
- Wire adapters in configuration/composition. Verify mapper scanning, XML namespace/resource packaging and the selected transaction manager. For Spring proxy transactions, check calls crossing the proxy: self-invocation can bypass transactional advice. Ensure all participating mappers use the intended transaction resources.
- Verify public feature access, dependency direction, rollback behavior and conversion/mapper integration where those risks apply. Keep SQL design in the database-owned artifacts.

## Primary references

Framework mechanics: [MyBatis mapper injection](https://mybatis.org/spring/mappers.html), [MyBatis Spring transactions](https://mybatis.org/spring/transactions.html), and [Spring transactional annotations](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html). The feature structure and wrapper selection above are this profile's architectural guidance, not framework requirements.
