# Patterns

## Shell: sidebar · stage · drawer
`.app` is a 3-column grid. Add `.has-drawer` to open the right column, `.no-sidebar` to collapse the left. The
columns animate with `--ease-out`. The drawer is a parallel panel: the page stays usable, no scrim.
- Sidebar: logo slot, `.nav` groups with `.nav-label` headings, counts on the right, account button at the foot
  with its menu opening upward (Settings, Sign out).
- Stage: `.toolbar` (title + subtitle, search button, page actions) floats over `.page`, which pads down by the
  toolbar height so content scrolls under the material.
- Phone (≤820px): the sidebar slides over (`.open`), the drawer becomes a bottom sheet with a grabber and
  detents (full / half / closed) driven by `Motion` (see motion.md).

## Dashboard
Answer first: a `.stat-grid` with the one or two numbers people open the app for, each with a meter. Then one
card per group with a `.table`; rows click through to the filtered list.

## List + edit drawer
`.page-head` (title + `.count-badge`, search field, `.segmented.mini` filter, primary Add on the right), then a
`.card` with a `.table.clickable` and `.pager`. Clicking a row selects it (`tr.is-selected`) and opens the
drawer with a `.who` card, `.kv-list`, actions, and a `.row-danger` in its own card at the bottom. Editing
happens in the drawer (`.form-grid`), Cancel/Save at its foot. Columns step out with `.opt-1/.opt-2`.

## Activity
`.table.log`: chip for the kind of change, one plain sentence, who did it as a second line, when on the right.
Newest first. Links inside the sentence jump to the thing.

## Settings
`.card.card-pad` sections: Appearance (`.tiles` Light/Dark/System), Theme (Default/Custom; Custom shows `.set-row`s
of `.swatches`), then preferences as `.set-row` + `.toggle`/`.select`. Saved per device in `localStorage`; the
pre-paint script applies them before first paint.

## Sign-in
Full-bleed photo washed toward white, logo and one-line promise on the left, a white card on the right with the
provider's own button. One column on a phone. Errors shake the card and say what to do.

## Empty, loading, error
Every list has all three. Empty: what's missing and the action that fixes it. Loading: `.bone` rows the size of
real rows, fading into content. Error: a sentence with the fix, and Retry.

## Add-on: board (optional)
Only when the system has a visual layout of slots (a map, a room plan, a schedule grid). Load `addons/board.css`.
`.canvas` with an SVG; pan and zoom with springs; `.float-pill` for zoom; `.edit-bar` across the top while
editing (title, tools, undo/redo, Cancel, Save). Items select on click and open the drawer. Dragging a person or
card onto a slot: see motion.md. Holding a dragged thing over a sidebar entry opens that view (`.drop-over`).

