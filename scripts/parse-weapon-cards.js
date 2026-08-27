/* Parse the 9 weapon-category cards from src/js/data/cards.js into CardBlock[]. */
const fs = require('fs');
const ROOT = 'C:/Users/johan/source/repos/gta5-map';
const src = fs.readFileSync(ROOT + '/src/js/data/cards.js', 'utf8');

const re = /CARDS\["([^"]+)"\]\s*=\s*`([\s\S]*?)`;/g;
const WEAPONS = ['Pistol', 'SMG', 'Shotgun', 'Assault Rifle', 'LMG', 'Sniper Rifle', 'Heavy Weapon', 'Thrown', 'Melee'];
const parsed = JSON.parse(fs.readFileSync(__dirname + '/cards.parsed.json', 'utf8'));

const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
let m;
while ((m = re.exec(src))) {
  const name = m[1];
  if (!WEAPONS.includes(name)) continue;
  const h = m[2];
  const tag = (h.match(/text-transform:uppercase;[^"]*">([^<]+)<\/div>/) || [])[1] || 'Weapons';
  const title = strip((h.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1] || name);
  const subtitle = strip((h.match(/<\/h2>\s*<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '');
  const gridTitle = (h.match(/margin-bottom:10px;">([^<]+)<\/div>/) || [])[1];
  const images = [];
  const cre = /<img src="([^"]+)"[^>]*>\s*<div[^>]*>([^<]+)<\/div>/g;
  let c;
  while ((c = cre.exec(h))) images.push({ src: c[1], caption: strip(c[2]) });

  const blocks = [
    { kind: 'header', tag: tag.trim(), title, ...(subtitle ? { subtitle } : {}), icon: '🔫' },
    { kind: 'imageGrid', ...(gridTitle ? { title: gridTitle.trim() } : {}), images },
  ];
  parsed[name] = blocks;
  console.log(name, '→', images.length, 'images');
}

fs.writeFileSync(__dirname + '/cards.parsed.json', JSON.stringify(parsed, null, 2));
console.log('total cards now:', Object.keys(parsed).length);
