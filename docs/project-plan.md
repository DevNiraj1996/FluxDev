# Developer Portfolio & Recruitment Platform

## Overview
A platform connecting software developers with recruiters through three applications:
- Developer Portal
- Recruiter Portal
- Admin Dashboard

---

## Applications

### Developer Portal
Features:
- **Landing Page**: Entry point at `/` with role selection ("Start Your Developer Portfolio" or "Switch to Recruiter Portal")
- **Developer Registration**: `/register/developer` with fields: name, email, password, github (optional), portfolio (optional)
- Portfolio management (projects, GitHub links, live URLs)
- Resume builder
- Theme engine for resumes
- Public shareable resume link
- Privacy settings (public/private toggle)
- Analytics dashboard (profile views)
- Notifications for recruiter interactions
- Cross-portal link navigation to Recruiter Portal

---

### Recruiter Portal
Features:
- **Landing Page**: Entry point at `/` with role selection ("Register as Recruiter" or "Switch to Developer Portal")
- **Recruiter Registration**: `/register/recruiter` with fields: name, email, password, companyName, jobTitle
- Recruiter account authentication
- Developer directory listing
- Advanced filtering (skills, experience)
- Direct messaging system
- Cross-portal link navigation to Developer Portal

---

### Admin Dashboard
Features:
- Manage resume themes
- Platform analytics
- User statistics
- Theme usage tracking

---

## Tech Stack
Frontend:
- Next.js (independent project per portal)
- Tailwind CSS

Backend:
- NestJS (REST API, separate backend project)

Database:
- PostgreSQL

ORM:
- Prisma (TypeORM currently in use; migration planned for future phase)

## Authentication & Registration
- Backend (`developer-platform-api/src/auth`) supports role-based registration with role-specific field validation
- `RegisterDto`: Requires `role` field ('developer' | 'recruiter') and conditional fields per role
  - Developer: optional `github`, `portfolio`
  - Recruiter: required `companyName`, `jobTitle`
- Each portal enforces role consistency: developer-portal registers only developers, recruiter-portal registers only recruiters
- JWT-based authentication with role-based access control (RBAC)

## Project Model
- Develop each portal as an independent frontend project with its own landing page and registration flow.
- Develop backend as a separate API project.
- Connect all portals to the backend API through REST.
- Keep service configuration isolated per project (.env.local).
- Support cross-portal navigation via link-based redirects (new tab) for role changes.
- Each portal handles post-registration redirects to its own dashboard (no cross-portal navigation after sign-up).

## Local Development Ports
- Developer Portal: 3001
- Recruiter Portal: 3002
- Admin Dashboard: 3003
- Platform API Service: 5000
- PostgreSQL: 5432

## Current Execution Update (May 2026)

### GitHub Readiness
- Root repository collaboration files were added (`.gitignore`, `.editorconfig`, `.gitattributes`, `CODEOWNERS`, `CONTRIBUTING.md`).
- CI workflows were added with path-based triggers for:
  - `developer-portal`
  - `recruiter-portal`
  - `developer-platform-api`

### Shadcn/UI Adoption
- Strategy in execution: **per-portal first**.
- Bootstrapped shadcn in:
  - `developer-portal`
  - `recruiter-portal`
- First component migration slice completed:
  - Login forms now use shadcn `Input` and `Label` components.

### Deferred/Follow-up
- Admin dashboard shadcn rollout.
- shared-ui-lib consolidation into a stable Turbopack-compatible package boundary.
