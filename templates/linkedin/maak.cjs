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
const teken = (cls = '') => `<svg class="teken ${cls}" viewBox="0 0 76 58" aria-hidden="true"><path d="${WIG}"/><path d="${WIG}" transform="translate(38 0)"/></svg>`;
const lockup = donker => fs.readFileSync(path.join(brand, 'logo', donker ? 'chiefstory-lockup-h1-negatief.svg' : 'chiefstory-lockup-h1.svg'), 'utf8')
  .replace('<svg ', '<svg class="lockup" ').replace(/ width="\d+" height="\d+"/, '');

function diagonaal() {
  const y = H * STAAND;
  const x = B - (H - y) / Math.tan(HOEK * Math.PI / 180);
  return `<svg class="diagonaal" viewBox="0 0 ${B} ${H}" aria-hidden="true"><polygon points="${B},${y} ${B},${H} ${x.toFixed(1)},${H}"/></svg>`;
}

// vaste 'willekeur', zodat hetzelfde zaad altijd hetzelfde beeld geeft
function rng(zaad) {
  let a = (zaad >>> 0) || 1;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// Illustratie 'ruis': veel korte grijze streepjes in alle richtingen, één lange lijn in de hoek van de wig.
function beeldRuis(zaad = 7) {
  const r = rng(zaad), w = 840, h = 620, kol = 12, rij = 9;
  const rad = HOEK * Math.PI / 180;
  // de signaallijn loopt van onder naar boven door het midden
  const sx = w * 0.42, lijn = y => sx + (h - y) / Math.tan(rad);
  let s = '';
  for (let i = 0; i < kol; i++) for (let j = 0; j < rij; j++) {
    const cx = (i + 0.5) * w / kol + (r() - 0.5) * 30, cy = (j + 0.5) * h / rij + (r() - 0.5) * 30;
    const hoek = r() * Math.PI, len = 16 + r() * 22;
    if (Math.abs(cx - lijn(cy)) < 34) continue; // lucht rond het signaal
    const dx = Math.cos(hoek) * len, dy = Math.sin(hoek) * len;
    s += `<line x1="${(cx - dx).toFixed(1)}" y1="${(cy - dy).toFixed(1)}" x2="${(cx + dx).toFixed(1)}" y2="${(cy + dy).toFixed(1)}"/>`;
  }
  return `<svg class="beeld beeld-ruis" viewBox="0 0 ${w} ${h}" aria-hidden="true"><g class="streepjes">${s}</g><line class="signaal" x1="${lijn(h).toFixed(1)}" y1="${h}" x2="${lijn(0).toFixed(1)}" y2="0"/></svg>`;
}

// Illustratie 'balk': één balk in delen (bv. de drie akten), verhouding per deel, één deel mag 'accent' (inkt) zijn.
function beeldBalk(delen = []) {
  const totaal = delen.reduce((n, d) => n + (d.deel || 1), 0);
  const metUitleg = delen.some(d => d.tekst);
  return `<div class="beeld beeld-balk"><div class="rij">${delen.map(d =>
    `<div class="deel${d.accent ? ' accent' : ''}" style="flex:${(d.deel || 1) / totaal}"><span class="blok"></span></div>`).join('')}</div>${metUitleg ? `<dl>${delen.map(d =>
    `<div><dt>${inline(d.naam)}</dt><dd>${inline(d.tekst)}</dd></div>`).join('')}</dl>` : `<div class="rij namen">${delen.map(d =>
    `<span class="bij" style="flex:${(d.deel || 1) / totaal}">${inline(d.naam)}</span>`).join('')}</div>`}</div>`;
}

const label = s => s ? `<p class="label">${inline(s)}</p>` : '';
const kop = (s, cls = 'kop') => s ? `<h2 class="${cls}">${inline(s)}</h2>` : '';
const tekst = s => s ? [].concat(s).map(a => `<p class="tekst">${inline(a)}</p>`).join('') : '';

// ---------- slidetypen ----------
const typen = {
  // Openingsslide: label, grote kop, optioneel één regel eronder. Met diagonaal en logo.
  cover: s => ({ diagonaal: true, logo: true, html: `${label(s.label)}<div class="midden">${kop(s.kop, 'display')}${s.tekst ? `<p class="lead">${inline(s.tekst)}</p>` : ''}</div>` }),
  // Kop met een of meer alinea's.
  tekst: s => ({ html: `${label(s.label)}<div class="midden">${kop(s.kop)}${tekst(s.tekst)}</div>` }),
  // Eén zin, groot. Joosts eigen stem: rechtop, zonder wig.
  stelling: s => ({ html: `${label(s.label)}<div class="midden">${kop(s.kop, 'stelling')}${tekst(s.tekst)}</div>` }),
  // Echte uitspraak van een ander, met de hangende wig. Eén zin, letterlijk, met naam.
  citaat: s => ({ wig: true, html: `${label(s.label)}<div class="midden hangend"><blockquote class="citaat">${teken('hang')}${inline(s.citaat)}</blockquote><p class="naam">${inline(s.naam)}${s.organisatie ? `<span>${inline(s.organisatie)}</span>` : ''}</p></div>` }),
  // Vóór/Na: 3 tot 5 grijze stemmen, haarlijn, dan één zin als signaal met de wig.
  'ruis-signaal': s => ({ wig: true, html: `<div class="midden hangend"><p class="label grijs">${inline(s.label_ruis || 'Vóór')}</p><ul class="ruis">${(s.ruis || []).map(r => `<li>${inline(r)}</li>`).join('')}</ul><hr><p class="label">${inline(s.label_signaal || 'Na')}</p><blockquote class="citaat klein">${teken('hang')}${inline(s.signaal)}</blockquote>${s.naam ? `<p class="naam">${inline(s.naam)}${s.organisatie ? `<span>${inline(s.organisatie)}</span>` : ''}</p>` : ''}</div>` }),
  // Framing: hetzelfde feit, twee keer anders gezegd. Boven wit, onder inkt.
  frame: s => ({ html: `${label(s.label)}${kop(s.kop, 'kop klein')}<div class="frames"><div class="frame a"><p class="fr-label">${inline(s.a?.label)}</p><p class="fr-tekst">${inline(s.a?.tekst)}</p></div><div class="frame b"><p class="fr-label">${inline(s.b?.label)}</p><p class="fr-tekst">${inline(s.b?.tekst)}</p></div></div>${s.tekst ? `<p class="tekst onder">${inline(s.tekst)}</p>` : ''}` }),
  // Eén groot getal met uitleg. Alleen controleerbare cijfers, met bron.
  getal: s => ({ html: `${label(s.label)}<div class="midden"><p class="getal">${inline(s.getal)}</p>${tekst(s.tekst)}${s.bron ? `<p class="bron">${inline(s.bron)}</p>` : ''}</div>` }),
  // Genummerde stappen of tips, 3 tot 5.
  stappen: s => ({ html: `${label(s.label)}${kop(s.kop, 'kop klein')}<ol class="stappen">${(s.stappen || []).map((st, i) => `<li><span class="nr">${i + 1}</span><div><p class="st-kop">${inline(st.kop ?? st)}</p>${st.tekst ? `<p class="st-tekst">${inline(st.tekst)}</p>` : ''}</div></li>`).join('')}</ol>` }),
  // Illustratie: vorm 'ruis' (streepjes en één lijn) of 'balk' (delen, bv. drie akten), met kop en onderschrift.
  beeld: s => ({ html: `${label(s.label)}${kop(s.kop, 'kop klein')}<div class="midden beeldvak">${s.vorm === 'balk' ? beeldBalk(s.delen) : beeldRuis(s.zaad)}</div>${s.tekst ? `<p class="tekst onder">${inline(s.tekst)}</p>` : ''}` }),
  // Slotslide: kop, één regel, logo. Met diagonaal.
  slot: s => ({ diagonaal: true, logo: true, html: `${label(s.label)}<div class="midden">${kop(s.kop, 'display klein')}${tekst(s.tekst)}</div>` }),
};

// ---------- pagina ----------
function css(donker) {
  const k = n => tokens.color.tokens.find(t => t.name === n).value[donker ? 'donker' : 'licht'];
  const font = f => `@font-face{font-family:"${f.family}";src:url("${pathToFileURL(path.join(brand, f.file))}") format("woff2");font-weight:${f.weight};font-style:${f.style};}`;
  return `${tokens.type.fonts.map(font).join('\n')}
:root{--papier:${k('papier')};--vlak:${k('vlak')};--wit:${k('wit')};--haarlijn:${k('haarlijn')};--inkt:${k('inkt')};--inkt-2:${k('inkt-2')};--ruis:${k('ruis')};--wigrood:${k('wigrood')};
  /* op antraciet haalt rood geen leesbaar contrast voor tekst: daar is het label grijs en blijft alleen het teken rood */
  --label:${donker ? k('inkt-2') : k('wigrood')};
  --serif:${tokens.type.families.serif};--sans:${tokens.type.families.sans};}
${fs.readFileSync(path.join(hier, 'stijl.css'), 'utf8')}`;
}

function pagina(post) {
  const donker = post.thema === 'donker';
  const n = post.slides.length;
  const voet = post.voet ?? 'Joost Marsman · chiefstory.nl';
  const slides = post.slides.map((s, i) => {
    const maak = typen[s.type];
    if (!maak) throw new Error(`Slide ${i + 1}: onbekend type "${s.type}". Kies uit: ${Object.keys(typen).join(', ')}`);
    const r = maak(s);
    const metDiagonaal = s.diagonaal ?? r.diagonaal;
    // maximaal één wigpaar per vlak: geen logo op een slide met een hangende wig
    const metLogo = (s.logo ?? r.logo) && !r.wig;
    return `<section class="slide type-${s.type}" id="s${i + 1}">${metDiagonaal ? diagonaal() : ''}<div class="inhoud">${r.html}</div><footer>${metLogo ? lockup(donker) : `<span>${esc(voet)}</span>`}${n > 1 ? `<span class="nr">${i + 1} / ${n}</span>` : ''}</footer></section>`;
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
