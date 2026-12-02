#!/usr/bin/env node
// Shows the place on an archival scan that a Predok citation rests on. Node 20+, no dependencies.
//
//   node region.mjs <citations.json> --of <I…|E…|T…> [--cite C…] [--out region.html] [--lang uk|en]
//                   [--pad 0.04] [--max 5] [--no-fetch]      (--help lists the options)
//
// <citations.json> is the `structuredContent` of the `citations` tool of the predok MCP server
// ({"citations":[…]}), or just its `citations` array. Save it to a file exactly as received.
// Each citation has page, frame, url and regions[]; a region has of, kind (record|line|word), box
// [x0,y0,x1,y1] in fractions 0–1 from the top left corner of the IMAGE, optional text, origin and
// image {url,width,height,md5?}. The box belongs to image.url, not to the citation's url.
//
// What it does:
//  - picks the regions of `--of` (and `--cite`); without `--of` takes all, at most --max (never a batch);
//  - tries to download image.url (20 s, 25 MB, must be an image; never logs in, sends no cookies; only http(s),
//    never this computer or the local network, up to 5 redirects each checked the same way);
//    on success checks md5 (only when the server gave one) and the real size, and embeds the image,
//    so the page is one self-contained file; on failure the page links the image by address instead
//    and says so;
//  - writes one HTML page (crop with the box outlined, the whole page with the box, transcription,
//    frame, link to the citation) and prints a plain-words description on stdout, which is the
//    fallback when the page cannot be shown. Everything from the server is escaped as data.
//  - exit code 0 also when nothing could be shown (no regions): the words say so.
import fs from 'node:fs';
import crypto from 'node:crypto';
import dns from 'node:dns/promises';
import net from 'node:net';

const USAGE = `usage: node region.mjs <citations.json> [--of <I…|E…|T…>] [--cite C…] [--out file.html] [--lang uk|en]
                        [--pad 0.04] [--max 5] [--no-fetch]
  <citations.json>  structuredContent of the \`citations\` tool (or its citations array), as received
  --of <id>         only regions of this person, event or tie
  --cite <ref>      only this citation
  --out <file>      page to write (default scan-region-<id>.html in the current folder)
  --lang uk|en      language of the page and the words (default en)
  --pad <0-0.3>     padding around the box, a fraction of the page (default 0.04)
  --max <n>         most fragments shown (default 5)
  --no-fetch        do not download the image; the page links it by address
  -h, --help        this text`;
const a = process.argv.slice(2);
const die = (m) => { console.error(m); process.exit(2); };
if (a.includes('--help') || a.includes('-h')) { console.log(USAGE); process.exit(0); }
const opt = (n, d) => { const i = a.indexOf('--' + n); if (i < 0) return d; const v = a[i + 1]; if (v === undefined || v.startsWith('--')) die(`--${n} needs a value\n${USAGE}`); a.splice(i, 2); return v; };
const flag = (n) => { const i = a.indexOf('--' + n); if (i < 0) return false; a.splice(i, 1); return true; };
const of = opt('of'), cite = opt('cite'), lang = opt('lang', 'en') === 'uk' ? 'uk' : 'en';
const pad = Math.max(0, Math.min(0.3, Number(opt('pad', '0.04')) || 0));
const max = Math.max(1, Number(opt('max', '5')) || 5);
let out = opt('out');
const noFetch = flag('no-fetch');
const allowLocal = flag('allow-local'); // for checks against a local test server; not for real archives
const bad = a.find((x) => x.startsWith('-'));
if (bad) die(`unknown option ${bad}\n${USAGE}`);
const file = a[0];
if (!file) die(USAGE);
if (a.length > 1) die(`unexpected argument ${a[1]}\n${USAGE}`);
const slug = (v) => String(v ?? '').toLowerCase().replace(/[^a-z0-9-]/g, '') || 'x';

