# Foundations

## Colour roles
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | #f5f5f7 | #000 | behind everything |
| `--canvas` | #fbfbfd | #1c1c1e | the main working area |
| `--surface` | #fff | #2c2c2e | cards, menus, dialogs |
| `--label` | #1d1d1f | #f5f5f7 | all running text |
| `--secondary` | #6e6e73 | #98989d | notes, captions, column heads |
| `--tertiary` | #86868b | #7c7c82 | hints, disabled |
| `--separator` | 14% grey | 55% grey | hairlines between rows |
| `--fill` / `--fill-2` | 12% / 20% grey | 28% / 40% | resting / hovered controls |
| `--tint` | #0071e3 | #0a84ff | the one action colour |
| `--tint-soft` / `--tint-strong` | 10% / 22% tint | 16% / 34% | selected row, link chip / strong highlight |
| `--red` `--green` `--orange` | | | destructive / success / warning only |

Translucent greys (fills, separators) work on any surface; never hard-code a grey hex in a component.

## Type
System font stack. Body 13/1.38, tracking -0.003em. Sizes: 11 caption · 12 small · 13 body · 15 strong ·
17 title · 20 drawer · 28 page · 48 hero number. Titles tighten (-0.02 to -0.03em). Numbers use
`font-variant-numeric: tabular-nums` wherever they line up.

## Space
`--gap: 16px` is the rhythm: card insets, table cell sides, drawer padding, form padding. Cards sit 12px apart;
fields 14px apart vertically and 10px across. Page padding 24px desktop, 16px phone.

## Shape and depth
Radius 12 (cards, dialogs), 8 (fields, icon buttons, menu rows), 999 (pills, badges). A card at rest has an
edge (`--shadow-card`), not a shadow. Only what floats (menu, dialog, banner, floating pill, drag ghost) gets
`--shadow-float`.

## Materials
Translucent layers with `backdrop-filter: blur() saturate(180%)`: `--sidebar-bg` (heaviest, structure),
`--material` (toolbar; content scrolls under it), `--material-thick` (drawer, menus, pills). Never stack two light
translucent layers. Reduced transparency swaps them for solids (done in `tokens.css`).

## Dark mode
Set `data-theme="dark"` on `<html>`. Same roles, Apple's dark system colours. Check every screen in both. The
segmented thumb and banner have dark variants already.

## Readable text on any colour
When the user picks a colour and text sits on it, pick black or white by WCAG luminance: `Motion.inkOn(hex)`.
Set the result as a token rather than per element.
