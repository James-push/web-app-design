<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/wordmark-dark.svg" />
    <img src="docs/wordmark-light.svg" alt="web-app-design" width="420" />
  </picture>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-24292f?style=flat" alt="MIT License" /></a>
  &nbsp;
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-1.3.0-0071e3?style=flat" alt="Version 1.3.0" /></a>
  &nbsp;
  <img src="https://img.shields.io/badge/agents-Claude%20%C2%B7%20Codex%20%C2%B7%20Cursor-24292f?style=flat" alt="Works with Claude, Codex and Cursor" />
  &nbsp;
  <img src="https://img.shields.io/badge/no%20build-plain%20CSS%20%2B%20JS-24292f?style=flat" alt="Plain CSS and JS" />
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/shell-dark.png" />
    <img src="docs/shell-light.png" alt="An admin app built with web-app-design: sidebar, dashboard numbers, a table and a details drawer" width="100%" />
  </picture>
</p>

**web-app-design** is an Agent Skill and a ready design system for web apps people work in: admin panels,
dashboards, internal tools, CRMs, settings and sign-in. It gives your coding agent one calm, Apple-style look to
build with (sidebar · page · drawer, light and dark, a user Custom theme), plain CSS tokens and components, small
spring animations, a live gallery of every part, and modes to audit, suggest, restyle and fix screens.

<table>
  <tr>
    <td width="50%"><img src="docs/controls-light.png" alt="Buttons, form fields, toggle, segmented control, choice cards and chips" /></td>
    <td width="50%"><img src="docs/data-dark.png" alt="A people table and an activity log in dark mode" /></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/signin-light.png" alt="Sign-in page with a washed-out photo, a logo and a white card" /></td>
  </tr>
</table>

## Phone layout

<p align="center"><img src="docs/phone-light.png" alt="On a phone: the menu slides over from the left with a dimmed page behind, and details open in a bottom sheet" width="720" /></p>

Under 820px the sidebar becomes a slide-over menu and the details drawer becomes a bottom sheet that snaps to
half, full or closed, follows a flick, and keeps Save within thumb reach.

## Install

```bash
npx skills add https://github.com/James-push/web-app-design --skill "web-app-design"
```

