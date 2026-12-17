# Changelog

## 1.3.0 — 2026-12-17

- `scripts/icons.mjs`: search and save real icons from 200+ open sets via Iconify, with licences in `CREDITS.json`.
- No gradients: removed from the toolbar edge, skeletons, sign-in wash, sheet actions, theme tiles and the colour picker; checker warns on any gradient (T6).
- `references/palettes.md`: nine tested accents with light/dark values and measured contrast; new `palette` mode.

## 1.2.0 — 2026-12-17

- New `review` mode: audits and suggests for the whole app, with cross-screen consistency and scores per area.
- Phone layout: `.slide-over` menu with `.scrim`, `.sheet` bottom sheet with half/full/closed detents; Phone section in the gallery.
- Icons: Lucide by default (or the project's own Phosphor, Tabler or Heroicons); bundled Ionicons file no longer used.

## 1.1.0 — 2026-12-17

- Finish gate on every mode: placement, checker, checklist, honest report.
- `references/placement.md`: where every kind of thing goes on a screen, in a form, a table, and on a phone.
- `references/checklist.md`: 31 numbered checks (T, P, C, S, A, W) that audit reports cite.
- `scripts/check.mjs`: a no-package checker with FAIL/WARN by code and `file:line`; exits 1 on FAIL.

## 1.0.0 — 2026-12-17

- First release: tokens (light, dark, Custom), core components, `motion.js`, live gallery.
- Modes: `audit`, `suggest`, `new`, `restyle`, `add <component>`, `fix`.
- Optional add-on: `addons/board.css` for boards with drag-and-drop.
- Install with `npx skills add`, as a Claude Code plugin, or as a Codex plugin.
