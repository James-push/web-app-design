# Placement: where things go

People find things where they found them last time. Put each kind of thing in one place, every screen.

## The screen
| Area | Holds | Never holds |
| --- | --- | --- |
| Sidebar, top | Logo (colour in light, white in dark) | Page actions |
| Sidebar, middle | Main sections in order of use; group headings for sub-lists; counts on the right | More than ~9 entries without a group |
| Sidebar, foot | The signed-in account: avatar, name, role. Its menu opens upward: Settings, Sign out | Anything else |
| Toolbar, left | Sidebar toggle, then page title with a one-line subtitle (status, last update) | Buttons before the title |
| Toolbar, right | Search (Ctrl/⌘ K), then at most two page-wide actions; the primary one last | Filters, forms |
| Page head (under toolbar) | Big page title + count badge, search field, filter (segmented), primary Add on the far right | Secondary actions next to the primary |
| Page body | The answer first (numbers, the list), then detail. One column of cards, or a table in a card | Cards inside cards |
| Drawer (right) | The selected item: heading + close (top right), a summary card, the edit form, related lists, the destructive row last in its own card | A second drawer; a scrim on desktop |
| Bottom centre, floating | The Undo banner after a change | Errors that need reading (put those inline) |
| Bottom right of a large view | Zoom / fit pill | Primary actions |

## Inside a card or form
- Title top left, its count or status top right.
- Fields in reading order; two columns only for short pairs (first/last name, from/to), long ones full width.
- Help text under its field; an error replaces the help text in red.
- Actions bottom right: Cancel, then the primary. In a phone-wide drawer, stack full-width with the primary on top.
- Destructive actions never sit beside Save: a separate `.row-danger` at the bottom, or in a menu.

## Tables
- Name column first, bold, with avatar if it's a person. Numbers right-aligned. Status as a chip. Row chevron last.
- Columns that matter least hide first on narrow screens (`.opt-1`, `.opt-2`); the name and primary value never hide.
- Row click opens the drawer. Row actions (edit, more) on the far right, quiet until hover on desktop.
- Pager under the table, inside the same card: "1–25 of 312" left, arrows right.

## Buttons
- One primary per area (a card, a dialog, a page head). Everything else is a plain `.btn`.
- Order: least to most important, left to right; the primary is last (rightmost).
- Label with a verb and the object when it isn't obvious: "Add person", "Save changes", "Sign out".
- Icon-only only for universal icons (close, search, undo, more, zoom), always with `aria-label`.

## Feedback
| What happened | Where it shows |
| --- | --- |
| A change that can be undone | Undo banner, bottom centre, 4 s |
| A change that can't be undone | Confirm dialog before, then the banner after |
| A field is wrong | Under the field, as you leave it |
| A whole form failed | Above the actions, one sentence, plus the fields marked |
| Loading a list or page | Skeleton rows in the place of the content |
| Saving | The button shows the state ("Saving…") and is disabled; nothing jumps |
| Nothing to show | Empty state in the place of the content, with the action that fixes it |

## Phone (≤ 820px)
- Sidebar becomes a slide-over menu (`.slide-over` + `.scrim`) opened from the toolbar's left menu button.
- Drawer becomes a bottom sheet (`.sheet`): opens at half, drags to full or down to close; the grabber is at the top,
  its touch area at least 44px wide; Save and Cancel stacked full width at the bottom (`.sheet-actions`).
- Toolbar wraps: title row, then search/filter row. Primary actions stay reachable with a thumb (bottom of a sheet or the page head).
- Tables drop optional columns; never scroll sideways unless it's a real data grid.
