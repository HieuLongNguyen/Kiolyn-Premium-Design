---
name: Kiolyn i18n content system
description: How the Kiolyn landing page localizes page content across EN/VI/ZH/JA/TH
---

# Kiolyn i18n content
Page content (hardware, kitAdvisor, blog) lives in `artifacts/kiolyn/src/lib/content/{en,vi,zh,ja,th}.json`, shallow-spread into `dictionaries` in `src/lib/i18n.tsx`.

- **en.json is the source of truth.** When adding/changing any page string, add the key to en.json first, then add the SAME key to all four locale files. Missing keys fall back to EN (safe but ships English text).
- **All locale files must keep key parity with en.json** (same keys, nesting, array lengths/order). Verify with a path-diff script before finishing.
- `t(key)` → string, `tList(key)` → string[], `tRaw<T>(key)` → raw value (use for arrays of objects like article sections/product specs). Dotted paths resolve numeric array indices, e.g. `blog.updates.items.0.version`.
- **Never translate brand/product/company names or technical specs.** Keep byte-for-byte: Kiolyn, Kiolyn POS, Chacha POS Inc, PAX A920(/Pro), Star SP700, Epson TM-U220, Sushi Kai, Pepper & Co., Glow Salon, DoorDash, Deliverect, NMI, version strings, dimensions, units. Keep them static in component config, not in the t() dictionaries, where practical.

**Why:** the system has no translation runtime — it is hand-maintained static JSON, so drift between locales silently degrades to English and brand names getting translated looks broken.
