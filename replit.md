# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS v4

## Artifacts

### Kiolyn Landing Page (`artifacts/kiolyn`)
- Premium SaaS landing page inspired by Square
- Single-page, presentation-only (no backend)
- Sections: Hero (video bg), Kiolyn AI (video), Platform, Customer, Pricing, Resource, Final CTA, Footer
- Sticky navbar with smooth scrolling
- Color palette: deep teal, white, light gray, charcoal
- Typography: Playfair Display (serif headlines) + Inter (sans body)
- Scroll-triggered FadeIn animations via IntersectionObserver
- Placeholder videos with comments for easy replacement

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
