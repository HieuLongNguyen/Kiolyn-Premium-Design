---
name: Kiolyn i18n
description: How localization works in the kiolyn landing page and what is intentionally left untranslated.
---

The kiolyn landing page has a lightweight i18n system in `src/lib/i18n.tsx`: `I18nProvider` + `useI18n()` exposing `{ lang, setLang, t }`. `t(key, vars?)` resolves dotted paths against the active locale dict with per-key fallback to EN, and supports `{var}` interpolation (e.g. footer year). Lang persists to localStorage `kiolyn-lang` and sets `document.documentElement.lang`. The Navbar language selector drives content.

Locales: EN and VI are fully populated. ZH and JA intentionally map to EN (no translations supplied) — selecting 中文/日本語 shows English copy by design.

**Intentionally English-only** (no translations were provided by the user): testimonial quotes/roles in Customer, FinalCTA form validation/success messages, and accessibility aria-labels (e.g. "Demo language", "Select language", "Toggle menu"). The localized surfaces are nav items, hero, the "trusted" stats block, the CTA form labels/placeholders/button/note, and footer.

**Why:** The user supplied a specific JSON of strings to translate; company names and real testimonial content should not be machine-translated.

**How to apply:** If asked to "finish" translations, the gap is the intentionally-English-only list above — add new keys for those rather than assuming the system is incomplete. Company name stays "Chacha POS Inc" across all locales.

**ZH now has its own dictionary (not an EN alias); JA still aliases EN.** The Industry (DashboardHero), Integrations and Workflow (IntegrationsSection) sections are also internationalized. Pattern for these: module-level data arrays (`features`, `integrations`, `cardData`, the bottom `benefits`) store i18n KEY-PATHS in their text fields (e.g. `"workflow.cards.kiosk.title"`, `"industry.tabs.food.bullets.0"`) instead of literal English, and each render site / sub-component calls `t(field)` to resolve. Array values are reachable by index in the dotted path (`...bullets.0`) because JS arrays index by string key; there is also a `tList(key)` helper that returns `string[]` with EN fallback. Each sub-component that renders card text (IntegrationCard, BigCard, PosHubCard, WorkflowCardItem) must call `useI18n()` itself. Per-locale dicts are PARTIAL — any missing key (incl. whole sections for VI/JA) falls back to EN via `t()`/`tList()`, so only add the strings actually provided. Brand names (DoorDash, NMI, PAX Terminal, Deliverect) stay literal in EN even when keyed.

**Display-font / Vietnamese glyph gotcha:** The heading display font Bebas Neue has NO Vietnamese glyphs — diacritic letters fall back to the browser default and look broken. Fix in place: headings use `fontFamily: "var(--app-font-serif)"` (a CSS var, NOT a hardcoded `'Bebas Neue'` string), and `html[lang="vi"]` overrides `--app-font-serif` to `'Oswald'` (condensed, supports Vietnamese) in `src/index.css`. Any NEW heading must use `var(--app-font-serif)`, never a hardcoded font, or it will break in Vietnamese. The hero highlight uses a `{{...}}` marker in the i18n string, parsed in Hero.tsx into a teal `<span>`, so each locale picks its own highlighted word.
