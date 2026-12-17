# web-app-design

A ready design system for web apps people work in: admin panels, dashboards, internal tools, CRMs, settings and
sign-in. Apple-style layout (sidebar · page · drawer), light and dark, a user Custom theme, plain CSS tokens and
components, small spring animations, and a live gallery of every part. No framework, no build step.

## Install

### Any AI coding agent (Claude Code, Codex, Cursor, Copilot and others)

```sh
npx skills add <github-owner>/web-app-design
```

This uses the open `skills` installer and asks which agents to install for.

### Claude Code by hand

Copy this folder to `~/.claude/skills/web-app-design` (all projects) or `.claude/skills/web-app-design` (one project).

### Claude.ai or the Claude desktop app

Zip this folder and upload it under Settings → Capabilities → Skills.

### ChatGPT

Create a Custom GPT or a Project, upload the files, and paste `SKILL.md` into its instructions.

### Any other tool

Put the folder in your repo and tell the assistant to read `web-app-design/SKILL.md` first (for example from
`AGENTS.md` or your editor's rules file).

## Use it without an AI

1. Copy `tokens.css`, `components.css`, `motion.js` and `assets/icons.js` into your project.
2. Set your accent colour, logo and sign-in photo (`references/brand.md`).
3. Open `gallery.html` through any static server (`node serve.mjs` works) and copy the markup you need.

`addons/board.css` is optional: only for apps with a visual board and drag-and-drop.

## What's inside

| Path | |
| --- | --- |
| `SKILL.md` | Instructions for AI assistants |
| `tokens.css` · `components.css` · `motion.js` | The system |
| `addons/board.css` | Optional board and drag-and-drop |
| `gallery.html` | Live page of every token and component |
| `references/` | Foundations, components, patterns, motion, brand, accessibility |
| `assets/` | Icons (Ionicons, MIT) and placeholder logo and photo |
