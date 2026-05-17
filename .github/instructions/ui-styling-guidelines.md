# UI Styling & Inspiration Guidelines

## Overview
This document outlines the essential User Interface (UI) requirements for all frontend applications (`developer-portal`, `recruiter-portal`, `admin-dashboard`). The design language of this platform is a hybrid inspired by **LinkedIn** (Professional & Card-based), **Atlassian** (Highly Functional & Interactive), and **Netflix** (Immersive, Cinematic, & Smooth). 

LLMs and developers must adhere strictly to these rules to ensure a premium, predictable, and engaging user experience.

## Core UI Requirements & Brand Inspirations

### 1. Structure & Layout (LinkedIn Inspired)
The overall structure should feel professional, organized, and clean.
- **Card-based Interface**: Use distinct white cards (`bg-white`) on a slightly off-white or light gray app background (`bg-slate-50` or `bg-zinc-100`). 
- **Borders & Shadows**: Cards should have subtle borders (`border border-slate-200`) and very light shadows (`shadow-sm`). 
- **Typography Hierarchy**: Use a clean, sans-serif font. Headers should be clear (`text-slate-900`), and secondary text should be distinct but softer (`text-slate-500`).
- **Feed & Grids**: When displaying lists of items (e.g., developer profiles, job posts), use consistent spacing (`gap-4` or `gap-6`) and clear dividers.

### 2. Functionality & Inputs (Atlassian Inspired)
Forms, buttons, and interactive elements should prioritize productivity, dense functionality, and crystal-clear user feedback.
- **Input Fields**: Inputs should default to a subtle background (`bg-slate-50` or `bg-slate-100`) that turns white on focus. 
- **Focus States (Crucial)**: Every interactive element must have a pronounced focus ring (`focus:ring-2 focus:ring-blue-600 focus:bg-white focus:outline-none`).
- **Button States**: Buttons must have clear default, hover, active, and disabled states. Primary buttons should use a strong brand color (`bg-blue-600 hover:bg-blue-700`), while secondary buttons should be subtle (`bg-slate-100 hover:bg-slate-200 text-slate-700`).
- **Feedback**: Always use distinct, semantic colors for success (`emerald-600`), warning (`amber-500`), and error (`red-600`) states.

### 3. Immersion & Polish (Netflix Inspired)
The UI should feel premium and responsive.
- **Cinematic Headers & Bold Titles**: For landing pages or profile covers, use large, bold typography (`text-4xl font-extrabold tracking-tight`).
- **Smooth Transitions**: Elements like cards should elevate smoothly on hover. Use `transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg`.
- **Dark Mode Richness**: When dark mode is applied, do **not** use absolute black (`bg-black`). Use deep, rich grays (`bg-slate-900` or `bg-zinc-900`). Ensure text contrast is impeccable (`text-slate-100` and `text-slate-400`).
- **Horizontal Scrolling/Carousels**: When applicable (e.g., "Top Developers", "Similar Roles"), implement smooth horizontal scrolling rows hiding the scrollbar (`overflow-x-auto scrollbar-hide`).

### 4. Cross-Portal Consistency
- Components (Buttons, Inputs, Modals) must look identical across the Developer Portal, Recruiter Portal, and Admin Dashboard.
- Use a unified border radius system: `rounded-lg` or `rounded-xl` for large cards, `rounded-md` for inputs and buttons.

## LLM Instruction
When generating, fixing, or refactoring React components (Next.js + Tailwind CSS):
1. **Apply the Hybrid Theme**: 
   - Start with a **LinkedIn** base: `bg-slate-50` page wrapper, `bg-white border border-slate-200 shadow-sm rounded-xl` for cards.
   - Add **Atlassian** forms: `bg-slate-50 hover:bg-slate-100 focus:bg-white focus:ring-2 focus:ring-blue-600 transition-colors` for all inputs.
   - Add **Netflix** polish: `transition-all duration-300 hover:shadow-md hover:-translate-y-1` on interactive cards or list items.

2. **Fixing Visibility/Contrast Bugs**:
   - Never use absolute `bg-black` or `text-white` unless specifically building a dedicated Dark Mode cinematic header.
   - If a user reports "black background" or "unreadable text", check global background styles (`app/layout.tsx`) and force `bg-slate-50 text-slate-900` for light themes.

3. **Tailwind Class Blueprint**:
   - **Primary Button**: `inline-flex items-center justify-center px-4 py-2 rounded-md font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 disabled:opacity-50 disabled:pointer-events-none`
   - **Standard Card**: `bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden`
   - **Interactive Card (Hoverable)**: `bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 cursor-pointer`
   - **Input Field**: `w-full px-3 py-2 rounded-md border border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors`

**Action Required from LLM**: 
Whenever you update a component's styling:
- Confirm which of the 3 brand inspirations influenced your class choices.
- Explicitly mention the Tailwind classes applied to achieve the "Atlassian input state" or the "Netflix hover animation".