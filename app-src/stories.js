/* ================= Village histories, ancestral villages, Things of Interest, profile stories =================
   Added 26 Dec 2026. Content comes from the village research (Obec Jemníky chronicles and almanacs,
   Wikimedia Commons, and the Kladno parish register). Photos are self-hosted under media/. */

const ST_CREDIT_JEM = {
  en: 'Source: Obec Jemníky (www.obecjemniky.cz) — thank you!',
  cs: 'Zdroj: Obec Jemníky (www.obecjemniky.cz) — děkujeme!'
};
const ST_JEM_PHOTOS = [
  { f: 'jemniky-cadastre-map-1840.jpg', en: 'The stable cadastre map of Jemníky, 1840 (“Gemnik”, Smečno domain), from the 2010 village almanac.', cs: 'Mapa stabilního katastru Jemníků z roku 1840 („Gemnik“, panství Smečno), z almanachu obce 2010.' },
  { f: 'jemniky-painting-1958-slaby.jpg', en: 'Jemníky in 1958, painting by Jaroslav Slabý (cover of the 2018 bulletin).', cs: 'Jemníky v roce 1958, obraz Jaroslava Slabého (obálka bulletinu 2018).' },
  { f: 'jemniky-saroch-family-cp8-1922.jpg', en: 'The Šaroch family at house no. 8 in June 1922. From the left: Jaroslav, František, Josef, mother Marie, Liduška and father Oldřich.', cs: 'Rodina Šarochova u č. p. 8 v červnu 1922. Zleva Jaroslav, František, Josef, matka Marie, Liduška a otec Oldřich.' },
  { f: 'jemniky-farm-cp5-courtyard.jpg', en: 'The farm family in the courtyard of house no. 5, a listed farm from the first half of the 19th century.', cs: 'Rodina hospodáře na dvoře č. p. 5, památkově chráněného statku z první poloviny 19. století.' },
  { f: 'jemniky-farm-cp3-inn.jpg', en: 'House no. 3, the farm courtyard with the inn (from the Šaroch family chronicle).', cs: 'Č. p. 3, dvůr statku s hospodou (z rodinné kroniky Šarochových).' },
  { f: 'jemniky-ww1-memorial-1936.jpg', en: 'Consecration of the memorial to the fallen of the First World War, 1936.', cs: 'Slavnostní vysvěcení pomníku obětem 1. světové války, 1936.' },
  { f: 'jemniky-planting-limes-1938.jpg', en: 'Ceremonial planting of the lime trees by the memorial, 1938.', cs: 'Slavnostní sázení lip u pomníku, 1938.' },
  { f: 'jemniky-macak-shop-1946.jpg', en: 'The Macák shop, the largest shop in the village, in 1946.', cs: 'Obchod U Macáků, největší obchod v obci, roku 1946.' },
  { f: 'jemniky-view-from-bridge-1947.jpg', en: 'View from the bridge, 1947, when the ground below still served for the fairground attractions.', cs: 'Pohled od mostu roku 1947, kdy místo pod ním ještě sloužilo pouťovým atrakcím.' },
  { f: 'jemniky-menhir-1947.jpg', en: 'The menhir north of the village in 1947, with two village children.', cs: 'Menhir severně od obce v roce 1947 se dvěma místními dětmi.' },
  { f: 'jemniky-humboldt-chimney-demolition-1962.jpg', en: 'Demolition of the Humboldt mine chimney at Mašina, 1962, with onlookers.', cs: 'Demolice komínu dolu Humboldt na Mašině roku 1962, s přihlížejícími.' },
  { f: 'jemniky-railway-halt-1981.jpg', en: 'The former railway halt at Jemníky. The last train ran in 1981.', cs: 'Bývalá železniční zastávka Jemníky. Poslední vlak tudy projel roku 1981.' },
  { f: 'jemniky-zahori-view.jpg', en: 'Záhoří, the part of the village where houses no. 39 and 45 stand.', cs: 'Záhoří, část obce, kde stojí č. p. 39 a 45.' },
  { f: 'jemniky-mill-cp14.jpg', en: 'The mill, house no. 14, birthplace of the composer Jiří Družecký.', cs: 'Mlýn č. p. 14, rodiště skladatele Jiřího Družeckého.' },
  { f: 'jemniky-mill-courtyard.jpg', en: 'The old courtyard of the Jemníky mill, later the home of the photographer František Duras.', cs: 'Starý dvůr jemnického mlýna, později domov fotografa Františka Durase.' }
];

const ST_JEM_SECTIONS = [
  { hEn: 'How the village began', hCs: 'Jak obec vznikla',
    en: 'Jemníky, south of Slaný, is first mentioned in writing in <b>1228</b>, when it belonged to the convent of St George at Prague Castle. Its name is thought to come from the pits (<i>jámy</i>) where coal was dug: the old “Jemníky district” of mining villages included Podlešín, Pchery, Libušín and Vinařice. Over the centuries it passed from the king to the monastery in Slaný, and from <b>1514 to the Martinic family of Smečno</b>, who held it until serfdom ended in 1848. The Thirty Years’ War left several farms deserted; in 1650 farms no. 2 and no. 3 stood empty. In 1785 the village had just 18 houses. Jemníky belonged to the parish of Pchery.',
    cs: 'Jemníky jižně od Slaného se poprvé písemně připomínají roku <b>1228</b>, kdy patřily svatojiřskému klášteru na Pražském hradě. Název obce zřejmě souvisí s jámami, v nichž se dolovalo uhlí: k „jemnickému obvodu“ hornických vsí patřily Podlešín, Pchery, Libušín a Vinařice. Obec přešla od krále ke slánskému klášteru a od roku <b>1514 patřila Martinicům na Smečně</b> až do zrušení poddanství roku 1848. Třicetiletá válka zanechala několik gruntů pustých; roku 1650 byly pusté grunty č. p. 2 a 3. Roku 1785 měly Jemníky jen 18 obytných domů. Jemníky patřily k pcherské farnosti.' },
  { hEn: 'Coal, railway and growth', hCs: 'Uhlí, železnice a růst obce',
    en: 'Coal was dug here from about 1770. In 1782 the farmers Václav Cihlář, <b>Václav Landa</b> and Matěj Brož fought the manor for the right to mine on their own fields. The deep Humboldt shaft (517 m) was sunk after 1872 but never reached the main seam and closed in 1898; its chimney was blown up in 1962. Mining and the railway halt on the Zvoleněves–Kladno line turned the farming village into a miners’ village: 39 houses and 437 people in 1887, 90 houses by 1939. The last train ran around 1981.',
    cs: 'Uhlí se zde těžilo asi od roku 1770. Roku 1782 vedli sedláci Václav Cihlář, <b>Václav Landa</b> a Matěj Brož spor s vrchností o dolování na svých polích. Hlubinný důl Humboldt (517 m) byl hlouben po roce 1872, hlavní sloje však nedosáhl a roku 1898 byl uzavřen; jeho komín byl odstřelen roku 1962. Díky dolování a zastávce na trati Zvoleněves–Kladno se zemědělská ves měnila v hornickou: roku 1887 měla 39 domů a 437 obyvatel, roku 1939 už 90 domů. Poslední vlak tudy projel kolem roku 1981.' },
  { hEn: 'Landmarks', hCs: 'Pamětihodnosti',
    en: 'The little chapel and bell tower was built in <b>1883 by the masons Alois Landa</b> and František Ležák; <b>Josef Landa and Jiří Landa</b> were among those who helped repair it in 1992. Its bell, dated 1781, was taken for the war in December 1917. The memorial to the fallen of the First World War was unveiled in 1936 where a wooden cross from 1823 had stood, and two limes were planted beside it in 1938. North of the village stands an old menhir, linked in legend to a ghost story. The mill, house no. 14, was the birthplace of the composer and timpanist Jiří Družecký (1745–1819) and later of the photographer František Duras.',
    cs: 'Obecní zvoničku (kapličku) postavili roku <b>1883 zedníci Alois Landa</b> a František Ležák; mezi těmi, kdo ji roku 1992 pomáhali opravit, byli <b>Josef Landa a Jiří Landa</b>. Její zvon s letopočtem 1781 byl v prosinci 1917 sňat pro válečné účely. Pomník obětem 1. světové války byl odhalen roku 1936 na místě dřevěného kříže z roku 1823 a roku 1938 u něj byly zasazeny dvě lípy. Severně od obce stojí menhir, k němuž se váže pověst o strašidle. Mlýn č. p. 14 je rodištěm skladatele a tympánisty Jiřího Družeckého (1745–1819) a později fotografa Františka Durase.' },
  { hEn: 'Village life and the family names', hCs: 'Život v obci a rodinná jména',
    en: 'Jemníky had three inns, one of them <b>“U Landů” by the memorial</b> (the Landa inn and farm at č.p. 18, held by the Landas from 1877), which was closed by force in 1948/49. There were shops, butchers, a wheelwright, a brickworks and a mill with its own pond. In 1951–52 the farms were merged into the cooperative; the chronicle records the ploughing-up of field boundaries on the land of <b>Josef Landa of č. 39</b>. <b>Josef Richter</b> was chairman of the local national committee in 1954. Since 1990 the village has stayed independent, and meetings of natives have been held since 2002. The 2018 reunion bulletin even credits a photograph to <b>“Keith Dudman, 2018”</b>.',
    cs: 'V Jemníkách bývaly tři hospody, jedna z nich <b>„U Landů“ u pomníku</b> (hostinec a statek Landových č. p. 18, v držení Landových od roku 1877), která byla v letech 1948/49 nuceně uzavřena. Byly tu obchody, řeznictví, kolářství, cihelna a mlýn s vlastním rybníkem. V letech 1951–52 byla hospodářství začleněna do JZD; kronika připomíná rozorání mezí na majetku <b>Josefa Landy č. 39</b>. <b>Josef Richter</b> byl v roce 1954 předsedou místního národního výboru. Od roku 1990 zůstala obec samostatná a od roku 2002 se konají setkání rodáků. Bulletin ze setkání rodáků 2018 dokonce uvádí fotografii s podpisem <b>„Keith Dudman, 2018“</b>.' }
];

function stPerson(id, fallback) {
  const p = P.get(id);
  if (!p) return '';
  if (typeof sfMatches === 'function' && typeof sfAll === 'function' && !sfAll() && !sfMatches(id)) return esc(fallback || displayShort(p));
  return '<button type="button" class="plink" data-pid="' + esc(id) + '">' + esc(displayShort(p)) + '</button>';
}
function stShowResearch() { return typeof SF === 'undefined' || SF.research !== false; }

function stPhotoCaption(text, cs) {
  if (!/Družeck/.test(text)) return esc(text);
  return esc(text).replace(/Jiřího Družeckého|Jiří Družecký/g, m => stDruzeckyLink(m)) + ' ' + stDruzeckyMore(cs);
}
function stPhotoFigure(ph, dir, credit, group, idx) {
  const src = histAsset(dir + ph.f);
  return '<figure class="st-photo"><button type="button" class="st-enlarge" data-st-img="' + esc(src) + '" data-st-group="' + esc(group) + '" data-st-idx="' + idx + '" aria-label="Enlarge image">' +
    '<img loading="lazy" decoding="async" src="' + esc(src) + '" alt="' + esc(ph.en) + '"></button>' +
    '<figcaption><span class="st-cap st-en" lang="en">' + stPhotoCaption(ph.en, false) + '</span><span class="st-cap st-cs" lang="cs" hidden>' + stPhotoCaption(ph.cs, true) + '</span>' +
    '<span class="st-credit st-en" lang="en">' + credit.en + '</span><span class="st-credit st-cs" lang="cs" hidden>' + credit.cs + '</span></figcaption></figure>';
}

/* ---------- bilingual card shell with the same per-card EN/CZ toggle style as the Czech facts ---------- */
function stCard(o) {
  return '<article class="panel st-card" id="' + esc(o.id) + '" data-lang="en">' +
    '<div class="cz-fbar"><span class="tag st-tag" data-en="' + esc(o.tagEn) + '" data-cz="' + esc(o.tagCs) + '">' + esc(o.tagEn) + '</span>' +
    '<button type="button" class="cz-btn" data-st-toggle aria-expanded="false">🇨🇿 Česky</button></div>' +
    (o.big ? '<div class="big st-big">' + esc(o.big) + '</div>' : '') +
    '<h3 class="st-title" data-en="' + esc(o.titleEn) + '" data-cz="' + esc(o.titleCs) + '">' + esc(o.titleEn) + '</h3>' +
    '<div class="st-body st-en" lang="en">' + o.en + '</div><div class="st-body st-cs" lang="cs" hidden>' + o.cs + '</div>' +
    (o.extra || '') + '</article>';
}
function stSetLang(card, lang) {
  const cs = lang === 'cs';
  card.dataset.lang = cs ? 'cs' : 'en';
  card.querySelectorAll('.st-en').forEach(x => { x.hidden = cs; });
  card.querySelectorAll('.st-cs').forEach(x => { x.hidden = !cs; });
  const tag = card.querySelector('.st-tag'); if (tag) tag.textContent = cs ? tag.dataset.cz : tag.dataset.en;
  const ti = card.querySelector('.st-title'); if (ti) ti.textContent = cs ? ti.dataset.cz : ti.dataset.en;
  const b = card.querySelector('[data-st-toggle]');
  if (b) { b.textContent = cs ? '🇬🇧 English' : '🇨🇿 Česky'; b.setAttribute('aria-expanded', cs ? 'true' : 'false'); }
  card.querySelectorAll('[data-st-all]').forEach(x => x.classList.toggle('on', x.dataset.stAll === (cs ? 'cs' : 'en')));
}

/* ---------- Jemníky population timeline (Fun Facts village history) ----------
   Census figures verified against ČSÚ:
   1869–2011 inhabitants and houses: ČSÚ open data “Obyvatelstvo a domy v obcích podle výsledků sčítání 1869–2011”
     (obec 532428). 2011 in that series is permanent or long-term residence (262); the chart uses the 2011 census
     usual-residence count of 278 from SLDB 2011 basic results, matching the published census table.
   2021: ČSÚ SLDB 2021, usual residence, 281.
   1 Jan 2026: ČSÚ, population balance of Central Bohemian municipalities for 2025, 298 at 31 Dec 2025.
   House counts are shown only where the census house count is verified (1869–2011). */
const JEM_POP = [
  { y: 1869, p: 312, h: 33 },
  { y: 1880, p: 434, h: 39 },
  { y: 1890, p: 458, h: 39 },
  { y: 1900, p: 414, h: 44 },
  { y: 1910, p: 456, h: 45 },
  { y: 1921, p: 429, h: 59 },
  { y: 1930, p: 422, h: 82 },
  { y: 1950, p: 368, h: 94 },
  { y: 1961, p: 375, h: 92 },
  { y: 1970, p: 321, h: 88 },
  { y: 1980, p: 283, h: 85 },
  { y: 1991, p: 217, h: 91 },
  { y: 2001, p: 194, h: 95 },
  { y: 2011, p: 278, h: 104, usual: true },
  { y: 2021, p: 281, usual: true },
  { y: 2026, p: 298, balance: true }
];
const JEM_POP_PEAK = 458;
const JEM_POP_MARKS = [
  { y: 1869, en: '1869 · first census', cs: '1869 · první sčítání' },
  { y: 1890, en: '1890 · peak', cs: '1890 · vrchol' },
  { y: 1950, en: '1950 · after the war', cs: '1950 · po válce' },
  { y: 2001, en: '2001 · lowest census', cs: '2001 · nejnižší sčítání' },
  { y: 2026, en: '2026 · latest', cs: '2026 · nejnovější' }
];

