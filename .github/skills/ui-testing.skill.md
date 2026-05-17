# UI Testing & Monitoring Skill

## Overview
This skill provides automated assistance for testing, validating, and monitoring all User Interfaces (UI) across the multi-portal platform (`developer-portal`, `recruiter-portal`, `admin-dashboard`). It ensures that React components built with Next.js and Tailwind CSS function correctly, look consistent, and meet accessibility standards without manual verification.

## Prerequisites
- Next.js frontend applications (`developer-portal`, `recruiter-portal`, `admin-dashboard`)
- Tailwind CSS for styling
- Testing libraries configured (e.g., Jest, React Testing Library, Cypress/Playwright)
- Node.js environment

---

## Common Tasks & Commands

### 1. **Run Component Unit Tests**
Verify that individual React components render correctly and handle isolated interactions:

```bash
npm run test:ui
```

**What it does:**
- Runs Jest and React Testing Library suites.
- Mounts PascalCase components in a virtual DOM.
- Asserts that elements are present, styles are applied correctly, and event handlers (clicks, inputs) fire as expected.

---

### 2. **Run End-to-End (E2E) UI Tests**
Simulate user journeys (e.g., login, portfolio creation, recruiter search) across the full application:

```bash
npm run test:e2e
```

**What it does:**
- Launches Cypress or Playwright.
- Opens the Next.js apps in headless browsers.
- Navigates through multi-step workflows, interacting with the UI exactly as a user would.
- Asserts that layout, routing, and data presentation match expectations.

---

### 3. **Run Visual Regression Tests**
Ensure that code changes haven't accidentally altered the visual appearance of your UI:

```bash
npm run test:visual
```

**What it does:**
- Takes screenshots of the current UI states.
- Compares them pixel-by-pixel against baseline screenshots.
- Highlights styling drifts caused by accidental Tailwind class changes.

---

### 4. **Run Accessibility (a11y) Checks**
Verify that your UI components meet WCAG accessibility standards:

```bash
npm run test:a11y
```

**What it does:**
- Runs tools like `eslint-plugin-jsx-a11y` or `axe-core`.
- Checks for missing `aria-` attributes, incorrect contrast ratios, and keyboard navigation support.

---

## Workflow: Building & Testing a New UI Component

### Step 1: Create the Component
Create your reusable PascalCase React component using Tailwind CSS:

```tsx
// apps/developer-portal/components/ProfileCard.tsx
import React from 'react';

interface ProfileCardProps {
  name: string;
  role: string;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ name, role }) => {
  return (
    <div className="p-4 border rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-xl font-bold text-gray-800">{name}</h2>
      <p className="text-gray-600">{role}</p>
    </div>
  );
};
```

### Step 2: Write the Component Test
Create a corresponding test file to validate rendering and logic:

```tsx
// apps/developer-portal/components/ProfileCard.test.tsx
import { render, screen } from '@testing-library/react';
import { ProfileCard } from './ProfileCard';

describe('ProfileCard UI', () => {
  it('renders the name and role correctly', () => {
    render(<ProfileCard name="Jane Doe" role="Frontend Developer" />);
    
    expect(screen.getByText('Jane Doe')).toBeInTheDocument();
    expect(screen.getByText('Frontend Developer')).toBeInTheDocument();
  });
  
  it('applies the correct Tailwind structural classes', () => {
    const { container } = render(<ProfileCard name="Jane Doe" role="Dev" />);
    expect(container.firstChild).toHaveClass('p-4', 'rounded-lg');
  });
});
```

### Step 3: Run Validation
Execute the unit test to ensure the component is robust:
```bash
npm run test:ui
```

---

## Troubleshooting UI Issues

### Error: "Hydration failed because the initial UI does not match what was rendered on the server."
**Solution:** This Next.js error means the server-rendered HTML differs from the client-rendered HTML. Check if you are conditionally rendering UI based on `window` or `localStorage` without a `useEffect` hook.

### Error: "Element not found" in Testing Library
**Solution:** The UI might be rendering asynchronously. Use `await screen.findByText(...)` or `waitFor(...)` instead of `getByText(...)`.

### Error: Visual Regression Tests Failing
**Solution:** If the visual change was intentional (e.g., changing a button's Tailwind color from `bg-blue-500` to `bg-blue-600`), approve the new screenshots by updating the visual baselines:
```bash
npm run test:visual:update
```

---

## Best Practices

1. **Test Behavior, Not Implementation:** Focus testing on what the user sees and interacts with, rather than internal component state. Use `screen.getByRole` over `container.querySelector`.
2. **Responsive Testing:** Ensure your E2E tools resize the viewport (Mobile, Tablet, Desktop) to verify Tailwind's `md:`, `lg:`, `xl:` responsive breakpoints behave correctly.
3. **Reusable Components:** Keep complex styling inside reusable UI components to limit the surface area of potential UI bugs.
4. **Mock External APIs:** Use tools like MSW (Mock Service Worker) during UI tests to prevent backend downtime from failing your frontend tests.
5. **Continuous Integration (CI):** Enforce `test:ui` and `test:a11y` in your GitHub Actions/CI pipelines to prevent merging broken UIs.

---

## Files & Locations

| Location | Purpose |
|------|---------|
| `apps/*/components/*.tsx` | Shared reusable UI React components |
| `apps/*/components/*.test.tsx` | Unit tests for components |
| `apps/*/cypress/e2e/*.cy.ts` | End-to-end UI tests mapping user flows |
| `tailwind.config.js` | Global UI design system and theme |

---

## Quick Reference

| Task | Command | Result |
|------|---------|--------|
| Run component tests | `npm run test:ui` | Validates isolated React components |
| Run E2E tests | `npm run test:e2e` | Runs full browser simulations |
| Test accessibility | `npm run test:a11y` | Lints for WCAG compliance |
| Visual regression | `npm run test:visual` | Compares UI pixel-by-pixel |
| Update visual baselines | `npm run test:visual:update` | Overwrites baseline images with new UI changes |