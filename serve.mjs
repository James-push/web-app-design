// Preview the gallery: node serve.mjs → http://localhost:5180/gallery.html
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };
createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '') || 'gallery.html';
  if (path.startsWith('..')) return res.writeHead(403).end();
  let body; try { body = await readFile(join(root, path)); }
  catch { return res.writeHead(404).end('Not found'); }
  res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' }).end(body);
}).listen(5180, () => console.log('http://localhost:5180/gallery.html'));
