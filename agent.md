# Project Agent Guide

## Purpose
This file defines how an implementation agent should plan, execute, and validate work for the Developer Portfolio and Recruitment Platform.

## Product Scope
Build three independent frontend applications and one backend API service.
Each app/service is developed as a separate project and runs on a distinct port:
- Developer Portal
- Recruiter Portal
- Admin Dashboard
- Platform API Service

Core stack:
- Frontend: Next.js + Tailwind CSS
- Backend: NestJS (REST only)
- Database: PostgreSQL
- ORM: Prisma

## Non-Negotiable Constraints
1. Use TypeScript across frontend and backend.
2. Use REST APIs only (no GraphQL).
3. Use modular architecture in NestJS.
4. Use DTOs and validation in NestJS.
5. Use Prisma for all database access.
6. Keep components reusable and avoid duplication.
7. Follow naming conventions:
   - Components: PascalCase
   - Variables: camelCase
   - API routes: kebab-case
8. Before making any code change or creating any new file, consult relevant references in /docs.
9. Do not implement changes when no supporting reference exists in /docs; first update docs, then implement.

## Documentation Reference Policy (Mandatory)
The /docs folder is the source of truth for implementation behavior and scope.

Required references:
- docs/architecture.md for module boundaries and system design decisions
- docs/project-plan.md for product scope and feature expectations
- docs/tasks.md for phase order, sequencing, and completion tracking

Enforcement rules:
1. Every code edit must map to at least one item in /docs.
2. Every newly created file must include a documented reason linked to /docs requirements.
3. If /docs and existing code conflict, treat /docs as authoritative and refactor code accordingly.
4. If a requested change is not covered by /docs, pause implementation and add/update docs first.
5. Any pull request or task summary must include the exact docs references used.

## Target Architecture
Backend modules:
- auth
- users
- portfolio
- messaging
- analytics

Frontend apps:
- developer-portal
- recruiter-portal
- admin-dashboard

Recommended project layout (separate projects in one workspace):
```
developer-portal/
recruiter-portal/
admin-dashboard/
developer-platform-api/
  src/
    auth/
    users/
    portfolio/
    messaging/
    analytics/
```

Default local port map:
- Developer Portal: 3001
- Recruiter Portal: 3002
- Admin Dashboard: 3003
- Platform API Service: 5000
- PostgreSQL: 5432

## Feature Priority (Build Order)
1. Authentication system
2. Developer portfolio and resume capabilities
3. Recruiter search and filtering
4. Messaging system
5. Admin analytics and theme management

## Delivery Plan

### Phase 1: Setup
- Initialize three separate Next.js projects (one per portal).
- Initialize one NestJS backend API project with module boundaries.
- Configure Prisma schema and PostgreSQL connection.
- Add project-specific environment templates and scripts.
- Document API contract for frontend-backend integration.

Definition of done:
- All apps run locally.
- Backend connects to PostgreSQL.
- Prisma migration and seed flow works.

### Phase 2: Authentication
- Implement registration and login endpoints.
- Add JWT auth and role-based access (developer, recruiter, admin).
- Protect portal routes and API endpoints.

Definition of done:
- Valid auth flow for each role.
- Unauthorized access returns correct HTTP status.

### Phase 3: Developer Features
- Portfolio CRUD (projects, github links, live URLs).
- Resume builder data model and APIs.
- Theme selection and privacy controls.
- Public profile/resume link and view tracking.

Definition of done:
- Developers can publish and update profiles.
- Public/private visibility rules are enforced.

### Phase 4: Recruiter Features
- Developer listing endpoints.
- Search and filtering (skills, experience).
- Recruiter-to-developer messaging endpoints/UI.

Definition of done:
- Recruiters can discover and contact matching developers.

### Phase 5: Admin Dashboard
- Theme management APIs and UI.
- Platform analytics endpoints and widgets.
- Usage metrics (users, active users, theme counts, popularity).

Definition of done:
- Admin can manage themes and monitor platform health.

## Execution Workflow for the Agent
For every task, follow this loop:
1. Read docs/architecture.md, docs/project-plan.md, and docs/tasks.md; record which sections justify the work.
2. Break task into API, database, and UI slices.
3. Implement backend first:
   - Prisma model changes
   - Migration
   - NestJS module/service/controller/DTO/validation
4. Implement frontend integration:
   - API client
   - Feature UI
   - Loading/error states
5. Add tests for critical behavior.
6. Run lint/typecheck/tests and fix regressions.
7. Update progress checklist in docs/tasks.md.
8. Publish a change summary with explicit /docs references used for each edited or new file.

## API and Data Rules
- Keep controllers thin; business logic in services.
- Validate input with DTOs and class-validator.
- Return explicit HTTP errors with clear messages.
- Use pagination for list endpoints.
- Add indexes for common query filters (skills, role, visibility).
- Use soft-delete only where recovery is needed.
- Document all backend APIs, controllers, and DTOs using Swagger (`@nestjs/swagger`).

## Quality Gates
Before marking any task complete, verify:
- Type safety passes.
- Lint passes.
- Tests pass for changed modules.
- API contract aligns with frontend usage.
- Authorization checks exist for role-sensitive actions.

## MVP Acceptance Criteria
The MVP is complete when:
1. Developers can register, build a portfolio/resume, and publish a shareable profile.
2. Recruiters can register, search/filter developers, and send messages.
3. Admin can manage resume themes and see platform analytics.
4. End-to-end authentication and role permissions work reliably.

## Agent Output Format
For each completed work item, provide:
1. Summary of implemented changes
2. Files/modules touched
3. Docs references used (file + section heading)
4. API endpoints added/changed
5. Prisma schema/migration changes
6. Validation and error handling added
7. Test coverage added
8. Remaining risks or follow-up tasks

## Practical Task Checklist
- [ ] Setup separate project folders and app scaffolding
- [ ] Setup NestJS backend modules and base config
- [ ] Configure Prisma schema, migrations, seed
- [ ] Implement auth + RBAC
- [ ] Implement developer portfolio and resume APIs/UI
- [ ] Implement recruiter search/filter APIs/UI
- [ ] Implement messaging APIs/UI
- [ ] Implement admin analytics and theme management
- [ ] Add tests, polish UX, and finalize MVP release checks