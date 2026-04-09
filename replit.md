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
- Sections: Hero (dashboard bg + motion), DashboardHero (interactive tabs/charts), BusinessTypes (4 image cards), Platform, Customer (carousel), Pricing, Final CTA, Footer
- Hero: dark teal background with floating dashboard image (Framer Motion parallax, mouse-tracking, fade-up text entrance, animated CTA)
- Navbar: state-switching colors (white text on dark hero, dark text when scrolled via CSS classes navbar-top/navbar-scrolled)
- Color palette: primary teal #018B8F, white, charcoal #1a1a2e
- Typography: DM Sans (headings) + Inter (body)
- Animations: Framer Motion (Hero, DashboardHero), IntersectionObserver FadeIn (other sections)
- Dependencies: framer-motion, recharts, lucide-react

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
