/* Parse the monolith's HTML-string CARDS into CardBlock[] JSON. */
const fs = require('fs');
const ROOT = 'C:/Users/johan/source/repos/gta5-map';
const src = fs.readFileSync(ROOT + '/legacy/index.monolith.html', 'utf8');

const cardRe = /CARDS\[(['"])(.+?)\1\]\s*=\s*`([\s\S]*?)`;/g;
const cards = {};
let m;
while ((m = cardRe.exec(src))) cards[m[2]] = m[3];

const ENT = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&middot;/g, '·')
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&rarr;/g, '→')
    .replace(/&eacute;/g, 'é')
    .replace(/&egrave;/g, 'è')
    .replace(/&hellip;/g, '…');

const norm = (h) => ENT(h.replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ')).trim();
const stripTags = (s) => ENT(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

const texts = (html) => {
  const out = [];
  const re = />([^<>]+)</g;
  let x;
  while ((x = re.exec(html))) {
    const t = ENT(x[1]).replace(/\s+/g, ' ').trim();
    if (t) out.push(t);
  }
  return out;
};

function splitSections(html) {
  const marks = [];
  const push = (re, kind) => {
    const r = new RegExp(re, 'g');
    let x;
    while ((x = r.exec(html))) marks.push({ i: x.index, kind });
  };
  push('<div style=["\']position:relative;background:#0d1117', 'header'); // character portrait header
  push('<div style=["\']background:#1a1a2e;padding:1\\.5rem 1\\.5rem 1rem', 'header');
  push('<div style=["\']padding:1\\.25rem 1\\.5rem', 'section');
  marks.sort((a, b) => a.i - b.i);
  const secs = [];
  for (let k = 0; k < marks.length; k++) {
    secs.push({
      kind: marks[k].kind,
      html: html.slice(marks[k].i, k + 1 < marks.length ? marks[k + 1].i : html.length),
    });
  }
  return secs;
}

function parseHeader(h, cardName) {
  const icon = (h.match(/font-size:22px;?["']>([^<]+)<\/div>/) || [])[1];
  const tag = (h.match(/text-transform:uppercase;[^"']*["']>([^<]+)<\/span>/) || [])[1];
  const chapter = (h.match(/color:rgba\(255,255,255,0\.[45]\)["']>([^<]+)<\/span>/) || [])[1];
  const title = stripTags((h.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1] || cardName);
  const paras = [];
  const pre = /<p[^>]*>([\s\S]*?)<\/p>/g;
  let x;
  while ((x = pre.exec(h))) paras.push(stripTags(x[1]));
  const hasPortrait = /<img [^>]*src=/.test(h);
  const b = { kind: 'header', tag: tag || 'Story', title };
  if (chapter) b.chapter = chapter;
  if (icon) b.icon = icon.trim();
  if (hasPortrait) b.portraitKey = cardName;
  // last <p> is the descriptive subtitle; an earlier "Born ... · Age ..." line becomes a lede
  if (paras.length) b.subtitle = paras[paras.length - 1];
  const extraProse = paras.slice(0, -1).filter(Boolean);
  return { header: b, extraProse };
}

const sectionLabel = (s) => {
  const m2 = s.match(/text-transform:uppercase;color:var\(--muted\);margin-bottom:[^"']*["']>([^<]+)<\/div>/) ||
    s.match(/["']>([A-Z][A-Za-z /&'-]{2,40})<\/div><div style=["']display:flex;flex-direction:column/);
  return m2 ? ENT(m2[1]).trim() : null;
};

function parseStatGrid(s) {
  const start = s.search(/grid-template-columns:repeat\(\d,1fr\)/);
  let grid = s.slice(start);
  const cellCount = (grid.match(/background:var\(--color-bg-s\)/g) || []).length || 3;
  const all = texts(grid);
  const per = Math.max(2, Math.round(all.length / cellCount));
  const items = [];
  for (let k = 0; k < cellCount; k++) {
    const c = all.slice(k * per, k * per + per);
    if (!c.length) continue;
    const it = { label: c[0], value: c[1] || '' };
    if (c[2]) it.sub = c[2];
    items.push(it);
  }
  return { kind: 'statGrid', items };
}

function parseCrew(s) {
  const rows = s.split(/<div style=["'][^"']*border-radius:50%/).slice(1);
  const members = rows
    .map((r) => {
      const initials = (r.match(/flex-shrink:0;?["']>([^<]+)<\/div>/) || [])[1] || '';
      const name = (r.match(/font-weight:500;color:var\(--text\);?["']>([^<]+)<\/div>/) || [])[1] || '';
      const role = (r.match(/font-size:11px;color:var\(--muted\);?["']>([^<]+)<\/div>/) || [])[1] || '';
      const badge = (r.match(/<span[^>]*>([^<]+)<\/span>/) || [])[1];
      const o = {
        initials: ENT(initials).trim(),
        name: ENT(name).trim(),
        role: ENT(role).trim(),
      };
      if (badge) o.badge = ENT(badge).trim();
      return o;
    })
    .filter((mm) => mm.name || mm.initials);
  return { kind: 'crew', members };
}

function parseSteps(s, label) {
  const ps = [];
  const re = /<p style=["']font-size:13px;color:var\(--text\)[^"']*["']>([\s\S]*?)<\/p>/g;
  let x;
  while ((x = re.exec(s))) ps.push(stripTags(x[1]));
  return {
    kind: 'steps',
    title: label || 'Details',
    variant: /flow|timeline/i.test(label || '') ? 'timeline' : 'numbered',
    steps: ps,
  };
}

function parseCallout(s) {
  const p = s.match(/rgba\(247,201,72,0\.06\)[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/);
  return p ? { kind: 'prose', callout: true, text: stripTags(p[1]) } : null;
}

function parseCard(html, cardName) {
  const h = norm(html);
  const blocks = [];
  for (const sec of splitSections(h)) {
    if (sec.kind === 'header') {
      const { header, extraProse } = parseHeader(sec.html, cardName);
      blocks.push(header);
      for (const t of extraProse) blocks.push({ kind: 'prose', text: t });
      continue;
    }
    const label = sectionLabel(sec.html);
    const grid = /grid-template-columns:repeat\(\d,1fr\)/.test(sec.html);
    const allCircles = (sec.html.match(/border-radius:50%/g) || []).length;
    const numBadges = (sec.html.match(/width:22px;height:22px;border-radius:50%/g) || []).length;
    const avatars = allCircles - numBadges;
    const numbered =
      /color:#f7c948;?["']>\d+<\/span>/.test(sec.html) || /flow/i.test(label || '');
    const calloutOnly = !label && /rgba\(247,201,72,0\.06\)/.test(sec.html);

    const cr = avatars >= 2 ? parseCrew(sec.html) : null;

    if (grid) {
      blocks.push(parseStatGrid(sec.html));
      const c = parseCallout(sec.html);
      if (c) blocks.push(c);
    } else if (numbered) {
      blocks.push(parseSteps(sec.html, label));
      const c = parseCallout(sec.html);
      if (c && !/flow/i.test(label || '')) blocks.push(c);
    } else if (cr && cr.members.length) {
      blocks.push(cr);
    } else if (/base stat/i.test(label || '')) {
      const t = texts(sec.html).filter((x) => x !== label);
      const rows = [];
      for (let i = 0; i + 1 < t.length; i += 2) rows.push({ k: t[i], v: t[i + 1] });
      blocks.push({ kind: 'keyValue', title: label, rows });
    } else if (calloutOnly) {
      const c = parseCallout(sec.html);
      if (c) blocks.push(c);
    } else if (label) {
      const ps = texts(sec.html).filter((t) => t !== label);
      blocks.push({ kind: 'prose', title: label, text: ps.join(' — ') });
    } else {
      const c = parseCallout(sec.html);
      if (c) blocks.push(c);
    }
  }
  return blocks;
}

const NAMES = [
  'The Paleto Score',
  'Prologue – Ludendorff',
  'Franklin and Lamar',
  'Repossession',
  'Complications',
  'Father/Son',
  'Marriage Counseling',
  "Daddy's Little Girl",
  'Friend Request',
  'Casing the Jewel Store',
  'The Jewel Store Job',
  'Michael De Santa',
  'Franklin Clinton',
  'Trevor Philips',
];

const result = {};
for (const n of NAMES) {
  if (!cards[n]) {
    console.error('MISSING', n);
    continue;
  }
  result[n] = parseCard(cards[n], n);
}
fs.writeFileSync(__dirname + '/cards.parsed.json', JSON.stringify(result, null, 2));
console.log('parsed', Object.keys(result).length, 'cards');