function jemPopNote(d, i) {
  const notes = {
    1869: {
      en: 'The first modern census counted 312 people in 33 houses. Earlier, in 1785, the village had just 18 houses.',
      cs: 'První moderní sčítání napočítalo 312 obyvatel ve 33 domech. Ještě roku 1785 měly Jemníky jen 18 obytných domů.'
    },
    1880: {
      en: 'The village had grown quickly since 1869, in the years when coal mining and the railway were changing Jemníky from a farming village into a miners’ village.',
      cs: 'Od roku 1869 obec rychle rostla, v době, kdy dolování uhlí a železnice měnily zemědělské Jemníky v hornickou ves.'
    },
    1890: {
      en: 'Peak census population: 458 inhabitants. The village chronicle separately records 39 houses and 437 people in 1887.',
      cs: 'Nejvyšší počet obyvatel při sčítání: 458. Obecní kronika zvlášť uvádí, že roku 1887 měla obec 39 domů a 437 obyvatel.'
    },
    1900: {
      en: 'The count fell to 414. The deep Humboldt shaft, sunk after 1872, had closed in 1898.',
      cs: 'Počet klesl na 414. Hlubinný důl Humboldt, hloubený po roce 1872, byl uzavřen roku 1898.'
    },
    1910: {
      en: '458 was the peak in 1890; in 1910 the census still counted 456 people, close to that high point.',
      cs: 'Vrcholem bylo 458 obyvatel v roce 1890; roku 1910 sčítání stále napočítalo 456 lidí, tedy blízko tohoto maxima.'
    },
    1921: {
      en: 'The first Czechoslovak census counted 429 inhabitants and 59 houses.',
      cs: 'První československé sčítání napočítalo 429 obyvatel a 59 domů.'
    },
    1930: {
      en: '422 inhabitants and 82 houses. By 1939 the village history records 90 houses.',
      cs: '422 obyvatel a 82 domů. Roku 1939 už historie obce uvádí 90 domů.'
    },
    1950: {
      en: 'The first post-war census counted 368 people, down from 422 in 1930.',
      cs: 'První poválečné sčítání napočítalo 368 obyvatel, méně než 422 v roce 1930.'
    },
    1961: {
      en: 'A small rise to 375 people, with 92 houses.',
      cs: 'Mírný nárůst na 375 obyvatel a 92 domů.'
    },
    1970: {
      en: 'The population fell to 321. The last train through the Jemníky halt ran around 1981.',
      cs: 'Počet obyvatel klesl na 321. Poslední vlak zastávkou Jemníky projel kolem roku 1981.'
    },
    1980: {
      en: '283 inhabitants and 85 houses, continuing the decline from the post-war decades.',
      cs: '283 obyvatel a 85 domů; pokles z poválečných desetiletí pokračoval.'
    },
    1991: {
      en: '217 inhabitants. Since 1990 the village has stayed independent.',
      cs: '217 obyvatel. Od roku 1990 zůstala obec samostatná.'
    },
    2001: {
      en: 'Lowest census count: 194 inhabitants. The year before, in 2000, house no. 101 was built (reported by Keith).',
      cs: 'Nejnižší počet při sčítání: 194 obyvatel. Rok předtím, v roce 2000, byl postaven dům č. p. 101 (podle Keitha).'
    },
    2011: {
      en: 'The population had recovered to 278 usual residents, with 104 houses. Meetings of natives have been held since 2002.',
      cs: 'Počet obyvatel se zotavil na 278 obvykle bydlících, ve 104 domech. Od roku 2002 se konají setkání rodáků.'
    },
    2021: {
      en: 'The 2021 census counted 281 usual residents.',
      cs: 'Sčítání roku 2021 napočítalo 281 obvykle bydlících obyvatel.'
    },
    2026: {
      en: 'Latest official figure: 298 inhabitants at 1 January 2026 (ČSÚ balance at 31 December 2025). This is not a census.',
      cs: 'Nejnovější oficiální údaj: 298 obyvatel k 1. lednu 2026 (bilance ČSÚ k 31. prosinci 2025). Nejde o sčítání lidu.'
    }
  };
  return notes[d.y] || { en: '', cs: '' };
}

function jemPopFmt(n, cs) {
  return cs ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') : String(n);
}
function jemPopSigned(n) {
  if (n > 0) return '+' + n;
  if (n < 0) return '−' + Math.abs(n);
  return '0';
}

function jemPopChartSvg(uid) {
  const W = 640, H = 292;
  const L = 46, R = 18, T = 28, B = 42;
  const y0 = 1869, y1 = 2026, pMax = 500;
  const X = y => L + (y - y0) / (y1 - y0) * (W - L - R);
  const Y = p => T + (1 - p / pMax) * (H - T - B);
  const pts = JEM_POP.map(d => [X(d.y), Y(d.p)]);
  const line = pts.map((pt, i) => (i ? 'L' : 'M') + pt[0].toFixed(1) + ' ' + pt[1].toFixed(1)).join(' ');
  const area = line + ' L' + pts[pts.length - 1][0].toFixed(1) + ' ' + Y(0).toFixed(1) + ' L' + pts[0][0].toFixed(1) + ' ' + Y(0).toFixed(1) + ' Z';
  let grid = '';
  for (const v of [0, 100, 200, 300, 400, 500]) {
    const yy = Y(v).toFixed(1);
    grid += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + yy + '" y2="' + yy + '" class="jp-grid"/>' +
      '<text x="' + (L - 6) + '" y="' + yy + '" class="jp-ylab" text-anchor="end" dominant-baseline="middle">' + v + '</text>';
  }
  let xlab = '';
  for (const y of [1869, 1910, 1950, 1991, 2026]) {
    xlab += '<text x="' + X(y).toFixed(1) + '" y="' + (H - 16) + '" class="jp-xlab" text-anchor="middle">' + y + '</text>';
  }
  const dots = JEM_POP.map((d, i) => {
    const cx = X(d.y).toFixed(1), cy = Y(d.p).toFixed(1);
    return '<g class="jp-pt" data-jem-pop-i="' + i + '" tabindex="0" role="button" aria-label="' + d.y + ': ' + d.p + '">' +
      '<circle class="jp-hit" cx="' + cx + '" cy="' + cy + '" r="14"/>' +
      '<circle class="jp-dot" cx="' + cx + '" cy="' + cy + '" r="4.5"/>' +
      '</g>';
  }).join('');
  const last = JEM_POP.length - 1;
  return '<svg class="jp-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Jemníky population, 1869 to 2026">' +
    '<defs><linearGradient id="' + uid + '-fill" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#b4532f" stop-opacity=".38"/><stop offset="1" stop-color="#b4532f" stop-opacity=".04"/></linearGradient></defs>' +
    grid + xlab +
    '<path class="jp-area" d="' + area + '" fill="url(#' + uid + '-fill)"/>' +
    '<path class="jp-line" d="' + line + '"/>' +
    '<line class="jp-guide" data-jp-guide x1="0" x2="0" y1="' + T + '" y2="' + Y(0).toFixed(1) + '"/>' +
    dots +
    '<circle class="jp-active" data-jp-active cx="' + X(JEM_POP[last].y).toFixed(1) + '" cy="' + Y(JEM_POP[last].p).toFixed(1) + '" r="7.5"/>' +
    '<text class="jp-active-label" data-jp-active-label text-anchor="middle"></text>' +
    '</svg>';
}

function jemPopSide(i, cs) {
  const d = JEM_POP[i];
  const prev = i > 0 ? JEM_POP[i - 1] : null;
  const note = jemPopNote(d, i);
  const year = d.balance ? (cs ? '1. ledna 2026' : '1 January 2026') : String(d.y);
  const kind = d.balance ? (cs ? 'Bilance obyvatelstva' : 'Population balance') : (d.usual ? (cs ? 'Sčítání · obvyklý pobyt' : 'Census · usual residence') : (cs ? 'Sčítání lidu' : 'Census'));
  const houses = d.h != null ? '<span class="jp-stat"><b>' + d.h + '</b> ' + (cs ? 'domů' : 'houses') + '</span>' : '';
  let change;
  if (prev) {
    const diff = d.p - prev.p;
    const pct = Math.round(diff / prev.p * 1000) / 10;
    const pctTxt = (pct > 0 ? '+' : pct < 0 ? '−' : '') + Math.abs(pct).toFixed(1).replace('.', cs ? ',' : '.');
    const pctFull = pctTxt + '%';
    change = '<span class="jp-change">' + jemPopSigned(diff) + ' (' + pctFull + ') ' + (cs ? 'oproti roku ' + prev.y : 'since ' + prev.y) + '</span>';
  } else {
    change = '<span class="jp-change">' + (cs ? 'První sčítání v této řadě' : 'First census in this series') + '</span>';
  }
  const peakDiff = d.p - JEM_POP_PEAK;
  const peak = d.p === JEM_POP_PEAK
    ? (cs ? 'Vrchol této řady' : 'Peak of the series')
    : jemPopSigned(peakDiff) + (cs ? ' oproti vrcholu 458 v roce 1890' : ' compared with the 1890 peak of 458');
  return '<div class="jp-read-top"><div><div class="jp-year">' + year + '</div><div class="jp-kind">' + kind + '</div></div>' +
    '<div class="jp-pop"><b>' + jemPopFmt(d.p, cs) + '</b><span>' + (cs ? 'obyvatel' : 'inhabitants') + '</span></div></div>' +
    '<div class="jp-meta">' + houses + change + '</div><p class="jp-peak">' + peak + '</p><p class="jp-note">' + (cs ? note.cs : note.en) + '</p>';
}

function jemPopWidgetHtml(id) {
  const uid = id + '-pop';
  const last = JEM_POP.length - 1;
  const chips = JEM_POP_MARKS.map(m => {
    const i = JEM_POP.findIndex(d => d.y === m.y);
    return '<button type="button" class="chip jp-chip" data-jem-pop-i="' + i + '">' +
      '<span class="st-en">' + m.en + '</span><span class="st-cs" hidden>' + m.cs + '</span></button>';
  }).join('');
  return '<div class="jp-wrap" id="' + uid + '" data-jem-pop data-jp-i="' + last + '">' +
    '<h4 class="jp-title"><span class="st-en">Population of Jemníky, 1869–2026</span><span class="st-cs" hidden>Počet obyvatel Jemníků, 1869–2026</span></h4>' +
    '<p class="jp-lead"><span class="st-en">Drag the slider, or tap a point or a milestone, to see how many people lived in the village.</span>' +
    '<span class="st-cs" hidden>Posuňte jezdec nebo klepněte na bod či milník a uvidíte, kolik lidí v obci žilo.</span></p>' +
    '<div class="jp-chart">' + jemPopChartSvg(uid) + '</div>' +
    '<label class="jp-slider-label"><span class="st-en">Year</span><span class="st-cs" hidden>Rok</span>' +
    '<input type="range" min="0" max="' + last + '" step="1" value="' + last + '" data-jem-pop-range aria-label="Year / Rok"></label>' +
    '<div class="jp-chips">' + chips + '</div>' +
    '<div class="jp-read" data-jp-read aria-live="polite"></div>' +
    '<p class="st-credit jp-src"><span class="st-en">Sources: Czech Statistical Office, <i>Population and houses in municipalities by census results, 1869–2011</i> (Jemníky, code 532428), for the censuses of 1869–2001 and the house counts through 2011; Czech Statistical Office, 2011 census basic results, usual residence, 278 inhabitants; Czech Statistical Office, 2021 census open data, usual residence, 281 inhabitants; Czech Statistical Office, population of municipalities in the Central Bohemian Region, 298 inhabitants at 31 December 2025 (1 January 2026). The 1785, 1887 and 1939 house and population notes are from the village chronicles, already cited in this history. House counts are census counts of houses.</span>' +
    '<span class="st-cs" hidden>Zdroje: Český statistický úřad, <i>Obyvatelstvo a domy v obcích podle výsledků sčítání 1869–2011</i> (Jemníky, kód 532428), pro sčítání 1869–2001 a počty domů do roku 2011; Český statistický úřad, základní výsledky SLDB 2011, obvyklý pobyt, 278 obyvatel; Český statistický úřad, otevřená data SLDB 2021, obvyklý pobyt, 281 obyvatel; Český statistický úřad, počet obyvatel v obcích Středočeského kraje, 298 obyvatel k 31. 12. 2025 (1. 1. 2026). Údaje o domech a obyvatelích z let 1785, 1887 a 1939 pocházejí z obecních kronik a jsou v této historii už uvedeny. Počty domů jsou počty domů ze sčítání.</span></p>' +
    '</div>';
}

function jemPopPaintReadout(box) {
  const read = box.querySelector('[data-jp-read]');
  if (!read) return;
  const i = +box.dataset.jpI || 0;
  const card = box.closest('.st-card');
  const cs = !!(card && card.dataset.lang === 'cs');
  read.innerHTML = '<div class="st-en" lang="en"' + (cs ? ' hidden' : '') + '>' + jemPopSide(i, false) + '</div>' +
    '<div class="st-cs" lang="cs"' + (cs ? '' : ' hidden') + '>' + jemPopSide(i, true) + '</div>';
}

function jemPopSelect(box, i) {
  if (!box) return;
  i = Math.max(0, Math.min(JEM_POP.length - 1, i | 0));
  box.dataset.jpI = String(i);
  const d = JEM_POP[i];
  const range = box.querySelector('[data-jem-pop-range]');
  if (range && +range.value !== i) range.value = String(i);
  const svg = box.querySelector('.jp-svg');
  if (svg) {
    const W = 640, H = 292, L = 46, R = 18, T = 28, B = 42;
    const X = y => L + (y - 1869) / (2026 - 1869) * (W - L - R);
    const Y = p => T + (1 - p / 500) * (H - T - B);
    const cx = X(d.y), cy = Y(d.p);
    const guide = svg.querySelector('[data-jp-guide]');
    const active = svg.querySelector('[data-jp-active]');
    const lab = svg.querySelector('[data-jp-active-label]');
    if (guide) { guide.setAttribute('x1', cx.toFixed(1)); guide.setAttribute('x2', cx.toFixed(1)); }
    if (active) { active.setAttribute('cx', cx.toFixed(1)); active.setAttribute('cy', cy.toFixed(1)); }
    if (lab) {
      lab.setAttribute('x', cx.toFixed(1));
      lab.setAttribute('y', Math.max(16, cy - 12).toFixed(1));
      lab.textContent = String(d.p);
    }
    svg.querySelectorAll('.jp-pt').forEach(g => g.classList.toggle('on', +g.dataset.jemPopI === i));
  }
  box.querySelectorAll('.jp-chip').forEach(ch => ch.classList.toggle('on', +ch.dataset.jemPopI === i));
  jemPopPaintReadout(box);
}

function jemPopInitAll() {
  document.querySelectorAll('[data-jem-pop]').forEach(box => jemPopSelect(box, +(box.dataset.jpI || (JEM_POP.length - 1))));
}

document.addEventListener('input', e => {
  const range = e.target.closest && e.target.closest('[data-jem-pop-range]');
  if (!range) return;
  jemPopSelect(range.closest('[data-jem-pop]'), +range.value);
});
document.addEventListener('click', e => {
  const pt = e.target.closest && e.target.closest('[data-jem-pop-i]');
  if (!pt) return;
  jemPopSelect(pt.closest('[data-jem-pop]'), +pt.dataset.jemPopI);
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const pt = e.target.closest && e.target.closest('.jp-pt');
  if (!pt) return;
  e.preventDefault();
  jemPopSelect(pt.closest('[data-jem-pop]'), +pt.dataset.jemPopI);
});

(function jemPopHookLang() {
  if (typeof stSetLang !== 'function') return;
  const orig = stSetLang;
  stSetLang = function (card, lang) {
    orig.apply(this, arguments);
    if (card) card.querySelectorAll('[data-jem-pop]').forEach(box => jemPopPaintReadout(box));
  };
})();

function stJemHistoryHtml(id) {
  const body = lang => ST_JEM_SECTIONS.map(s => {
    let text = lang === 'cs' ? s.cs : s.en;
    if (/Družeck/.test(text)) {
      text = text.replace(/Jiřího Družeckého|Jiří Družecký/g, m => stDruzeckyLink(m));
      text += '</p><p class="st-links">' + stDruzeckyMore(lang === 'cs');
    }
    return '<h4>' + (lang === 'cs' ? s.hCs : s.hEn) + '</h4><p>' + text + '</p>';
  }).join('');
  const links = '<p class="st-links"><span class="st-en">In the tree: </span><span class="st-cs" hidden>V rodokmenu: </span>' +
    [stPerson('P216', 'Václav Landa'), stPerson('P217', 'Dorota Kalinová'), stPerson('P332', 'Josef Landa'), stPerson('P334', 'Jiří Landa'), stPerson('P146', 'Josef Richter'), stPerson('P075', 'Keith Dudman')].filter(Boolean).join(' · ') +
    ' · <button type="button" class="plink" data-jem-house="39">č.p. 39</button> · <button type="button" class="plink" data-jem-house="7">č.p. 7</button></p>';
  const gallery = '<div class="st-gallery">' + ST_JEM_PHOTOS.map((ph, i) => stPhotoFigure(ph, 'media/villages/jemniky/', ST_CREDIT_JEM, 'jem', i)).join('') + '</div>';
  const card = stCard({
    id, big: '1228', tagEn: 'Village history · Jemníky', tagCs: 'Historie obce · Jemníky',
    titleEn: 'Jemníky: village history and old photographs', titleCs: 'Jemníky: historie obce a staré fotografie',
    en: body('en') + links + '<h4>Old photographs of Jemníky</h4>' + gallery + '<p class="st-credit">' + ST_CREDIT_JEM.en + ' History from the village chronicles and almanacs.</p>',
    cs: body('cs') + links + '<h4>Staré fotografie Jemníků</h4>' + gallery + '<p class="st-credit">' + ST_CREDIT_JEM.cs + ' Historie podle obecních kronik a almanachů.</p>'
  });
  const marker = '<div class="st-body st-en"';
  const at = card.indexOf(marker);
  if (at < 0) return card;
  return card.slice(0, at) + jemPopWidgetHtml(id) + card.slice(at);
}

