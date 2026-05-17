# Developer Portfolio & Recruitment Platform

## Project Overview
This project is a comprehensive platform designed to bridge the gap between software developers and recruiters. It consists of three distinct web applications tailored for developers, recruiters, and platform administrators.

Implementation model:
- Each frontend portal is developed as an independent project.
- The backend API is a separate NestJS project.
- All services run on different local ports and communicate over REST.

## Core Applications & Features

### 1. Developer Portal
A dedicated space for developers to build, manage, and share their professional portfolios and resumes.
* **Portfolio Management**: Add and showcase projects with titles, descriptions, GitHub repository links, and live deployment URLs.
* **Resume Builder**: Create a comprehensive online resume with sections for personal details, education, work experience, skills, achievements, and hobbies.
* **Theme Engine**: Choose from a variety of available themes to customize the look and feel of the online resume.
* **Sharing Capabilities**: Generate a public, shareable link for the resume. When visited, the public page includes an option to download the resume as a document.
* **Settings & Privacy**:
  * Toggle the visibility of the download button on the public resume.
  * Switch the resume link visibility between Public and Private.
  * Manage account security (e.g., update password).
* **Analytics Dashboard**: Track the number of profile and resume visits.
* **Notifications**: Receive in-app notifications and email alerts when contacted by a recruiter.

### 2. Recruiter Portal
A specialized application for hiring managers and recruiters to discover top talent.
* **Account Management**: Secure registration and login for recruiters.
* **Developer Directory**: Browse a list of developers registered on the platform.
* **Advanced Filtering**: Search and filter developers based on specific requirements, skills, or experience.
* **Direct Messaging**: Contact developers directly through the platform regarding job opportunities.

### 3. Admin Dashboard
An exclusive control panel for the platform owner to manage content and monitor platform health.
* **Theme Management**: Add, update, and manage resume themes available to developers.
* **Platform Analytics**: View comprehensive statistics, including:
  * Total registered users.
  * Active/logged-in user counts.
  * Total number of available themes.
  * Theme popularity rankings and usage counts.

## Technical Stack
* **Frontend**: Next.js with Tailwind CSS
* **Backend**: NestJS (REST APIs, separate project)
* **Database**: PostgreSQL
* **ORM**: TypeORM

## Local Service Ports
* **Developer Portal**: 3001
* **Recruiter Portal**: 3002
* **Admin Dashboard**: 3003
* **Platform API Service**: 5000
* **PostgreSQL**: 5432
* **Redis**: 6379

## Local Infrastructure (Podman)
Use Podman to run PostgreSQL and Redis for local backend development:

```bash
podman run -d \
  --name postgres-dev-platform \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=developer_platform \
  -p 5432:5432 \
  -v postgres-dev-platform:/var/lib/postgresql/data \
  docker.io/library/postgres:16-alpine
```

This matches the default API connection string in `developer-platform-api/.env.local`.

To run Redis:

```bash
podman run -d \
  --name redis-dev-platform \
  -p 6379:6379 \
  docker.io/library/redis:7-alpine
```

Alternative (recommended) via Makefile in `developer-platform-api`:

```bash
cd developer-platform-api
make infra-up
make infra-status
```

This starts both PostgreSQL and Redis with the same container names and ports.

## Design & UI Requirements
* **Aesthetics**: Clean, minimal, and modern design.
* **Usability**: Simple and intuitive user experience across all three portals.

## GitHub Setup (Implemented)

The repository now includes baseline GitHub collaboration and CI files:

- Root repo hygiene:
  - `.gitignore`
  - `.editorconfig`
  - `.gitattributes`
  - `CODEOWNERS`
  - `CONTRIBUTING.md`
- CI workflows:
  - `.github/workflows/developer-portal-ci.yml`
  - `.github/workflows/recruiter-portal-ci.yml`
  - `.github/workflows/developer-platform-api-ci.yml`

Workflow trigger model:

- `developer-portal` workflow runs only when `developer-portal/**` changes.
- `recruiter-portal` workflow runs only when `recruiter-portal/**` changes.
- `developer-platform-api` workflow runs only when `developer-platform-api/**` changes.

## Shadcn/UI Rollout (Kickoff)

Per-portal-first shadcn rollout has started for the frontend portals:

- Added shadcn bootstrap files in `developer-portal`:
  - `components.json`
  - `src/lib/utils.ts`
  - `src/components/ui/input.tsx`
  - `src/components/ui/label.tsx`
- Added shadcn bootstrap files in `recruiter-portal`:
  - `components.json`
  - `src/lib/utils.ts`
  - `src/components/ui/input.tsx`
  - `src/components/ui/label.tsx`
- First migration slice completed:
  - `developer-portal` login form now uses shadcn `Input` and `Label`
  - `recruiter-portal` login form now uses shadcn `Input` and `Label`

Notes:

- This kickoff intentionally avoids broad component replacement.
- Existing shared-ui-lib build-resolution issues remain and should be addressed in the next dedicated consolidation pass.