---
name: Kiolyn pre-existing typecheck errors
description: Which typecheck errors in the kiolyn artifact are pre-existing noise vs real regressions.
---

When running `pnpm --filter @workspace/kiolyn run typecheck`, the only errors in `src/components/sections/Hero.tsx` and `src/pages/ProductsPage.tsx` are framer-motion `Type 'string' is not assignable to type 'Easing | Easing[]'` (from `ease: "..."` strings in Variants/transitions).

**Why:** These predate recent feature work and are unrelated to it.

**How to apply:** After editing kiolyn, treat errors confined to those two files (and only of the `ease`/`Easing`/`Variant` kind) as pre-existing. To check for regressions, list error files with `... typecheck 2>&1 | rg -o "src/[^(]+\(" | sort -u` — any file beyond those two, or a non-ease error in them, is yours to fix.
