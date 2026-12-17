# Brand slots

Only these change per company. Everything else stays.

## Accent
Set `--tint`, `--tint-soft`, `--tint-strong` in `tokens.css`, with a slightly brighter dark value (as #0071e3 →
#0a84ff). Check white text on it passes 4.5:1. Ready-made, measured options: `palettes.md`. Set the `--c-tint` default to the same value.

## Logo
Two files: the colour logo for light, a white one for dark. Use `.sidebar-logo` with `.logo-light` and
`.logo-dark` images; CSS swaps them.
- Start from the largest original you have. Make the background see-through without losing the soft edges:
  remove white by un-premultiplying (alpha = 1 − min(r,g,b)/255, colour = (c − 255·(1 − a)) / a), not by a hard
  cut-out.
- White version: keep that alpha channel and set every colour to white. Don't trace or redraw it.
- Prefer SVG when one exists. Show it at ~150px wide in the sidebar, ~520px on sign-in.

## Sign-in photo
A real photo of your workplace or work, at least 2560px wide (provide HD and 4K with `srcset`). It is washed
toward white and slightly desaturated so the card and logo stay the focus. No stock people smiling at laptops.

## Promise line
One line under the logo on sign-in, in the accent's deep shade: what the system is for, in the company's words.

## Words
Plain sentences, the user's own nouns, sentence case, no exclamation marks, no codes.
Buttons say what they do ("Move", "Save changes", "Sign out"). Errors say what to do next.