That installs the skill with the [`npx skills`](https://github.com/vercel-labs/agent-skills) CLI and asks which
agents to add it to. It needs nothing else: no Node packages, no API keys, no build step.

<details>
<summary>Claude Code plugin</summary>

```
/plugin marketplace add James-push/web-app-design
/plugin install web-app-design@web-app-design
```

`/plugin update` upgrades it later.

</details>

<details>
<summary>Codex plugin</summary>

```bash
codex plugin marketplace add James-push/web-app-design
codex plugin add web-app-design@web-app-design
```

Start a new Codex session afterwards so the skill is loaded.

</details>

<details>
<summary>Claude.ai, Claude desktop and ChatGPT</summary>

Download the repo as a zip and take the `skills/web-app-design` folder.

- **Claude.ai / desktop:** zip that folder and upload it under Settings → Capabilities → Skills.
- **ChatGPT:** create a Custom GPT or a Project, upload the folder's files and paste `SKILL.md` into its instructions.

</details>

<details>
<summary>From a clone, linked instead of copied</summary>

Link `skills/web-app-design` into your agent's skills folder so a `git pull` updates it in place:

```bash
git clone https://github.com/James-push/web-app-design
ln -s "$PWD/web-app-design/skills/web-app-design" ~/.claude/skills/web-app-design
```

On Windows use a junction: `New-Item -ItemType Junction -Path $HOME\.claude\skills\web-app-design -Target <clone>\skills\web-app-design`.

</details>

## Modes

Type a mode after the skill name, then what to look at:

```
/web-app-design review
/web-app-design audit src/pages/users
/web-app-design suggest settings page
/web-app-design add table
```

| Mode | What it does |
| --- | --- |
| `review` | Reviews the whole app: maps every screen, runs the checker on everything, audits each screen, finds what's inconsistent across screens, scores each area, and suggests the five changes with the biggest effect, in order. Changes nothing. |
| `palette` | Suggests three colour palettes that fit the app, with measured contrast, and applies the one you pick. |
| `audit` | Checks a screen or app in light, dark and at phone width. Lists problems worst first with the fix for each, scores each area, names the top three fixes. Changes nothing. |
| `suggest` | Works out what the screen is for and proposes up to three better ways to build it, then recommends one. |
| `new` | Starts a new app: asks for name, accent, logo, sign-in and main screens, then builds the layout and screens. |
| `restyle` | Audits first, then moves an existing app onto the system one kind of component at a time, keeping its stack and data. |
| `add <component>` | Adds one component wired to real data, with its empty, loading and error states. |
| `fix` | Runs the audit and applies the fixes, smallest safe change first. |

## Checks

Every mode ends with the same finish gate, so screens come out consistent whoever builds them:

1. **Placement** — every kind of thing goes in one place ([`placement.md`](skills/web-app-design/references/placement.md)): logo and account in the sidebar, title left and actions right, one primary per area, destructive actions apart, the selected item in the drawer.
2. **Checker** — `node skills/web-app-design/scripts/check.mjs src/` reads your files and lists FAIL and WARN with `file:line`: raw colours, gradients, off-scale font sizes, removed focus outlines, icon buttons without names, images without alt, browser alerts, vague button labels, placeholder text, missing empty states, animations without reduced motion. No packages; exits 1 on FAIL so it can run in CI.
3. **Checklist** — 31 checks in six groups ([`checklist.md`](skills/web-app-design/references/checklist.md)): tokens, placement, components, themes and sizes, accessibility, words. The agent checks the screen in light, dark, Custom, 375px and 1440px and reports what it could not see.

```
FAIL  A2  src/pages/users.html:42  icon-only button without aria-label
WARN  T1  src/styles/app.css:118   raw colour #ff375f: use a token (var(--label), var(--tint) …)

12 files · 1 FAIL · 1 WARN
```

No mode: the agent follows your request using the system.

## What's inside

| Path | What it is |
| --- | --- |
| `skills/web-app-design/SKILL.md` | Instructions for the agent: the rules, the modes, how to start or restyle an app |
| `tokens.css` | Every colour, size, radius, shadow, material and easing; light, dark and Custom |
| `components.css` | Layout, buttons, fields, toggles, segmented controls, cards, tables, drawer, menus, dialogs, search, banner, states, sign-in |
| `scripts/icons.mjs` | Real icons: search and save SVGs from 200+ open sets, licences recorded |
| `scripts/check.mjs` | The checker: FAIL/WARN by checklist code, `file:line`, no packages |
| `motion.js` | Springs, flick projection, sheet detents, theme switch, readable-text helper, land and shake |
| `addons/board.css` | Optional: a visual board with drag-and-drop, for apps that need one |
| `gallery.html` | Every token and component live, with Light/Dark and Default/Custom switches |
| `references/` | Placement, palettes, done checklist, foundations, components, patterns, motion, brand and accessibility |
| `assets/` | A placeholder logo and photo to replace with your own |

## Use it without an AI

1. Copy `tokens.css`, `components.css` and `motion.js` into your project and add [Lucide](https://lucide.dev) icons (or keep Phosphor, Tabler or Heroicons if you already use one).
2. Set your accent colour, logo and sign-in photo (`references/brand.md`).
3. Open `gallery.html` through any static server (`node serve.mjs` works) and copy the markup you need.
   Add `?theme=dark` or `?only=controls` to the URL to see one theme or one section.

## Common questions

**Does it work with React, Vue, Svelte or plain HTML?**  
Yes. It is plain CSS classes and a small script, so it works in any stack. The agent keeps your framework when it restyles.

**Can I use my own brand?**  
Yes. Change the accent in `tokens.css`, put your logo (in colour and in white) and your sign-in photo in place. Everything else follows.

**Which icons does it use?**  
Real icons from the open libraries. `scripts/icons.mjs` searches 200+ sets through [Iconify](https://iconify.design) (Lucide, Phosphor, Tabler, Heroicons, Material Symbols, Fluent, brand logos from Simple Icons) and saves SVGs into your project with their licences. Lucide is the default; an app that already uses another set keeps it. Paid sites like Flaticon are used only with your licence and files.

**Which colours?**  
One flat accent, no gradients. [`palettes.md`](skills/web-app-design/references/palettes.md) has nine tested accents (Blue, Indigo, Violet, Ocean, Teal, Green, Coral, Crimson, Graphite) with light and dark values and measured contrast; `/web-app-design palette` picks three for your app.

**Does it support dark mode and accessibility?**  
Every component has a dark version, visible focus, keyboard support, and respects reduced motion, reduced transparency and higher contrast.

**Is the board required?**  
No. `addons/board.css` is only for apps with a visual board where things are dragged into places.

## License

[MIT License](LICENSE) · Copyright (c) 2026 James-push
