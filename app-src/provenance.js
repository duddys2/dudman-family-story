/* ================= Bilingual source provenance (read-only) ================= */
const PV_CS_CONFLICTS = new Map([["??? Birth: chart 1834 ?, consistent with age 76 at death in 1910; the probable 1861 census gives age 24 (born about 1837), and the Orys tree gives 30 Apr 1837.", "Narození: rodokmen uvádí 1834 ?, což odpovídá věku 76 let při úmrtí v roce 1910; pravděpodobné sčítání lidu z roku 1861 uvádí věk 24 let (narození kolem roku 1837) a rodokmen Orysů uvádí 30. 4. 1837."], ["??? The family chart note \"Medical Rubber in 1877\" probably refers to David Dudman of Brighton, brother of Frank Dudman.", "Poznámka v rodinném rodokmenu „Medical Rubber in 1877“ se pravděpodobně týká Davida Dudmana z Brightonu, bratra Franka Dudmana."], ["??? Parentage: the family chart shows David Dudman and Ellen Moody; Brighton census records and the Emory exhibition identify Eliza Dudman of Brighton as his mother.", "Rodiče: rodinný rodokmen uvádí Davida Dudmana a Ellen Moodyovou; sčítání lidu v Brightonu a výstava Emory označují za jeho matku Elizu Dudmanovou z Brightonu."], ["??? Middle name: Frank Leslie in the family tree; Frank Henry in the Emory exhibition.", "Další jméno: v rodokmenu Frank Leslie; na výstavě Emory Frank Henry."], ["Birth year written both 1872 and '1873 ?'", "Rok narození je zapsán jak 1872, tak „1873 ?“."], ["??? Birth: chart 7.11.1877 and FreeBMD Dec quarter 1877; baptism transcription says 7 Nov 1878.", "Narození: rodokmen uvádí 7. 11. 1877 a FreeBMD 4. čtvrtletí 1877; přepis záznamu o křtu uvádí 7. 11. 1878."], ["??? Birth: chart 1880 ?; probable birth registration Sep quarter 1876, Shoreditch.", "Narození: rodokmen uvádí 1880 ?; pravděpodobná registrace narození je za 3. čtvrtletí 1876, Shoreditch."], ["??? Death: chart 20.10.1964; death index Dec quarter 1960, Croydon, aged 84.", "Úmrtí: rodokmen uvádí 20. 10. 1964; rejstřík úmrtí uvádí 4. čtvrtletí 1960, Croydon, ve věku 84 let."], ["??? Birth: chart 1886 ?, Eastbourne; probable civil registration Dec quarter 1879, Eastbourne, as Norman Spencer Dudman.", "Narození: rodokmen uvádí 1886 ?, Eastbourne; pravděpodobná občanská registrace je za 4. čtvrtletí 1879, Eastbourne, jako Norman Spencer Dudman."], ["??? Death unknown: two unconfirmed candidates, Sep quarter 1950 (Amy M Dudman, Ealing) and Dec quarter 1953 (Amy Mellish, Surrey N).", "Úmrtí není známo: dvě nepotvrzené možnosti, 3. čtvrtletí 1950 (Amy M Dudman, Ealing) a 4. čtvrtletí 1953 (Amy Mellish, Surrey N)."], ["??? Birth: chart 1905; probable civil records give Charles Harold, born 21 Dec 1907 and registered Mar quarter 1908.", "Narození: rodokmen uvádí 1905; pravděpodobné občanské záznamy uvádějí Charlese Harolda, narozeného 21. 12. 1907 a zapsaného v 1. čtvrtletí 1908."], ["??? Marriage: FreeBMD Dec quarter 1936, Barnet; family charts 4 Dec 1937.", "Sňatek: FreeBMD uvádí 4. čtvrtletí 1936, Barnet; rodinné rodokmeny 4. 12. 1937."], ["??? Death: family chart 2 Oct 1989; death index Mar quarter 1989, Truro.", "Úmrtí: rodinný rodokmen uvádí 2. 10. 1989; rejstřík úmrtí 1. čtvrtletí 1989, Truro."], ["End of marriage: scan 1 'divorced 1970 ?' vs scan 3 'd 1970/2' (could be divorced or died)", "Konec manželství: sken 1 „divorced 1970 ?“ (rozveden) oproti skenu 3 „d 1970/2“ (může znamenat rozvod nebo úmrtí)."], ["Birth: scan 1 'b 23.9 ?' (no year) vs scan 4 'b 23.9.1962'", "Narození: sken 1 „b 23.9 ?“ (bez roku) oproti skenu 4 „b 23.9.1962“."], ["Birth year: scan 1 'b 19?9' (looks like 1989) vs scan 4 'b 16.10.1969'. 1969 fits better with siblings born 1962 and 1965.", "Rok narození: sken 1 „b 19?9“ (vypadá jako 1989) oproti skenu 4 „b 16.10.1969“. Rok 1969 lépe odpovídá sourozencům narozeným v letech 1962 a 1965."], ["Middle name: scan 1 'Maris'; scan 3 edge 'Mari…'; FreeBMD 'Hilary M.'", "Další jméno: sken 1 „Maris“; okraj skenu 3 „Mari…“; FreeBMD „Hilary M.“."], ["Middle name: scan 5 is written “HILARY MAV·S”, which reads as Mavis; scan 1 was read as “Maris”, FreeBMD gives only “M.”. Mavis looks more likely on the neater scan 5 lettering.", "Další jméno: na skenu 5 je napsáno „HILARY MAV·S“, což lze číst jako Mavis; sken 1 byl přečten jako „Maris“, FreeBMD uvádí pouze „M.“. Podle čitelnějšího písma na skenu 5 se Mavis zdá pravděpodobnější."], ["Middle name now Mavis: Mum's photo album caption 'HILARY MAVIS GILBERT 31 JULY 1948' (Keith, 9 Dec 2026). Earlier reading of scan 1 was 'Maris'.", "Další jméno je nyní Mavis: popisek ve fotoalbu Hilary „HILARY MAVIS GILBERT 31 JULY 1948“ (Keith, 9. 12. 2026). Sken 1 byl dříve přečten jako „Maris“."], ["Surname spelling of Clive's wife: scan 2 'Sherad'", "Pravopis příjmení Cliveovy manželky: sken 2 „Sherad“."], ["Birth date on scan 5 is written “1.9975”: read as 1.9.1975, not certain.", "Datum narození je na skenu 5 zapsáno jako „1.9975“: přečteno jako 1. 9. 1975, není jisté."], ["Spelling: scan 2 'Ferdinand' vs MFT9 'Ferdanand'", "Pravopis: sken 2 „Ferdinand“ oproti MacFamilyTree „Ferdanand“."], ["On scan 5 the name is written in an odd hand (“FORDINAND”), which does not settle Ferdinand vs Ferdanand.", "Na skenu 5 je jméno napsáno neobvyklým písmem („FORDINAND“), což nerozhoduje mezi Ferdinand a Ferdanand."], ["Surname spelling: old file “Pen”, Mum’s scan 5 “Penn”.", "Pravopis příjmení: starý soubor „Pen“, sken 5 od Hilary „Penn“."], ["Born 1.10.1881 but his parents’ marriage is written as 22.12.1887 on the same chart: one of the years may be misread, or he was born before they married.", "Narozen 1. 10. 1881, ale sňatek jeho rodičů je ve stejném rodokmenu zapsán 22. 12. 1887: některý z roků může být chybně přečten, nebo se narodil před jejich sňatkem."], ["??? Death: chart 28.12.1952, aged 72; probable civil registration Dec quarter 1953, Barnet, aged 72.", "Úmrtí: rodokmen uvádí 28. 12. 1952, ve věku 72 let; pravděpodobná občanská registrace je za 4. čtvrtletí 1953, Barnet, ve věku 72 let."], ["The word “HEROD” is written next to Maya Estell Nash on scan 5. Is it Rita’s husband, Maya’s surname or something else?", "Na skenu 5 je vedle Mayi Estell Nashové napsáno slovo „HEROD“. Jde o Ritina manžela, Mayino příjmení, nebo o něco jiného?"], ["James Watson’s birth year is smudged on scan 5 (1932? 1938?).", "Rok narození Jamese Watsona je na skenu 5 rozmazaný (1932? 1938?)."], ["Scan 3 has 'd 1987 ?' between his 1970 marriage and 1989 marriage to Sue. This probably means 'divorced' (scan 1 writes 'divorced' for Alan & Hilary), not died.", "Sken 3 uvádí „d 1987 ?“ mezi jeho sňatkem v roce 1970 a sňatkem se Sue v roce 1989. Pravděpodobně to znamená „rozveden“ (sken 1 u Alana a Hilary píše „divorced“), nikoli úmrtí."], ["??? Mother's name conflicts: 1848 Rosalia, née Twarozky; 1855 apparently Karolína, née Tvarožková ???.", "Jméno matky se liší: v roce 1848 Rosalia, rozená Twarozky; v roce 1855 zřejmě Karolína, rozená Tvarožková ???."], ["??? Maiden name unreadable: machine transcriptions suggest Neugebauer (1855) or Wagenknecht (1848); neither is established.", "Rodné příjmení je nečitelné: strojové přepisy naznačují Neugebauer (1855) nebo Wagenknecht (1848); ani jedno není potvrzeno."], ["??? House number: 1853 baptism gives Banín 37; compiled tree gives Banín 26.", "Číslo domu: křest z roku 1853 uvádí Banín 37; sestavený rodokmen uvádí Banín 26."], ["??? 1782 list of subjects names Václav's wife Kateřina; the tree records Magdalena Brožová.", "Seznam poddaných z roku 1782 uvádí Václavovu manželku Kateřinu; rodokmen zaznamenává Magdalenu Brožovou."], ["??? Death: FreeBMD candidate Jun quarter 1874, Romsey, aged 65; Orys compiled tree gives 1885.", "Úmrtí: možný záznam ve FreeBMD za 2. čtvrtletí 1874, Romsey, ve věku 65 let; sestavený rodokmen Orysů uvádí 1885."], ["??? Death: probate calendar 26 Jun 1991; FreeBMD indexes the death registration as Mar quarter 1991.", "Úmrtí: pozůstalostní rejstřík 26. 6. 1991; FreeBMD uvádí registraci úmrtí za 1. čtvrtletí 1991."], ["??? First name and residence conflict: 1848 Rosalia, house no. 6; 1855 apparently Karolína, Hamrštát ???. Maiden name Tvarožková ???.", "Křestní jméno a bydliště se liší: v roce 1848 Rosalia, č. p. 6; v roce 1855 zřejmě Karolína, Hamrštát ???. Rodné příjmení Tvarožková ???."], ["??? Frank Leslie Dudman is shown as a child of David and Ellen on the family chart, but earlier research points to Eliza Dudman of Brighton as his mother.", "Frank Leslie Dudman je v rodinném rodokmenu uveden jako dítě Davida a Ellen, ale dřívější výzkum ukazuje na Elizu Dudmanovou z Brightonu jako jeho matku."], ["??? Marriage date: scans 1 and 4 'm 4.12.1937' vs FreeBMD Q4 1936 Barnet.", "Datum sňatku: skeny 1 a 4 „m 4.12.1937“ oproti FreeBMD, 4. čtvrtletí 1936, Barnet."], ["Scan 3 writes 'd 1970/2'", "Sken 3 uvádí „d 1970/2“."], ["Wedding day: Mum's photo album says 17.6.1970; Dad's scan read as 27.6.1970.", "Den svatby: fotoalbum Hilary uvádí 17. 6. 1970; tátův sken byl přečten jako 27. 6. 1970."], ["??? Chart relationship not supported by the free records found.", "Vztah uvedený v rodokmenu není doložen nalezenými volně dostupnými záznamy."], ["??? Marriage: chart 22.12.1887; civil index Dec quarter 1878, Kensington.", "Sňatek: rodokmen uvádí 22. 12. 1887; občanský rejstřík 4. čtvrtletí 1878, Kensington."]]);
const pvCz = () => {
  try { return FT_LANG === 'cz'; }
  catch (_) {
    try { return ['cz', 'cs'].includes(localStorage.getItem('ft_lang')); } catch (_) { return false; }
  }
};
const pvT = (en, cs) => pvCz() ? cs : en;
const pvArr = x => Array.isArray(x) ? x : [];
const PV_FIELDS = {
  given: ['Given name', 'Jméno'], middle: ['Middle name(s)', 'Další jména'], surname: ['Surname', 'Příjmení'],
  maidenName: ['Maiden name', 'Rodné příjmení'], gender: ['Gender', 'Pohlaví'],
  'birth.date': ['Birth date', 'Datum narození'], 'birth.place': ['Birth place', 'Místo narození'],
  'death.date': ['Death date', 'Datum úmrtí'], 'death.place': ['Death place', 'Místo úmrtí'],
  'marriage.date': ['Marriage date', 'Datum sňatku'], 'marriage.place': ['Marriage place', 'Místo sňatku'],
  notes: ['Notes', 'Poznámky'], notesEn: ['English notes', 'Anglické poznámky'], conflicts: ['Open questions', 'Otevřené otázky'],
  occupation: ['Occupation', 'Povolání'], occupationEn: ['Occupation (English)', 'Povolání (anglicky)'],
  alternateNames: ['Other names', 'Další podoby jména'], confidence: ['Confidence', 'Spolehlivost'],
  children: ['Children', 'Děti'], partners: ['Partners', 'Partneři'], relatedPeople: ['Related people', 'Další příbuzní']
};
const pvField = k => PV_FIELDS[k] ? pvT(...PV_FIELDS[k]) : k;