const T = {
  uk: { title: 'Фрагмент скана', frame: 'кадр', page: 'сторінка', cite: 'Цитування', crop: 'Фрагмент', whole: 'Уся сторінка',
    open: 'Відкрити скан', noimg: 'Зображення не вдалося завантажити; це посилання відкриє його, якщо архів пускає.',
    md5bad: 'Сума скана не збігається з тією, що дав Предок: скан міг змінитись, рамка може не збігатись.',
    sizebad: 'Розміри зображення інші, ніж у Предка; рамка перерахована в частках.',
    box: 'рамка', on: 'на зображенні', kinds: { record: 'запис', line: 'рядок', word: 'слово' }, none: 'Для цього цитування Предок не дав фрагмента скана.',
    of: 'для', embedded: 'зображення вбудовано' },
  en: { title: 'Scan region', frame: 'frame', page: 'page', cite: 'Citation', crop: 'Region', whole: 'Whole page',
    open: 'Open the scan', noimg: 'The image could not be downloaded; this link opens it if the archive allows.',
    md5bad: 'The scan checksum differs from the one Predok gave: the scan may have changed and the box may not line up.',
    sizebad: 'The image has other dimensions than Predok recorded; the box is recomputed in fractions.',
    box: 'box', on: 'on the image', kinds: { record: 'record', line: 'line', word: 'word' }, none: 'Predok gave no scan region for this citation.',
    of: 'for', embedded: 'image embedded' },
}[lang];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : '');
const n6 = (x) => String(Math.round(x * 1e6) / 1e6);

let raw;
try { raw = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { die(`cannot read ${file}: ${e.code || e.message}`); }
const cits = Array.isArray(raw) ? raw : (raw.structuredContent?.citations || raw.citations || []);
let items = [];
for (const c of cits) {
  if (cite && String(c.ref).toLowerCase() !== cite.toLowerCase()) continue;
  for (const r of Array.isArray(c.regions) ? c.regions : []) {
    if (of && String(r.of).toLowerCase() !== of.toLowerCase()) continue;
    const b = r.box;
    if (!Array.isArray(b) || b.length !== 4 || b.some((v) => typeof v !== 'number' || !(v >= 0 && v <= 1)) || !(b[2] > b[0]) || !(b[3] > b[1])) continue;
    if (!r.image || !safeUrl(r.image.url) || !(r.image.width > 0) || !(r.image.height > 0)) continue;
    items.push({ c, r });
  }
}
const extra = Math.max(0, items.length - max);
items = items.slice(0, max);

function imageInfo(buf) { // size from the header of PNG / JPEG / GIF / WebP; null when unknown
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) return { mime: 'image/png', w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { mime: 'image/jpeg', h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
      i += 2 + buf.readUInt16BE(i + 2);
    }
    return { mime: 'image/jpeg', w: 0, h: 0 };
  }
  if (buf.toString('latin1', 0, 3) === 'GIF') return { mime: 'image/gif', w: buf.readUInt16LE(6), h: buf.readUInt16LE(8) };
  if (buf.toString('latin1', 0, 4) === 'RIFF' && buf.toString('latin1', 8, 12) === 'WEBP') return { mime: 'image/webp', w: 0, h: 0 };
  return null;
}

