# Accessibility

- **Focus:** `:focus-visible` gets a 3px tint ring (45%); board items (add-on) use their tint stroke instead of the box.
  Never remove focus without a replacement.
- **Keyboard:** everything reachable with Tab in reading order; Enter/Space activate; Esc closes menus, sheets,
  spotlight and dialogs; Ctrl/⌘ K opens search; arrow keys move within radio groups and menus.
- **Roles used:** picture tiles and swatches are `role="radio"` in a `role="radiogroup"` with `aria-checked`;
  filter segments use `aria-pressed`; the account button has `aria-expanded`; the current nav entry has
  `aria-current="true"`; invalid fields `aria-invalid="true"` with the message tied by `aria-describedby`;
  dialogs use native `<dialog>` with `showModal()`.
- **Names:** every icon-only button has `aria-label`; avatars that stand for a person sit next to the name or carry
  `aria-label`.
- **Targets:** 32px minimum on desktop controls, 44px for primary actions and anything on a phone.
- **Contrast:** text in `--label` on surfaces; `--secondary` only for secondary text; text on user colours via
  `Motion.inkOn`. `prefers-contrast: more` strengthens separators and secondary text (in `tokens.css`).
- **Motion and transparency:** `prefers-reduced-motion` and `prefers-reduced-transparency` are handled by the
  tokens and components; don't add motion that bypasses them.
- **Colour is never the only cue:** status chips carry words; states differ by label as well as colour.
- **Icons:** one library (Lucide by default), decorative icons `aria-hidden`, icon-only buttons named.
- **Sheets:** a bottom sheet is `role="dialog"` with a name; Esc and the close button work as well as dragging.
