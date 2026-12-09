# MyWard Backend API (Java Quarkus)

Modular monolith REST API built with **Java 21**, **Quarkus**, **Hibernate ORM with Panache**, **Flyway**, and **PostgreSQL**.

## Package Structure (`com.myward`)

- `common/` — shared configuration, exception mapping, security/JWT, and utilities
- `auth/` — login, password hashing (BCrypt), token issuance, role enforcement
- `resident/` — Path A (EPIC electoral-roll match) & Path B (neighbour support) registration and verification
- `ward/` — ward setup, ward member assignment, electoral-roll CSV import
- `complaint/` — complaint lifecycle, duplicate detection, status history, reopen requests
- `voting/` — community Support/Disagree voting & independent support metrics
- `notification/` — in-app notifications
- `storage/` — Cloudflare R2 presigned upload / media metadata
- `admin/` — super admin moderation, reports, statistics, and audit logs

## Running Locally

```bash
./mvnw quarkus:dev
```