// The script runs on the person's computer and the address comes from someone else's bank:
// only http(s), never this computer or the local network, every redirect checked the same way.
function privateIp(ip) {
  if (net.isIPv4(ip)) {
    const [p, q] = ip.split('.').map(Number);
    return p === 0 || p === 10 || p === 127 || (p === 100 && q >= 64 && q < 128) || (p === 169 && q === 254) ||
      (p === 172 && q >= 16 && q < 32) || (p === 192 && q === 168) || (p === 192 && q === 0) || p >= 224;
  }
  const v = ip.toLowerCase().replace(/^\[|\]$/g, '').split('%')[0];
  const m = v.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (m) return privateIp(m[1]);
  const m2 = v.match(/^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
  if (m2) { const x = parseInt(m2[1], 16), y = parseInt(m2[2], 16); return privateIp(`${x >> 8}.${x & 255}.${y >> 8}.${y & 255}`); }
  return v === '::' || v === '::1' || /^f[cd]/.test(v) || /^fe[89ab]/.test(v) || /^ff/.test(v) || /^64:ff9b:/.test(v) || /^2001:db8/.test(v);
}
async function guard(u) {
  let url;
  try { url = new URL(u); } catch { return 'not a valid address'; }
  if (!/^https?:$/.test(url.protocol)) return 'only http and https addresses are fetched';
  if (allowLocal) return null;
  const h = url.hostname.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
  if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal') || !h.includes('.') && !net.isIP(h)) return 'address of this computer or the local network is not fetched';
  if (net.isIP(h)) return privateIp(h) ? 'address of this computer or the local network is not fetched' : null;
  try {
    const found = await dns.lookup(h, { all: true });
    if (!found.length || found.some((f) => privateIp(f.address))) return 'the name points to this computer or the local network; not fetched';
  } catch { return 'the name did not resolve'; }
  return null;
}

const cache = new Map(); // image url -> result of the download, once per image
async function load(url) {
  if (cache.has(url)) return cache.get(url);
  const res = { ok: false };
  cache.set(url, res);
  if (noFetch) return res;
  try {
    let cur = url, r;
    for (let hop = 0; ; hop++) {
      const why = await guard(cur);
      if (why) return Object.assign(res, { why });
      r = await fetch(cur, { redirect: 'manual', signal: AbortSignal.timeout(20000), headers: { accept: 'image/*' } });
      if (r.status >= 300 && r.status < 400 && r.headers.get('location')) {
        if (hop >= 5) return Object.assign(res, { why: 'too many redirects' });
        cur = new URL(r.headers.get('location'), cur).href;
        continue;
      }
      break;
    }
    if (!r.ok) return Object.assign(res, { why: 'HTTP ' + r.status });
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length > 25e6) return Object.assign(res, { why: 'too large' });
    const info = imageInfo(buf);
    if (!info) return Object.assign(res, { why: 'not an image (a sign-in page?)' });
    Object.assign(res, { ok: true, buf, info, md5: crypto.createHash('md5').update(buf).digest('hex') });
  } catch (e) { res.why = String(e.message || e); }
  return res;
}

