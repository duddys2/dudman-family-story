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
  { f: 'jemniky-zahori-view.jpg', en: 'Záhoří, the part of the village where houses no. 39, 45 and 101 stand.', cs: 'Záhoří, část obce, kde stojí č. p. 39, 45 a 101.' },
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

function stPhotoFigure(ph, dir, credit, group, idx) {
  const src = histAsset(dir + ph.f);
  return '<figure class="st-photo"><button type="button" class="st-enlarge" data-st-img="' + esc(src) + '" data-st-group="' + esc(group) + '" data-st-idx="' + idx + '" aria-label="Enlarge image">' +
    '<img loading="lazy" decoding="async" src="' + esc(src) + '" alt="' + esc(ph.en) + '"></button>' +
    '<figcaption><span class="st-cap st-en" lang="en">' + esc(ph.en) + '</span><span class="st-cap st-cs" lang="cs" hidden>' + esc(ph.cs) + '</span>' +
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

function stJemHistoryHtml(id) {
  const body = lang => ST_JEM_SECTIONS.map(s => '<h4>' + (lang === 'cs' ? s.hCs : s.hEn) + '</h4><p>' + (lang === 'cs' ? s.cs : s.en) + '</p>').join('');
  const links = '<p class="st-links"><span class="st-en">In the tree: </span><span class="st-cs" hidden>V rodokmenu: </span>' +
    [stPerson('P216', 'Václav Landa'), stPerson('P217', 'Dorota Kalinová'), stPerson('P332', 'Josef Landa'), stPerson('P334', 'Jiří Landa'), stPerson('P146', 'Josef Richter'), stPerson('P075', 'Keith Dudman')].filter(Boolean).join(' · ') +
    ' · <button type="button" class="plink" data-jem-house="39">č.p. 39</button> · <button type="button" class="plink" data-jem-house="7">č.p. 7</button></p>';
  const gallery = '<div class="st-gallery">' + ST_JEM_PHOTOS.map((ph, i) => stPhotoFigure(ph, 'media/villages/jemniky/', ST_CREDIT_JEM, 'jem', i)).join('') + '</div>';
  return stCard({
    id, big: '1228', tagEn: 'Village history · Jemníky', tagCs: 'Historie obce · Jemníky',
    titleEn: 'Jemníky: village history and old photographs', titleCs: 'Jemníky: historie obce a staré fotografie',
    en: body('en') + links + '<h4>Old photographs of Jemníky</h4>' + gallery + '<p class="st-credit">' + ST_CREDIT_JEM.en + ' History from the village chronicles and almanacs.</p>',
    cs: body('cs') + links + '<h4>Staré fotografie Jemníků</h4>' + gallery + '<p class="st-credit">' + ST_CREDIT_JEM.cs + ' Historie podle obecních kronik a almanachů.</p>'
  });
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
    factEn: 'Václav Vlček, a mason of Muncifaj no. 89, is the subject of the open question “A first lady from Smečno?”.', factCs: 'Václav Vlček, zedník z Muncifaje č. 89, je předmětem otevřené otázky „První dáma ze Smečna?“.',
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
function stHanaHtml() {
  const L = (id, fb) => stPerson(id, fb);
  const en = '<p>Hana Benešová, wife of President Edvard Beneš, was born Anna Vlčková in 1885. Her father, Václav Vlček, came into the world in 1853 in the little town of Smečno, which in those days still went by its old name, Muncifaj. His father, also named Václav, was a mason’s journeyman.</p>' +
    '<p>Now look at Milan Richter’s family tree. Milan’s great-great-grandmother, ' + L('P137', 'Marie') + ', was born in 1874 at Motyčín no. 89. Her mother, ' + L('P222', 'Anna') + ', was a Vlčková from Smečno, and Anna’s father was <b>' + L('P223', 'Václav Vlček') + ', a mason of Muncifaj no. 89</b>.</p>' +
    '<div class="st-confirm"><b>What the parish register confirms</b><p>The Kladno parish register (State Regional Archives in Prague, book 6406, scan 121) records Marie’s birth on 7 January 1874 at Motyčín no. 89. It names her mother Anna as the unmarried daughter (<i>nez. dcera</i>) of the late <b>Václav Vlček, mason (<i>zedník</i>) of Muncifaj no. 89</b>, and of Anna, née Podzimek, of Sobotka no. 250. So Václav’s trade, his house number and the fact that he had died before 1874 are confirmed. <a href="https://ebadatelna.soapraha.cz/d/6406/121" target="_blank" rel="noopener noreferrer">Open the register scan</a></p></div>' +
    '<div class="st-open"><b>What is still an open mystery</b><p>So here we have two Václav Vlčeks, both masons, both from the same small town, both of the same generation. Could they be the same man? Could Hana’s father and Milan’s Anna have been brother and sister, or cousins? It is a lovely possibility, but it is <b>not proven yet</b>. There is one difference to keep in mind: according to Petr Zídek’s biography <i>Hana Benešová</i> (2024), Hana’s grandfather was married to Anna, née Malcová, while the mother of Milan’s Anna was Anna, née Podzimková, from Sobotka. That could mean two different men, or one man with a more complicated life story.</p>' +
    '<p>The answer is probably waiting in the Smečno birth and marriage registers of the 1840s and 1850s, for example the 1853 birth entry of Hana’s father, which would show his parents’ house number. If anyone in the family knows more about the Vlčeks of Smečno, we would love to hear it.</p></div>' +
    '<p class="st-links">People in this story: ' + [L('P223', 'Václav Vlček'), L('P222', 'Anna Vlčková'), L('P137', 'Marie')].filter(Boolean).join(' · ') + ' · <button type="button" class="chip" data-st-jump="village-smecno">Smečno village</button></p>';
  const cs = '<p>Hana Benešová, manželka prezidenta Edvarda Beneše, se narodila roku 1885 jako Anna Vlčková. Její otec Václav Vlček přišel na svět roku 1853 v městečku Smečno, které se tehdy ještě jmenovalo Muncifaj. Jeho otec, rovněž Václav, byl zednickým tovaryšem.</p>' +
    '<p>A teď se podívejme do rodokmenu Milana Richtera. Milanova praprababička ' + L('P137', 'Marie') + ' se narodila roku 1874 v Motyčíně č. 89. Její matka ' + L('P222', 'Anna') + ' byla Vlčková ze Smečna a Anniným otcem byl <b>' + L('P223', 'Václav Vlček') + ', zedník z Muncifaje č. 89</b>.</p>' +
    '<div class="st-confirm"><b>Co matrika potvrzuje</b><p>Kladenská matrika (Státní oblastní archiv v Praze, kniha 6406, snímek 121) zaznamenává narození Marie 7. ledna 1874 v Motyčíně č. 89. Její matku Annu uvádí jako nemanželskou dceru (<i>nez. dcera</i>) zemřelého <b>Václava Vlčka, zedníka z Muncifaje č. 89</b>, a Anny, rozené Podzimkové, ze Sobotky č. 250. Václavovo řemeslo, číslo domu i to, že před rokem 1874 zemřel, jsou tedy potvrzeny. <a href="https://ebadatelna.soapraha.cz/d/6406/121" target="_blank" rel="noopener noreferrer">Otevřít snímek matriky</a></p></div>' +
    '<div class="st-open"><b>Co zůstává otevřenou záhadou</b><p>Máme tu tedy dva Václavy Vlčky, oba zedníky, oba ze stejného městečka a oba ze stejné generace. Mohl to být jeden a tentýž muž? Mohli být Hanin otec a Milanova Anna sourozenci, nebo bratranec a sestřenice? Je to krásná možnost, ale <b>zatím není prokázaná</b>. Jednoho rozdílu si musíme všimnout: podle životopisu Petra Zídka <i>Hana Benešová</i> (2024) byl dědeček Hany Benešové ženatý s Annou, rozenou Malcovou, zatímco matkou Milanovy Anny byla Anna, rozená Podzimková, ze Sobotky. Může to znamenat dva různé muže, ale také jednoho muže se složitějším životním příběhem.</p>' +
    '<p>Odpověď nejspíš čeká ve smečenských matrikách narozených a oddaných ze 40. a 50. let 19. století, například v zápisu o narození Hanina otce z roku 1853, který by uvedl číslo domu jeho rodičů. Pokud někdo z rodiny ví o smečenských Vlčkových víc, rádi se to dozvíme.</p></div>' +
    '<p class="st-links">Osoby v tomto příběhu: ' + [L('P223', 'Václav Vlček'), L('P222', 'Anna Vlčková'), L('P137', 'Marie')].filter(Boolean).join(' · ') + ' · <button type="button" class="chip" data-st-jump="village-smecno">Obec Smečno</button></p>';
  return stCard({ id: 'story-hana-benesova', big: '?', tagEn: 'Thing of Interest · open family mystery', tagCs: 'Zajímavost · otevřená rodinná záhada',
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

function stFactsHtml() {
  if (!stShowResearch()) return '';
  return '<div class="st-stories" id="village-stories">' +
    '<nav class="st-jump" aria-label="Stories on this page"><span class="st-en">Jump to: </span><span class="st-cs" hidden>Přejít na: </span>' +
    '<button type="button" class="chip" data-st-jump="jemniky-history">Jemníky history &amp; photos</button>' +
    '<button type="button" class="chip" data-st-jump="ancestral-villages">Ancestral Czech villages</button>' +
    '<button type="button" class="chip" data-st-jump="story-hana-benesova">A first lady from Smečno?</button>' +
    '<button type="button" class="chip" data-st-jump="story-frank-artists">Frank Dudman, Artists at Home</button></nav>' +
    '<section class="st-section" id="jemniky-history-sec">' + stJemHistoryHtml('jemniky-history') + '</section>' +
    stVillagesHtml() +
    '<section class="st-section" id="things-of-interest"><div class="st-head"><h2>Things of Interest <span class="st-sub">/ Zajímavosti</span></h2></div>' +
    '<div class="cards st-interest">' + stHanaHtml() + stFrankHtml() + '</div></section></div>';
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
function stProfileStories(pid) {
  if (!stShowResearch()) return '';
  const items = [];
  const add = (title, target, note) => { if (!items.some(x => x.target === target && x.title === title)) items.push({ title, target, note }); };
  if (['P223', 'P222', 'P137'].includes(pid)) add('A first lady from Smečno? / První dáma ze Smečna?', 'story-hana-benesova', 'Open family mystery: the Smečno mason Václav Vlček and Hana Benešová’s grandfather.');
  if (pid === 'P003') add('Frank Dudman and Artists at Home (1884)', 'story-frank-artists', 'Four photogravures from Artists at Home, photographed by Frank Dudman for J. P. Mayall.');
  if (pid === 'P004') add('Frank Dudman and Artists at Home (1884)', 'story-frank-artists', 'Photographs taken by Emily’s husband Frank for Artists at Home.');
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
function stGoStory(id) {
  if (typeof closeProfile === 'function') closeProfile();
  switchTab('facts');
  setTimeout(() => { if (!stScrollTo(id)) { const f = document.getElementById('facts'); if (f) f.scrollIntoView(); } }, 80);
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
    const old = document.getElementById('village-stories'); if (old) old.remove();
    el.insertAdjacentHTML('beforeend', stFactsHtml());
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
