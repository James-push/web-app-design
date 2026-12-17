---
name: web-app-design
description: A ready design system for web systems people work in — admin panels, dashboards, internal tools, CRMs, list-and-edit screens, settings, sign-in. Apple-style shell (sidebar · stage · drawer), light and dark, a user Custom theme, tokens, components, springs and a live gallery. Use when starting a new web system or restyling an existing one, when adding a screen or component to one, or when the user asks for "our design system", "the house style", the component gallery, or for a screen to match it.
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
| `assets/` | `icons.js` (Ionicons outline, MIT), placeholder `logo.svg`, `logo-white.svg`, `photo.svg`. |
| `references/` | The why and the details: `foundations.md`, `components.md`, `patterns.md`, `motion.md`, `brand.md`, `accessibility.md`. Read the one you need. |

## Start a new web system

1. Copy `tokens.css`, `components.css`, `motion.js` and `assets/icons.js` into the project (`addons/` only if needed).
2. Fill the brand slots (`references/brand.md`): the accent (`--tint`, light and dark values), the logo in colour
   and in white, the sign-in photo, the one-line promise.
3. Add the pre-paint script from `gallery.html`'s `<head>` so the saved theme applies before first paint.
4. Build the shell from `patterns.md` (sidebar · stage · drawer), then each screen from the gallery markup.
5. Check every screen in light, dark, Custom, and at 375px wide.

## Restyle an existing one

Keep the stack, routes and data. Map its colours onto the token names, swap its buttons, fields, cards, tables
and dialogs for the classes here one kind at a time, then fix states (empty, loading, error, focus). Do not
migrate frameworks to adopt this; the CSS is plain and works with any.

## The rules, short

- **One tint.** It marks what you can act on. Status colours (red, green, orange) only for status.
- **Tone, not lines.** Surfaces step by background tone; hairlines (`.5px var(--separator)`) only between list rows.
- **16px rhythm.** Card insets, table cell sides, drawer padding: `--gap`. Cards 12px apart.
- **System font**, 13px body; hierarchy from size and weight together; tighten large text.
- **Feedback on press.** Everything tappable scales to .96 on `:active`.
- **Springs for anything touched**, critically damped by default; a little bounce only after a flick or a drop.
- **Reduced motion and transparency** are honoured everywhere (tokens and components already do it).
- **Plain sentences.** "Moved Alex Rivera to Room 2", not "Assignment updated successfully".
- **Undo over confirm.** A dialog only for what can't be undone; everything else gets the Undo banner.
- **Logo in colour and white**; dark mode is a first-class theme, never an afterthought.
- **Readable on any colour**: text on a user-picked colour uses `Motion.inkOn()`.

For general craft beyond this system: respond on press, let people interrupt any motion, prefer undo to confirmation, and keep every screen readable in both themes.
