# Decision log — GitHub Explorer (Task 4)

## 2026-12-29 — Query и state библиотеки

- **Did:** Выбрала TanStack Query; при необходимости client state будет использовать Zustand.
- **Options considered:** RTK Query с Redux Toolkit или TanStack Query с Zustand; сравнивали связь со store, идентификацию кеша, управление свежестью и инвалидацией, настройку и тестирование. Чтение: `docs/queries.md` > _Theory_ и _Questions to weigh_; `docs/state-management.md` > _Questions to weigh_.
- **Decision & justification:** TanStack Query + Zustand: проект новый, я работаю одна; TanStack Query даёт нужную функциональность из коробки, не зависит от store и разделяет серверное и клиентское состояние. RTK Query мощный, но я вижу его уместным для крупных проектов или проектов, уже использующих Redux.
- **Concepts explained:** Серверное состояние хранится и кешируется query-библиотекой отдельно от клиентского состояния приложения.
- **TODO:** Позже определить, нужен ли Zustand для конкретного client state.
