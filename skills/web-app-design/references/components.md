# Components

The markup for each is in `gallery.html`; search for the class. States listed are the ones already styled.

| Component | Classes | States / notes | Don't |
| --- | --- | --- | --- |
| Button | `.btn` + `.primary` `.danger` `.small` `.large` `.block` | hover, `:active` scale .96, `:disabled` | more than one `.primary` per area |
| Icon button | `.icon-btn` (24px svg, stroke) | hover fill, press .94, disabled | icon-only without `aria-label` |
| Link chip | `.link-chip` | a value you can jump to (a place, a record) | use for plain labels |
| Danger row | `.row-danger` | full-width destructive action at a card's foot | put it next to Save |
| SSO button | `.sso-btn` | keeps the provider's own style | restyle it in your tint |
| Field | `.field` (input, select, textarea) | focus ring inset, `aria-invalid="true"` red | placeholder as label |
| Form | `.form-grid` > `label`, `.full`, `.form-actions`, `.field-note`, `.form-error` | 2 columns, 1 on phone | instructions on how to operate a control |
| Choice cards | `.choices` > `label.choice` (radio/checkbox + title + line) | checked tint ring, disabled | use for more than ~5 options |
| Toggle | `input.toggle[type=checkbox]` | green when on | use for actions (it's a setting) |
| Segmented | `.segmented` + `.thumb` + buttons; `Motion.segmented(el)` | springing thumb, `.mini` variant with `aria-pressed` | more than 4 segments |
| Settings row | `.set-row` (label left, one control right) | hairline between rows | two controls in one row |
| Picture tiles | `.tiles` > `button.tile[role=radio]` > `.tile-art` + `.tile-label` | `aria-checked` ring | without a label under the art |
| Swatches | `.swatches` > `button.swatch[role=radio]` (`--c`), `label.swatch.more` with `input[type=color]` | checked ring | colour as the only cue elsewhere |
| Chips | `.chip` + `.tint` `.ok` `.warn` `.bad` `.strong`; `.count-badge`; `.choice-chips` | quick-pick chips with a sub line | decorate with them |
| Avatar | `.avatar` (`--c` colour, initials), `.large` | | images without fallback initials |
| Card | `.card`, `.card-pad`, `.card-head`, `.card-label`, `.card-actions` | | cards in cards |
| Who | `.who` (avatar + h3 + line) | top of a details card | |
| Label · value | `.kv-list` > `.kv` | hairline starts at the inset | |
| Stat | `.stat-grid` > `.stat` (span, b, small, `.meter`) | the answer first, big | invented numbers |
| Table | `.table` (+ `.clickable`), `.r`, `.truncate`, `.with-avatar`, `.chev`, `tr.is-selected`, `.opt-1/.opt-2` | columns hide by container width | horizontal rules on every cell |
| Pager | `.pager` | | |
| Activity log | `.table.log` (chip · sentence · `.when`) | `.what-more` second line | codes or ids in the sentence |
| Slide-over menu (phone) | `.slide-over` + `.scrim` | slides from the left, scrim closes it | on desktop (use the sidebar) |
| Bottom sheet (phone) | `.sheet` > `.grabber` + `.sheet-body` (+ `.sheet-actions`) | detents half/full/closed with `Motion` | for tiny confirmations (use a dialog) |
| Drawer | `.drawer` > `.grabber` + `.drawer-body` > `.drawer-head` | column on desktop, bottom sheet on phone | a scrim on desktop |
| Menu | `.menu` > `.menu-label`, `.menu-item` (+`small`, `.danger`), `hr` | tint on hover | more than ~8 items |
| Dialog | `dialog.dialog` > h2, p, `.dialog-actions` | pop-in, dim backdrop | for anything undoable |
| Spotlight | `.spotlight` > `.spotlight-panel` > `.spotlight-field` + `.results` > `.result` | Ctrl K / ⌘K, Esc | |
| Banner | `.banner` + button; spring it with `Motion.Value` | 4s then away | stacking several |
| Hover card | `.hover-card.show` with `dl` | grows from what it describes | for content needed on touch |
| Floating pill / edit bar | `.float-pill` (`.sep`), `.edit-bar` | over a large view (a chart, a map, a board) | |
| Empty | `.empty` (+`.good`) > h3, p, `.empty-actions` | says what to do next | "No data" alone |
| Skeleton | `.bone`, `.sk-row` | shape of what's coming | spinners for lists |
| Error | `.form-error` + `Motion.shake(el)` | plain sentence with the fix | blame the user |
| Sign-in | `.signin` > `.signin-photo` + `.signin-brand` + `.signin-card` | rise-in, shake on error | form fields for SSO-only systems |

## Add-on: board (`addons/board.css`, optional)

| Component | Classes | Notes |
| --- | --- | --- |
| Board | `.canvas`, `.c-wall`, `.c-zone`, `.item` (`.body`, `.accent`, `.tag`), `.slot.is-free/.is-taken/.is-away` | `.is-selected`; colours `--c-item`, `--c-item-accent`, `--c-free` |
| Drag | `.drag-ghost`, container `.is-dragging`, slots `.is-target` `.is-hot`, `.landed`, `.nav-item.drop-over` | see motion.md |