/* ---------- Ancestral villages ---------- */
function stCommons(author, lic, url) {
  const a = author ? author + ', ' : '';
  return {
    url,
    en: 'Source: Wikimedia Commons — ' + a + lic + ' — thank you!',
    cs: 'Zdroj: Wikimedia Commons — ' + a + (lic === 'Public domain' ? 'volné dílo' : lic) + ' — děkujeme!'
  };
}
const ST_REGIONS = [
  { id: 'kladno', en: 'Kladno & Slaný area', cs: 'Kladensko a Slánsko' },
  { id: 'sazava', en: 'Sázava valley', cs: 'Posázaví' },
  { id: 'east', en: 'East Bohemia', cs: 'Východní Čechy' }
];
const ST_VILLAGES = [
  { id: 'pchery', region: 'kladno', name: 'Pchery', first: '1222', firstCs: '1222',
    en: 'Pchery, 5 km north of Kladno, was first mentioned in 1222. Its name may come from the cup-makers or resin collectors who lived there. In the early 1900s the Theodor coal mine (“Kréta”) was sunk beside the village. Pchery was the parish church for Jemníky, so the oldest Landa records, from 1706 onwards, are in its registers.',
    cs: 'Pchery, 5 km severně od Kladna, se poprvé připomínají roku 1222. Název snad pochází od výrobců dřevěných číší nebo smolařů. Na počátku 20. století byl u obce vyhlouben důl Theodor („Kréta“). Pchery byly farností pro Jemníky, proto jsou nejstarší záznamy o rodech Landa, Kalina a Šíma od roku 1706 právě ve pcherských matrikách.',
    factEn: 'The 1706 marriage of Václav Landa and Dorota Kalinová is recorded in the Pchery registers.', factCs: 'Sňatek Václava Landy a Doroty Kalinové z roku 1706 je zapsán v pcherských matrikách.',
    people: ['P216', 'P217', 'P215', 'P218', 'P199', 'P209'],
    photos: [{ f: 'pchery-01-dul-theodor-c1900.jpg', en: 'Theodor coal mine (“Kréta”) at Pchery, about 1900.', cs: 'Důl Theodor („Kréta“) ve Pcherách, kolem roku 1900.', c: stCommons('', 'Public domain', 'https://commons.wikimedia.org/wiki/File:D%C5%AFl_Theodor_v_Pcher%C3%A1ch.jpg') }] },
  { id: 'vinarice', region: 'kladno', name: 'Vinařice', first: '1227', firstCs: '1227',
    en: 'Vinařice, under Vinařická hora hill 3 km north of Kladno, was first mentioned in 1227, and its name recalls old vineyards. In 1654 it was a small village of 12 households on the Smečno estate. After coal was found at the Barré and Mayrau mines in the 1870s, its population tripled within twenty years.',
    cs: 'Vinařice pod Vinařickou horou, 3 km severně od Kladna, se poprvé připomínají roku 1227 a jejich název připomíná dávné vinice. Roku 1654 to byla malá ves s 12 usedlostmi na smečenském panství. Po nálezu uhlí na dolech Barré a Mayrau v 70. letech 19. století se počet obyvatel během dvaceti let ztrojnásobil.',
    factEn: 'Josef Landa was born at Vinařice no. 88 in 1904.', factCs: 'Josef Landa se narodil ve Vinařicích č. 88 roku 1904.',
    people: ['P174', 'P134', 'P332', 'P334'],
    photos: [{ f: 'vinarice-01-view-from-vinaricka-hora-2008.jpg', en: 'Vinařice seen from the north, from Vinařická hora, 2008.', cs: 'Vinařice od severu z Vinařické hory, 2008.', c: stCommons('Miaow Miaow', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Vinarice_KL_CZ_from_N_from_Vinaricka_hora_186.jpg') },
             { f: 'vinarice-02-mayrau-mine-museum-2012.jpg', en: 'The former Mayrau coal mine at Vinařice, now a mining museum, 2012.', cs: 'Bývalý důl Mayrau ve Vinařicích, dnes hornický skanzen, 2012.', c: stCommons('Honza Groh', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Hornick%C3%BD_skanzen_Mayrau,_pohled_na_d%C5%AFl.jpg') }] },
  { id: 'motycin', region: 'kladno', name: 'Motyčín (Švermov)', first: '1530', firstCs: '1530',
    en: 'Motyčín, first mentioned in 1530, was a small farming village. Coal turned it into a mining town: it grew from 139 inhabitants in 1847 to over 4,000 in 1900. In 1949 it was merged with Hnidousy as Švermov, which became part of Kladno in 1980. The Dajč family lived at Motyčín nos. 69 and 89 until about 1910.',
    cs: 'Motyčín, poprvé zmiňovaný roku 1530, byl malou zemědělskou vsí. Díky uhlí se z něj stalo hornické městečko: vzrostl ze 139 obyvatel v roce 1847 na více než 4 000 v roce 1900. Roku 1949 byl sloučen s Hnidousy pod názvem Švermov, který se roku 1980 stal součástí Kladna. Rodina Dajčova žila v Motyčíně č. 69 a 89 až kolem roku 1910.',
    factEn: 'Marie, daughter of Anna Vlčková from Smečno, was born at Motyčín no. 89 in 1874.', factCs: 'Marie, dcera Anny Vlčkové ze Smečna, se narodila v Motyčíně č. 89 roku 1874.',
    people: ['P136', 'P229', 'P230', 'P137', 'P135', 'P238', 'P239'],
    photos: [{ f: 'motycin-01-chapel-2012.jpg', en: 'Chapel in the centre of Motyčín (Švermov, Kladno), 2012.', cs: 'Kaplička v centru Motyčína (Švermov, Kladno), 2012.', c: stCommons('Miaow Miaow', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Motycin_Svermov_Kladno_KL_CZ_chapel_066.jpg') }] },
  { id: 'hnidousy', region: 'kladno', name: 'Hnidousy (Švermov)', first: '1282', firstCs: '1282',
    en: 'Hnidousy, first mentioned in 1282 when part of it belonged to the Vyšehrad chapter, lay about a kilometre from Motyčín. Like Motyčín it grew with coal mining, and in 1949 the two villages were merged as Švermov. The Dajč / Teutsch family lived at Hnidousy no. 20 from the 1830s to the 1880s.',
    cs: 'Hnidousy, poprvé zmiňované roku 1282, kdy jejich část patřila vyšehradské kapitule, ležely asi kilometr od Motyčína. Stejně jako Motyčín rostly s těžbou uhlí a roku 1949 byly obě vsi sloučeny pod názvem Švermov. Rodina Dajčova (Teutsch) žila v Hnidousích č. 20 od 30. do 80. let 19. století.',
    factEn: 'Jan Dajč-Teutsch married Marie Oswaldová at Hnidousy in 1837.', factCs: 'Jan Dajč-Teutsch se v Hnidousích roku 1837 oženil s Marií Oswaldovou.',
    people: ['P226', 'P187', 'P228'],
    photos: [{ f: 'hnidousy-01-st-nicholas-church-2012.jpg', en: 'Art Nouveau church of St Nicholas in Hnidousy (Švermov, Kladno), 2012.', cs: 'Secesní kostel sv. Mikuláše v Hnidousích (Švermov, Kladno), 2012.', c: stCommons('Miaow Miaow', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Hnidousy_Svermov_Kladno_KL_CZ_St_Nicholas_church_015.jpg') }] },
  { id: 'smecno', region: 'kladno', name: 'Smečno', first: '1252', firstCs: '1252',
    en: 'Smečno, between Kladno and Slaný, is first certainly mentioned in 1252. From 1416 it was the seat of the Martinic family, and from 1515 to 1882 the town was called Muncifaj. Its Renaissance chateau was the home of Jaroslav Bořita of Martinice, one of the Catholic lords thrown from the windows of Prague Castle in 1618. Jemníky belonged to the Smečno estate.',
    cs: 'Smečno mezi Kladnem a Slaným se poprvé jistě připomíná roku 1252. Od roku 1416 bylo sídlem Martiniců a v letech 1515–1882 se město jmenovalo Muncifaj. Renesanční zámek byl domovem Jaroslava Bořity z Martinic, jednoho z katolických pánů vyhozených roku 1618 z oken Pražského hradu. Jemníky patřily ke smečenskému panství.',
    factEn: 'Václav Vlček, a mason of Muncifaj no. 83, is the subject of the story “A first lady from Smečno?”, now confirmed from the Smečno parish registers.', factCs: 'Václav Vlček, zedník z Muncifaje č. 83, je předmětem příběhu „První dáma ze Smečna?“, který je nyní potvrzen ze smečenských matrik.',
    people: ['P223', 'P222'],
    photos: [{ f: 'smecno-01-castle-engraving-1847.jpg', en: 'Smečno castle about 1847, engraving by J. Richter after a drawing by J. Maloch.', cs: 'Zámek Smečno okolo roku 1847, rytina J. Richtera podle kresby J. Malocha.', c: stCommons('Josef Richter / Jan Maloch', 'Public domain', 'https://commons.wikimedia.org/wiki/File:B%C3%B6hmens_Burgen,_Vesten_und_Bergschl%C3%B6sser_(Band_V.,_1847)_-_Sme%C4%8Dno.jpg') },
             { f: 'smecno-02-castle-from-west-engraving-1847.jpg', en: 'Smečno castle from the west about 1847, engraving by J. Richter after J. Maloch.', cs: 'Zámek Smečno od západu okolo roku 1847, rytina J. Richtera podle J. Malocha.', c: stCommons('Josef Richter / Jan Maloch', 'Public domain', 'https://commons.wikimedia.org/wiki/File:B%C3%B6hmens_Burgen,_Vesten_und_Bergschl%C3%B6sser_(Band_V.,_1847)_-_Sme%C4%8Dno_od_Z.jpg') }] },
  { id: 'slany', region: 'kladno', name: 'Slaný', first: 'c. 1300 royal town', firstCs: 'královské město kolem 1300',
    en: 'Slaný, the old royal town 29 km north-west of Prague, grew up by a ford on the Prague–Saxony trade route and became a royal town around 1300. It was a Hussite stronghold and was sacked by the Taborites in 1425. For the Jemníky families it was the market, district and hospital town.',
    cs: 'Slaný, starobylé královské město 29 km severozápadně od Prahy, vzniklo u brodu na obchodní stezce z Prahy do Saska a královským městem se stalo kolem roku 1300. Bylo husitskou baštou a roku 1425 je vyplenili táborité. Pro jemnické rodiny bylo Slaný tržním, okresním a nemocničním městem.',
    factEn: 'Anna Dajčová, née Landová, and Karel Landa both died in the Slaný hospital in 1949.', factCs: 'Anna Dajčová, rozená Landová, i Karel Landa zemřeli roku 1949 ve slánské nemocnici.',
    people: ['P134', 'P138', 'P166'],
    photos: [{ f: 'slany-01-braun-hogenberg-engraving.jpg', en: 'Slaný (Schlanium), engraving from Braun & Hogenberg’s Civitates orbis terrarum.', cs: 'Slaný (Schlanium), rytina z díla Brauna a Hogenberga Civitates orbis terrarum.', c: stCommons('Braun & Hogenberg', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Kupferstich_-_Schlanium_-_Braun_Hogenberg.jpg') },
             { f: 'slany-03-prague-gate-wurbs-c1850.jpg', en: 'The Prague Gate in Slaný, by Karel Würbs, about 1850.', cs: 'Pražská brána ve Slaném, Karel Würbs, kolem 1850.', c: stCommons('Karel Würbs', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Pra%C5%BEsk%C3%A1_br%C3%A1na_in_Slan%C3%BD_by_Karel_W%C3%BCrbs.jpg') }] },
  { id: 'jedomelice', region: 'kladno', name: 'Jedomělice', first: '1316', firstCs: '1316',
    en: 'Jedomělice, west of Slaný on the edge of the Džbán nature park, was first mentioned in 1316. Coal was mined here from the late 1700s until the mid-1900s, and uranium was test-mined in 1960–1965. The Lajbl family of Jedomělice no. 42 married into the Landa family through Anna Lajblová (born 1879).',
    cs: 'Jedomělice západně od Slaného na okraji přírodního parku Džbán se poprvé připomínají roku 1316. Od konce 18. století do poloviny 20. století se zde těžilo uhlí a v letech 1960–1965 se pokusně těžil uran. Rod Lajblů z Jedomělic č. 42 se sňatkem Anny Lajblové (nar. 1879) spojil s rodem Landů.',
    factEn: 'Anna Landová, née Lajblová, was born at Jedomělice no. 42 in 1879.', factCs: 'Anna Landová, rozená Lajblová, se narodila v Jedomělicích č. 42 roku 1879.',
    people: ['P140', 'P164', 'P165', 'P172', 'P173', 'P175', 'P176', 'P197', 'P198'],
    photos: [{ f: 'jedomelice-01-chapel.jpg', en: 'Chapel in Jedomělice (late 18th century), 2021.', cs: 'Kaple v Jedomělicích (konec 18. století), 2021.', c: stCommons('Zdenek952', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kaple_v_Jedom%C4%9Blic%C3%ADch_okr.Kladno.jpg') }] },
  { id: 'zruc', region: 'sazava', name: 'Zruč nad Sázavou', first: '1328', firstCs: '1328',
    en: 'Zruč nad Sázavou, first mentioned in 1328, became a town in 1561. Its chateau was rebuilt from a Gothic castle. In 1939 Baťa built a shoe factory here, later called Sázavan, and the town grew around it. Zruč was the parish for the Sázava villages of the Richter, Suntych, Wagenknecht and Turek families.',
    cs: 'Zruč nad Sázavou, poprvé zmiňovaná roku 1328, byla roku 1561 povýšena na město. Její zámek vznikl přestavbou gotického hradu. Roku 1939 zde Baťa postavil obuvnickou továrnu, pozdější Sázavan, kolem níž město vyrostlo. Zruč byla farností pro posázavské vsi rodů Richter, Suntych, Wagenknecht a Turek.',
    factEn: 'The Zruč parish registers, which start in 1654, hold the 1848 marriage of Jan Richter and Marie Suntychová.', factCs: 'Zručské matriky, vedené od roku 1654, obsahují sňatek Jana Richtera a Marie Suntychové z roku 1848.',
    people: ['P150', 'P151', 'P146', 'P147'],
    photos: [{ f: 'zruc-01-castle-and-church-2013.jpg', en: 'Zruč nad Sázavou castle and church, 2013.', cs: 'Zámek a kostel ve Zruči nad Sázavou, 2013.', c: stCommons('ŠJů', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Zru%C4%8D_nad_S%C3%A1zavou,_z%C3%A1mek_a_kostel,_z_ulice_1._m%C3%A1je.jpg') }] },
  { id: 'onsovec', region: 'sazava', name: 'Onšovec', first: '1391', firstCs: '1391',
    en: 'Onšovec, first mentioned in 1391, is a small village of Horka II above the Švihov reservoir. In the 1850s the manor farm at Onšovec no. 1 was run by Jan Richter, the farm steward.',
    cs: 'Onšovec, poprvé zmiňovaný roku 1391, je malá ves obce Horka II nad vodní nádrží Švihov. V 50. letech 19. století vedl panský dvůr v Onšovci č. 1 šafář Jan Richter.',
    factEn: 'Josef Richter was born at Onšovec no. 1 on 14 February 1855.', factCs: 'Josef Richter se narodil v Onšovci č. 1 dne 14. února 1855.',
    people: ['P146', 'P243', 'P241', 'P150'],
    photos: [{ f: 'onsovec-01-bell-tower-and-cross.jpg', en: 'Bell tower and cross in Onšovec, 2014.', cs: 'Zvonička a kříž v Onšovci, 2014.', c: stCommons('Stribrohorak', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Onsovec_F._Zvonicka-Krizek.jpg') }] },
  { id: 'horka', region: 'sazava', name: 'Horka II', first: '1305', firstCs: '1305',
    en: 'Horka II, 2.5 km south-east of Zruč nad Sázavou, was first mentioned in 1305. Its fortress was rebuilt as a Baroque chateau in the 1760s. One of its early lords signed the 1415 protest against the burning of Jan Hus. In the 1840s Jan Richter served at Horka, and his wife Marie was the daughter of the innkeeper at Horka no. 13.',
    cs: 'Horka II, 2,5 km jihovýchodně od Zruče nad Sázavou, se poprvé připomíná roku 1305. Její tvrz byla v 60. letech 18. století přestavěna na barokní zámek. Jeden z jejích raných držitelů podepsal roku 1415 protest proti upálení Jana Husa. Ve 40. letech 19. století působil v Horce Jan Richter a jeho žena Marie byla dcerou hostinského v Horce č. 13.',
    factEn: 'Jan Richter was a manorial servant at Horka no. 1 when he married in 1848.', factCs: 'Jan Richter byl při svém sňatku roku 1848 panským služebníkem v Horce č. 1.',
    people: ['P150', 'P151', 'P246', 'P242', 'P313'],
    photos: [{ f: 'horka-ii-01-chateau-with-gateway.jpg', en: 'The Baroque-Classicist chateau in Horka II with its gateway (today the municipal office), 2014.', cs: 'Barokně-klasicistní zámek v Horce II s branou (dnes obecní úřad), 2014.', c: stCommons('Stribrohorak', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Horka_II_B._ZamekSBranou.jpg') }] },
  { id: 'chaberice', region: 'sazava', name: 'Chabeřice', first: '1092', firstCs: '1092',
    en: 'Chabeřice on the Sázava, first mentioned in 1092, is one of the oldest recorded villages in the family tree. Jan Richter, the farm steward, lived at Chabeřice no. 11, and two of his grandchildren were born at no. 7 in 1878 and 1880.',
    cs: 'Chabeřice nad Sázavou, poprvé zmiňované roku 1092, patří k nejstarším doloženým obcím v rodokmenu. Šafář Jan Richter žil v Chabeřicích č. 11 a dva jeho vnuci se narodili v č. 7 v letech 1878 a 1880.',
    factEn: 'Julius Richter’s 1889 birth record names his grandfather as “Jan Richter of Chabeřice no. 11”.', factCs: 'Zápis o narození Julia Richtera z roku 1889 uvádí jeho dědečka jako „Jana Richtera z Chabeřic č. 11“.',
    people: ['P150', 'P248', 'P249'],
    photos: [{ f: 'chaberice-01-houses-on-village-square.jpg', en: 'Houses on the village green in Chabeřice, 2014.', cs: 'Domy na návsi v Chabeřicích, 2014.', c: stCommons('Stribrohorak', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Chaberice_E._DomyNaNavsi.jpg') },
             { f: 'chaberice-02-former-mill-on-sazava.jpg', en: 'The former Chabeřice mill on the Sázava, with the weir, 2014.', cs: 'Bývalý Chabeřický mlýn na Sázavě s jezem, 2014.', c: stCommons('Stribrohorak', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Chabericky_mlyn_A._Budova.jpg') }] },
  { id: 'debr', region: 'sazava', name: 'Debř, Buda & Dolní Pohleď', first: 'Buda 1620', firstCs: 'Buda 1620',
    en: 'Debř and Buda are small farming settlements east of Zruč nad Sázavou. Buda, on the Sázava, was first mentioned in 1620 and has an old mill. The Wagenknecht farmers lived at Debř no. 1 and the Turek farmers at Buda no. 5. Debř itself has no picture in the free archives, so the neighbouring villages of Buda and Dolní Pohleď stand in for it.',
    cs: 'Debř a Buda jsou malé zemědělské osady východně od Zruče nad Sázavou. Buda na Sázavě se poprvé připomíná roku 1620 a má starý mlýn. Rolníci Wagenknechtovi žili v Debři č. 1 a Turkovi v Budě č. 5. K samotné Debři se ve volných archivech obrázek nenašel, proto ji zastupují sousední Buda a Dolní Pohleď.',
    factEn: 'Anna Wagenknechtová, born at Debř in 1856, married Josef Richter at Pohled no. 1 in 1879.', factCs: 'Anna Wagenknechtová, narozená v Debři roku 1856, se roku 1879 v Pohledu č. 1 provdala za Josefa Richtera.',
    people: ['P147', 'P148', 'P315', 'P149', 'P181', 'P317'],
    photos: [{ f: 'buda-01-mill-on-sazava.jpg', en: 'The mill at Buda (Horka II) on the Sázava.', cs: 'Mlýn v Budě (Horka II) na Sázavě.', c: stCommons('Pohled 111', 'CC0', 'https://commons.wikimedia.org/wiki/File:Ml%C3%BDn_Buda.jpg') },
             { f: 'dolni-pohled-01-houses.jpg', en: 'Houses in Dolní Pohleď, the village next to Debř, 2014.', cs: 'Domy v Dolní Pohledi, vsi sousedící s Debří, 2014.', c: stCommons('Stribrohorak', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Dolni_Pohled_F._Domy.jpg') }] },
  { id: 'pomezi', region: 'east', name: 'Pomezí (Limberk)', first: '1265', firstCs: '1265',
    en: 'Pomezí, next to Polička, was first mentioned in 1265 and was called Limberk until 1950. It is a long village of scattered farmsteads, once mostly German-speaking. Josef and Anna Richter lived at Pomezí no. 160 in the 1880s.',
    cs: 'Pomezí u Poličky se poprvé připomíná roku 1265 a do roku 1950 se jmenovalo Limberk. Je to dlouhá lánová ves, kdysi převážně německá. Josef a Anna Richterovi žili v Pomezí č. 160 v 80. letech 19. století.',
    factEn: 'Julius Richter, Milan Richter’s grandfather, was born at Pomezí no. 160 in 1889.', factCs: 'Julius Richter, dědeček Milana Richtera, se narodil v Pomezí č. 160 roku 1889.',
    people: ['P139', 'P146', 'P147', 'P244', 'P245'],
    photos: [{ f: 'pomezi-02-village-view.jpg', en: 'Pomezí near Polička, a long forest-clearance village, 2018.', cs: 'Pomezí u Poličky, dlouhá lánová lesní ves, 2018.', c: stCommons('Petr1888', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pomez%C3%AD_u_Poli%C4%8Dky.jpg') }] },
  { id: 'banin', region: 'east', name: 'Banín (Bohnau)', first: '1291', firstCs: '1291',
    en: 'Banín, first mentioned in 1291, is a village south of Svitavy with a Gothic church of St Barbara. It is the birthplace of the globe maker Jan Felkl (1817–1887). The Felkl shoemakers and the Stand and Killer families lived here, and Anna Felklová, born in Banín in 1891, married Julius Richter in 1919. Whether the family was related to the globe maker is not established.',
    cs: 'Banín, poprvé zmiňovaný roku 1291, je obec jižně od Svitav s gotickým kostelem sv. Barbory. Je rodištěm výrobce glóbů Jana Felkla (1817–1887). Žili zde ševci Felklovi a rodiny Standova a Killerova; Anna Felklová, narozená v Baníně roku 1891, se roku 1919 provdala za Julia Richtera. Zda byla rodina příbuzná s výrobcem glóbů, není doloženo.',
    factEn: 'Johann Felkl was born at Banín no. 13 in 1853, the son of a master shoemaker.', factCs: 'Johann Felkl se narodil v Baníně č. 13 roku 1853 jako syn obuvnického mistra.',
    people: ['P152', 'P153', 'P154', 'P155', 'P180', 'P145'],
    photos: [{ f: 'banin-01-st-barbara-church-2007.jpg', en: 'Gothic church of St Barbara in Banín, 2007.', cs: 'Gotický kostel sv. Barbory v Baníně, 2007.', c: stCommons('Prazak', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Ban%C3%ADn.jpg') }] },
  { id: 'lavicne', region: 'east', name: 'Lavičné', first: '1293', firstCs: '1293',
    en: 'Lavičné, first mentioned in 1293, was earlier called Nová Bělá (Neu-Bielau). It lies next to Banín, and Felkl families lived here too.',
    cs: 'Lavičné, poprvé zmiňované roku 1293, se dříve jmenovalo Nová Bělá (Neu-Bielau). Leží vedle Banína a také zde žily rodiny Felklových.',
    factEn: 'Johann Felkl was born in Lavičné in 1886.', factCs: 'Johann Felkl se narodil v Lavičném roku 1886.',
    people: ['P156'],
    photos: [{ f: 'lavicne-01-chapel-2018.jpg', en: 'Chapel in Lavičné, 2018.', cs: 'Kaple v Lavičném, 2018.', c: stCommons('Palickap', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavi%C4%8Dn%C3%A9,_kaple.jpg') }] },
  { id: 'jedlova', region: 'east', name: 'Jedlová u Poličky', first: '1349', firstCs: '1349',
    en: 'Jedlová near Polička, first mentioned in 1349, was a German-speaking village (Schönbrunn). Nearby Balda was a small spa built around a mineral spring found while searching for gold.',
    cs: 'Jedlová u Poličky, poprvé zmiňovaná roku 1349, byla německá obec (Schönbrunn). Nedaleká Balda byla malými lázněmi u minerálního pramene, který byl nalezen při hledání zlata.',
    factEn: 'Josef Richter, Milan’s father, was born at Jedlová no. 39 in 1920.', factCs: 'Josef Richter, otec Milana, se narodil v Jedlové č. 39 roku 1920.',
    people: ['P132', 'P141'],
    photos: [{ f: 'jedlova-01-church-of-visitation-2018.jpg', en: 'Church of the Visitation of the Virgin Mary in Jedlová, 2018.', cs: 'Kostel Navštívení Panny Marie v Jedlové, 2018.', c: stCommons('Petr1888', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jedlov%C3%A1_-_kostel_Nav%C5%A1%C3%ADven%C3%AD_Panny_Marie.jpg') }] },
  { id: 'tresnovec', region: 'east', name: 'Horní Třešňovec', first: '1304', firstCs: '1304',
    en: 'Horní Třešňovec near Lanškroun was founded in 1304 as the colonist village of Johnsdorf. The parents of Jan Richter, the farm steward, were cottagers here, at nos. 18 and 35, so the Richter line on the father’s side begins in eastern Bohemia.',
    cs: 'Horní Třešňovec u Lanškrouna byl založen roku 1304 jako kolonizační ves Johnsdorf. Rodiče šafáře Jana Richtera zde byli domkáři v č. 18 a 35, takže Richterův rod po otci začíná ve východních Čechách.',
    factEn: 'Jan Richter senior was a cottager at Horní Třešňovec no. 18.', factCs: 'Jan Richter starší byl domkářem v Horním Třešňovci č. 18.',
    people: ['P183', 'P184', 'P150'],
    photos: [{ f: 'horni-tresnovec-01-farmstead-102.jpg', en: 'Farmstead č.p. 102 in Horní Třešňovec (a listed monument).', cs: 'Usedlost č. p. 102 v Horním Třešňovci (kulturní památka).', c: stCommons('Sovicka169', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Horn%C3%AD_T%C5%99e%C5%A1%C5%88ovec,_usedlost_%C4%8Dp.102.JPG') }] }
];

function stVillageCard(v) {
  const people = v.people.map(id => stPerson(id)).filter(Boolean);
  const pl = people.length ? '<p class="st-links"><span class="st-en">Ancestors from here: </span><span class="st-cs" hidden>Předkové odsud: </span>' + people.join(' · ') + '</p>' : '';
  const photos = '<div class="st-gallery st-gallery-sm">' + v.photos.map((ph, i) => stPhotoFigure(ph, 'media/villages/czech/', { en: ph.c.en + ' <a href="' + esc(ph.c.url) + '" target="_blank" rel="noopener noreferrer">File page</a>', cs: ph.c.cs + ' <a href="' + esc(ph.c.url) + '" target="_blank" rel="noopener noreferrer">Stránka souboru</a>' }, 'v-' + v.id, i)).join('') + '</div>';
  const first = '<p class="st-first"><span class="st-en">First written mention: </span><span class="st-cs" hidden>První písemná zmínka: </span><b><span class="st-en">' + esc(v.first) + '</span><span class="st-cs" hidden>' + esc(v.firstCs) + '</span></b></p>';
  return stCard({
    id: 'village-' + v.id, tagEn: ST_REGIONS.find(r => r.id === v.region).en, tagCs: ST_REGIONS.find(r => r.id === v.region).cs,
    titleEn: v.name, titleCs: v.name,
    en: first + '<p>' + v.en + '</p><p class="asw">' + v.factEn + '</p>' + pl + photos,
    cs: first + '<p>' + v.cs + '</p><p class="asw">' + v.factCs + '</p>' + pl + photos
  });
}
function stVillagesHtml() {
  const nav = '<nav class="st-vnav" aria-label="Ancestral villages">' + ST_REGIONS.map(r => '<div><b><span class="st-en">' + r.en + '</span><span class="st-cs" hidden>' + r.cs + '</span></b> ' +
    ST_VILLAGES.filter(v => v.region === r.id).map(v => '<button type="button" class="chip" data-st-jump="village-' + v.id + '">' + esc(v.name) + '</button>').join(' ') + '</div>').join('') + '</nav>';
  return '<section class="st-section" id="ancestral-villages"><div class="st-card st-head" data-lang="en"><div class="cz-fhead"><div>' +
    '<h2><span class="st-en">Ancestral Czech villages</span><span class="st-cs" hidden>Rodové české obce</span> <span class="st-sub">/ ' + ST_VILLAGES.length + ' places</span></h2>' +
    '<p class="lede st-en">The villages and towns where the Czech ancestors of Simona’s family lived, with their first written mentions, a short history, pictures and links straight to the ancestors from each place. Jemníky has its own history above.</p>' +
    '<p class="lede st-cs" hidden>Vsi a města, kde žili čeští předkové Simoniny rodiny, s prvními písemnými zmínkami, krátkou historií, obrázky a odkazy přímo na předky z každého místa. Jemníky mají svou historii výše.</p></div>' +
    '<div class="cz-fall" role="group" aria-label="Language"><button type="button" class="cz-btn on" data-st-all="en">🇬🇧 All English</button><button type="button" class="cz-btn" data-st-all="cs">🇨🇿 Vše česky</button></div></div>' +
    nav + '</div><div class="cards st-vcards">' + ST_VILLAGES.map(stVillageCard).join('') + '</div></section>';
}

/* ---------- Things of Interest: Hana Benešová / Smečno Vlček, and Frank Dudman's Artists at Home ---------- */
function stHanaScans(cs) {
  const A = 'https://ebadatelna.soapraha.cz/d/';
  const scans = [
    { f: 'smecno-1853-vaclav-vlcek-hana-father-birth.jpg', url: A + '12242/174', wide: true,
      en: 'The decisive entry: birth of Václav Vlček, 4 September 1853, Muncifaj (Smečno) no. 83. Smečno birth register, book 16, scan 174.',
      cs: 'Rozhodující zápis: narození Václava Vlčka 4. září 1853 v Muncifaji (Smečně) č. 83. Matrika narozených Smečno, kniha 16, snímek 174.',
      refEn: 'Smečno birth register (d/12242/174)', refCs: 'matrika narozených Smečno (d/12242/174)' },
    { f: 'smecno-1853-father-column-closeup.jpg', url: A + '12242/174',
      en: 'Close-up of the father’s column, 1853: “Václav Vlček, mason’s journeyman of Muncifaj no. 83, legitimate son of František Vlček … of Lužná no. 29 and Anna, née Elznic … of Lužná no. 54”.',
      cs: 'Detail sloupce otce, 1853: „Václav Vlček, tovaryš zednický z Muncifaje č. 83, syn Františka Vlčka … z Lužný č. 29 a po † matky Anny, rozené Elznicové z Lužný č. 54“.',
      refEn: 'Smečno birth register (d/12242/174)', refCs: 'matrika narozených Smečno (d/12242/174)' },
    { f: 'smecno-1853-mother-column-closeup.jpg', url: A + '12242/174',
      en: 'Close-up of the mother’s column, 1853: “Šulcová Anna, widow of the late Josef Šulc, mason’s journeyman of Muncifaj no. 83, daughter of the late Josef Malec …”.',
      cs: 'Detail sloupce matky, 1853: „Šulcová Anna, vdova po † Josefu Šulcovi, tovaryši zednickém z Muncifaje č. 83, dcera po † Josefu Malcovi …“.',
      refEn: 'Smečno birth register (d/12242/174)', refCs: 'matrika narozených Smečno (d/12242/174)' },
    { f: 'smecno-1844-vlcek-podzimkova-marriage.jpg', url: A + '12235/77', wide: true,
      en: 'Milan’s ancestor: marriage of Václav Vlček and widow Anna Pospíšilová née Podzimková, 26 November 1844, Muncifaj no. 83. Smečno marriage register, book 27, scan 77.',
      cs: 'Milanův předek: svatba Václava Vlčka s vdovou Annou Pospíšilovou roz. Podzimkovou 26. listopadu 1844 v Muncifaji č. 83. Matrika oddaných Smečno, kniha 27, snímek 77.',
      refEn: 'Smečno marriage register (d/12235/77)', refCs: 'matrika oddaných Smečno (d/12235/77)' },
    { f: 'smecno-1846-anna-vlckova-birth.jpg', url: A + '12242/75', wide: true,
      en: 'Milan’s ancestor: birth of Anna Dorota Vlčková (P222), 28 May 1846, Muncifaj no. 83. Smečno birth register, book 16, scan 75.',
      cs: 'Milanův předek: narození Anny Doroty Vlčkové (P222) 28. května 1846 v Muncifaji č. 83. Matrika narozených Smečno, kniha 16, snímek 75.',
      refEn: 'Smečno birth register (d/12242/75)', refCs: 'matrika narozených Smečno (d/12242/75)' }
  ];
  return '<div class="st-gallery st-hana-scans">' + scans.map((sc, i) => {
    const src = histAsset('media/history/' + sc.f);
    const link = '<a href="' + sc.url + '" target="_blank" rel="noopener noreferrer">';
    const cred = cs
      ? 'Zdroj: Státní oblastní archiv v Praze (SOA Praha — eBadatelna), ' + sc.refCs + ' — děkujeme! · ' + link + 'Otevřít originál v archivu</a> · kliknutím na obrázek jej zvětšíte'
      : 'Source: State Regional Archives in Prague (SOA Praha — eBadatelna), ' + sc.refEn + ' — with thanks! · ' + link + 'Open the original in the archive</a> · click the image to enlarge';
    return '<figure class="st-photo' + (sc.wide ? ' st-scan-wide' : '') + '"><button type="button" class="st-enlarge" data-st-img="' + esc(src) + '" data-st-group="hana" data-st-idx="' + i + '" aria-label="' + (cs ? 'Zvětšit obrázek' : 'Enlarge image') + '"><img loading="lazy" decoding="async" src="' + esc(src) + '" alt="' + esc(cs ? sc.cs : sc.en) + '"></button>' +
      '<figcaption><span class="st-cap">' + esc(cs ? sc.cs : sc.en) + '</span><span class="st-credit">' + cred + '</span></figcaption></figure>';
  }).join('') + '</div>';
}
function stHanaHtml() {
  const L = (id, fb) => stPerson(id, fb);
  const en = '<p class="st-updated-badge"><span class="st-updated-pill">UPDATED · CONFIRMED (27 Dec 2026)</span> <span class="st-updated-sub">We weren’t sure — now we are sure!</span></p>' + '<div class="st-confirmed" id="hana-confirmed"><b>✓ Confirmed from the Smečno parish registers: it was the same man</b>' +
    '<p>Milan’s ancestor <b>' + L('P223', 'Václav Vlček') + '</b> and the paternal grandfather of Hana Benešová are <b>the exact same man</b>. The proof is in the original Smečno registers kept by the State Regional Archives in Prague (SOA Praha).</p>' +
    '<p><b>1. The decisive birth entry — 4 September 1853, Muncifaj (Smečno) no. 83.</b> <a href="https://ebadatelna.soapraha.cz/d/12242/174" target="_blank" rel="noopener noreferrer">SOA Praha, Smečno book 16 (12242), scan 174</a> records the birth of <b>Václav Vlček</b> (Hana Benešová’s father), legitimate son of <b>Václav Vlček</b>, mason’s journeyman (<i>tovaryš zednický</i>) of Muncifaj no. 83, himself the son of <b>František Vlček</b>, cottager of Lužná no. 29, and <b>Anna née Elznic</b> of Lužná no. 54, and of <b>Anna Šulcová</b>, widow of the mason’s journeyman Josef Šulc and daughter of Josef Malec — which matches Hana Benešová’s biography.</p>' +
    '<p><b>2. Milan’s ancestor Václav Vlček (P223) in his own Smečno records — the exact same man:</b></p><ul>' +
    '<li><b>First marriage, 26 November 1844, Muncifaj no. 83:</b> <a href="https://ebadatelna.soapraha.cz/d/12235/77" target="_blank" rel="noopener noreferrer">SOA Praha, Smečno book 27 (12235), scan 77</a> — Václav Vlček, mason’s journeyman, son of František Vlček of Lužná, marrying the widow Anna Pospíšilová née Podzimková.</li>' +
    '<li><b>Birth of Anna Dorota Vlčková (P222), 28 May 1846, Muncifaj no. 83:</b> <a href="https://ebadatelna.soapraha.cz/d/12242/75" target="_blank" rel="noopener noreferrer">SOA Praha, Smečno book 16 (12242), scan 75</a> — legitimate daughter of Václav Vlček (mason’s journeyman, Muncifaj no. 83) and Anna née Podzimek.</li></ul>' +
    '<p><b>3. What it means.</b> All three entries give the same parents (<b>František Vlček and Anna Elznic</b> of Lužná), the same trade (<b>mason’s journeyman</b>) and the exact same house (<b>Muncifaj / Smečno no. 83</b>). After his first wife, Anna Podzimková, died, Václav remarried Anna Šulcová (née Malcová). So Milan’s ancestor <b>' + L('P222', 'Anna Dorota Vlčková') + ' (P222)</b> and <b>Hana Benešová’s father</b> were <b>half-siblings</b>, and First Lady <b>Hana Benešová</b> is a confirmed blood relative on Simona and Milan’s Czech branch!</p>' +
    '<p class="st-note">A small note on the house number: the 1874 Kladno entry calls Václav a mason “of Muncifaj no. 89”, while all three Smečno entries consistently give <b>no. 83</b>.</p></div>' + 
    stHanaScans(false) + '<div class="st-open st-original"><b>What we first wondered — original note</b>' + '<p>Hana Benešová, wife of President Edvard Beneš, was born Anna Vlčková in 1885. Her father, Václav Vlček, came into the world in 1853 in the little town of Smečno, which in those days still went by its old name, Muncifaj. His father, also named Václav, was a mason’s journeyman.</p>' + '<p>Now look at Milan Richter’s family tree. Milan’s great-great-grandmother, ' + L('P137', 'Marie') + ', was born in 1874 at Motyčín no. 89. Her mother, ' + L('P222', 'Anna') + ', was a Vlčková from Smečno, and Anna’s father was <b>' + L('P223', 'Václav Vlček') + ', a mason of Muncifaj no. 89</b>.</p>' + '<div class="st-confirm"><b>What the parish register confirms</b><p>The Kladno parish register (State Regional Archives in Prague, book 6406, scan 121) records Marie’s birth on 7 January 1874 at Motyčín no. 89. It names her mother Anna as the unmarried daughter (<i>nez. dcera</i>) of the late <b>Václav Vlček, mason (<i>zedník</i>) of Muncifaj no. 89</b>, and of Anna, née Podzimek, of Sobotka no. 250. So Václav’s trade, his house number and the fact that he had died before 1874 are confirmed. <a href="https://ebadatelna.soapraha.cz/d/6406/121" target="_blank" rel="noopener noreferrer">Open the register scan</a></p></div>' + '<div class="st-open"><b>What is still an open mystery</b><p>So here we have two Václav Vlčeks, both masons, both from the same small town, both of the same generation. Could they be the same man? Could Hana’s father and Milan’s Anna have been brother and sister, or cousins? It is a lovely possibility, but it is <b>not proven yet</b>. There is one difference to keep in mind: according to Petr Zídek’s biography <i>Hana Benešová</i> (2024), Hana’s grandfather was married to Anna, née Malcová, while the mother of Milan’s Anna was Anna, née Podzimková, from Sobotka. That could mean two different men, or one man with a more complicated life story.</p>' + '<p>The answer is probably waiting in the Smečno birth and marriage registers of the 1840s and 1850s, for example the 1853 birth entry of Hana’s father, which would show his parents’ house number. If anyone in the family knows more about the Vlčeks of Smečno, we would love to hear it.</p></div>' + '</div>' + '<p class="st-links">People in this story: ' + [L('P223', 'Václav Vlček'), L('P222', 'Anna Vlčková'), L('P137', 'Marie')].filter(Boolean).join(' · ') + ' · <button type="button" class="chip" data-st-jump="village-smecno">Smečno village</button></p>'
  const cs = '<p class="st-updated-badge"><span class="st-updated-pill">AKTUALIZOVÁNO · POTVRZENO (27. 12. 2026)</span> <span class="st-updated-sub">Nebylo to jisté — teď už to jisté je!</span></p>' + '<div class="st-confirmed" id="hana-confirmed-cs"><b>✓ Potvrzeno ze smečenských matrik: byl to jeden a tentýž muž</b>' +
    '<p>Milanův předek <b>' + L('P223', 'Václav Vlček') + '</b> a dědeček Hany Benešové z otcovy strany jsou <b>jeden a tentýž muž</b>. Důkaz je v originálních smečenských matrikách uložených ve Státním oblastním archivu v Praze (SOA Praha).</p>' +
    '<p><b>1. Rozhodující zápis o narození — 4. září 1853, Muncifaj (Smečno) č. 83.</b> <a href="https://ebadatelna.soapraha.cz/d/12242/174" target="_blank" rel="noopener noreferrer">SOA Praha, Smečno kniha 16 (12242), snímek 174</a> zaznamenává narození <b>Václava Vlčka</b> (otce Hany Benešové), manželského syna <b>Václava Vlčka</b>, tovaryše zednického z Muncifaje č. 83, syna <b>Františka Vlčka</b>, domkáře z Lužné č. 29, a <b>Anny rozené Elznicové</b> z Lužné č. 54, a <b>Anny Šulcové</b>, vdovy po tovaryši zednickém Josefu Šulcovi, dcery Josefa Malce — což odpovídá životopisu Hany Benešové.</p>' +
    '<p><b>2. Milanův předek Václav Vlček (P223) ve svých vlastních smečenských zápisech — přesně tentýž muž:</b></p><ul>' +
    '<li><b>První sňatek 26. listopadu 1844, Muncifaj č. 83:</b> <a href="https://ebadatelna.soapraha.cz/d/12235/77" target="_blank" rel="noopener noreferrer">SOA Praha, Smečno kniha 27 (12235), snímek 77</a> — Václav Vlček, tovaryš zednický, syn Františka Vlčka z Lužné, se žení s vdovou Annou Pospíšilovou rozenou Podzimkovou.</li>' +
    '<li><b>Narození Anny Doroty Vlčkové (P222) 28. května 1846, Muncifaj č. 83:</b> <a href="https://ebadatelna.soapraha.cz/d/12242/75" target="_blank" rel="noopener noreferrer">SOA Praha, Smečno kniha 16 (12242), snímek 75</a> — manželská dcera Václava Vlčka (tovaryše zednického z Muncifaje č. 83) a Anny rozené Podzimkové.</li></ul>' +
    '<p><b>3. Co to znamená.</b> Všechny tři zápisy uvádějí stejné rodiče (<b>Františka Vlčka a Annu Elznicovou</b> z Lužné), stejné řemeslo (<b>tovaryš zednický</b>) a přesně stejný dům (<b>Muncifaj / Smečno č. 83</b>). Po smrti své první ženy Anny Podzimkové se Václav znovu oženil s Annou Šulcovou (rozenou Malcovou). Milanova předkyně <b>' + L('P222', 'Anna Dorota Vlčková') + ' (P222)</b> a <b>otec Hany Benešové</b> tedy byli <b>nevlastní sourozenci</b> a první dáma <b>Hana Benešová</b> je potvrzenou pokrevní příbuznou v české větvi Simony a Milana!</p>' +
    '<p class="st-note">Malá poznámka k číslu domu: kladenský zápis z roku 1874 označuje Václava jako zedníka „z Muncifaje č. 89“, zatímco všechny tři smečenské zápisy shodně uvádějí <b>č. 83</b>.</p></div>' + 
    stHanaScans(true) + '<div class="st-open st-original"><b>Co jsme původně netušili — původní poznámka</b>' + '<p>Hana Benešová, manželka prezidenta Edvarda Beneše, se narodila roku 1885 jako Anna Vlčková. Její otec Václav Vlček přišel na svět roku 1853 v městečku Smečno, které se tehdy ještě jmenovalo Muncifaj. Jeho otec, rovněž Václav, byl zednickým tovaryšem.</p>' + '<p>A teď se podívejme do rodokmenu Milana Richtera. Milanova praprababička ' + L('P137', 'Marie') + ' se narodila roku 1874 v Motyčíně č. 89. Její matka ' + L('P222', 'Anna') + ' byla Vlčková ze Smečna a Anniným otcem byl <b>' + L('P223', 'Václav Vlček') + ', zedník z Muncifaje č. 89</b>.</p>' + '<div class="st-confirm"><b>Co matrika potvrzuje</b><p>Kladenská matrika (Státní oblastní archiv v Praze, kniha 6406, snímek 121) zaznamenává narození Marie 7. ledna 1874 v Motyčíně č. 89. Její matku Annu uvádí jako neprovdanou dceru (<i>nez. dcera</i>) zemřelého <b>Václava Vlčka, zedníka z Muncifaje č. 89</b>, a Anny, rozené Podzimkové, ze Sobotky č. 250. Václavovo řemeslo, číslo domu i to, že před rokem 1874 zemřel, jsou tedy potvrzeny. <a href="https://ebadatelna.soapraha.cz/d/6406/121" target="_blank" rel="noopener noreferrer">Otevřít snímek matriky</a></p></div>' + '<div class="st-open"><b>Co zůstává otevřenou záhadou</b><p>Máme tu tedy dva Václavy Vlčky, oba zedníky, oba ze stejného městečka a oba ze stejné generace. Mohl to být jeden a tentýž muž? Mohli být Hanin otec a Milanova Anna sourozenci, nebo bratranec a sestřenice? Je to krásná možnost, ale <b>zatím není prokázaná</b>. Jednoho rozdílu si musíme všimnout: podle životopisu Petra Zídka <i>Hana Benešová</i> (2024) byl dědeček Hany Benešové ženatý s Annou, rozenou Malcovou, zatímco matkou Milanovy Anny byla Anna, rozená Podzimková, ze Sobotky. Může to znamenat dva různé muže, ale také jednoho muže se složitějším životním příběhem.</p>' + '<p>Odpověď nejspíš čeká ve smečenských matrikách narozených a oddaných ze 40. a 50. let 19. století, například v zápisu o narození Hanina otce z roku 1853, který by uvedl číslo domu jeho rodičů. Pokud někdo z rodiny ví o smečenských Vlčkových víc, rádi se to dozvíme.</p></div>' + '</div>' + '<p class="st-links">Osoby v tomto příběhu: ' + [L('P223', 'Václav Vlček'), L('P222', 'Anna Vlčková'), L('P137', 'Marie')].filter(Boolean).join(' · ') + ' · <button type="button" class="chip" data-st-jump="village-smecno">Obec Smečno</button></p>'
  return stCard({ id: 'story-hana-benesova', big: '✓', tagEn: 'Thing of Interest · updated · confirmed 27 Dec 2026', tagCs: 'Zajímavost · aktualizováno · potvrzeno 27. 12. 2026',
    titleEn: 'A first lady from Smečno?', titleCs: 'První dáma ze Smečna?', en, cs });
}

const ST_FRANK_PHOTOS = [
  { f: 'frank-dudman-marcus-stone-1884.jpg', en: 'Marcus Stone, A.R.A., in his studio. Photogravure from Artists at Home, 1884.', cs: 'Marcus Stone, A.R.A., ve svém ateliéru. Světlotisk z knihy Artists at Home, 1884.', item: 12, commons: 'https://commons.wikimedia.org/wiki/File:Marcus_Stone_by_J._P._Mayall.jpg' },
  { f: 'frank-dudman-richard-redgrave-1884.jpg', en: 'Richard Redgrave, C.B., in his studio. Photogravure from Artists at Home, 1884.', cs: 'Richard Redgrave, C.B., ve svém ateliéru. Světlotisk z knihy Artists at Home, 1884.', item: 13, commons: 'https://commons.wikimedia.org/wiki/File:Richard_Redgrave_by_J._P._Mayall.jpg' },
  { f: 'frank-dudman-edward-poynter-1884.jpg', en: 'Edward John Poynter, R.A., seated with a drawing in his studio. Photogravure from Artists at Home, 1884.', cs: 'Edward John Poynter, R.A., sedící s kresbou ve svém ateliéru. Světlotisk z knihy Artists at Home, 1884.', item: 30, commons: 'https://commons.wikimedia.org/wiki/File:Edward_John_Poynter_by_J._P._Mayall.jpg' },
  { f: 'frank-dudman-john-pettie-1884.jpg', en: 'John Pettie, R.A., in his studio. Photogravure from Artists at Home, 1884.', cs: 'John Pettie, R.A., ve svém ateliéru. Světlotisk z knihy Artists at Home, 1884.', item: 14, commons: 'https://commons.wikimedia.org/wiki/File:John_Pettie_by_J._P._Mayal.jpg' }
];
function stFrankCredit(ph, cs) {
  const e = 'https://artistsathome.emorydomains.org/items/show/' + ph.item;
  if (cs) return 'Fotografie: Frank Dudman pro J. P. Mayalla, 1883. Zdroj: Wikimedia Commons, světlotisk z roku 1884, volné dílo; autorství podle <a href="' + e + '" target="_blank" rel="noopener noreferrer">Emory University, Artists at Home</a> — děkujeme!';
  return 'Photograph by Frank Dudman for J. P. Mayall, 1883. Source: Wikimedia Commons, 1884 photogravure, public domain; photographer identified by <a href="' + e + '" target="_blank" rel="noopener noreferrer">Emory University, Artists at Home</a> — thank you!';
}
function stFrankGallery(group) {
  return '<div class="st-gallery st-gallery-sm">' + ST_FRANK_PHOTOS.map((ph, i) => {
    const src = histAsset('media/history/' + ph.f);
    return '<figure class="st-photo"><button type="button" class="st-enlarge" data-st-img="' + esc(src) + '" data-st-group="' + group + '" data-st-idx="' + i + '" aria-label="Enlarge image"><img loading="lazy" decoding="async" src="' + esc(src) + '" alt="' + esc(ph.en) + '"></button>' +
      '<figcaption><span class="st-cap st-en" lang="en">' + esc(ph.en) + '</span><span class="st-cap st-cs" lang="cs" hidden>' + esc(ph.cs) + '</span>' +
      '<span class="st-credit st-en" lang="en">' + stFrankCredit(ph, false) + '</span><span class="st-credit st-cs" lang="cs" hidden>' + stFrankCredit(ph, true) + '</span></figcaption></figure>';
  }).join('') + '</div>';
}
function stFrankHtml() {
  const F = stPerson('P003', 'Frank Leslie Dudman');
  const en = '<p>In 1883–1884 ' + F + ', a photographer from Brighton, worked as an assistant to Joseph Parkin Mayall, who agreed with him on 11 August 1883 to photograph leading artists in their homes and studios. The results were published in 1884 as <i>Artists at Home</i>, a set of photogravures. According to Emory University’s exhibition, Frank took <b>fifteen of the twenty-five</b> published photographs and was named as the “author” of the photographs in the copyright registrations, while Mayall held the copyright.</p>' +
    '<p>The published plates are usually credited to Mayall, whose name is on the title page. Emory’s records of the copyright registrations at The National Archives name Frank Dudman as the photographer of the portraits below, among others.</p>' + stFrankGallery('frank') +
    '<p class="st-links">' + F + ' · <button type="button" class="plink" data-pid="P004">Emily Dudman</button></p>';
  const cs = '<p>V letech 1883–1884 pracoval ' + F + ', fotograf z Brightonu, jako asistent Josepha Parkina Mayalla, který s ním 11. srpna 1883 uzavřel dohodu o fotografování předních umělců v jejich domech a ateliérech. Výsledek vyšel roku 1884 jako <i>Artists at Home</i>, soubor světlotisků. Podle výstavy Emory University pořídil Frank <b>patnáct z pětadvaceti</b> publikovaných fotografií a v registracích autorských práv byl uveden jako „autor“ fotografií, zatímco držitelem práv byl Mayall.</p>' +
    '<p>Publikované listy bývají připisovány Mayallovi, jehož jméno je na titulní straně. Záznamy Emory University o registracích autorských práv v Národním archivu uvádějí Franka Dudmana jako fotografa mimo jiné u níže uvedených portrétů.</p>' + stFrankGallery('frank') +
    '<p class="st-links">' + F + ' · <button type="button" class="plink" data-pid="P004">Emily Dudman</button></p>';
  return stCard({ id: 'story-frank-artists', big: '1884', tagEn: 'English side · photographers', tagCs: 'Anglická větev · fotografové',
    titleEn: 'Frank Dudman and Artists at Home (1884)', titleCs: 'Frank Dudman a Artists at Home (1884)', en, cs });
}

/* ---------- Jiří Družecký (Georg Druschetzky) ---------- */
function stDruzeckyLink(label) {
  return '<button type="button" class="plink st-druzecky-link" data-st-jump="story-jiri-druzecky">' + esc(label) + '</button>';
}
function stDruzeckyMore(cs) {
  return '<button type="button" class="chip st-druzecky-more" data-st-jump="story-jiri-druzecky">' +
    (cs ? 'Životopis Jiřího Družeckého a jeho hudba →' : 'Jiří Družecký: biography and music →') + '</button>';
}

const ST_DRUZECKY_TRACKS = [
  {
    "type": "youtube",
    "id": "DSS-cd080wc",
    "en": "Concerto for Oboe, 8 Timpani and Orchestra",
    "cs": "Koncert pro hoboj, 8 tympánů a orchestr",
    "perfEn": "Nikola Stolz (oboe), Martin Ruda (timpani); Stuttgart Philharmonic Orchestra, conducted by Mirga Gražinytė-Tyla",
    "perfCs": "Nikola Stolz (hoboj), Martin Ruda (tympány); Stuttgart Philharmonic Orchestra, dirigentka Mirga Gražinytė-Tyla",
    "duration": "21:43",
    "channel": "Kolberg Percussion",
    "rights": ""
  },
  {
    "type": "youtube",
    "id": "YG583WHSkSw",
    "en": "Concerto for Six Timpani and Orchestra — First Movement",
    "cs": "Koncert pro šest tympánů a orchestr — první věta",
    "perfEn": "Naomi Endres (timpani); Anchorage Civic Orchestra, conducted by Philip Munger",
    "perfCs": "Naomi Endres (tympány); Anchorage Civic Orchestra, dirigent Philip Munger",
    "duration": "8:37",
    "channel": "Philip Munger",
    "rights": ""
  },
  {
    "type": "youtube",
    "id": "PCo9-d64AR0",
    "en": "Partita No. 4 in E major",
    "cs": "Partita č. 4 E dur",
    "perfEn": "Bratislava Wind Octet",
    "perfCs": "Bratislavský dechový oktet",
    "duration": "12:22",
    "channel": "trabantmini",
    "rights": ""
  },
  {
    "type": "youtube",
    "id": "OCkjGg93r4g",
    "en": "String Quintet in E-flat major",
    "cs": "Smyčcový kvintet Es dur",
    "perfEn": "Festetics Quartet",
    "perfCs": "Festetics Quartet",
    "duration": "15:25",
    "channel": "mirinae0904",
    "rights": ""
  },
  {
    "type": "youtube",
    "id": "kpkS2BaZd0s",
    "en": "Missa Solemnis in C major — 1. Kyrie",
    "cs": "Missa Solemnis C dur — 1. Kyrie",
    "perfEn": "Conducted by János Dobra; Hungaroton recording",
    "perfCs": "Dirigent János Dobra; nahrávka Hungaroton",
    "duration": "4:56",
    "channel": "Georg Druschetzky - Topic",
    "rights": "℗ 1995 Hungaroton Records Ltd."
  },
  {
    "type": "youtube",
    "id": "DxyTi85iGqE",
    "en": "Partita Berdlersgarn — Allegro",
    "cs": "Partita Berdlersgarn — Allegro",
    "perfEn": "Collegium musicum Pragense, directed by František Vajnar",
    "perfCs": "Collegium musicum Pragense, dirigent František Vajnar",
    "duration": "5:14",
    "channel": "Bohemian Baroque",
    "rights": "℗ 1973 Supraphon a.s."
  },
  {
    "type": "audio",
    "id": "partita46",
    "en": "Partita No. 46 in E-flat major — I. Allegro (19-second excerpt)",
    "cs": "Partita č. 46 Es dur — I. Allegro (19sekundová ukázka)",
    "perfEn": "",
    "perfCs": "",
    "duration": "0:19",
    "channel": "",
    "rights": ""
  }
];

function stDruzeckyHtml() {
  const ext = (url, label) => '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
  const bi = (en, cs) => '<span class="st-en" lang="en">' + en + '</span><span class="st-cs" lang="cs" hidden>' + cs + '</span>';
  const portrait = histAsset('media/history/jiri-druzecky-portrait.jpg');
  const portraitSrc = 'https://biography.hiu.cas.cz/index.php?title=Soubor:Druzecky_Jiri_portret.jpg';
  const scoreSrc = 'https://imslp.org/wiki/Partita_No.46_in_E-flat_major_(Dru%C5%BEeck%C3%BD,_Ji%C5%99%C3%AD)';
  const license = ext('https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY-SA 4.0');

  const media = '<div class="st-druzecky-media pr-manual">' +
    '<figure class="st-photo st-druzecky-portrait"><button type="button" class="st-enlarge" data-st-img="' + esc(portrait) + '" aria-label="Enlarge image / Zvětšit obrázek">' +
    '<img src="' + esc(portrait) + '" width="577" height="717" decoding="async" alt="Jiří Družecký (Georg Druschetzky), 1745–1819"></button>' +
    '<figcaption><span class="st-cap st-en" lang="en">Jiří Družecký (Georg Druschetzky), 1745–1819.</span>' +
    '<span class="st-cap st-cs" lang="cs" hidden>Jiří Družecký (Georg Druschetzky), 1745–1819.</span>' +
    '<span class="st-credit st-en" lang="en">Source: ' + ext(portraitSrc, 'Biographical Dictionary of the Czech Lands, Institute of History, Czech Academy of Sciences') + ' — thank you! Historical portrait; the source does not state a separate licence for this image.</span>' +
    '<span class="st-credit st-cs" lang="cs" hidden>Zdroj: ' + ext(portraitSrc, 'Biografický slovník českých zemí, Historický ústav AV ČR') + ' — děkujeme! Historický portrét; zdroj u tohoto obrázku neuvádí samostatnou licenci.</span></figcaption></figure>' +
    '<div class="st-druzecky-player" id="druzecky-player">' +
    '<div class="st-druzecky-kicker">' + bi('Music from a son of Jemníky', 'Hudba jemnického rodáka') + '</div>' +
    '<h4>' + bi('Listen to his music', 'Poslechněte si jeho hudbu') + '</h4>' +
    '<p class="dr-hint" data-dr-hint>' + bi('Choose a piece to play it here.', 'Vyberte skladbu a přehrajte si ji zde.') + '</p>' +
    '<ol class="dr-tracks">' + ST_DRUZECKY_TRACKS.map((t, i) =>
      '<li><button type="button" class="dr-track" data-dr-track="' + i + '" aria-pressed="false" aria-controls="druzecky-stage">' +
      '<span class="dr-track-icon" aria-hidden="true">▶</span>' +
      '<span class="dr-track-name">' + bi(esc(t.en), esc(t.cs)) + '</span>' +
      '<span class="dr-time">' + esc(t.duration) + '</span></button></li>').join('') + '</ol>' +
    '<div class="dr-stage" id="druzecky-stage" hidden>' +
      ST_DRUZECKY_TRACKS.map((t, i) =>
        '<div class="dr-info" data-dr-info="' + i + '" hidden>' +
        '<h5>' + bi(esc(t.en), esc(t.cs)) + '</h5>' +
        '<div class="dr-meta">' + bi('Duration: ', 'Délka: ') + esc(t.duration) + ' · ' + (t.type === 'audio' ? bi('Audio excerpt', 'Zvuková ukázka') : 'YouTube') + '</div>' +
        (t.type === 'audio' ?
          '<p class="st-credit st-en" lang="en">Performed by: a computer-synthesized wind ensemble (clarinets, bassoons and horns), created for this family site from the score; not a live recording. Score edition by Notenschreiber on ' + ext(scoreSrc, 'IMSLP') + ' — thank you! Licence: ' + license + '. This audio excerpt is shared under the same licence.</p>' +
          '<p class="st-credit st-cs" lang="cs" hidden>Provedení: počítačově syntetizovaný dechový soubor (klarinety, fagoty a lesní rohy), vytvořený pro tyto rodinné stránky podle not; nejde o živou nahrávku. Vydání not připravil Notenschreiber na ' + ext(scoreSrc, 'IMSLP') + ' — děkujeme! Licence: ' + license + '. Tato zvuková ukázka je sdílena pod stejnou licencí.</p>' :
          '<p class="dr-performer">' + bi(esc(t.perfEn), esc(t.perfCs)) + '</p>' +
          '<p class="st-credit">' + bi('YouTube channel: ', 'Kanál na YouTube: ') + esc(t.channel) + (t.rights ? ' · ' + esc(t.rights) : '') + '</p>') +
        '</div>').join('') +
      '<div class="dr-media" data-dr-media></div>' +
      '<div class="dr-actions"><button type="button" class="dr-stop" data-dr-stop>' + bi('■ Stop', '■ Zastavit') + '</button>' +
      '<a class="dr-fallback" data-dr-fallback href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" hidden>' + bi('Open on YouTube ↗', 'Otevřít na YouTube ↗') + '</a></div>' +
    '</div>' +
    '</div></div>';

  const en =
    '<h4>Born in Jemníky</h4>' +
    '<p><b>Jiří Družecký</b>, known in German as <b>Georg Druschetzky</b>, was born on <b>7 April 1745 in Jemníky</b>, the village near Slaný where Keith and Simona’s family live today. He was the son of Josef Družecký and his wife Anna, who were subjects of the Smečno estate. His birth is recorded in the parish register of Pchery, and the village remembers the old mill, house no. 14, as his birthplace.</p>' +
    '<p>Jemníky was then a very small village: in 1785 it had only 18 houses. Yet this boy from the mill went on to play and compose for princes, a cardinal and an archduke. The village remembers him as one of its famous natives.</p>' +
    '<h4>Training and military bands</h4>' +
    '<p>He received his musical training from the Italian oboist Alessandro Besozzi and became an outstanding oboist and a virtuoso on the timpani. According to the Czech Music Dictionary, he entered the Austrian army in 1762 as a grenadier in the 50th Regiment near Cheb (Eger). The regiment also took him to Vienna, Enns, Linz and Braunau. In 1768 he joined the regimental band, first as a timpanist and later as its bandmaster. Biographical sources differ on some of the exact dates of his military service.</p>' +
    '<h4>Linz, Vienna, Pressburg and Buda</h4>' +
    '<p>Released from military service in 1777, he settled in <b>Linz</b>, where he composed, conducted, organised concerts and ran a music publishing business. He was known there as the <i>Landschaftspauker</i>, the regional timpanist. In 1783 he moved to <b>Vienna</b> and joined the Tonkünstler-Sozietät, a society that supported musicians and performed their works.</p>' +
    '<p>Around 1786 he moved to <b>Pressburg (Bratislava)</b> as Kapellmeister to Prince Anton Grassalkovich. For the coronation celebrations of Emperor Leopold II in 1790 he wrote a <i>Harmonia</i> for 21 wind instruments, which Antonio Salieri performed in Vienna the following year. After Grassalkovich died in 1794, Družecký became court composer to Cardinal József Batthyány, Prince-Primate of Hungary, and followed him to Hungary. In 1807 he was working in <b>Buda</b>, now part of Budapest, as court composer and conductor of the wind ensemble of Archduke Joseph, Palatine of Hungary. He died in Buda on <b>21 June 1819</b>, aged 74.</p>' +
    '<h4>His music</h4>' +
    '<p>Družecký belonged to Mozart’s generation of Classical composers. His greatest strength was <i>Harmoniemusik</i>: he wrote around <b>150 partitas for wind ensembles</b>, and copies circulated as far as Prague, Brno, Kroměříž, Český Krumlov, Vienna and Budapest. Some pieces add unusual folk and sound-effect instruments, and many use the basset horn, then a fairly new instrument.</p>' +
    '<p>He also wrote <b>oboe concertos</b> in B-flat, C and F major, a <b>concerto for six timpani</b> and orchestra, a concerto for oboe and eight timpani, symphonies, chamber music, church music and the operas <i>Mechmet</i> and <i>Zemira</i>. His battle symphonies and “Turkish” or Janissary music made striking use of brass and percussion.</p>' +
    '<p>As an arranger, he brought the music of his famous contemporaries to wind players. He arranged Haydn’s oratorios <i>The Creation</i> and <i>The Seasons</i>, Mozart’s overture to <i>The Magic Flute</i>, and piano sonatas by Beethoven. Some of his manuscripts are preserved in the National Museum in Prague and the Moravian Museum in Brno.</p>' +
    '<p class="st-links"><button type="button" class="chip" data-st-jump="jemniky-history">Jemníky history &amp; photos</button></p>' +
    '<p class="st-credit">Sources: ' + [
      ext('https://slovnik.ceskyhudebnislovnik.cz/component/mdictionary/?task=record.record_print&tmpl=component&id=1576', 'Czech Music Dictionary'),
      ext('https://biography.hiu.cas.cz/pageid/45906', 'Biographical Dictionary of the Czech Lands'),
      ext('https://cs.wikipedia.org/wiki/Ji%C5%99%C3%AD_Dru%C5%BEeck%C3%BD', 'Czech Wikipedia'),
      ext('https://de.wikipedia.org/wiki/Ji%C5%99%C3%AD_Dru%C5%BEeck%C3%BD', 'German Wikipedia'),
      ext('https://imslp.org/wiki/Category:Dru%C5%BEeck%C3%BD,_Ji%C5%99%C3%AD', 'IMSLP'),
      ext('https://www.obecjemniky.cz/', 'Obec Jemníky')
    ].join(' · ') + '.</p>';

  const cs =
    '<h4>Narozen v Jemníkách</h4>' +
    '<p><b>Jiří Družecký</b>, německy <b>Georg Druschetzky</b>, se narodil <b>7. dubna 1745 v Jemníkách</b> u Slaného, tedy v obci, kde dnes žije rodina Keitha a Simony. Byl synem Josefa a Anny Družeckých, poddaných smečenského panství. Jeho narození je zapsáno v matrice pcherské farnosti a obec za jeho rodiště považuje starý mlýn č. p. 14.</p>' +
    '<p>Jemníky byly tehdy velmi malou vsí: roku 1785 měly jen 18 obytných domů. Chlapec ze mlýna přesto později hrál a skládal pro knížata, kardinála i arcivévodu. Obec na něj vzpomíná jako na svého slavného rodáka.</p>' +
    '<h4>Učení a vojenská hudba</h4>' +
    '<p>Hudební vzdělání získal u italského hobojisty Alessandra Besozziho a stal se vynikajícím hobojistou a virtuózem na tympány. Podle Českého hudebního slovníku vstoupil roku 1762 do rakouské armády jako granátník 50. pluku u Chebu. S plukem pobýval také ve Vídni, Ennsu, Linci a Braunau. Roku 1768 přešel k plukovní hudbě, kde byl nejprve tympánistou a později kapelníkem. Životopisné prameny se v některých přesných datech jeho vojenské služby liší.</p>' +
    '<h4>Linec, Vídeň, Prešpurk a Budín</h4>' +
    '<p>Roku 1777 byl osvobozen od vojenské služby a usadil se v <b>Linci</b>, kde komponoval, dirigoval, pořádal hudební život a vedl hudební vydavatelství. Říkalo se mu tam <i>Landschaftspauker</i>, tedy tympánista kraje. Roku 1783 se přestěhoval do <b>Vídně</b> a stal se členem Tonkünstler-Sozietät, společnosti, která podporovala hudebníky a uváděla jejich díla.</p>' +
    '<p>Kolem roku 1786 odešel do <b>Prešpurku (Bratislavy)</b> jako kapelník knížete Antona Grassalkoviče. Ke korunovačním oslavám císaře Leopolda II. roku 1790 napsal <i>Harmonii</i> pro 21 dechových nástrojů, kterou o rok později provedl ve Vídni Antonio Salieri. Po Grassalkovičově smrti roku 1794 se Družecký stal dvorním skladatelem kardinála Józsefa Batthyányho, uherského primase, a odešel za ním do Uher. Roku 1807 působil v <b>Budíně</b>, dnešní části Budapešti, jako dvorní skladatel a kapelník dechové harmonie arcivévody Josefa, uherského palatina. Zemřel v Budíně <b>21. června 1819</b> ve věku 74 let.</p>' +
    '<h4>Jeho hudba</h4>' +
    '<p>Družecký patřil k Mozartově generaci skladatelů klasicismu. Nejvíce vynikal v hudbě pro dechové soubory (<i>Harmoniemusik</i>): napsal asi <b>150 partit pro dechovou harmonii</b>, jejichž opisy se rozšířily do Prahy, Brna, Kroměříže, Českého Krumlova, Vídně i Budapešti. V některých skladbách použil neobvyklé lidové a zvukomalebné nástroje a v mnoha dalších basetový roh, tehdy poměrně nový nástroj.</p>' +
    '<p>Složil také <b>hobojové koncerty</b> B dur, C dur a F dur, <b>koncert pro šest tympánů</b> a orchestr, koncert pro hoboj a osm tympánů, symfonie, komorní a chrámovou hudbu a opery <i>Mechmet</i> a <i>Zemira</i>. V jeho bitevních symfoniích a takzvané turecké či janičářské hudbě výrazně zněly žesťové a bicí nástroje.</p>' +
    '<p>Jako aranžér zpřístupňoval dechovým hráčům hudbu svých slavných současníků. Upravil Haydnova oratoria <i>Stvoření</i> a <i>Roční doby</i>, Mozartovu předehru k <i>Čarovné flétně</i> a Beethovenovy klavírní sonáty. Část jeho rukopisů je uložena v Národním muzeu v Praze a v Moravském zemském muzeu v Brně.</p>' +
    '<p class="st-links"><button type="button" class="chip" data-st-jump="jemniky-history">Historie a fotografie Jemníků</button></p>' +
    '<p class="st-credit">Zdroje: ' + [
      ext('https://slovnik.ceskyhudebnislovnik.cz/component/mdictionary/?task=record.record_print&tmpl=component&id=1576', 'Český hudební slovník'),
      ext('https://biography.hiu.cas.cz/pageid/45906', 'Biografický slovník českých zemí'),
      ext('https://cs.wikipedia.org/wiki/Ji%C5%99%C3%AD_Dru%C5%BEeck%C3%BD', 'Česká Wikipedie'),
      ext('https://de.wikipedia.org/wiki/Ji%C5%99%C3%AD_Dru%C5%BEeck%C3%BD', 'Německá Wikipedie'),
      ext('https://imslp.org/wiki/Category:Dru%C5%BEeck%C3%BD,_Ji%C5%99%C3%AD', 'IMSLP'),
      ext('https://www.obecjemniky.cz/', 'Obec Jemníky')
    ].join(' · ') + '.</p>';

  return stCard({ id: 'story-jiri-druzecky', big: '1745–1819',
    tagEn: 'Jemníky · music', tagCs: 'Jemníky · hudba',
    titleEn: 'Jiří Družecký: the composer from the Jemníky mill',
    titleCs: 'Jiří Družecký: skladatel z jemnického mlýna',
    en, cs }).replace('<div class="st-body st-en"', media + '<div class="st-body st-en"');
}

function stDruzeckyStop(player) {
  player.querySelectorAll('audio').forEach(a => { a.pause(); a.removeAttribute('src'); a.load(); });
  player.querySelector('[data-dr-media]').replaceChildren();
  player.querySelectorAll('[data-dr-info]').forEach(x => { x.hidden = true; });
  player.querySelectorAll('[data-dr-track]').forEach(x => { x.classList.remove('is-active'); x.setAttribute('aria-pressed', 'false'); });
  player.querySelector('#druzecky-stage').hidden = true;
  player.querySelector('[data-dr-hint]').hidden = false;
  player.querySelector('[data-dr-fallback]').hidden = true;
  delete player.dataset.active;
}

document.addEventListener('click', e => {
  if (!(e.target instanceof Element)) return;
  const stop = e.target.closest('[data-dr-stop]');
  if (stop) {
    const player = stop.closest('.st-druzecky-player');
    const active = player.querySelector('[data-dr-track].is-active');
    stDruzeckyStop(player);
    if (active) active.focus({ preventScroll: true });
    return;
  }
  const b = e.target.closest('[data-dr-track]');
  if (!b) return;
  const player = b.closest('.st-druzecky-player');
  const i = Number(b.dataset.drTrack);
  const t = ST_DRUZECKY_TRACKS[i];
  if (!player || !t) return;
  const cs = player.closest('.st-card')?.dataset.lang === 'cs';
  const playAudio = a => {
    if (a.ended) a.currentTime = 0;
    const p = a.play();
    if (p && p.catch) p.catch(() => { a.controls = true; });
  };
  if (player.dataset.active === String(i)) {
    const a = player.querySelector('audio');
    if (a && a.paused) playAudio(a);
    return;
  }
  document.querySelectorAll('.st-druzecky-player').forEach(stDruzeckyStop);
  player.dataset.active = String(i);
  b.classList.add('is-active');
  b.setAttribute('aria-pressed', 'true');
  player.querySelector('[data-dr-hint]').hidden = true;
  const stage = player.querySelector('#druzecky-stage');
  stage.hidden = false;
  player.querySelector('[data-dr-info="' + i + '"]').hidden = false;
  const host = player.querySelector('[data-dr-media]');
  if (t.type === 'audio') {
    const a = document.createElement('audio');
    a.controls = true;
    a.preload = 'metadata';
    a.src = histAsset('media/history/jiri-druzecky-partita-46.mp3');
    a.setAttribute('aria-label', 'Jiří Družecký — ' + (cs ? t.cs : t.en));
    host.appendChild(a);
    playAudio(a);
  } else {
    const frame = document.createElement('div');
    frame.className = 'dr-video';
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(t.id) + '?autoplay=1&rel=0';
    iframe.title = 'Jiří Družecký — ' + (cs ? t.cs : t.en);
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.appendChild(iframe);
    host.appendChild(frame);
    const link = player.querySelector('[data-dr-fallback]');
    link.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(t.id);
    link.hidden = false;
  }
  const rect = stage.getBoundingClientRect();
  if (rect.top > window.innerHeight - 120 || rect.bottom < 0) stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
(function stHookDruzeckyAudio() {
  const orig = switchTab;
  switchTab = function (name) {
    if (name !== 'facts') document.querySelectorAll('.st-druzecky-player').forEach(p => { if (p.dataset.active !== undefined) stDruzeckyStop(p); });
    return orig.apply(this, arguments);
  };
})();

/* ---------- Watson family history: Keith Dudman & Rita Nash family memories (27 Dec 2026) ---------- */
function stWatsonHtml() {
  const L = (id, fb) => stPerson(id, fb);
  const M = L('P091', 'Mabel Constance Watson'), G = L('P124', 'George Watson'), R = L('P122', 'Rita Nash'), LI = L('P120', 'Lillian Nash');
  const GS = L('P116', 'George Watson'), LM = L('P117', 'Lillian Watson');
  const en = '<p class="st-lead">Family memories of the Watson side, as told by ' + R + ' and Keith Dudman, set beside what the civil registration records confirm.</p>' +
    '<h4 class="st-wh">Orphaned young — George as man of the house</h4>' +
    '<p>' + M + ' and her brother ' + G + ' lost their parents very young. Their mother, ' + LM + ' née Barnes, died in Shoreditch on 1 February 1923, aged 42, and their father, ' + GS + ', died in Brentford on 21 June 1928, aged 45. As the family remembers it, young George stepped up as the man of the house at around 14 years old and looked after Mabel and the family, and Mabel helped look after the family too.</p>' +
    '<h4 class="st-wh">Nan Mabel’s “top secret” silence</h4>' +
    '<p>Keith remembers that his Nan Mabel never spoke about her family background — everything was “top secret”. That is why so little of the Watson side was passed down, and why Keith had never heard of any other siblings.</p>' +
    '<h4 class="st-wh">Rita and Lily’s small photograph</h4>' +
    '<p>Keith’s cousin ' + R + ' and her mother, ' + LI + ' (“Lily”), remembered a small old photograph in the family showing a Black person — perhaps a child — and wondered whether there might have been an earlier Black ancestor somewhere along the Watson or Barnes line. With a smile, family members sometimes wondered whether that could be where their full lips and very curly hair came from, and whether the habit of keeping quiet about such things in Victorian and early twentieth-century families might be part of why Nan Mabel kept the family history so tightly under wraps.</p>' +
    '<p class="st-note">This photograph has not been found, and no record has yet shown a Black ancestor. It is kept here as a family memory and an open question, told with warmth and respect.</p>' +
    '<div class="st-watson-src"><b>Where this story comes from</b><ul>' +
    '<li><b>Family oral history:</b> the memories of Rita Nash and Keith Dudman (27 December 2026), including Keith’s memory on Nan Mabel’s profile.</li>' +
    '<li><b>Confirmed records:</b> the death of Lilian Constance Watson in 1923 (registered March quarter 1923, Shoreditch, aged 42, FreeBMD) and of George Watson Snr in 1928 (registered June quarter 1928, Brentford, aged 45, FreeBMD), matching the dates on the family chart, 1 February 1923 and 21 June 1928.</li></ul></div>' +
    '<p class="st-links">In the tree: ' + M + ' (Nan Mabel) · ' + G + ' (George Jnr, her brother) · ' + R + ' · ' + LI + ' (Lily, Mabel’s sister) · ' + GS + ' (George Snr, their father) · ' + LM + ' (their mother)</p>';
  const cs = '<p class="st-lead">Rodinné vzpomínky na watsonovskou větev, jak je vyprávěli ' + R + ' a Keith Dudman, vedle toho, co potvrzují matriční záznamy.</p>' +
    '<h4 class="st-wh">Osiřeli mladí — George jako hlava rodiny</h4>' +
    '<p>' + M + ' a její bratr ' + G + ' přišli velmi mladí o rodiče. Jejich matka ' + LM + ', rozená Barnesová, zemřela v Shoreditchi 1. února 1923 ve věku 42 let a jejich otec ' + GS + ' zemřel v Brentfordu 21. června 1928 ve věku 45 let. Podle rodinných vzpomínek se mladý George asi ve čtrnácti letech ujal role hlavy rodiny a staral se o Mabel i o celou rodinu a Mabel mu pomáhala starat se o rodinu.</p>' +
    '<h4 class="st-wh">„Přísně tajné“ mlčení babičky Mabel</h4>' +
    '<p>Keith vzpomíná, že jeho babička Mabel o svém rodinném původu nikdy nemluvila — všechno bylo „přísně tajné“. Proto se z watsonovské strany předalo tak málo a Keith nikdy neslyšel o žádných dalších sourozencích.</p>' +
    '<h4 class="st-wh">Malá fotografie Rity a Lily</h4>' +
    '<p>Keithova sestřenice ' + R + ' a její maminka ' + LI + ' („Lily“) vzpomínaly na malou starou rodinnou fotografii, na níž byl černošský člověk — možná dítě — a napadlo je, zda někde v linii Watsonových nebo Barnesových nemohl být dřívější černošský předek. S úsměvem se v rodině někdy říkalo, jestli odtud nemohou pocházet plné rty a velmi kudrnaté vlasy, a zda zvyk o takových věcech mlčet, běžný ve viktoriánských rodinách a na počátku 20. století, nemohl být jedním z důvodů, proč babička Mabel držela rodinnou historii tak pevně pod pokličkou.</p>' +
    '<p class="st-note">Tato fotografie se nenašla a žádný záznam zatím černošského předka neprokázal. Uchováváme ji zde jako rodinnou vzpomínku a otevřenou otázku, vyprávěnou s vřelostí a úctou.</p>' +
    '<div class="st-watson-src"><b>Odkud tento příběh pochází</b><ul>' +
    '<li><b>Rodinné ústní podání:</b> vzpomínky Rity Nashové a Keitha Dudmana (27. prosince 2026), včetně Keithovy vzpomínky na profilu babičky Mabel.</li>' +
    '<li><b>Potvrzené záznamy:</b> úmrtí Lilian Constance Watsonové v roce 1923 (zapsáno v 1. čtvrtletí 1923, Shoreditch, ve věku 42 let, FreeBMD) a George Watsona staršího v roce 1928 (zapsáno ve 2. čtvrtletí 1928, Brentford, ve věku 45 let, FreeBMD), což odpovídá datům na rodinném schématu, 1. února 1923 a 21. června 1928.</li></ul></div>' +
    '<p class="st-links">V rodokmenu: ' + M + ' (babička Mabel) · ' + G + ' (George mladší, její bratr) · ' + R + ' · ' + LI + ' (Lily, Mabelina sestra) · ' + GS + ' (George starší, jejich otec) · ' + LM + ' (jejich matka)</p>';
  return stCard({ id: 'story-watson-family', big: '1923', tagEn: 'Family history · Watson family · family memories', tagCs: 'Rodinná historie · rodina Watsonových · rodinné vzpomínky',
    titleEn: 'The Watson family story: orphaned young, and Nan Mabel’s “top secret”',
    titleCs: 'Příběh rodiny Watsonových: osiřeli mladí a babiččino „přísně tajné“', en, cs });
}

function stFactsHtml() {
  if (!stShowResearch()) return '';
  return '<div class="st-stories" id="village-stories">' +
    '<nav class="st-jump" aria-label="Stories on this page"><span class="st-en">Jump to: </span><span class="st-cs" hidden>Přejít na: </span>' +
    '<button type="button" class="chip" data-st-jump="jemniky-history"><span class="st-en">Jemníky history &amp; photos</span><span class="st-cs" hidden>Historie a fotky Jemníků</span></button>' +
    '<button type="button" class="chip" data-st-jump="ancestral-villages"><span class="st-en">Ancestral Czech villages</span><span class="st-cs" hidden>Rodové české obce</span></button>' +
    '<button type="button" class="chip" data-st-jump="story-hana-benesova"><span class="st-en">A first lady from Smečno?</span><span class="st-cs" hidden>První dáma ze Smečna?</span></button>' +
    '<button type="button" class="chip" data-st-jump="story-frank-artists"><span class="st-en">Frank Dudman, Artists at Home</span><span class="st-cs" hidden>Frank Dudman a Artists at Home</span></button>' +
    '<button type="button" class="chip" data-st-jump="story-watson-family"><span class="st-en">The Watson family story</span><span class="st-cs" hidden>Příběh rodiny Watsonových</span></button>' +
    '<button type="button" class="chip" data-st-jump="story-jiri-druzecky"><span class="st-en">Jiří Družecký</span><span class="st-cs" hidden>Jiří Družecký</span></button></nav>' +
    '<section class="st-section" id="jemniky-history-sec">' + stJemHistoryHtml('jemniky-history') + '</section>' +
    stVillagesHtml() +
    '<section class="st-section" id="things-of-interest"><div class="st-head"><h2>Things of Interest <span class="st-sub">/ Zajímavosti</span></h2></div>' +
    '<div class="cards st-interest">' + stDruzeckyHtml() + stHanaHtml() + stFrankHtml() + stWatsonHtml() + '</div></section></div>';
}

/* ---------- Stories on profile pages ---------- */
const ST_CZ_FACT_PEOPLE = [
  ['P159', 'P216', 'P217'],
  ['P146', 'P147', 'P150'],
  ['P139', 'P145', 'P152', 'P153'],
  ['P133', 'P135', 'P136', 'P187', 'P226', 'P250'],
  ['P132', 'P139', 'P146', 'P148', 'P150', 'P154', 'P195'],
  ['P209'],
  ['P158', 'P161', 'P199', 'P200', 'P257', 'P261'],
  ['P132', 'P133', 'P139']
];
/* ---------- Rita Nash's family memory of Polly and Louie (29 Dec 2026) ---------- */
function stBarnesSistersHtml(pid) {
  if (pid !== 'P117' && pid !== 'P116') return '';
  const cs = typeof ftIsCz === 'function' && ftIsCz();
  const lilian = stPerson('P117', 'Lilian Constance Watson'), george = stPerson('P116', 'George Watson');
  const en = '<h4 class="st-wh">The Barnes sisters Polly and Louie</h4>' +
    '<p class="st-note"><b>From the records:</b> Lilian Constance Watson, née Barnes, died on 1 February 1923, aged 42.</p>' +
    '<p><b>Rita Nash’s family memory (29 December 2026) — not a verified record:</b> Rita remembers that “great grandma Barnes” had two sisters, Polly and Louie (Louie was perhaps short for Louise). “Great grandma Barnes” sadly died at quite a young age. Unfortunately, “great grandad Watson” fell out with her two sisters at that time, and the family then lost contact with that branch. Rita’s impression is that “great grandad Watson” may not always have been an easy person to get along with. She would love to find out more about Polly and Louie.</p>' +
    '<p class="st-note"><b>Why this memory is shown here:</b> We understand Rita’s “great grandma Barnes” to be Lilian, which fits her marriage to George Watson and her early death. Lilian was Rita’s grandmother and Keith’s great-grandmother, so Rita may have been using the term from Keith’s side of the family. If so, Polly and Louie would have been Lilian’s sisters. This identification is our own reading and is awaiting Rita’s confirmation.</p>' +
    (pid === 'P117' ? '<p class="st-links">See also this memory on the profile of ' + george + '.</p>'
                    : '<p class="st-links">See also this memory on the profile of ' + lilian + '.</p>');
  const cz = '<h4 class="st-wh">Sestry Polly a Louie Barnesovy</h4>' +
    '<p class="st-note"><b>Podle záznamů:</b> Lilian Constance Watsonová, rozená Barnesová, zemřela 1. února 1923 ve věku 42 let.</p>' +
    '<p><b>Rodinná vzpomínka Rity Nashové (29. prosince 2026) — nejde o ověřený záznam:</b> Rita vzpomíná, že „great grandma Barnes“ měla dvě sestry, Polly a Louie (Louie mohla být zkratka jména Louise). „Great grandma Barnes“ bohužel zemřela poměrně mladá. „Great grandad Watson“ se tehdy s jejími dvěma sestrami nepohodl a rodina poté ztratila s touto větví kontakt. Rita má dojem, že s ním možná nebylo vždy snadné vycházet. O Polly a Louie by se ráda dozvěděla víc.</p>' +
    '<p class="st-note"><b>Proč je tato vzpomínka zde:</b> Předpokládáme, že výrazem „great grandma Barnes“ měla Rita na mysli Lilian, čemuž odpovídá Lilianin sňatek s Georgem Watsonem i její předčasné úmrtí. Lilian byla Ritinou babičkou a Keithovou prababičkou, takže Rita mohla použít označení z pohledu Keithovy strany rodiny. Pokud je to tak, byly by Polly a Louie Lilianiny sestry. Jde o náš výklad, který ještě čeká na potvrzení od Rity.</p>' +
    (pid === 'P117' ? '<p class="st-links">Viz také profil: ' + george + '.</p>'
                    : '<p class="st-links">Viz také profil: ' + lilian + '.</p>');
  return '<section class="st-watson-src st-barnes-sisters pr-manual" id="story-barnes-sisters" data-lang="' + (cs ? 'cs' : 'en') + '">' +
    '<div class="st-body st-en" lang="en"' + (cs ? ' hidden' : '') + '>' + en + '</div>' +
    '<div class="st-body st-cs" lang="cs"' + (cs ? '' : ' hidden') + '>' + cz + '</div></section>';
}
window.addEventListener('ft-lang', () => {
  document.querySelectorAll('.st-barnes-sisters').forEach(c => stSetLang(c, ftIsCz() ? 'cs' : 'en'));
});

function stProfileStories(pid) {
  if (!stShowResearch()) return '';
  const items = [];
  const add = (title, target, note) => { if (!items.some(x => x.target === target && x.title === title)) items.push({ title, target, note }); };
  if (['P223', 'P222', 'P137'].includes(pid)) add('A first lady from Smečno? / První dáma ze Smečna?', 'story-hana-benesova', 'Confirmed: the Smečno mason Václav Vlček was Hana Benešová’s grandfather.');
  if (pid === 'P003') add('Frank Dudman and Artists at Home (1884)', 'story-frank-artists', 'Four photogravures from Artists at Home, photographed by Frank Dudman for J. P. Mayall.');
  if (pid === 'P004') add('Frank Dudman and Artists at Home (1884)', 'story-frank-artists', 'Photographs taken by Emily’s husband Frank for Artists at Home.');
  if (['P091', 'P124', 'P122', 'P120', 'P116', 'P117'].includes(pid)) add('The Watson family story: orphaned young, and Nan Mabel’s “top secret”', 'story-watson-family', 'Family memories from Rita Nash and Keith Dudman, beside the confirmed deaths of Lilian (1923) and George Watson Snr (1928).');
  const jemIds = ['P216', 'P217', 'P215', 'P218', 'P159', 'P199', 'P209', 'P332', 'P333', 'P334', 'P335', 'P075', 'P077', 'P084'];
  if (jemIds.includes(pid)) add('Jemníky: village history and old photographs / historie obce', 'jemniky-history', 'From 1228 and the Martinic estate to the Landa bell tower, the Landa inn and the village photographs.');
  ST_VILLAGES.forEach(v => { if (v.people.includes(pid)) add(v.name + ' — ancestral village / rodová obec', 'village-' + v.id, 'First written mention: ' + v.first + '. ' + v.factEn); });
  ST_CZ_FACT_PEOPLE.forEach((ids, i) => {
    if (!ids.includes(pid)) return;
    const card = document.querySelectorAll('#cz-facts-sec .cz-fact')[i];
    const t = card ? (card.querySelector('.cz-ftitle') || {}).dataset : null;
    add(t && t.en ? t.en : 'Czech family interesting fact', 'cz-fact-' + i, 'From the Czech family interesting facts.');
  });
  let frankPhotos = '';
  if (pid === 'P003') frankPhotos = '<div class="st-profile-frank" data-lang="en">' + stFrankGallery('frank-profile') + '</div>';
  if (!items.length && !frankPhotos) return '';
  return '<div class="st-profile" id="profile-stories"><h4>Stories &amp; things of interest <span class="asw">/ Příběhy a zajímavosti</span></h4>' +
    stBarnesSistersHtml(pid) +
    items.map(it => '<button type="button" class="st-prow" data-st-jump="' + esc(it.target) + '"><b>' + esc(it.title) + '</b><span>' + esc(it.note) + '</span><i>Open → / Otevřít →</i></button>').join('') +
    frankPhotos + '</div>';
}

/* ---------- navigation ---------- */
function stScrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.classList.add('st-flash');
  setTimeout(() => el.classList.remove('st-flash'), 2200);
  return true;
}
/* Pictures further up Fun facts (for example the Hana Benešová parish scans) can finish loading
   while the smooth jump is still moving, which pushes the target card down. For a few seconds after a
   jump, put the card back at the top if it has drifted — unless the reader has scrolled or tapped meanwhile. */
function stKeepStoryInView(id) {
  const token = (stKeepStoryInView.n = (stKeepStoryInView.n || 0) + 1);
  let cancelled = false;
  const cancel = () => { cancelled = true; };
  const evs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  evs.forEach(ev => window.addEventListener(ev, cancel, { passive: true, capture: true }));
  const start = performance.now();
  const tick = () => {
    if (cancelled || token !== stKeepStoryInView.n) { done(); return; }
    const el = document.getElementById(id);
    if (el) {
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      let box = el.parentElement, boxTop = 0;
      while (box && box !== document.body) { const oy = getComputedStyle(box).overflowY; if ((oy === 'auto' || oy === 'scroll') && box.scrollHeight > box.clientHeight) { boxTop = box.getBoundingClientRect().top; break; } box = box.parentElement; }
      const want = boxTop + margin;
      if (Math.abs(el.getBoundingClientRect().top - want) > 4) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
    if (performance.now() - start < 4500) setTimeout(tick, 250); else done();
  };
  function done() { evs.forEach(ev => window.removeEventListener(ev, cancel, { capture: true })); }
  setTimeout(tick, 700);
}
function stGoStory(id) {
  if (typeof closeProfile === 'function') closeProfile();
  if (id === 'story-jiri-druzecky' && !stShowResearch() && typeof sfSet === 'function') sfSet(SF.family, true);
  switchTab('facts');
  setTimeout(() => { if (!stScrollTo(id)) { const f = document.getElementById('facts'); if (f) f.scrollIntoView(); } }, 80);
  stKeepStoryInView(id);
}
function stGoVillageOnMap() { /* reserved */ }

/* ---------- hooks ---------- */
(function stHookFacts() {
  if (typeof buildFacts !== 'function') return;
  const orig = buildFacts;
  buildFacts = function () {
    orig.apply(this, arguments);
    const el = document.getElementById('facts');
    if (!el) return;
    document.querySelectorAll('#cz-facts-sec .cz-fact').forEach((c, i) => { c.id = 'cz-fact-' + i; });
    const old = document.getElementById('village-stories'); if (old) { old.querySelectorAll('.st-druzecky-player').forEach(stDruzeckyStop); old.remove(); }
    el.insertAdjacentHTML('beforeend', stFactsHtml());
    if (typeof jemPopInitAll === 'function') jemPopInitAll();
  };
})();
(function stHookJem() {
  if (typeof jemRender !== 'function') return;
  const orig = jemRender;
  jemRender = function () {
    orig.apply(this, arguments);
    const host = document.getElementById('jemniky');
    if (!host || !stShowResearch()) return;
    const old = document.getElementById('jemniky-history-map'); if (old) old.remove();
    const lang = (typeof JEM !== 'undefined' && JEM.lang === 'cs') ? 'cs' : 'en';
    host.insertAdjacentHTML('beforeend', '<section class="st-section st-onmap" id="jemniky-village-history">' + stJemHistoryHtml('jemniky-history-map') +
      '<p class="st-more"><button type="button" class="chip" data-st-jump="ancestral-villages">' + (lang === 'cs' ? 'Další rodové české obce →' : 'More ancestral Czech villages →') + '</button></p></section>');
    const card = document.getElementById('jemniky-history-map');
    if (card && lang === 'cs') stSetLang(card, 'cs');
    if (typeof jemPopInitAll === 'function') jemPopInitAll();
  };
})();
(function stHookProfile() {
  if (typeof openProfile !== 'function') return;
  const orig = openProfile;
  openProfile = function (pid, opts) {
    orig.apply(this, arguments);
    try {
      const pb = document.getElementById('pb');
      if (!pb || !profile.classList.contains('open') || profile.dataset.pid !== pid || pb.querySelector('.sf-hidden-profile')) return;
      const html = stProfileStories(pid);
      if (!html) return;
      const notes = Array.from(pb.querySelectorAll('h4')).find(h => /^Notes/.test(h.textContent.trim()));
      if (notes) notes.insertAdjacentHTML('beforebegin', html); else pb.insertAdjacentHTML('beforeend', html);
    } catch (e) { console.warn('profile stories', e); }
  };
})();

document.addEventListener('click', e => {
  const tg = e.target.closest('[data-st-toggle]');
  if (tg) { const card = tg.closest('.st-card'); if (card) stSetLang(card, card.dataset.lang === 'cs' ? 'en' : 'cs'); return; }
  const all = e.target.closest('[data-st-all]');
  if (all) {
    const lang = all.dataset.stAll;
    const scope = all.closest('.st-stories') || all.closest('.st-section') || document;
    scope.querySelectorAll('.st-card').forEach(c => stSetLang(c, lang));
    return;
  }
  const j = e.target.closest('[data-st-jump]');
  if (j) { stGoStory(j.dataset.stJump); return; }
  const im = e.target.closest('[data-st-img]');
  if (im) {
    const fig = im.closest('figure');
    const card = im.closest('[data-lang]');
    const cs = card && card.dataset.lang === 'cs';
    const cap = fig ? fig.querySelector(cs ? '.st-cap.st-cs' : '.st-cap.st-en') : null;
    const cr = fig ? fig.querySelector(cs ? '.st-credit.st-cs' : '.st-credit.st-en') : null;
    histOpenImage(im.dataset.stImg, cap ? cap.textContent : '', (cap ? '<span class="hist-desc">' + esc(cap.textContent) + '</span>' : '') + (cr ? '<span class="hist-credit">' + cr.innerHTML + '</span>' : ''));
  }
});
