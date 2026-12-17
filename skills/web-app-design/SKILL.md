---
name: web-app-design
description: A ready design system for web systems people work in — admin panels, dashboards, internal tools, CRMs, list-and-edit screens, settings, sign-in. Apple-style shell (sidebar · stage · drawer), light and dark, a user Custom theme, tokens, components, springs and a live gallery. Use when starting a new web system or restyling an existing one, when adding a screen or component to one, or when the user asks for "our design system", "the house style", the component gallery, or for a screen to match it. Modes: review (whole app), palette, audit, suggest, new, restyle, add <component>, fix.
---

# web-app-design

A complete, tested look for web systems: copy two CSS files, fill three brand slots, build screens from the
gallery. Everything here came out of a shipped internal app and was renamed to generic parts.

## Files

| File | What it is |
| --- | --- |
| `tokens.css` | Every colour, size, radius, shadow, material and easing. Light on `:root`, dark on `[data-theme="dark"]`, user colours on `[data-look="custom"]`. |
| `components.css` | All core components, generic class names, reading tokens only. |
| `addons/board.css` | **Optional.** A visual board with slots and drag-and-drop. Skip it unless the system really has a board. |
| `motion.js` | `window.Motion`: spring `Value`, spring presets, flick projection, rubber-band, pointer speed tracker, sheet detents, segmented thumb, theme switch, `inkOn`, `land`, `shake`. |
| `gallery.html` | Every token and component live, with Light/Dark/System and Default/Custom switches. Open it through any static server (or `node serve.mjs` → http://localhost:5180/gallery.html). Copy markup from it. |
| `assets/` | Placeholder `logo.svg`, `logo-white.svg`, `photo.svg` to replace with the brand's own. Icons come from a library (below). |
| `scripts/icons.mjs` | Real icons: search and download from 200+ open icon sets (Lucide, Phosphor, Tabler, Material, brand logos) with licences. |
| `scripts/check.mjs` | The checker: `node scripts/check.mjs <files or folder>` lists FAIL/WARN by checklist code with `file:line`. Node 18+, no packages. |
| `references/` | `placement.md` (where every kind of thing goes), `palettes.md` (tested accents with contrast), `checklist.md` (when a screen is done), `foundations.md`, `components.md`, `patterns.md`, `motion.md`, `brand.md`, `accessibility.md`. Read the one you need. |

## Icons

Use real icons from the open libraries, never hand-drawn SVGs. `scripts/icons.mjs` searches them all through the
Iconify API (275k+ icons from 200+ sets) and saves plain SVGs into the project with their licences:

```
node <skill>/scripts/icons.mjs search users --set lucide        # find names
node <skill>/scripts/icons.mjs get lucide:users lucide:settings --out assets/icons
node <skill>/scripts/icons.mjs sets phosphor                    # see sets and licences
```

- **Default set: Lucide.** If the project already uses Phosphor (`ph`), Tabler, Heroicons, Material Symbols or
  Fluent, keep that one. One set per app, outline style, 16–20px, `currentColor`.
- **Brand logos** (GitHub, Google, Slack …): `simple-icons:<brand>`, and follow that brand's logo rules.
- If the project installs icons as a package (`lucide-react`, `@phosphor-icons/react` …), use the package instead.
- Keep `CREDITS.json` (written by the script) and give credit where the licence asks (CC BY sets).
- **Flaticon and other paid or attribution-only sites:** only if the user has a licence and gives the files; do
  not scrape them. Put the required credit in the footer or About page.
- No network: use the installed package, or tell the user which icons are still needed.

## Phone layout

Under 820px: the sidebar becomes a **slide-over menu** (`.slide-over` + `.scrim`, opened from the toolbar's menu
button), and the details drawer becomes a **bottom sheet** (`.sheet` with a `.grabber`) with detents half · full ·
closed driven by `Motion` (spring, flick projection, rubber-band past the top). Primary actions sit at the bottom
of the sheet within thumb reach (`.sheet-actions`). See the Phone section of `gallery.html`.

## Every time: the finish gate

Whatever the mode or request, before you say a screen is done:
1. Place things by `references/placement.md`: logo and account in the sidebar, title left and actions right in the
   toolbar, one primary per area on the right, destructive actions apart, the selected item in the drawer.
2. Run `node <skill>/scripts/check.mjs <changed files>` (`<skill>` is this folder). Fix every FAIL. Fix each WARN
   or say in one line why it stays.
3. Go through `references/checklist.md` by looking at the screen: light, dark, Custom, 375px and 1440px. If you
   can open a browser, do; if not, say which checks you could not see.
4. Report: what changed, checker result (FAIL/WARN counts), checklist lines that still fail, and what to confirm.
Never report a check you did not run.

## Modes

The first word after the skill name picks a mode (`/web-app-design audit`). The rest is the target: a file,
folder, URL or screen name. No target: the screen or files the user is working on. No mode: follow the request.

### review — the whole app: audit and suggest
For a full design review of an app, not one screen. Edits nothing.
1. **Map it.** List every screen (routes, pages, templates) and the main jobs people do. Note the stack and the
   icon library in use.
2. **Run the checker on everything** (`scripts/check.mjs <src>`) and summarise by code.
3. **Audit each screen** against `references/checklist.md`, in light, dark and 375px. Keep it short per screen.
4. **Check consistency across screens:** the same thing in the same place (`references/placement.md`), one
   button style, one table style, one way to edit (drawer), one way to confirm (Undo or dialog), one icon set,
   the same words for the same things, the same empty/loading/error states.
5. **Look at the whole:** navigation (can people tell where they are and get anywhere in two steps?), the main
   jobs (how many steps each takes), the phone layout (menu as slide-over, details as bottom sheet), dark mode.
6. **Suggest** at most five app-wide changes with the biggest effect, each with the problem, the change, the
   screens it touches and the effort (S/M/L). Recommend an order.
7. **Report** as: summary (3 lines and an overall score out of 10) → scores per area (tokens, placement,
   components, states, themes, phone, accessibility, words) → per-screen findings with checklist codes → the
   cross-screen inconsistencies → the suggestions in order. Offer `fix` or `restyle` as the next step.

### palette — suggest colours
1. Read what the app is for, its audience and any brand colour (logo, site, existing CSS).
2. Offer three palettes from `references/palettes.md` (or derived from the brand colour), each with: name, why it
   fits, light and dark `--tint`, and the measured contrast (white on accent; accent on `#1c1c1e`). Reject any that
   fails. Recommend one.
3. On the user's pick, write the four tint tokens for light and dark, check the gallery or the app in both
   themes, and run the checker. Never introduce gradients or a second accent.

### audit — find problems, change nothing
1. Read the target's markup and styles; open it in a browser if one is available, in light and dark and at 375px.
2. Run `scripts/check.mjs` on the target. Then check, in this order (codes from `references/checklist.md`): tokens (hard-coded colours, sizes, shadows), layout (shell, 16px rhythm, alignment),
   components (right class, one primary per area, icon buttons named), states (empty, loading, error, disabled,
   focus), dark mode and Custom, phone width, accessibility (`references/accessibility.md`), copy (plain sentences),
   placement (`references/placement.md`).
3. Report a numbered list, worst first, grouped **Must fix / Should fix / Nice to have**. Each item: its checklist
   code, where (`file:line` or the screen part), what is wrong, the fix in one or two lines (the class or token to use).
4. End with a score out of 10 per area and the three fixes that would help most. Edit nothing.

### suggest — a better approach
1. Find what the screen is for and what people do most on it.
2. Compare it with `references/patterns.md` and `references/placement.md`. Look for the bigger wins first: wrong pattern
   (a long form that should be a list + edit drawer, a page of cards that should be a table, a confirm dialog that
   should be Undo, a settings page of loose fields that should be `.set-row`s), missing answer-first numbers,
   too many primary buttons, steps that could be one.
3. Give at most three proposals. Each: the problem it solves in one sentence, the new layout, the markup from
   `gallery.html` to use, and what it costs to change. Recommend one. Edit nothing until the user picks.

### new — start a web app
1. Ask once for: app name, accent colour (or use the default), logo files (or the placeholders), sign-in
   provider, and the main screens.
2. Copy `tokens.css`, `components.css`, `motion.js`, the icon library (and `addons/board.css` only if a board is
   needed) into the project. Set the brand slots (`references/brand.md`) and the pre-paint script.
3. Build the shell, then one screen per main section from the patterns, each with its empty, loading and error
   states. Check light, dark and 375px.

### restyle — move an existing app onto the system
1. Run **audit** first and show it.
2. Keep the framework, routes, data and behaviour. Map existing colours onto the token names.
3. Change one kind of component at a time — buttons, fields, cards, tables, dialogs, menus, then the shell —
   checking the app still works after each. Finish with states and dark mode. Report before/after per screen.

### add <component> — add one component
Find the component in `references/components.md` and its markup in `gallery.html`. Copy it, wire it to the
project's real data and events, add its states, and check it in both themes. Unknown name: list the closest ones.

### fix — audit, then repair
Run **audit**, then apply the Must fix and Should fix items, smallest safe change first, without changing
behaviour. Re-run the checker and the checklist, then report before/after counts, what was fixed, and what was
left and why.

## Start a new web system

1. Copy `tokens.css`, `components.css` and `motion.js` into the project and add the icon library (`addons/` only if needed).
2. Fill the brand slots (`references/brand.md`): the accent (from the brand or `references/palettes.md` (`--tint`, light and dark values), the logo in colour
   and in white, the sign-in photo, the one-line promise.
3. Add the pre-paint script from `gallery.html`'s `<head>` so the saved theme applies before first paint.
4. Build the shell from `patterns.md` (sidebar · stage · drawer), then each screen from the gallery markup.
5. Check every screen in light, dark, Custom, and at 375px wide.

## Restyle an existing one

Keep the stack, routes and data. Map its colours onto the token names, swap its buttons, fields, cards, tables
and dialogs for the classes here one kind at a time, then fix states (empty, loading, error, focus). Do not
migrate frameworks to adopt this; the CSS is plain and works with any.

## The rules, short

- **Flat colour.** No gradients anywhere: surfaces, buttons, text, overlays.
- **One tint.** It marks what you can act on. Status colours (red, green, orange) only for status.
- **Tone, not lines.** Surfaces step by background tone; hairlines (`.5px var(--separator)`) only between list rows.
- **16px rhythm.** Card insets, table cell sides, drawer padding: `--gap`. Cards 12px apart.
- **System font**, 13px body; hierarchy from size and weight together; tighten large text.
- **Feedback on press.** Everything tappable scales to .96 on `:active`.
- **Springs for anything touched**, critically damped by default; a little bounce only after a flick or a drop.
- **Reduced motion and transparency** are honoured everywhere (tokens and components already do it).
- **Plain sentences.** "Moved Alex Rivera to Project B", not "Assignment updated successfully".
- **Undo over confirm.** A dialog only for what can't be undone; everything else gets the Undo banner.
- **Logo in colour and white**; dark mode is a first-class theme, never an afterthought.
- **Readable on any colour**: text on a user-picked colour uses `Motion.inkOn()`.

For general craft beyond this system: respond on press, let people interrupt any motion, prefer undo to confirmation, and keep every screen readable in both themes.
