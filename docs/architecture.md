# System Architecture

## High-Level Design

Frontend Services (Separate Projects):
- Developer Portal (Next.js)
- Recruiter Portal (Next.js)
- Admin Dashboard (Next.js)

Backend Service (Separate Project):
- Platform API (NestJS REST)

Database:
- PostgreSQL with Prisma ORM

Integration:
- All frontend portals consume the backend API over REST.
- Frontends do not connect directly to PostgreSQL.
- Each service has independent environment configuration and start scripts.
- Developer Portal and Recruiter Portal each have independent landing pages with role selection.
- Cross-portal navigation: Link-based redirects allow users to switch portals for alternative role registration (opens in new tab).
- Post-registration: Users are redirected to their role-appropriate dashboard on the same portal where they registered.

---

## CI and Repository Automation

GitHub workflows are configured with path-based isolation:

- `.github/workflows/developer-portal-ci.yml`
- `.github/workflows/recruiter-portal-ci.yml`
- `.github/workflows/developer-platform-api-ci.yml`

Each workflow is triggered only for changes in its corresponding service directory.

---

## Shadcn/UI Adoption Status

Rollout strategy: **per-portal first** (developer + recruiter), with incremental migration.

Current implementation:

- shadcn bootstrap present in `developer-portal` and `recruiter-portal` (`components.json`, `src/lib/utils.ts`, `ui/input`, `ui/label`).
- First migration slice complete in authentication login forms for both portals.

Deferred scope:

- Admin dashboard shadcn migration.
- shared-ui-lib-first consolidation of shadcn components.

## Local Port Allocation

- Developer Portal: 3001
- Recruiter Portal: 3002
- Admin Dashboard: 3003
- Platform API: 5000
- PostgreSQL: 5432

---

## Modules

### Auth Module
- Login/Register
- JWT Authentication

### User Module
- Developer profiles
- Recruiter profiles

### Portfolio Module
- Projects
- Resume builder

### Messaging Module
- Chat between recruiter and developer

### Analytics Module
- Profile views
- Admin stats

---

## Landing Pages & Entry Points

### Developer Portal (Port 3001)
- **Entry Point**: `/` (Landing Page)
  - Hero section: "Showcase Your Talent to Recruiters"
  - CTA: "Start Your Developer Portfolio" → `/register/developer`
  - Link: "Looking for developers? → Recruiter Portal" (opens in new tab)
- **Registration Route**: `/register/developer` → DeveloperRegistrationForm
  - Fields: name, email, password, github (optional), portfolio (optional)
  - Post-registration redirect: Developer dashboard

### Recruiter Portal (Port 3002)
- **Entry Point**: `/` (Landing Page)
  - Hero section: "Find Top Software Talent"
  - CTA: "Register as Recruiter" → `/register/recruiter`
  - Link: "Looking to showcase portfolio? → Developer Portal" (opens in new tab)
- **Registration Route**: `/register/recruiter` → RecruiterRegistrationForm
  - Fields: name, email, password, companyName, jobTitle
  - Post-registration redirect: Recruiter dashboard

### Cross-Portal Navigation
- Environment variables for portal URLs: `NEXT_PUBLIC_RECRUITER_PORTAL_URL`, `NEXT_PUBLIC_DEVELOPER_PORTAL_URL`
- Link-based navigation uses `window.open(url, '_blank')` for new tab experience
- No programmatic redirects between portals; users control portal switching

---

## Folder Structure

developer-platform-api/
├── src/
│   ├── auth/
│   ├── users/
│   ├── portfolio/
│   ├── messaging/
│   └── analytics/
├── package.json
└── .env.local

developer-portal/
├── src/
│   ├── app/
│   │   ├── page.tsx (Landing Page)
│   │   └── (auth)/
│   │       └── register/
│   │           └── developer/
│   │               └── page.tsx
│   ├── components/
│   │   ├── landing/
│   │   │   └── LandingPage.tsx
│   │   └── auth/
│   │       └── DeveloperRegistrationForm.tsx
│   ├── utils/
│   │   └── portal-links.ts
│   ├── package.json
│   └── .env.local (+ NEXT_PUBLIC_RECRUITER_PORTAL_URL)

recruiter-portal/
├── src/
│   ├── app/
│   │   ├── page.tsx (Landing Page)
│   │   └── (auth)/
│   │       └── register/
│   │           └── recruiter/
│   │               └── page.tsx
│   ├── components/
│   │   ├── landing/
│   │   │   └── LandingPage.tsx
│   │   └── auth/
│   │       └── RecruiterRegistrationForm.tsx
│   ├── utils/
│   │   └── portal-links.ts
│   ├── package.json
│   └── .env.local (+ NEXT_PUBLIC_DEVELOPER_PORTAL_URL)

admin-dashboard/
├── src/
├── package.json
└── .env.local