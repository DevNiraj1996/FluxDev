#!/bin/bash

# Validation Script for Landing Pages & Role-Based Registration Implementation

echo "=========================================="
echo "IMPLEMENTATION VALIDATION REPORT"
echo "=========================================="
echo ""

# 1. Check all new files exist
echo "1. CHECKING NEW FILES EXIST..."
files_to_check=(
  "developer-portal/src/components/landing/LandingPage.tsx"
  "developer-portal/src/components/auth/DeveloperRegistrationForm.tsx"
  "developer-portal/src/utils/portal-links.ts"
  "developer-portal/src/app/(auth)/register/developer/page.tsx"
  "recruiter-portal/src/components/landing/LandingPage.tsx"
  "recruiter-portal/src/components/auth/RecruiterRegistrationForm.tsx"
  "recruiter-portal/src/utils/portal-links.ts"
  "recruiter-portal/src/components/shared/Button.tsx"
  "recruiter-portal/src/app/(auth)/register/recruiter/page.tsx"
  "developer-platform-api/src/auth/dto/register.dto.ts"
)

all_files_exist=true
for file in "${files_to_check[@]}"; do
  if [ -f "$file" ]; then
    echo "  ✓ $file"
  else
    echo "  ✗ $file MISSING"
    all_files_exist=false
  fi
done

echo ""

# 2. Check key implementations
echo "2. CHECKING KEY IMPLEMENTATIONS..."

echo "  Backend RegisterDto has 'role' field:"
grep -q "role!: \"developer\" | \"recruiter\"" developer-platform-api/src/auth/dto/register.dto.ts && echo "    ✓ FOUND" || echo "    ✗ NOT FOUND"

echo "  Backend uses @ValidateIf decorators:"
grep -q "@ValidateIf" developer-platform-api/src/auth/dto/register.dto.ts && echo "    ✓ FOUND" || echo "    ✗ NOT FOUND"

echo "  Auth Service validates recruiter fields:"
grep -q "companyName" developer-platform-api/src/auth/auth.service.ts && echo "    ✓ FOUND" || echo "    ✗ NOT FOUND"

echo "  Landing page imports in both portals:"
grep -q "import.*LandingPage" developer-portal/src/app/page.tsx && echo "    ✓ Dev Portal" || echo "    ✗ Dev Portal"
grep -q "import.*LandingPage" recruiter-portal/src/app/page.tsx && echo "    ✓ Recruiter Portal" || echo "    ✗ Recruiter Portal"

echo "  Development RegisterForm has role field:"
grep -q 'role: "developer"' developer-portal/src/components/auth/RegisterForm.tsx && echo "    ✓ FOUND" || echo "    ✗ NOT FOUND"

echo ""

# 3. Check environment setup
echo "3. CHECKING ENVIRONMENT CONFIGURATION..."
echo "  Developer Portal URLs:"
grep "PORTAL_URL" developer-portal/.env.local && echo "    ✓ CONFIGURED" || echo "    ✗ NOT CONFIGURED"

echo "  Recruiter Portal URLs:"
grep "PORTAL_URL" recruiter-portal/.env.local && echo "    ✓ CONFIGURED" || echo "    ✗ NOT CONFIGURED"

echo ""

# 4. Check TypeScript types
echo "4. CHECKING TYPESCRIPT TYPE DEFINITIONS..."
echo "  Developer Portal RegisterPayload has 'role':"
grep -q 'role: "developer" | "recruiter"' developer-portal/src/services/api.ts && echo "    ✓ FOUND" || echo "    ✗ NOT FOUND"

echo "  Recruiter Portal RegisterPayload has 'role':"
grep -q 'role: "recruiter"' recruiter-portal/src/services/api.ts && echo "    ✓ FOUND" || echo "    ✗ NOT FOUND"

echo "  Auth Contexts export 'register' method:"
grep -q "register:" developer-portal/src/context/AuthContext.tsx && echo "    ✓ Dev Portal" || echo "    ✗ Dev Portal"
grep -q "register:" recruiter-portal/src/context/AuthContext.tsx && echo "    ✓ Recruiter Portal" || echo "    ✗ Recruiter Portal"

echo ""

# 5. Check documentation
echo "5. CHECKING DOCUMENTATION UPDATES..."
grep -q "Landing Pages" docs/architecture.md && echo "  ✓ architecture.md updated" || echo "  ✗ architecture.md NOT updated"
grep -q "landing page" docs/project-plan.md && echo "  ✓ project-plan.md updated" || echo "  ✗ project-plan.md NOT updated"
grep -q "Phase 2.5" docs/tasks.md && echo "  ✓ tasks.md updated" || echo "  ✗ tasks.md NOT updated"

echo ""
echo "=========================================="
echo "VALIDATION COMPLETE"
echo "=========================================="