function pvKind(s) {
  s = String(s || '');
  if (/^(Corrected|Added) by /i.test(s)) return 'family';
  if (/Milan Richter|MacFamilyTree|^MFT9|^(Dad|Mum|Mom)[’']s|^Keith\b|^Alan\b|^Hilary\b|^Simona\b|^Simi\b|^family\b/i.test(s)) return 'family';
  if (/FreeBMD|FreeCEN|FreeREG|Probate|\bSOA\b|\bGRO\b|Ancestry|WikiTree|parish|census|censuses|archive|Orys|Emory|Royal Academy|Findmypast|FamilySearch|National Archives|public record|research|\bARES\b/i.test(s)) return 'research';
  return 'other';
}
function pvSource(s) {
  s = String(s == null ? '' : s);
  let m;
  if ((m = /^Dad['’]s scan (\d+)$/.exec(s))) return pvT('Alan Dudman’s scan ' + m[1], 'Sken Alana Dudmana č. ' + m[1]);
  if ((m = /^Mum[’']s scan (\d+)$/.exec(s))) return pvT('Hilary’s scan ' + m[1], 'Sken od Hilary č. ' + m[1]);
  if ((m = /^Corrected by (.+)$/i.exec(s))) return pvT('Corrected by ' + m[1], 'Opravil(a): ' + m[1]);
  if ((m = /^Added by (.+)$/i.exec(s))) return pvT('Added by ' + m[1], 'Přidal(a): ' + m[1]);
  if ((m = /^Keith Dudman \(family information, (.+)\)$/.exec(s))) return pvT(s, 'Keith Dudman (informace od rodiny, ' + m[1].replace('26 Dec 2026', '26. 12. 2026') + ')');
  const map = {
    "Milan Richter's family tree (2026)": ["Milan Richter’s family tree (2026)", "Rodokmen Milana Richtera (2026)"],
    "MFT9 file": ["Keith’s old MacFamilyTree file", "Keithův starý soubor MacFamilyTree"],
    "Keith": ["Keith Dudman (family information)", "Keith Dudman (informace od rodiny)"],
    "Mum’s photo album (caption)": ["Hilary’s photo album (caption)", "Fotoalbum Hilary (popisek)"],
    "FreeBMD": ["FreeBMD (birth, marriage and death index)", "FreeBMD (rejstřík narození, sňatků a úmrtí)"],
    "FreeCEN": ["FreeCEN (census)", "FreeCEN (sčítání lidu)"],
    "FreeREG": ["FreeREG (parish registers)", "FreeREG (farní matriky)"],
    "SOA Praha parish registers": ["SOA Praha parish registers", "Matriky SOA Praha"],
    "SOA Hradec Králové parish registers (ARON)": ["SOA Hradec Králové parish registers (ARON)", "Matriky SOA Hradec Králové (ARON)"],
    "England and Wales National Probate Calendar": ["England and Wales National Probate Calendar", "Národní rejstřík pozůstalostí Anglie a Walesu"],
    "ARES public business register (research)": ["ARES public business register", "Veřejný registr ARES"],
    "Brian Peter Orys, The Orys and Cook Family Tree (Genealogy Online; secondary)": ["Brian Peter Orys, The Orys and Cook Family Tree (Genealogy Online; secondary source)", "Brian Peter Orys, rodokmen rodin Orys a Cook (Genealogy Online; sekundární zdroj)"],
    "WikiTree (secondary)": ["WikiTree (secondary source)", "WikiTree (sekundární zdroj)"],
    "St Mary, Michelmersh parish indexes": ["St Mary, Michelmersh parish indexes", "Rejstříky farnosti St Mary, Michelmersh"],
    "Almanach obce Jemníky 2010 and 2018, obecjemniky.cz (research)": ["Jemníky village almanac 2010 and 2018, obecjemniky.cz", "Almanach obce Jemníky 2010 a 2018, obecjemniky.cz"],
    "Emory University, Artists at Home exhibition": ["Emory University, Artists at Home exhibition", "Emory University, výstava Artists at Home"],
    "Royal Academy": ["Royal Academy", "Královská akademie umění (Royal Academy)"]
  };
  return map[s] ? pvT(...map[s]) : s;
}
function pvDate(at) {
  if (!at) return '';
  const d = new Date(at);
  if (isNaN(d.getTime())) return String(at);
  return d.toLocaleDateString(pvCz() ? 'cs-CZ' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Prague' });
}
function pvChanges(x) {
  return Object.entries(SF_BASE[x.id] || {}).filter(([k, b]) => b && !sfSame(b.before, b.after) && sfSame(sfGet(x, k), b.after));
}
function pvNotes(x, kind) {
  const origin = kind === 'research' ? 'research' : 'family';
  const preferred = pvCz() ? (x.notes || x.notesEn) : (x.notesEn || x.notes);
  return sfSplitNotes(preferred || '', origin === 'research').research;
}
function pvInfo(pid) {
  const p = SF_P.get(pid) || P.get(pid);
  if (!p) return null;
  const groups = { family: [], research: [], other: [] };
  pvArr(p.sources).forEach(s => groups[pvKind(s)].push(s));
  pvArr(p.publicRecords).forEach(r => {
    if (r && r.source && !groups.family.includes(r.source) && !groups.research.includes(r.source) && !groups.other.includes(r.source))
      groups[pvKind(r.source)].push(r.source);
  });
  const familyBase = groups.family.filter(s => !/^Corrected by /i.test(String(s)));
  const hasFamily = familyBase.length > 0 || !!p.addedBy;
  const researchOnly = groups.research.length > 0 && !hasFamily;
  const split = sfSplitNotes(p.notes || '', researchOnly);
  const splitEn = sfSplitNotes(p.notesEn || '', researchOnly);
  const verified = [p.notes, p.notesEn].some(t => /^\s*Public record verified by /im.test(String(t || '')));
  const changes = pvChanges(p);
  const hasResearch = groups.research.length > 0 || pvArr(p.publicRecords).length > 0 ||
    !!split.research || !!splitEn.research || verified || changes.length > 0;
  let origin = 'unknown';
  if (hasFamily && hasResearch) origin = 'mixed';
  else if (hasFamily) origin = 'family';
  else if (hasResearch) origin = 'research';
  const conflicts = pvArr(p.conflicts);
  return { p, groups, familyBase, origin, badge: conflicts.length ? 'conflict' : origin, conflicts, changes, split, splitEn };
}
const PV_STYLE = {
  family: { color: '#8a5a24', en: 'Original family tree', cs: 'Původní rodinný strom' },
  research: { color: '#176b87', en: 'Added from public records', cs: 'Doplněno z matrik a archivů' },
  mixed: { color: '#286b45', en: 'Family tree + research', cs: 'Rodinný strom + výzkum' },
  conflict: { color: '#b23b2a', en: 'Flagged discrepancy or open question', cs: 'Označená nesrovnalost nebo otevřená otázka' },
  unknown: { color: '#666666', en: 'Origin not recorded', cs: 'Původ není zaznamenán' }
};
function pvSymbol(k) {
  return { family: pvT('F', 'R'), research: pvT('A', 'A'), mixed: '+', conflict: '!', unknown: '?' }[k] || '?';
}
function pvLabel(k) { const s = PV_STYLE[k] || PV_STYLE.unknown; return pvT(s.en, s.cs); }
function pvOriginLabel(info) {
  if (info.origin === 'family' || info.origin === 'mixed') {
    const original = info.familyBase.some(s => /Milan Richter|MacFamilyTree|^MFT9|^(Dad|Mum|Mom)[’']s scan/i.test(String(s)));
    if (!original) return info.origin === 'mixed' ? pvT('Family information + research', 'Informace od rodiny + výzkum') : pvT('Family information', 'Informace od rodiny');
  }
  if (info.origin === 'research') {
    const secondaryOnly = info.groups.research.length > 0 && info.groups.research.every(s => /WikiTree|Orys|secondary/i.test(String(s)));
    if (secondaryOnly) return pvT('Added from research (secondary sources)', 'Doplněno z výzkumu (sekundární zdroje)');
  }
  if (info.origin === 'mixed') {
    const confirmed = pvArr(info.p.publicRecords).some(r => r && /^confirmed$/i.test(String(r.confidence || ''))) ||
      /^confirmed\b.*\b(parish|FreeBMD|records?)\b/i.test(String(info.p.confidence || ''));
    if (confirmed && !info.conflicts.length) return pvT('Family tree + confirmed by records', 'Rodinný strom + ověřeno v matrikách');
  }
  return pvLabel(info.origin);
}
function pvTooltip(info) {
  let s = pvT('Source: ', 'Původ: ') + pvOriginLabel(info);
  if (info.conflicts.length) s += ' — ' + pvLabel('conflict') + ' (' + info.conflicts.length + ')';
  return s;
}
function pvDrawBadge(g, pid) {
  const info = pvInfo(pid);
  if (!info) return;
  const k = info.badge, st = PV_STYLE[k];
  const b = S('g', { class: 'pv-mark pr-manual pv-' + k, 'data-pv': k, transform: 'translate(14,-10)', role: 'img', 'aria-label': pvTooltip(info) }, g);
  S('rect', { x: 0, y: 0, width: 21, height: 16, rx: 5, fill: st.color, stroke: '#fffaf0', 'stroke-width': 1.5 }, b);
  const t = S('text', { x: 10.5, y: 12, 'text-anchor': 'middle' }, b);
  t.textContent = pvSymbol(k);
  const title = S('title', {}, b); title.textContent = pvTooltip(info);
  g.setAttribute('aria-label', fullName(info.p) + '. ' + pvTooltip(info));
}
function pvLegend() {
  const keys = ['family', 'research', 'mixed', 'conflict'];
  if (SF_ORIGINAL.people.some(p => { const i = pvInfo(p.id); return i && i.badge === 'unknown'; })) keys.push('unknown');
  const legend = {
    family: pvT('Family sources only', 'Pouze rodinné zdroje'),
    research: pvT('Added from research', 'Doplněno z výzkumu'),
    mixed: pvT('Family sources + research', 'Rodinné zdroje + výzkum'),
    conflict: pvT('Flagged discrepancy or open question', 'Označená nesrovnalost nebo otevřená otázka'),
    unknown: pvLabel('unknown')
  };
  return '<b>' + pvT('Where this came from', 'Odkud tyto údaje pocházejí') + '</b>' +
    '<div class="pv-legend-grid">' + keys.map(k => '<div><span class="pv-key" style="background:' + PV_STYLE[k].color + '">' + pvSymbol(k) + '</span>' + esc(legend[k]) + '</div>').join('') + '</div>' +
    '<div class="pv-legend-note">' + pvT('The rectangular marker at the top left shows the source. The round dot at the top right shows confidence.', 'Obdélníková značka vlevo nahoře označuje původ údajů. Kulatá tečka vpravo nahoře označuje spolehlivost.') + '</div>';
}
function pvConf(c) {
  c = String(c || '');
  const map = {
    'confirmed': 'potvrzeno', 'probable': 'pravděpodobné', 'likely': 'spíše pravděpodobné',
    'likely (candidate match)': 'spíše pravděpodobné (možná shoda)', 'uncertain': 'nejisté',
    'unlinked': 'bez jasné vazby',
    'uncertain ??? — see notes': 'nejisté ??? — viz poznámky',
    'uncertain (from Mum’s handwritten scan 5 chart only; not yet checked against records)': 'nejisté (pouze z ručně psaného rodokmenu od Hilary na skenu 5; dosud neověřeno v záznamech)',
    'birth year approximate ???': 'přibližný rok narození ???',
    "placeholder name ??? — awaiting the daughter's real name": 'zástupné jméno ??? — skutečné jméno dcery zatím není známo',
    'probable (single handwritten source)': 'pravděpodobné (jediný ručně psaný zdroj)',
    'confirmed (name/dates across scans, MFT and FreeBMD)': 'potvrzeno (jméno a data se shodují ve skenech, MacFamilyTree a FreeBMD)',
    'confirmed (name and dates agree across scans and FreeBMD)': 'potvrzeno (jméno a data se shodují ve skenech a FreeBMD)',
    'confirmed (Keith)': 'potvrzeno (Keith)',
    'confirmed (Keith, FreeBMD and Mum’s scan 5 agree)': 'potvrzeno (Keith, FreeBMD a sken 5 od Hilary se shodují)',
    'confirmed (Keith, FreeBMD and chart agree)': 'potvrzeno (Keith, FreeBMD a rodokmen se shodují)',
    'confirmed as father of Jan Richter (P150) by parish records': 'matriční záznamy potvrzují, že jde o otce Jana Richtera (P150)',
    'confirmed as mother of Jan Richter (P150); maiden name unknown ???': 'potvrzeno, že jde o matku Jana Richtera (P150); rodné příjmení není známo ???',
    'uncertain ??? — ages in 1861 and 1871 differ; probable mother of Frank Leslie Dudman': 'nejisté ??? — věk v letech 1861 a 1871 se liší; pravděpodobná matka Franka Leslieho Dudmana',
    'family relationship to Jiří ??? — see notes': 'příbuzenský vztah k Jiřímu ??? — viz poznámky',
    'probable wife of Pepa / mother of Jiří ??? — see notes': 'pravděpodobná manželka Pepy / matka Jiřího ??? — viz poznámky',
    'parents ??? — see notes': 'rodiče ??? — viz poznámky',
    'twin of Lenka (P087), confirmed by Keith (26 Dec 2026)': 'dvojče Lenky (P087), potvrdil Keith (26. 12. 2026)',
    'placeholder ??? — first name unknown': 'zástupný záznam ??? — křestní jméno není známo',
    'placeholder ??? — first name and maiden name unknown': 'zástupný záznam ??? — křestní jméno ani rodné příjmení nejsou známy'
  };
  if (!pvCz()) return c;
  if (map[c]) return map[c];
  return c;
}
function pvValue(k, v) {
  if (v == null || v === '' || (Array.isArray(v) && !v.length)) return pvT('not recorded', 'neuvedeno');
  if (k === 'children' || k === 'partners' || k === 'relatedPeople')
    return pvArr(v).map(id => SF_P.has(id) ? fullName(SF_P.get(id)) : String(id)).join(', ');
  if (k === 'confidence') return pvConf(v);
  if (Array.isArray(v)) return v.map(x => typeof x === 'string' ? pvConflict(x) : JSON.stringify(x)).join('; ');
  if (typeof v === 'object') return JSON.stringify(v);
  return String(v);
}
function pvConflict(c) {
  const s = typeof c === 'string' ? c : JSON.stringify(c);
  if (pvCz() && PV_CS_CONFLICTS.has(s)) return PV_CS_CONFLICTS.get(s);
  return s;
}
function pvSourceItem(s) {
  const n = scanNo(String(s));
  return '<li>' + (n ? '<button type="button" class="plink" data-scan="' + n + '">' + esc(pvSource(s)) + ' ↗</button>' : esc(pvSource(s))) + '</li>';
}
function pvFamilyName(f) {
  const names = pvArr(f.partners).map(id => SF_P.has(id) ? fullName(SF_P.get(id)) : id);
  return names.join(' & ') || f.id;
}
function pvEvent(e) {
  const map = {
    'Birth': 'Narození', 'Death': 'Úmrtí', 'Death registered': 'Úmrtí zapsáno',
    'Marriage registered': 'Sňatek zapsán', 'Birth registered': 'Narození zapsáno',
    "Daughter's birth record": 'Záznam o narození dcery'
  };
  return pvCz() && map[e] ? map[e] : String(e || '');
}
function pvPanel(pid, open) {
  const info = pvInfo(pid);
  if (!info) return '';
  const { p, groups, origin, conflicts, changes } = info;
  const families = SF_ORIGINAL.families.filter(f => pvArr(f.partners).includes(pid) || pvArr(f.children).includes(pid));
  const li = s => '<li>' + s + '</li>';
  const ul = a => '<ul>' + a.join('') + '</ul>';
  const none = (en, cs) => '<p class="pv-empty">' + pvT(en, cs) + '</p>';
  const fam = groups.family.map(pvSourceItem);
  if (p.addedBy && p.addedBy.by) fam.push(li(esc(pvT('Added by ', 'Přidal(a): ') + p.addedBy.by + (p.addedBy.at ? ', ' + pvDate(p.addedBy.at) : ''))));
  const research = groups.research.map(pvSourceItem);

  let researchExtra = '';
  const records = pvArr(p.publicRecords);
  if (records.length) {
    researchExtra += '<ul class="pv-records">' + records.map(r => {
      const detail = pvCz() ? '' : (r.detail ? ': ' + esc(r.detail) : '');
      return li('<b>' + esc(pvEvent(r.event)) + '</b> — ' + esc(pvSource(r.source || '')) + (r.confidence ? ' (' + esc(pvConf(r.confidence)) + ')' : '') + detail);
    }).join('') + '</ul>';
    if (pvCz()) researchExtra += '<details class="pv-sub"><summary>Podrobnosti veřejných záznamů (původní znění)</summary><ul>' +
      records.map(r => li('<b>' + esc(pvEvent(r.event)) + '</b>: ' + esc(r.detail || ''))).join('') + '</ul></details>';
  }
  const notes = pvNotes(p, origin === 'research' ? 'research' : 'family');
  if (notes) researchExtra += '<details class="pv-sub"><summary>' + pvT('Research notes recorded for this person', 'Zaznamenané poznámky z výzkumu k této osobě') + '</summary><div class="pv-note">' + linkifyText(notes) + '</div></details>';

  const changesHtml = [];
  conflicts.forEach(c => changesHtml.push('<li class="pv-conflict"><b>' + pvT('Flagged discrepancy or open question: ', 'Označená nesrovnalost nebo otevřená otázka: ') + '</b>' + esc(pvConflict(c)) + '</li>'));
  const corr = Object.entries(p.corrections || {});
  corr.forEach(([k, c]) => {
    c = c || {};
    changesHtml.push(li(esc(pvT('Edited online: ', 'Upraveno online: ') + pvField(k) + (c.by ? ' — ' + c.by : '') + (c.at ? ', ' + pvDate(c.at) : ''))));
  });
  groups.family.filter(s => /^Corrected by /i.test(String(s))).forEach(s => {
    const who = String(s).replace(/^Corrected by /i, '');
    if (!corr.some(([, c]) => c && c.by === who)) changesHtml.push(li(esc(pvSource(s))));
  });
  const changeItem = ([k, b], prefix) => {
    if (k === 'conflicts') return '';
    const empty = b.before == null || b.before === '' || (Array.isArray(b.before) && !b.before.length);
    return li(esc((prefix || '') + pvField(k) + ': ' + (empty ? pvT('added during research → ', 'doplněno při výzkumu → ') + pvValue(k, b.after) : pvValue(k, b.before) + ' → ' + pvValue(k, b.after))));
  };
  changes.forEach(ch => { const x = changeItem(ch); if (x) changesHtml.push(x); });
  if (p.confidence) changesHtml.push(li('<b>' + pvT('Recorded confidence: ', 'Zaznamenaná spolehlivost: ') + '</b>' + esc(pvConf(p.confidence))));
  records.filter(r => r && /^confirmed$/i.test(String(r.confidence || ''))).forEach(r =>
    changesHtml.push(li(esc(pvT('Confirmed record: ', 'Potvrzený záznam: ') + pvEvent(r.event) + ' — ' + pvSource(r.source || '')))));

  // Quote only explicitly marked verification notes; do not infer confirmation from the presence of a source.
  const noteText = pvCz() ? (p.notes || p.notesEn || '') : (p.notesEn || p.notes || '');
  String(noteText).split('\n').filter(l => /^\s*Public record verified by /i.test(l)).forEach(l => {
    const m = /^\s*Public record verified by ([^:]+):/i.exec(l);
    if (m) changesHtml.push(li(esc(pvT('Public record verified by ', 'Veřejný záznam ověřil(a): ') + m[1])));
  });

  const familyLinks = [];
  families.forEach(f => {
    const name = pvFamilyName(f);
    const role = pvArr(f.children).includes(pid) ? pvT('Parents’ family record', 'Záznam rodiny rodičů') : pvT('Family record', 'Rodinný záznam');
    const src = pvArr(f.sources);
    const parts = [];
    ['family', 'research', 'other'].forEach(k => {
      const list = src.filter(s => pvKind(s) === k);
      if (list.length) parts.push('<div><b>' + (k === 'family' ? pvT('Family: ', 'Rodina: ') : k === 'research' ? pvT('Research: ', 'Výzkum: ') : pvT('Other: ', 'Jiné: ')) + '</b>' + esc(list.map(pvSource).join('; ')) + '</div>');
    });
    if (!src.length) parts.push('<div class="pv-empty">' + pvT('No source recorded', 'Zdroj není zaznamenán') + '</div>');
    familyLinks.push(li('<div><b>' + esc(role + ': ' + name) + '</b></div>' + parts.join('')));
    pvArr(f.conflicts).forEach(c => changesHtml.push('<li class="pv-conflict"><b>' + esc(pvT('Linked family record', 'Propojený rodinný záznam') + ' (' + name + '): ') + '</b>' + esc(pvConflict(c)) + '</li>'));
    pvChanges(f).forEach(ch => { const x = changeItem(ch, pvT('Linked family record', 'Propojený rodinný záznam') + ' (' + name + ') — '); if (x) changesHtml.push(x); });
    pvArr(f.publicRecords).forEach(r => {
      if (r && /^confirmed$/i.test(String(r.confidence || '')))
        changesHtml.push(li(esc(pvT('Confirmed linked family record', 'Potvrzený propojený rodinný záznam') + ' (' + name + '): ' + pvEvent(r.event) + ' — ' + pvSource(r.source || ''))));
    });
  });

  let explain;
  if (origin === 'family') explain = pvT('This person’s record lists family information only; no separate research is recorded for this person.', 'Záznam této osoby uvádí pouze informace od rodiny; u této osoby není zaznamenán samostatný výzkum.');
  else if (origin === 'research') explain = pvT('This person was added through research. No original family source is recorded for this person.', 'Tato osoba byla doplněna na základě výzkumu. Není u ní zaznamenán žádný původní rodinný zdroj.');
  else if (origin === 'mixed') explain = pvT('This record combines family information and research. Having both does not by itself confirm every detail.', 'Tento záznam spojuje informace od rodiny a z výzkumu. Samotná přítomnost obou zdrojů nepotvrzuje každý údaj.');
  else explain = pvT('No family or research origin is recorded for this person.', 'U této osoby není zaznamenán původ z rodiny ani z výzkumu.');

  const badge = (k, label) => '<span class="pv-badge pv-badge-' + k + '" style="--pv:' + PV_STYLE[k].color + '"><span class="pv-key" style="background:' + PV_STYLE[k].color + '" aria-hidden="true">' + pvSymbol(k) + '</span>' + esc(label) + '</span>';
  let h = '<details class="pv-panel pr-manual" id="pv-panel" data-pv-person="' + esc(pid) + '"' + (open ? ' open' : '') + '><summary><span class="pv-title">' + pvT('Where this came from', 'Odkud tyto údaje pocházejí') + '</span><span class="pv-badges">' + badge(origin, pvOriginLabel(info)) + (conflicts.length ? badge('conflict', pvT('Discrepancies / questions', 'Nesrovnalosti / otázky') + ': ' + conflicts.length) : '') + '</span></summary><div class="pv-body">';
  h += '<p>' + esc(explain) + '</p>';
  if (!sfAll()) h += '<p class="pv-empty">' + pvT('This overview describes the complete stored record, including sources hidden by the current filter.', 'Tento přehled popisuje celý uložený záznam včetně zdrojů, které aktuální filtr skrývá.') + '</p>';
  h += '<section class="pv-group pv-g-family"><h5>' + pvT('From the family’s original tree', 'Z původního rodinného stromu') + '</h5>' + (fam.length ? ul(fam) : none('No family source is recorded for this person.', 'U této osoby není zaznamenán žádný rodinný zdroj.')) + '</section>';
  h += '<section class="pv-group pv-g-research"><h5>' + pvT('Added or confirmed from public records', 'Doplněno nebo ověřeno z veřejných záznamů') + '</h5>' + (research.length ? ul(research) : '') + researchExtra + (!research.length && !researchExtra ? none('No public-record or research source is recorded for this person.', 'U této osoby není zaznamenán žádný veřejný záznam ani zdroj z výzkumu.') : '') + '</section>';
  if (groups.other.length) h += '<section class="pv-group"><h5>' + pvT('Other recorded sources', 'Další zaznamenané zdroje') + '</h5>' + ul(groups.other.map(pvSourceItem)) + '</section>';
  h += '<section class="pv-group pv-g-changes"><h5>' + pvT('Corrections, updates & open discrepancies', 'Opravy, úpravy a nesrovnalosti') + '</h5>' + (changesHtml.length ? ul(changesHtml) : none('No corrections, confirmations or discrepancies are recorded for this person.', 'U této osoby nejsou zaznamenány žádné opravy, potvrzení ani nesrovnalosti.')) + '</section>';
  if (familyLinks.length) h += '<details class="pv-sub pv-links"><summary>' + pvT('Sources of linked family relationships', 'Zdroje propojených rodinných vztahů') + ' (' + familyLinks.length + ')</summary>' + ul(familyLinks) + '</details>';
  return h + '</div></details>';
}
window.addEventListener('ft-lang', () => {
  const panel = document.getElementById('pv-panel');
  if (panel) {
    const open = new Set(Array.from(panel.querySelectorAll('details')).map((d, i) => d.open ? i : -1).filter(i => i >= 0));
    panel.outerHTML = pvPanel(panel.dataset.pvPerson, panel.open);
    document.querySelectorAll('#pv-panel details').forEach((d, i) => { if (open.has(i)) d.open = true; });
  }
  const lg = document.getElementById('pv-legend');
  if (lg) lg.innerHTML = pvLegend();
  cardEls.forEach(g => {
    const info = pvInfo(g.dataset.pid), b = g.querySelector('.pv-mark');
    if (!info || !b) return;
    const tip = pvTooltip(info);
    b.setAttribute('aria-label', tip);
    b.querySelector('title').textContent = tip;
    b.querySelector('text').textContent = pvSymbol(info.badge);
    g.setAttribute('aria-label', fullName(info.p) + '. ' + tip);
  });
});
