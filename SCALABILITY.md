# Scalability Note

The current project is a single FastAPI service backed by one MySQL database, structured so it can
grow without a rewrite:

- **Modular routing:** endpoints are versioned under `/api/v1/...` and split by domain
  (`auth`, `users`, `tasks`). New entities can be added as their own router/model/schema module
  without touching existing ones, and a `/api/v2` can be introduced later without breaking v1
  clients.

- **Stateless authentication:** JWTs mean any number of backend instances can run behind a load
  balancer with no shared session store — a request can be served by any instance.

- **Horizontal scaling:** because the app is stateless, it can be containerized (Docker) and scaled
  horizontally (multiple Uvicorn/Gunicorn workers, or multiple pods behind a load balancer such as
  Nginx or a cloud load balancer) as traffic grows.

- **Database:** MySQL can scale with read replicas for read-heavy endpoints (e.g. `GET /tasks`),
  connection pooling (already handled by SQLAlchemy's engine), and indexes on frequently filtered
  columns (`email`, `owner_id`).

- **Caching:** a Redis layer could sit in front of read-heavy endpoints (e.g. task lists per user)
  to reduce database load, with cache invalidation on writes.

- **Microservices path:** as the system grows, `auth`/`users` and `tasks` could be split into
  separate services communicating over REST/gRPC, each with its own datastore, if their scaling
  needs diverge significantly.

- **Observability:** structured logging and request tracing (e.g. via middleware) would be the next
  addition to monitor performance and errors in production.
