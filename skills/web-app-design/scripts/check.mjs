#!/usr/bin/env node
// web-app-design checker: reads source files and reports what breaks the system's rules.
// Usage: node scripts/check.mjs <file or folder> [...more]   (Node 18+, no packages)
// Exit code 1 when there is any FAIL. Codes match references/checklist.md.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, basename, relative } from 'node:path';

const EXT = new Set(['.html', '.htm', '.css', '.scss', '.js', '.jsx', '.ts', '.tsx', '.vue', '.svelte', '.php', '.astro']);
const SKIP = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'vendor', 'coverage']);
const SYSTEM = new Set(['tokens.css', 'components.css', 'board.css', 'motion.js', 'icons.js', 'check.mjs', 'gallery.html']);
const SCALE = new Set([11, 12, 13, 15, 17, 20, 28, 48]);

const files = [];
const walk = (p) => {
  const s = statSync(p);
  if (s.isDirectory()) { for (const n of readdirSync(p)) if (!SKIP.has(n)) walk(join(p, n)); }
  else if (EXT.has(extname(p)) && !SYSTEM.has(basename(p))) files.push(p);
};
const args = process.argv.slice(2);
if (!args.length) { console.log('Usage: node check.mjs <file or folder> [...]'); process.exit(2); }
for (const a of args) walk(a);

const out = [];
const add = (level, code, file, line, msg) => out.push({ level, code, file: relative(process.cwd(), file), line, msg });

for (const f of files) {
  const src = readFileSync(f, 'utf8'), lines = src.split(/\r?\n/), ext = extname(f);
  const isStyle = ext === '.css' || ext === '.scss';
  const markup = /\.(html?|jsx|tsx|vue|svelte|php|astro)$/.test(f);
  let primaries = 0;
  lines.forEach((l, i) => {
    const n = i + 1, code = l.replace(/\/\*.*?\*\/|\/\/.*$/g, '');
    // T1: raw colours in styles (not inside a custom-property definition, not in url(data:...))
    if ((isStyle || /style=|<style|styled|css`/.test(code)) && !/^\s*--[\w-]+\s*:/.test(code) && !/url\(/.test(code)) {
      const m = code.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/i);
      if (m && !/var\(--/.test(code.slice(0, code.indexOf(m[0])))) add('WARN', 'T1', f, n, `raw colour ${m[0]}: use a token (var(--label), var(--tint) …)`);
      if (/font-family\s*:/.test(code) && !/var\(--font\)|inherit/.test(code)) add('WARN', 'T1', f, n, 'own font-family: use var(--font)');
    }
    // T5: font sizes off the scale
    for (const m of code.matchAll(/font-size\s*:\s*(\d+(?:\.\d+)?)px/g)) if (!SCALE.has(+m[1])) add('WARN', 'T5', f, n, `font-size ${m[1]}px is off the scale (11 12 13 15 17 20 28 48)`);
    // A1: focus removed without a replacement on the same rule
    if (/outline\s*:\s*(none|0)\b/.test(code) && !/focus-visible|box-shadow/.test(code)) add('FAIL', 'A1', f, n, 'outline removed: keep a visible focus style (:focus-visible)');
    // Motion: animating layout properties
    if (/transition\s*:[^;]*\b(width|height|top|left|right|bottom|margin|padding)\b/.test(code)) add('WARN', 'S4', f, n, 'animates a layout property: animate transform/opacity instead');
    if (/(linear|radial|conic)-gradient\(/.test(code)) add('WARN', 'T6', f, n, 'gradient: use a flat colour or a token (gradients are off-system)');
    if (/!important/.test(code) && isStyle) add('WARN', 'T1', f, n, '!important: fix the selector instead');
    // C5 / W: browser dialogs and weak copy
    if (/\b(window\.)?(alert|confirm|prompt)\s*\(/.test(code) && !isStyle) add('FAIL', 'C5', f, n, 'browser alert/confirm: use .dialog for irreversible actions, the Undo banner otherwise');
    if (markup) {
      if (/>\s*(Submit|OK|Click here)\s*</i.test(l)) add('WARN', 'W2', f, n, 'vague button label: say what it does ("Save changes", "Add person")');
      if (/lorem ipsum|>\s*(TODO|TBD|Test)\s*</i.test(l)) add('FAIL', 'W5', f, n, 'placeholder text left on screen');
      if (/>[^<{]*[a-z][^<{]*!\s*</i.test(l) && !/<script|=>|!=/.test(l)) add('WARN', 'W3', f, n, 'exclamation mark in copy');
      if (/>[A-Z]{2,}(\s+[A-Z]{2,}){1,}\s*</.test(l)) add('WARN', 'W4', f, n, 'ALL CAPS label: use sentence case');
      if (/<img\b(?![^>]*\balt=)/i.test(l)) add('FAIL', 'A2', f, n, 'image without alt (use alt="" if decorative)');
      if (/class(Name)?=["'][^"']*\b(btn|button)\b[^"']*\bprimary\b/.test(l)) primaries++;
      if (/\bplaceholder=/.test(l) && !/aria-label|id=/.test(l) && !/<label/.test(lines[i - 1] || '') && !/<label/.test(l)) add('WARN', 'C4', f, n, 'placeholder may be the only label: add a visible <label>');
    }
  });
  if (markup) {
    // A2: icon-only buttons (only an <svg> or icon inside) without a name
    for (const m of src.matchAll(/<button\b([^>]*)>\s*(<svg[\s\S]*?<\/svg>|<i\b[^>]*><\/i>|\{[^}]*[Ii]con[^}]*\})\s*<\/button>/g)) {
      if (!/aria-label|title=/.test(m[1])) add('FAIL', 'A2', f, src.slice(0, m.index).split('\n').length, 'icon-only button without aria-label');
    }
    // C2: a table or list with no sign of an empty state in the same file
    if (/<table\b|\.map\(/.test(src) && !/empty|no results|nothing|no \w+ yet/i.test(src)) add('WARN', 'C2', f, 1, 'lists/tables here but no empty state found');
    if (primaries > 3) add('WARN', 'P3', f, 1, `${primaries} primary buttons in one file: one primary per area`);
  }
  if (isStyle && /@keyframes|animation\s*:/.test(src) && !/prefers-reduced-motion/.test(src)) add('WARN', 'A5', f, 1, 'animations without a prefers-reduced-motion rule');
}

const order = { FAIL: 0, WARN: 1 };
out.sort((a, b) => order[a.level] - order[b.level] || a.file.localeCompare(b.file) || a.line - b.line);
for (const r of out) console.log(`${r.level}  ${r.code}  ${r.file}:${r.line}  ${r.msg}`);
const byCode = {}; for (const r of out) byCode[r.code] = (byCode[r.code] || 0) + 1;
if (out.length > 20) console.log('\nBy check: ' + Object.entries(byCode).map(([k, v]) => `${k} ${v}`).join(' · '));
const fails = out.filter((r) => r.level === 'FAIL').length, warns = out.length - fails;
console.log(`\n${files.length} files · ${fails} FAIL · ${warns} WARN${out.length ? '' : ' · PASS'}`);
console.log('Then go through references/checklist.md by looking at the screen in light, dark and at 375px.');
process.exit(fails ? 1 : 0);
