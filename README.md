# MyWard – Project Structure & Development Guidelines

## 1. Project Overview

MyWard is a ward-level complaint management application that enables residents to report civic issues and allows authorized administrators to manage, monitor and resolve complaints.

**Architecture:** Monorepo + Modular Monolith

## 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React + Tailwind CSS |
| Build Tool | Vite |
| Backend | Java + Quarkus |
| API | REST API |
| Database | PostgreSQL |
| ORM | Hibernate ORM with Panache |
| Database Migration | Flyway |
| API Documentation | SmallRye OpenAPI |
| Version Control | Git + GitHub |

## 3. Project Structure

```text
myward/
├── frontend/
│   ├── resident-mobile/
│   └── admin-portal/
│
├── backend/
│   └── api/
│       └── src/
│           ├── main/
│           │   ├── java/com/myward/
│           │   │   ├── common/
│           │   │   ├── auth/
│           │   │   ├── resident/
│           │   │   ├── complaint/
│           │   │   ├── voting/
│           │   │   ├── ward/
│           │   │   ├── notification/
│           │   │   └── admin/
│           │   └── resources/
│           └── test/
│
├── database/
│   ├── migrations/
│   ├── seeds/
│   └── scripts/
│
├── packages/
│   ├── shared-types/
│   └── shared-config/
│
├── infrastructure/
│   ├── docker/
│   ├── deployment/
│   └── ci-cd/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── database/
│   ├── requirements/
│   ├── ui-ux/
│   └── deployment/
│
├── .github/
│   └── workflows/
│
├── .gitignore
├── README.md
└── CONTRIBUTING.md
```

## 4. Folder Responsibilities

| Directory | Responsibility |
|---|---|
| `frontend/resident-mobile/` | Resident-facing React application |
| `frontend/admin-portal/` | Ward member and super admin portal |
| `components/` | Reusable UI components |
| `features/` | Feature-specific pages, components and logic |
| `services/` | API communication and integrations |
| `hooks/` | Reusable React hooks |
| `store/` | Global frontend state management |
| `backend/api/` | Java Quarkus backend application |
| `common/` | Shared backend configuration, security, exceptions and utilities |
| `controller/` | REST API endpoints |
| `service/` | Business logic and application workflows |
| `repository/` | Database access and queries |
| `entity/` | Database entity definitions |
| `dto/` | API request and response objects |
| `mapper/` | Entity and DTO conversions |
| `database/` | PostgreSQL migrations, seed data and scripts |
| `packages/` | Shared frontend types and configurations |
| `infrastructure/` | Docker, deployment and CI/CD configurations |
| `docs/` | Technical documentation and project specifications |
| `.github/workflows/` | Automated build, test and deployment pipelines |

*Note: Frontend folders such as `components/`, `features/`, `services/`, `hooks/`, `store/` and `utils/` exist inside each React application's `src/` directory. Backend folders such as `controller/`, `service/`, `repository/`, `entity/`, `dto/` and `mapper/` exist inside their respective business modules.*

## 5. Development Guidelines

### Frontend
- Keep UI components inside `components/`.
- Keep feature-specific implementations inside `features/`.
- Handle API communication through `services/`.
- Maintain shared application state inside `store/`.
- Avoid implementing business logic directly inside UI components.

### Backend
- Implement all REST API endpoints inside `controller/`.
- Implement business logic inside `service/`.
- Handle database operations inside `repository/`.
- Define database entities inside `entity/`.
- Use DTOs for API requests and responses.
- Use `mapper/` for entity-to-DTO conversions.
- Keep business modules independent and avoid duplicating functionality.

### Database
- Maintain all schema changes inside `database/migrations/`.
- Use Flyway for database version management.
- Never modify an already-applied migration; create a new migration instead.

### General Rules
- Follow the existing project structure and naming conventions.
- Reuse existing components, services and utilities wherever possible.
- Never hardcode credentials or commit sensitive information.
- Write appropriate tests for new functionalities.
- Update API documentation whenever API contracts change.
- Avoid unnecessary dependencies, duplicate code and unrelated changes.

## 6. Backend Request Flow

```text
Frontend
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
PostgreSQL
```

**Golden Rule:** Controllers handle requests, services handle business logic, repositories handle database operations, and frontend services handle API communication.
