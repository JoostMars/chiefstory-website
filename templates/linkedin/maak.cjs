/* Maakt LinkedIn-beeld (1080 × 1350) uit een JSON-bestand: per slide een PNG, plus één pdf als carrousel.
   Gebruik: node templates/linkedin/maak.cjs <post.json> [uitvoermap]
   Kleuren, letters en de diagonaal komen uit brand/tokens.json; het logo uit brand/logo/.
   Uitleg en de slidetypen: templates/linkedin/README.md */
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const hier = __dirname;
const brand = path.resolve(hier, '../../brand');
const tokens = JSON.parse(fs.readFileSync(path.join(brand, 'tokens.json'), 'utf8'));

const B = 1080, H = 1350;
const HOEK = parseFloat(tokens.diagonaal.tokens.find(t => t.name === 'diagonaal-hoek').value);
const STAAND = parseFloat(tokens.diagonaal.tokens.find(t => t.name === 'diagonaal-staand').value) / 100;
const WIG = 'M17.154 0.000 L31.015 0.000 Q41.577 0.000 36.168 9.072 L7.512 57.141 Q7.000 58.000 6.000 58.000 L1.000 58.000 Q0.000 58.000 0.189 57.018 L10.021 5.892 Q11.154 0.000 17.154 0.000Z';

// ---------- tekst ----------
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// *cursief*, **vet** en \n (regelafbreking), verder niets
const inline = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>')
  .replace(/\n/g, '<br>');

// ---------- bouwstenen ----------
// Het teken staat altijd vóór het eerste woord, zoals in het logo: even hoog als de kapitalen, op de grondlijn.
const teken = (cls = '') => `<svg class="teken ${cls}" viewBox="0 0 76 58" aria-hidden="true"><path d="${WIG}"/><path d="${WIG}" transform="translate(38 0)"/></svg>`;

function diagonaal() {
  const y = H * STAAND;
  const x = B - (H - y) / Math.tan(HOEK * Math.PI / 180);
  return `<svg class="diagonaal" viewBox="0 0 ${B} ${H}" aria-hidden="true"><polygon points="${B},${y} ${B},${H} ${x.toFixed(1)},${H}"/></svg>`;
}

const tekst = s => s ? [].concat(s).map(a => `<p class="tekst">${inline(a)}</p>`).join('') : '';

// Een slide mag ook één regel tekst zijn: "**Kop.** En de rest." Het vette begin wordt de kop.
function lees(s) {
  if (typeof s !== 'string') return s;
  const m = s.trim().match(/^\*\*(.+?)\*\*\s*([\s\S]*)$/);
  return m ? { type: 'tekst', kop: m[1], tekst: m[2] || undefined } : { type: 'stelling', kop: s.trim() };
}

// ---------- slidetypen ----------
const typen = {
  // Kop in de letter van het logo, daaronder een of meer alinea's.
  tekst: s => `<h2 class="kop">${teken()}${inline(s.kop)}</h2>${tekst(s.tekst)}`,
  // Eén zin, groot.
  stelling: s => `<h2 class="kop groot">${teken()}${inline(s.kop)}</h2>${tekst(s.tekst)}`,
  // Echte uitspraak van een ander: cursieve schreef, met naam. Eén zin, letterlijk.
  citaat: s => `<blockquote class="citaat">${teken()}${inline(s.citaat)}</blockquote><p class="naam">${inline(s.naam)}${s.organisatie ? `<span>${inline(s.organisatie)}</span>` : ''}</p>`,
};

// ---------- pagina ----------
function css(donker) {
  const k = n => tokens.color.tokens.find(t => t.name === n).value[donker ? 'donker' : 'licht'];
  const font = f => `@font-face{font-family:"${f.family}";src:url("${pathToFileURL(path.join(brand, f.file))}") format("woff2");font-weight:${f.weight};font-style:${f.style};}`;
  return `${tokens.type.fonts.map(font).join('\n')}
:root{--papier:${k('papier')};--vlak:${k('vlak')};--wit:${k('wit')};--haarlijn:${k('haarlijn')};--inkt:${k('inkt')};--inkt-2:${k('inkt-2')};--ruis:${k('ruis')};--wigrood:${k('wigrood')};
    --serif:${tokens.type.families.serif};--sans:${tokens.type.families.sans};--merk:${tokens.type.families.merk};}
${fs.readFileSync(path.join(hier, 'stijl.css'), 'utf8')}`;
}

function pagina(post) {
  const donker = post.thema === 'donker';
  const slides = post.slides.map((ruw, i) => {
    const s = lees(ruw);
    const maak = typen[s.type || 'tekst'];
    if (!maak) throw new Error(`Slide ${i + 1}: onbekend type "${s.type}". Kies uit: ${Object.keys(typen).join(', ')}`);
    return `<section class="slide type-${s.type || 'tekst'}" id="s${i + 1}">${s.diagonaal ? diagonaal() : ''}<div class="inhoud">${maak(s)}</div></section>`;
  }).join('\n');
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8"><title>${esc(post.titel || post.slug || 'Chief Story')}</title><style>${css(donker)}</style></head><body>${slides}</body></html>`;
}

async function main() {
  const [bron, uitArg] = process.argv.slice(2);
  if (!bron) { console.error('Gebruik: node templates/linkedin/maak.cjs <post.json> [uitvoermap]'); process.exit(1); }
  const post = JSON.parse(fs.readFileSync(bron, 'utf8'));
  const slug = post.slug || path.basename(bron, '.json');
  const uit = path.resolve(uitArg || path.join(hier, 'uit', slug));
  fs.mkdirSync(uit, { recursive: true });
  const html = path.join(uit, `${slug}.html`);
  fs.writeFileSync(html, pagina(post));

  let chromium;
  try { ({ chromium } = require('playwright')); }
  catch { console.error('Playwright ontbreekt. Eenmalig: npm i -g playwright && npx playwright install chromium'); process.exit(1); }
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: B, height: H }, deviceScaleFactor: 2 });
  await pg.goto(pathToFileURL(html).href, { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  // waarschuw als tekst niet past
  const teVol = await pg.$$eval('.slide', ss => ss.filter(s => { const i = s.querySelector('.inhoud'); return i.scrollHeight > i.clientHeight + 2 || i.scrollWidth > i.clientWidth + 2; }).map(s => s.id));
  for (const id of teVol) console.warn(`Let op: slide ${id.slice(1)} is te vol, de tekst past niet.`);
  const n = post.slides.length;
  for (let i = 1; i <= n; i++) {
    const naam = n > 1 ? `${slug}-${String(i).padStart(2, '0')}.png` : `${slug}.png`;
    await (await pg.$(`#s${i}`)).screenshot({ path: path.join(uit, naam) });
  }
  if (n > 1) await pg.pdf({ path: path.join(uit, `${slug}.pdf`), width: `${B}px`, height: `${H}px`, printBackground: true });
  await b.close();
  console.log(uit);
  if (teVol.length) process.exitCode = 2;
}
main();
