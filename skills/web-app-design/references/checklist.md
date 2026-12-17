# Done checklist

Run `node scripts/check.mjs <files or folder>` first: it catches the mechanical problems. Then go through this
list by looking at the screen (in a browser if you have one). A screen is done when every line holds.
In `audit` mode, report each failed line with its number (C3, P5 …).

## Tokens and style (T)
- T1 No hard-coded colours, fonts, radii or shadows in components: only `var(--…)` from `tokens.css`.
- T2 One tint for actions; red, green, orange only for status.
- T3 Surfaces separated by tone; hairlines only between list rows.
- T4 Spacing on the 16px rhythm (`--gap`), cards 12px apart.
- T5 Type from the scale (11 · 12 · 13 · 15 · 17 · 20 · 28 · 48); numbers that line up use tabular figures.
- T6 No gradients: flat colours only, on surfaces, buttons, text and overlays.

## Placement (P) — see placement.md
- P1 Logo top of sidebar, account at its foot, nothing else in those spots.
- P2 Title on the left of the toolbar, search and page actions on the right.
- P3 One primary button per area, and it is the rightmost.
- P4 Destructive actions apart from Save (danger row or menu).
- P5 The selected item opens in the drawer, not a new page or a modal.
- P6 Feedback shows where placement.md says (banner, inline, skeleton, empty state).

## Components (C)
- C1 Each control uses the system class (`.btn`, `.field`, `.toggle`, `.segmented`, `.table`, `.dialog` …), not a one-off.
- C2 Every list or table has empty, loading and error states.
- C3 Every button has hover, pressed, disabled and focus looks; tappable things scale on press.
- C4 Forms: a visible label per field, help under it, errors inline with a fix, Cancel + primary at the bottom right.
- C5 A confirm dialog only for what can't be undone; everything undoable gets the Undo banner.
- C6 Long text truncates with an ellipsis (names, emails); nothing overflows its box.

## Themes and sizes (S)
- S1 Looks right in light and dark: no invisible text, no white boxes in dark.
- S2 Looks right in Custom with a changed accent; text on user colours uses `Motion.inkOn`.
- S3 Works at 375px wide: no sideways scroll, sidebar slides over, drawer is a bottom sheet.
- S4 Works at 1440px: content doesn't stretch into unreadable lines; tables use the width.

## Accessibility (A) — see accessibility.md
- A1 Everything works with the keyboard; Esc closes overlays; focus is always visible.
- A2 Icon-only buttons and images have names (`aria-label`, `alt`).
- A3 Text contrast at least 4.5:1 (3:1 for large text and icons).
- A4 Targets at least 32px on desktop, 44px on phones.
- A5 Reduced motion and reduced transparency respected; colour is never the only cue.

## Words (W)
- W1 Plain sentences in the user's nouns: "Moved Alex to Project B", not "Operation successful".
- W2 Buttons say what they do; no "Submit", "OK" or "Click here".
- W3 Errors say what to do next; no codes, no blame, no exclamation marks.
- W4 Sentence case everywhere; no ALL CAPS labels.
- W5 No placeholder text (lorem ipsum, "TODO", "Test") left on screen.
