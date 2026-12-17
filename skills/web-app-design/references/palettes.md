# Palettes

A web app needs one accent. Everything else is neutral greys (already in `tokens.css`) and three status colours.
Pick the accent from the brand, or from this list, then set the four tint tokens in light and dark.

Contrast is measured (WCAG): **white on accent** in light must be ≥ 4.5:1 (button labels); in dark the accent is
brighter, so it must be ≥ 4.5:1 **as text on the dark surface** `#1c1c1e` and ≥ 3:1 with white for bold button
labels (the same rule Apple's own dark blue follows).

| Palette | Feels | Light `--tint` | white on it | Dark `--tint` | on #1c1c1e | white on it |
| --- | --- | --- | --- | --- | --- | --- |
| **Blue** (default) | trusted, neutral, works for anything | `#0071e3` | 4.7 | `#0a84ff` | 4.66 | 3.65 |
| **Indigo** | product, modern SaaS | `#4f46e5` | 6.29 | `#7276f5` | 4.56 | 3.73 |
| **Violet** | creative, design tools | `#7c3aed` | 5.7 | `#9370f5` | 4.76 | 3.57 |
| **Ocean** | calm, data, finance | `#0369a1` | 5.93 | `#2f8fd8` | 4.89 | 3.48 |
| **Teal** | health, operations, logistics | `#0f766e` | 5.47 | `#0d9488` | 4.54 | 3.74 |
| **Green** | money in, growth, sustainability | `#15803d` | 5.02 | `#16a34a` | 5.16 | 3.30 |
| **Coral** | energetic, consumer, retail | `#c2410c` | 5.18 | `#ea580c` | 4.78 | 3.56 |
| **Crimson** | bold brands, media | `#be123c` | 6.29 | `#f0505a` | 4.86 | 3.50 |
| **Graphite** | quiet, premium, monochrome | `#1d1d1f` | 16.8 | `#f5f5f7` (label black) | 15.6 | — |

Avoid as the accent: yellow and light orange (white text fails), pure red (reads as an error), and any accent
that matches a status colour in meaning (green accent + green "success" makes success invisible — then use teal
or blue for success chips).

## Setting it

```css
:root {
  --tint: #4f46e5;
  --tint-soft: rgb(79 70 229 / .1);     /* selected row, link chip */
  --tint-strong: rgb(79 70 229 / .22);
  --c-tint: #4f46e5;                     /* Custom theme default */
}
[data-theme="dark"] {
  --tint: #7276f5;
  --tint-soft: rgb(114 118 245 / .16);
  --tint-strong: rgb(114 118 245 / .34);
}
```

Graphite: in dark set `--tint: #f5f5f7` and give `.btn.primary` `color: #000` (the one place a primary label is dark).

## Status colours (keep these whatever the accent)
| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| `--red` | `#d70015` | `#ff453a` | destructive, errors |
| `--green` | `#248a3d` | `#30d158` | success, "on" |
| `--orange` | `#b25000` | `#ffb340` | warnings, missing data |

## Neutrals
Keep the neutrals from `tokens.css` (cool Apple greys). A warm brand may warm them slightly (e.g. `--bg: #f6f5f3`,
`--label: #1f1d1a`), but never tint the surfaces with the accent, and keep text contrast ≥ 4.5:1.

## Rules
- One accent per app. No second "brand" colour on buttons, links or icons.
- Flat colours only: no gradients on surfaces, buttons, text or overlays.
- Charts: start with the accent, then use greys or one sequential scale of the accent; never a rainbow.
- Check both themes and the Custom theme after changing it (`gallery.html?theme=dark`).
