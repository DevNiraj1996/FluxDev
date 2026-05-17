# Copilot Instructions for Developer Platform

## Project Goal
Build a multi-portal developer-recruiter platform using:
- Next.js (frontend)
- NestJS (backend)
- PostgreSQL + Prisma

## Architecture Rules
- Use REST APIs (no GraphQL)
- Follow modular architecture in NestJS
- Separate apps:
  - developer-portal
  - recruiter-portal
  - admin-dashboard

## Coding Guidelines
- Use TypeScript everywhere
- Follow clean architecture principles
- Use DTOs and validation in NestJS
- Write reusable React components
- Use Tailwind CSS for styling

## Naming Conventions
- Components: PascalCase
- Variables: camelCase
- API routes: kebab-case

## UI Consistency & Visibility Standards ⚠️
**CRITICAL REQUIREMENT**: All portals must use light theme with guaranteed visibility.
- **NO dark mode** that applies black backgrounds
- All backgrounds must be light (`#ffffff`, `#f4efe5`, or `bg-zinc-50`)
- All text must be dark and readable
- Registration forms must have white inputs with dark text
- Never use CSS variables for backgrounds that change in dark mode

**See `.github/UI-CONSISTENCY-REQUIREMENTS.md` for complete UI standards**

## Expectations from Copilot
When generating code:
1. Always follow the defined tech stack
2. Use Prisma for DB queries
3. Add basic validation and error handling
4. Write scalable and modular code
5. Prefer reusability over duplication
6. Document all backend APIs using Swagger decorators (`@nestjs/swagger`) on controllers and DTOs

## Swagger Standards (Mandatory for Backend)
- Keep Swagger enabled in NestJS bootstrap (`src/main.ts`) using `SwaggerModule` + `DocumentBuilder`
- Expose Swagger UI at `/docs` and keep it available in local development
- For every new controller, add `@ApiTags` at controller level
- For every new route handler, add at least:
  - `@ApiOperation`
  - success response decorator (`@ApiOkResponse`, `@ApiCreatedResponse`, etc.)
  - relevant error decorators (`@ApiBadRequestResponse`, `@ApiUnauthorizedResponse`, etc.)
- For protected routes, add `@ApiBearerAuth`
- For every request DTO, add `@ApiProperty` / `@ApiPropertyOptional` so schema examples appear in docs

## Feature Priority
1. Authentication system
2. Developer portfolio
3. Recruiter search
4. Messaging system
5. Admin analytics