# Contributing Guide

## Scope
This repository contains multiple services:
- developer-portal
- recruiter-portal
- admin-dashboard
- developer-platform-api
- shared-ui-lib

## Branch and PR
1. Create a feature branch from main.
2. Keep changes focused to one service when possible.
3. Add or update documentation in docs/ and .github/prompts/feature-sync-prompt.md for feature changes.
4. Open a Pull Request with:
   - change summary
   - test/validation evidence
   - impacted services

## Local validation
For frontend portals:
1. npm ci
2. npm run lint
3. npm run typecheck
4. npm run build

For API:
1. npm ci
2. npm run typecheck
3. npm run build

## UI rules
Follow light-theme visibility requirements in .github/UI-CONSISTENCY-REQUIREMENTS.md.
