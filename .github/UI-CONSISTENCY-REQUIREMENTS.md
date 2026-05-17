# UI Consistency & Visibility Requirements

## Overview
All portals in this developer-recruiter platform must maintain consistent, professional UI with guaranteed visibility and readability. This document establishes the UI standards that LLMs must follow when creating or modifying components.

## Critical UI Rules

### 1. Light Theme Enforcement
- **All portals MUST use light theme regardless of system dark mode preference**
- DO NOT respect `prefers-color-scheme: dark` media queries that would apply dark backgrounds
- Always use explicit light colors in CSS/Tailwind classes

#### Specific Requirements:
```css
/* ✅ CORRECT: Explicit light colors */
body {
  background: #ffffff;
  color: #171717;
}

/* ❌ WRONG: Using CSS variables that change with dark mode */
body {
  background: var(--background); /* Can become #0a0a0a in dark mode */
  color: var(--foreground);
}

/* ❌ WRONG: Dark mode media queries */
@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;  /* This creates invisible UIs */
    --foreground: #ededed;
  }
}
```

### 2. Registration & Authentication Forms
All registration and authentication forms must:
- Have **white or very light backgrounds** (`#ffffff` or Tailwind `bg-white`, `bg-zinc-50`)
- Display text in **dark colors** (`#171717`, `#1f2937`, or Tailwind `text-slate-900`, `text-black`)
- Use **contrasting input fields** (white inputs with dark borders on light backgrounds)
- Ensure all labels, placeholders, and error messages are **clearly visible**

#### Minimum Color Contrast:
- Text to background: **WCAG AA standard** (4.5:1 for normal text)
- Input borders to background: **At least 3:1 contrast**

#### Example (✅ CORRECT):
```tsx
// ✅ Light background with dark text and white inputs
<form className="bg-zinc-50 p-6"> {/* Light background */}
  <label className="text-slate-900"> {/* Dark text */}
    Name
    <input className="bg-white border-slate-300 text-slate-900" />
  </label>
</form>
```

### 3. Portal Backgrounds
- **recruiter-portal**: `bg-zinc-50` (light gray)
- **developer-portal**: `#f4efe5` (warm light beige) with `#fffdf8` surfaces
- **admin-dashboard**: `#ffffff` (pure white)

All portals must use **light background colors ONLY** - no exceptions for dark mode.

### 4. Form Component Requirements
All form inputs must have:
- **Background**: `bg-white`
- **Text Color**: `text-slate-900` or `text-black`
- **Border**: Light gray or semi-transparent dark (`border-slate-300`, `border-black/10`)
- **Focus State**: Visible outline with accent color

#### Example (✅ CORRECT):
```tsx
<input
  className="rounded-2xl border border-slate-300 bg-white px-4 py-3 
             text-slate-900 outline-none focus:border-amber-600"
/>
```

### 5. Error Messages & Alerts
- **Error backgrounds**: `bg-red-50` (light red)
- **Error text**: `text-red-700` (dark red)
- **Error borders**: `border-red-200` (light red border)

#### Example (✅ CORRECT):
```tsx
<div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
  Error message
</div>
```

## Affected Files & Standards

### recruiter-portal/src/app/globals.css
```css
/* MUST enforce light theme only */
body {
  background: #ffffff;
  color: #171717;
  font-family: Arial, Helvetica, sans-serif;
}
/* DO NOT add @media (prefers-color-scheme: dark) */
```

### developer-portal/src/app/globals.css
```css
/* Light warm theme - maintain as is */
:root {
  --background: #f4efe5;
  --foreground: #1f2937;
  --surface: #fffdf8;
}
```

### admin-dashboard/src/app/globals.css
```css
/* MUST enforce light theme only */
body {
  background: #ffffff;
  color: #171717;
  font-family: Arial, Helvetica, sans-serif;
}
/* DO NOT add @media (prefers-color-scheme: dark) */
```

## Form Pages to Monitor

- `recruiter-portal/src/app/(auth)/register/recruiter/page.tsx`
- `developer-portal/src/app/(auth)/register/developer/page.tsx`
- Admin authentication pages

## Component Requirements

### Registration Forms
- Page background must match portal theme (light)
- Form container: `bg-white` with shadow and border
- All inputs: white background with dark text
- Error states: red backgrounds with high contrast

### Navigation & Headers
- Background: Light (matching portal theme)
- Text: Dark and readable
- Hover states: Subtle light gray backgrounds

### Buttons
- Primary buttons: Use portal accent colors (e.g., `bg-amber-700`)
- Secondary buttons: Light backgrounds (`bg-slate-50/80`) with borders

## Testing Checklist for LLMs

When creating or modifying UI components:
- [ ] All form backgrounds are white or light gray
- [ ] All text is dark and has sufficient contrast
- [ ] No dark mode media queries that override light theme
- [ ] Input fields have white backgrounds
- [ ] Error messages use red with light backgrounds
- [ ] Page is readable with system dark mode ENABLED
- [ ] No black backgrounds (#000000 or #0a0a0a)
- [ ] All interactive elements are visible

## Breaking Changes to Avoid

❌ **DO NOT**:
- Add dark mode support that applies black backgrounds
- Use`prefers-color-scheme: dark` media queries
- Set body background to `#0a0a0a`, `#1a1a1a`, or any very dark color
- Use CSS variables for background color without light fallbacks
- Create components with `bg-black` or `bg-slate-950` for main containers

## Examples of Issues Fixed

### Issue: Black background on registration form
**Cause**: `@media (prefers-color-scheme: dark)` setting `--background: #0a0a0a`
**Solution**: Remove dark mode media query, use explicit `background: #ffffff`

### Issue: Text invisible in form
**Cause**: Using `var(--background)` that becomes black in dark mode
**Solution**: Use explicit light color: `background: #ffffff; color: #171717`

## References
- [WCAG Color Contrast Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum)
- [Tailwind CSS Color Reference](https://tailwindcss.com/docs/customizing-colors)
- [Web Accessibility: Readable Text](https://www.a11yproject.com/checklist/)

---

**Last Updated**: May 2026
**Applies to**: All LLMs and code generation tools working on this platform
