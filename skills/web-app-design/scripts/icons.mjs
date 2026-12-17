#!/usr/bin/env node
// Real icons from the open icon libraries, through the Iconify API (275k+ icons, 200+ sets:
// Lucide, Material Symbols, Phosphor, Tabler, Heroicons, Fluent, Remix, Simple Icons brand logos …).
// Saves plain SVG files into the project and records each set's licence. Node 18+, no packages, no API key.
//
//   node icons.mjs sets [filter]                      list sets (prefix, name, licence, count)
//   node icons.mjs search <words> [--set lucide] [--limit 24]
//   node icons.mjs get lucide:users lucide:settings simple-icons:github [--out assets/icons] [--size 20]
//   node icons.mjs credits [--out assets/icons]       print the licence lines for the icons you saved
//
// Recommended outline sets for app UI: lucide (default), tabler, ph (Phosphor), heroicons, material-symbols, fluent.
// Brand logos: simple-icons (check each brand's own logo rules).
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const API = 'https://api.iconify.design';
const args = process.argv.slice(2), cmd = args.shift();
const flag = (n, d) => { const i = args.indexOf('--' + n); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
const json = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(`${r.status} ${url}`); return r.json(); };
const fail = (m) => { console.error(m); process.exit(1); };

async function sets(filter = '') {
  const all = await json(`${API}/collections`);
  const rows = Object.entries(all).filter(([k, v]) => !filter || (k + ' ' + v.name + ' ' + (v.category || '')).toLowerCase().includes(filter.toLowerCase()));
  for (const [k, v] of rows.sort((a, b) => b[1].total - a[1].total)) console.log(`${k.padEnd(22)} ${String(v.total).padStart(6)}  ${(v.license?.spdx || v.license?.title || '?').padEnd(12)} ${v.name}`);
  console.log(`\n${rows.length} sets`);
}

async function search(words) {
  const set = flag('set'), limit = flag('limit', '24');
  if (!words.length) fail('search needs words, e.g. search user plus');
  // the API matches whole words: try "user plus", then "user-plus", then the first word alone
  let r;
  for (const query of [words.join(' '), words.join('-'), words[0]]) {
    const q = new URLSearchParams({ query, limit: String(Math.max(32, +limit)) });
    if (set) q.set('prefixes', set);
    r = await json(`${API}/search?${q}`);
    if (r.icons.length) break;
  }
  if (!r.icons.length) return console.log('No icons found. Try other words or another --set.');
  r.icons = r.icons.slice(0, +limit);
  console.log(r.icons.join('\n'));
  console.log(`\n${r.icons.length} of ${r.total}. Preview: https://icon-sets.iconify.design/?query=${encodeURIComponent(words.join(' '))}`);
}

async function get(names) {
  const out = flag('out', 'assets/icons'), size = flag('size');
  if (!names.length) fail('get needs icon names, e.g. get lucide:users');
  await mkdir(out, { recursive: true });
  const bySet = {};
  for (const n of names) { const [p, i] = n.split(':'); if (!p || !i) fail(`"${n}" should look like set:name (lucide:users)`); (bySet[p] ||= []).push(i); }
  const info = await json(`${API}/collections?prefixes=${Object.keys(bySet).join(',')}`);
  const credits = await readFile(join(out, 'CREDITS.json'), 'utf8').then(JSON.parse).catch(() => ({}));
  for (const [p, icons] of Object.entries(bySet)) {
    for (const i of icons) {
      const q = size ? `?height=${size}` : '';
      const r = await fetch(`${API}/${p}/${i}.svg${q}`);
      const svg = await r.text();
      if (!r.ok || !svg.startsWith('<svg')) { console.log(`MISSING  ${p}:${i}  (search for it: node icons.mjs search ${i} --set ${p})`); continue; }
      const file = join(out, `${p}--${i}.svg`);
      await writeFile(file, svg.replace('<svg ', '<svg aria-hidden="true" '));
      console.log(`saved    ${file}`);
    }
    const c = info[p];
    credits[p] = { name: c?.name || p, license: c?.license?.spdx || c?.license?.title || 'unknown', url: c?.license?.url || '', author: c?.author?.name || '' };
  }
  await writeFile(join(out, 'CREDITS.json'), JSON.stringify(credits, null, 2));
  console.log('\nLicences:'); printCredits(credits);
  console.log('\nIcons use currentColor: colour them with CSS `color`. Size with width/height (16–20px in UI).');
}

const printCredits = (c) => { for (const v of Object.values(c)) console.log(`- ${v.name} by ${v.author || 'its authors'}, ${v.license}${v.url ? ' (' + v.url + ')' : ''}`); };

try {
  if (cmd === 'sets') await sets(args[0]);
  else if (cmd === 'search') await search(args);
  else if (cmd === 'get') await get(args);
  else if (cmd === 'credits') printCredits(JSON.parse(await readFile(join(flag('out', 'assets/icons'), 'CREDITS.json'), 'utf8')));
  else console.log('Usage: node icons.mjs sets [filter] | search <words> [--set lucide] | get set:name … [--out dir] [--size 20] | credits');
} catch (e) { fail(`Could not reach the icon API (${e.message}). Without network, use the project's installed icon package instead.`); }
