# Development Tasks

## Phase 1: Setup
- [x] Create separate project folders (developer-portal, recruiter-portal, admin-dashboard, developer-platform-api)
- [x] Initialize three independent Next.js portal projects
- [x] Initialize NestJS backend API project
- [x] Configure project-specific environment files
- [x] Configure Prisma + PostgreSQL in backend project
- [x] Validate all services run on distinct ports

## Phase 2: Authentication
- [x] User registration API
- [x] Login with JWT
- [x] Role-based access (developer, recruiter, admin)

## Phase 2.5: Landing Pages & Role-Based Registration UI
### Backend Enhancements
- [x] Update `RegisterDto` with required `role` field and role-specific field validation
- [x] Enhance `auth.service.ts` with role-specific field validation logic
- [x] Add Swagger documentation with role-specific registration examples in auth controller

### Developer Portal (Port 3001)
- [x] Create `src/components/landing/LandingPage.tsx` component (hero, CTA, recruiter link)
- [x] Create `src/components/auth/DeveloperRegistrationForm.tsx` component (role-specific fields + recruiter link)
- [x] Create `src/app/(auth)/register/developer/page.tsx` route
- [x] Update `src/app/page.tsx` to check auth status and render landing page or redirect to dashboard
- [x] Create `src/utils/portal-links.ts` utility for cross-portal URL generation
- [x] Add `NEXT_PUBLIC_RECRUITER_PORTAL_URL` environment variable
- [x] Implement post-registration redirect to developer dashboard

### Recruiter Portal (Port 3002)
- [x] Create `src/components/landing/LandingPage.tsx` component (hero, CTA, developer link)
- [x] Create `src/components/auth/RecruiterRegistrationForm.tsx` component (role-specific fields + developer link)
- [x] Create `src/app/(auth)/register/recruiter/page.tsx` route
- [x] Update `src/app/page.tsx` to check auth status and render landing page or apply PortalGate
- [x] Create `src/utils/portal-links.ts` utility for cross-portal URL generation
- [x] Add `NEXT_PUBLIC_DEVELOPER_PORTAL_URL` environment variable
- [x] Implement post-registration redirect to recruiter dashboard

## Phase 3: Developer Features
- [x] Create portfolio API
- [x] Resume builder UI
- [x] Theme selection

## Phase 4: Recruiter Features
- [x] Developer search API
- [x] Filtering system
- [x] Messaging system

## Phase 5: Admin Dashboard
- [x] Analytics APIs
- [x] Theme management system

## Phase 6: GitHub Setup & Shadcn Kickoff
- [x] Add root repository hygiene files (`.gitignore`, `.editorconfig`, `.gitattributes`, `CODEOWNERS`, `CONTRIBUTING.md`)
- [x] Add GitHub Actions workflows for:
	- [x] `developer-portal`
	- [x] `recruiter-portal`
	- [x] `developer-platform-api`
- [x] Bootstrap shadcn in `developer-portal`
- [x] Bootstrap shadcn in `recruiter-portal`
- [x] Migrate first shadcn component slice (login `Input` + `Label`) in both portals
- [ ] Resolve existing shared-ui-lib Turbopack module resolution issue in frontend production build
- [ ] Resolve existing frontend lint violations unrelated to shadcn kickoff