const words = [];
const cards = [];
for (const { c, r } of items) {
  const im = r.image, [x0, y0, x1, y1] = r.box;
  const got = await load(im.url);
  const notes = [];
  let src = safeUrl(im.url), embedded = false;
  if (got.ok) {
    if (im.md5 && got.md5 !== String(im.md5).toLowerCase()) notes.push(T.md5bad);
    if (got.info.w && (got.info.w !== im.width || got.info.h !== im.height)) notes.push(T.sizebad);
    if (got.buf.length <= 12e6) { src = `data:${got.info.mime};base64,${got.buf.toString('base64')}`; embedded = true; }
  } else if (!noFetch) notes.push(T.noimg + ' (' + (got.why || '?') + ')');
  const kind = T.kinds[r.kind] || r.kind;
  const px = (v, s) => Math.round(v * s);
  const line = `${c.ref}${c.page ? ' · ' + T.page + ' ' + c.page : ''}${c.frame ? ' · ' + T.frame + ' ' + c.frame : ''} — ${r.of} (${kind}): ${T.box} ${n6(x0)},${n6(y0)}–${n6(x1)},${n6(y1)} ${T.on} ${im.width}×${im.height}` +
    ` (${px(x0, im.width)},${px(y0, im.height)}, ${px(x1 - x0, im.width)}×${px(y1 - y0, im.height)} px)` + (r.text ? ` — «${r.text}»` : '') + ` ${safeUrl(im.url)}`;
  words.push(line, ...notes.map((n) => '  ! ' + n));
  // crop window = box plus padding, clamped to the image
  const cx0 = Math.max(0, x0 - pad), cy0 = Math.max(0, y0 - pad * im.width / im.height), cx1 = Math.min(1, x1 + pad), cy1 = Math.min(1, y1 + pad * im.width / im.height);
  const cw = cx1 - cx0, ch = cy1 - cy0, pc = (v) => (v * 100).toFixed(4) + '%';
  const rect = (l, t, w, h) => `left:${pc(l)};top:${pc(t)};width:${pc(w)};height:${pc(h)}`;
  const img = `<img src="${esc(src)}" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'">`;
  const citeUrl = c.ref ? 'https://predok.ai/e/' + String(c.ref).toLowerCase() : '';
  cards.push(`<section>
<h2>${esc(r.of)} · ${esc(kind)}${r.text ? ' — <q>' + esc(r.text) + '</q>' : ''}</h2>
<p class="meta">${esc(T.cite)} <a href="${esc(citeUrl)}">${esc(c.ref)}</a>${c.title ? ' · ' + esc(c.title) : ''}${c.page ? ' · ' + esc(T.page) + ' ' + esc(c.page) : ''}${c.frame ? ' · ' + esc(T.frame) + ' ' + esc(c.frame) : ''}${embedded ? '' : ''} · <a href="${esc(safeUrl(im.url))}">${esc(T.open)}</a></p>
${notes.map((n) => `<p class="warn">${esc(n)}</p>`).join('')}
<div class="crop" style="aspect-ratio:${(cw * im.width) / (ch * im.height)}"><div class="in" style="${rect(-cx0 / cw, -cy0 / ch, 1 / cw, 1 / ch)}">${img}<i style="${rect(x0, y0, x1 - x0, y1 - y0)}"></i></div></div>
<details><summary>${esc(T.whole)}</summary><div class="whole" style="aspect-ratio:${im.width / im.height}">${img}<i style="${rect(x0, y0, x1 - x0, y1 - y0)}"></i></div></details>
<p class="meta">${esc(line.replace(/ https?:\/\/\S+$/, ''))}</p>
</section>`);
}
if (!items.length) words.push(T.none);
if (extra) words.push(`(+${extra} more regions not shown; narrow with --of / --cite)`);

const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(T.title)}</title>
<style>:root{--bg:#fff;--fg:#1c1c1c;--mut:#666;--bd:#d8d8d8;--hl:#d4331f}@media(prefers-color-scheme:dark){:root{--bg:#171717;--fg:#e8e8e8;--mut:#9a9a9a;--bd:#383838;--hl:#ff6a55}}
body{margin:0 auto;max-width:960px;padding:16px;background:var(--bg);color:var(--fg);font:16px/1.45 system-ui,sans-serif}h2{font-size:1.1rem;margin:.2em 0}q{quotes:"«" "»"}
.meta{color:var(--mut);font-size:.85rem;margin:.3em 0}.warn{color:var(--hl);font-size:.9rem}a{color:inherit}section{border-top:1px solid var(--bd);padding:12px 0}
.crop,.whole{position:relative;overflow:hidden;border:1px solid var(--bd);background:#8883}.crop{max-width:100%}.in{position:absolute}.in img,.whole img{position:absolute;inset:0;width:100%;height:100%}
.crop i,.whole i{position:absolute;border:2px solid var(--hl);box-shadow:0 0 0 1px #fff8;box-sizing:border-box}.whole{max-width:480px;margin-top:8px}</style></head><body>
<h1 style="font-size:1.3rem">${esc(T.title)}</h1>${cards.join('\n') || `<p>${esc(T.none)}</p>`}${extra ? `<p class="meta">+${extra}</p>` : ''}</body></html>`;

if (items.length) {
  out ||= `scan-region-${slug(of || items[0].c.ref)}.html`;
  fs.writeFileSync(out, html);
  words.push(`page: ${out}`);
}
console.log(words.join('\n'));
