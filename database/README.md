# MyWard Database

PostgreSQL schema, migrations, seed scripts, and electoral-roll import utilities.

## Core Tables (Phase 1 MVP)

- `users`
- `wards`
- `ward_members`
- `voter_records`
- `verification_requests`
- `complaints`
- `complaint_images`
- `complaint_status_history`
- `complaint_votes`
- `complaint_comments`
- `complaint_reports`
- `complaint_reopen_requests`
- `notifications`
- `audit_logs`

## Directories

- `migrations/` — SQL migrations (synced with Quarkus Flyway)
- `seeds/` — sample ward, super admin, and test data
- `scripts/` — electoral-roll CSV normalization & helper scripts
