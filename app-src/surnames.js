/* ================= Surnames & branch statistics ================= */
const SN = { q: '', sort: 'count', branch: '', open: null, groups: new Map(), hl: null, internal: false, index: 0 };
const snCz = () => typeof FT_LANG !== 'undefined' && FT_LANG === 'cz';
const snT = (en, cs) => snCz() ? cs : en;
const snFold = s => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const SN_BRANCH = {
  dudman: ['Dudman', 'Dudmanovi'],
  gilbert: ['Gilbert & Watson', 'Gilbertovi a Watsonovi'],
  richter: ['Richter', 'Richterovi'],
  tims: ['Tims', 'Timsovi'],
  moriarty: ['Moriarty & Gladwin', 'Moriartyovi a Gladwinovi'],
  other: ['Other / unlinked', 'Ostatní / nepropojení']
};
const SN_ORDER = ['dudman', 'gilbert', 'richter', 'tims', 'moriarty', 'other'];
function snBranchName(k) {
  const n = SN_BRANCH[k];
  return n ? n[snCz() ? 1 : 0] : ((TREES[k] && TREES[k].label) || k);
}
function snBranch(pid) {
  const c = primaryInst(pid);
  return c && TREES[c.tree] ? c.tree : 'other';
}
function snDot(k) {
  return '<i class="sn-dot" style="background:' + esc((TREES[k] || TREES.other).color) + '" title="' + esc(snBranchName(k)) + '"></i>';
}
function snPeople() {
  if (sfNone()) return [];
  return D.people.filter(p => sfAll() || !SF_P.has(p.id) || sfMatches(p.id));
}
function snClean(raw) {
  let s = String(raw || '').normalize('NFC').replace(/\(\s*\?+\s*\)/g, '').replace(/\?+/g, '').replace(/\s+/g, ' ').trim();
  if (!s || /^(unknown|unnamed|neznám[éýáa]?|n\/a|[-–—])$/i.test(s)) return '';
  return s;
}
function snVariants(raw) {
  const s = snClean(raw);
  if (!s) return [];
  return s.split(/\s+\/\s+/).map(x => x.trim()).filter(Boolean);
}
function snFeminine(s) {
  const out = new Set();
  if (/(ová|ova|ská|cká)$/i.test(s)) return out;
  const add = x => { out.add(x.toLocaleLowerCase('cs')); };
  add(s + 'ová');
  if (/a$/i.test(s)) add(s.slice(0, -1) + 'ová');
  if (/e$/i.test(s)) add(s.slice(0, -1) + 'ová');
  if (/o$/i.test(s)) add(s.slice(0, -1) + 'ová');
  if (/ý$/i.test(s)) add(s.slice(0, -1) + 'á');
  if (/í$/i.test(s)) add(s.slice(0, -1) + 'ová');
  if (/[eěá]k$/i.test(s)) add(s.slice(0, -2) + 'ková');
  if (/ec$/i.test(s)) add(s.slice(0, -2) + 'cová');
  if (/el$/i.test(s)) add(s.slice(0, -2) + 'lová');
  if (/en$/i.test(s)) add(s.slice(0, -2) + 'nová');
  return out;
}

const SN_REGIONS = [
  ['England', 'Anglie', 'Hampshire', 'Hampshire', ['Lockerley','Romsey','Michelmersh','Stockbridge','Dean','Houghton','Frenchmoor','South Stoneham','West Tytherley','Southampton','Wellow','Sherfield English','Broughton','East Dean']],
  ['England', 'Anglie', 'London & Middlesex', 'Londýn a Middlesex', ['Barnet','Kensington','Shoreditch','Islington','Edmonton','Pancras','Croydon','South Norwood','Hampstead','Hackney','Hammersmith','Ealing','Bromley','Northolt','Fulham','Brentford','Chelsea','Richmond upon Thames','London']],
  ['England', 'Anglie', 'Other parts of England', 'Ostatní Anglie', ['Brighton','Oldland Common','Weston','Eastbourne','Truro','Sidcup','Alderbury','Pitton','Bath','Chalk','Taunton','Axbridge','Hatfield']],
  ['Wales', 'Wales', 'Wales', 'Wales', ['Pembroke']],
  ['Czech lands', 'České země', 'Central Bohemia', 'Střední Čechy', ['Jemníky','Motyčín','Jedomělice','Smečno','Hnidousy','Chabeřice','Studeněves','Slaný','Buštěhrad','Debř','Dříň','Slatina','Vinařice','Kvílice','Tuřany','Kladno','Hřešice','Pchery','Pohled','Bud','Ledeč','Radim u Peček','Neprobylice','Kolín','Horka']],
  ['Czech lands', 'České země', 'Prague', 'Praha', ['Praha']],
  ['Czech lands', 'České země', 'Eastern Bohemia & Moravia', 'Východní Čechy a Morava', ['Pomezí','Onšovec','Banín','Jedlová u Poličky','Lavičné','Lavičín','Sobotka']]
];
function snPlace(raw) {
  if (!raw) return '';
  let s = String(raw).replace(/\(\s*\?+\s*\)/g, '').replace(/\?+/g, '').trim();
  if (!s || /^(unknown|neznám[ée]?)$/i.test(s)) return '';
  if (/^St Mary,\s*/i.test(s)) s = s.replace(/^St Mary,\s*/i, '');
  if (/Barnet/i.test(s)) return 'Barnet';
  if (/Duppas Hill/i.test(s)) return 'Croydon';
  if (/Truro/i.test(s)) return 'Truro';
  if (/Streatham/i.test(s)) return 'Streatham';
  if (/Horka chapel/i.test(s)) return 'Horka';
  s = s.split(/[,/]/)[0].replace(/\s*\(.*$/, '').trim();
  s = s.replace(/\s+-\s+.*$/, '').trim();
  s = s.replace(/\s+(?:č\.?\s*(?:p\.?)?\s*|no\.?\s*)?\d.*$/i, '').trim();
  s = s.replace(/\s+nemocnice$/i, '').trim();
  return s;
}
function snRegion(place, raw) {
  const text = snFold(raw || place);
  for (const r of SN_REGIONS) {
    if (r[4].some(x => snFold(x) === snFold(place))) return r;
  }
  if (/hampshire/.test(text)) return SN_REGIONS[0];
  if (/england|anglie|suffolk|norfolk|kent|sussex|surrey|essex|hertfordshire|middlesex/.test(text)) return SN_REGIONS[2];
  if (/czech|čech|cech|bohemia|moravia|morava/.test(text)) return ['Czech lands','České země','Czech lands','České země',[]];
  if (/ireland|irland/.test(text)) return ['Ireland','Irsko','Ireland','Irsko',[]];
  if (/scotland/.test(text)) return ['Scotland','Skotsko','Scotland','Skotsko',[]];
  if (/germany|deutschland/.test(text)) return ['Germany','Německo','Germany','Německo',[]];
  if (/australia/.test(text)) return ['Australia','Austrálie','Australia','Austrálie',[]];
  if (/usa|united states/.test(text)) return ['United States','Spojené státy','United States','Spojené státy',[]];
  return null;
}
function snEvent(p, kind) {
  if (sfResearchOnly() && SF_P.has(p.id) && !sfEventResearched(p.id, kind)) return null;
  const e = p[kind];
  return e && typeof e === 'object' ? e : null;
}
function snYear(e) {
  if (!e || !e.date) return null;
  const d = parseDate(e.date);
  return d && d.y ? +d.y : null;
}
function snInfo(p) {
  const birth = snEvent(p, 'birth'), death = snEvent(p, 'death');
  const events = [birth, death].filter(Boolean);
  (famsOf[p.id] || []).forEach(fid => {
    const f = FM.get(fid);
    if (!f || !f.marriage) return;
    if (sfResearchOnly() && SF_F.has(fid) && !sfEventResearched(fid, 'marriage')) return;
    events.push(f.marriage);
  });
  ['baptism','burial','residence'].forEach(k => { if (p[k] && typeof p[k] === 'object') events.push(p[k]); });
  const residences = [];
  if (typeof p.residence === 'string') residences.push(p.residence);
  const notes = [p.notesEn, p.notes, p.occupationEn, p.occupation].filter(Boolean).join('\n');
  const re = /(?:Residence|Bydliště)\s*:\s*([^\n;]+)/gi;
  let m;
  while ((m = re.exec(notes))) {
    const part = m[1].replace(/\b(?:no|nos)\.\s*/gi, '').replace(/č\.\s*(?:p\.\s*)?/gi, '').split(/\.(?:\s|$)/)[0];
    part.split(/,\s*(?=[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][^,]*\s\d)/).forEach(x => residences.push(x.trim()));
  }
  const places = new Map();
  const add = raw => {
    const pl = snPlace(raw);
    if (pl && !places.has(pl)) places.set(pl, snRegion(pl, raw));
  };
  events.forEach(e => add(e.place));
  residences.forEach(add);
  const years = events.map(snYear).filter(y => y != null);
  const by = snYear(birth), dy = snYear(death);
  return { p, birth, death, by, dy, years, places, residences: [...new Set(residences.map(snPlace).filter(Boolean))],
    sort: by || (years.length ? Math.min(...years) : Infinity) };
}
function snTop(map, n) {
  return [...map.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]), 'cs')).slice(0, n || 3);
}
function snInc(map, k) { map.set(k, (map.get(k) || 0) + 1); }

function snBuild() {
  const people = snPeople();
  const visible = new Set(people.map(p => p.id));
  const infos = new Map(people.map(p => [p.id, snInfo(p)]));
  const variants = new Map();
  people.forEach(p => [p.surname, p.maidenName].forEach(raw => snVariants(raw).forEach(v => {
    const k = v.toLocaleLowerCase('cs');
    if (!variants.has(k)) variants.set(k, []);
    variants.get(k).push(v);
  })));
  const parent = new Map([...variants.keys()].map(k => [k, k]));
  const find = k => { while (parent.get(k) !== k) { parent.set(k, parent.get(parent.get(k))); k = parent.get(k); } return k; };
  const union = (a, b) => { a = find(a); b = find(b); if (a !== b) parent.set(b, a); };
  const folded = new Map();
  [...variants.keys()].forEach(k => {
    // Unaccented feminine endings (e.g. Hampejzova) are matched only through their ending.
    if (/ova$/.test(k)) folded.set(k.slice(0, -3) + 'ová', k);
  });
  const masculine = new Set();
  [...variants.keys()].forEach(k => {
    const v = variants.get(k)[0];
    snFeminine(v).forEach(f => {
      const target = variants.has(f) ? f : folded.get(f);
      if (target && target !== k) { union(k, target); masculine.add(k); }
    });
  });
  const keyOf = raw => { const s = snClean(raw).toLocaleLowerCase('cs'); return parent.has(s) ? find(s) : null; };
  const groups = new Map();
  people.forEach(p => {
    const add = (raw, role) => snVariants(raw).forEach(v => {
      const k = keyOf(v); if (!k) return;
      if (!groups.has(k)) groups.set(k, { key: k, members: new Map(), forms: new Map() });
      const g = groups.get(k);
      g.forms.set(v, (g.forms.get(v) || 0) + 1);
      if (!g.members.has(p.id)) g.members.set(p.id, { info: infos.get(p.id), roles: new Set(), raw: [] });
      const mem = g.members.get(p.id);
      mem.roles.add(role);
      if (!mem.raw.includes(String(raw))) mem.raw.push(String(raw));
    });
    const sk = snVariants(p.surname).map(keyOf), mk = snVariants(p.maidenName).map(keyOf);
    const different = mk.length && (mk.length !== sk.length || mk.some(k => !sk.includes(k)));
    if (different) {
      add(p.maidenName, 'birth');
      add(p.surname, p.gender === 'F' ? 'married' : 'current');
    } else {
      add(p.surname, mk.length ? 'birth' : 'recorded');
      add(p.maidenName, 'birth');
    }
  });

  const children = new Map();
  D.families.forEach(f => (f.partners || []).forEach(par => (f.children || []).forEach(ch => {
    if (!P.has(par) || !P.has(ch)) return;
    if (!children.has(par)) children.set(par, new Set());
    children.get(par).add(ch);
  })));
  function generations(ids) {
    const set = new Set(ids);
    if (!set.size) return 0;
    const memo = new Map(), active = new Set();
    function walk(id) {
      if (memo.has(id)) return memo.get(id);
      if (active.has(id)) return 0;
      active.add(id);
      let best = 0;
      (children.get(id) || []).forEach(ch => { best = Math.max(best, walk(ch)); });
      active.delete(id);
      const n = best + (set.has(id) ? 1 : 0);
      memo.set(id, n);
      return n;
    }
    let max = 0;
    set.forEach(id => { max = Math.max(max, walk(id)); });
    return max;
  }
  function stats(list) {
    const years = [], places = new Map();
    list.forEach(i => { years.push(...i.years); i.places.forEach((_, pl) => snInc(places, pl)); });
    return { min: years.length ? Math.min(...years) : null, max: years.length ? Math.max(...years) : null,
      places: snTop(places, 3).map(x => x[0]), generations: generations(list.map(i => i.p.id)) };
  }
  groups.forEach(g => {
    const forms = [...g.forms.keys()].sort((a, b) => {
      const ak = a.toLocaleLowerCase('cs'), bk = b.toLocaleLowerCase('cs');
      const af = /(ová|ova|ská|cká|á)$/i.test(a) && !masculine.has(ak) ? 1 : 0;
      const bf = /(ová|ova|ská|cká|á)$/i.test(b) && !masculine.has(bk) ? 1 : 0;
      if (af !== bf) return af - bf;
      const ac = a[0] === a[0].toLocaleUpperCase('cs') ? 0 : 1, bc = b[0] === b[0].toLocaleUpperCase('cs') ? 0 : 1;
      if (ac !== bc) return ac - bc;
      return g.forms.get(b) - g.forms.get(a) || a.localeCompare(b, 'cs');
    });
    const unique = [];
    forms.forEach(f => { if (!unique.some(u => u.toLocaleLowerCase('cs') === f.toLocaleLowerCase('cs'))) unique.push(f); });
    g.label = unique.join(' / ');
    g.list = [...g.members.values()].sort((a, b) => a.info.sort - b.info.sort || fullName(a.info.p).localeCompare(fullName(b.info.p), 'cs'));
    g.stats = stats(g.list.map(m => m.info));
  });

  const branchKeys = [...SN_ORDER.filter(k => TREES[k]), ...Object.keys(TREES).filter(k => !SN_ORDER.includes(k))];
  const branches = new Map();
  branchKeys.forEach(k => branches.set(k, []));
  people.forEach(p => {
    let ks = [...new Set((instances[p.id] || []).map(c => c.tree))];
    if (!ks.length) ks = ['other'];
    ks.forEach(k => { if (!branches.has(k)) branches.set(k, []); branches.get(k).push(infos.get(p.id)); });
  });
  const branchStats = new Map();
  branches.forEach((list, k) => branchStats.set(k, Object.assign({ count: list.length }, stats(list))));
  const all = [...infos.values()];
  const countries = new Map(), regions = new Map();
  all.forEach(i => {
    const cs = new Set(), rs = new Set();
    i.places.forEach(r => { if (r) { cs.add(r[snCz() ? 1 : 0]); rs.add(r[snCz() ? 3 : 2]); } });
    cs.forEach(c => snInc(countries, c)); rs.forEach(c => snInc(regions, c));
  });
  const families = sfNone() ? [] : D.families.filter(f => sfAll() || (f.partners || []).concat(f.children || []).some(id => visible.has(id)));
  SN.groups = groups;
  return { people, infos, groups, branches, branchStats, all: stats(all), countries: snTop(countries, 5), regions: snTop(regions, 5), families };
}
function snSpan(s) {
  if (s.min == null) return snT('Dates not recorded', 'Data nejsou zaznamenána');
  return s.min === s.max ? String(s.min) : s.min + '–' + s.max;
}
function snGen(n) {
  if (!n) return '—';
  if (snCz()) return n + ' ' + (n === 1 ? 'generace' : n < 5 ? 'generace' : 'generací');
  return n + ' ' + (n === 1 ? 'generation' : 'generations');
}
function snCount(n) {
  if (snCz()) return n + ' ' + (n === 1 ? 'osoba' : n >= 2 && n <= 4 ? 'osoby' : 'osob');
  return n + ' ' + (n === 1 ? 'person' : 'people');
}
function snPlaces(s) { return s.places.length ? s.places.join(', ') : snT('Places not recorded', 'Místa nejsou zaznamenána'); }
function snFiltered(g) {
  if (!SN.branch) return g.list;
  return g.list.filter(m => {
    const ins = instances[m.info.p.id] || [];
    return ins.length ? ins.some(c => c.tree === SN.branch) : SN.branch === 'other';
  });
}
function snLife(i) {
  const mark = e => e && e.date && String(e.date).includes('?') ? '?' : '';
  const b = i.by ? i.by + mark(i.birth) : '', d = i.dy ? i.dy + mark(i.death) : '';
  if (b && d) return b + '–' + d;
  if (b) return snT('b. ', 'nar. ') + b;
  if (d) return snT('d. ', 'zemř. ') + d;
  return snT('Dates not recorded', 'Data nejsou zaznamenána');
}
function snRole(m) {
  const labels = {
    birth: snT('Birth surname', 'Rodné příjmení'),
    married: snT('Married surname', 'Příjmení po sňatku'),
    current: snT('Current surname', 'Současné příjmení'),
    recorded: snT('Recorded surname', 'Zaznamenané příjmení')
  };
  return [...m.roles].map(r => '<span class="sn-role ' + r + '">' + labels[r] + '</span>').join(' ');
}
function snDetail(g, list) {
  const birth = list.filter(m => m.roles.has('birth')).length;
  const married = list.filter(m => m.roles.has('married')).length;
  return '<div class="sn-detail" id="sn-detail"><div class="sn-detail-head"><div><h3>' + esc(g.label) + '</h3><p>' +
    esc(snCount(list.length)) + ' · ' + snT('oldest first', 'od nejstarších') +
    (birth ? ' · ' + snT('Birth surname', 'Rodné příjmení') + ': ' + birth : '') +
    (married ? ' · ' + snT('Married surname', 'Příjmení po sňatku') + ': ' + married : '') +
    '</p></div><div class="sn-actions"><button type="button" class="btn primary" data-sn-tree="' + esc(g.key) + '">' +
    snT('Show on tree', 'Zobrazit v rodokmenu') + '</button><button type="button" class="btn" data-sn-close>' + snT('Close', 'Zavřít') + '</button></div></div>' +
    '<ol class="sn-members">' + list.map(m => {
      const i = m.info, p = i.p, k = snBranch(p.id);
      const loc = [];
      if (i.birth && i.birth.place) loc.push(snT('Born: ', 'Narození: ') + i.birth.place);
      if (i.residences.length) loc.push(snT('Residence: ', 'Bydliště: ') + i.residences.join(', '));
      if (!loc.length) {
        const other = [...i.places.keys()];
        if (other.length) loc.push(snT('Recorded place: ', 'Zaznamenané místo: ') + other.join(', '));
      }
      const uncertain = m.raw.some(r => r.includes('?'));
      const connBtn = (k === 'other' && typeof EDIT !== 'undefined' && EDIT.on && EDIT.role !== 'viewer') ? ' <button type="button" class="btn small fam-act" data-connect-tree="' + esc(p.id) + '">' + esc(snT('Connect to tree…', 'Zařadit do stromu…')) + '</button>' : '';
      return '<li>' + snDot(k) + '<div class="sn-person"><div><button type="button" class="sn-profile" data-sn-person="' + esc(p.id) + '">' + esc(fullName(p)) + '</button> <span class="sn-life">' + esc(snLife(i)) + '</span>' + connBtn + '</div>' +
        '<div class="sn-meta">' + snRole(m) + ' <span>' + esc(m.raw.join(' / ')) + (uncertain && !m.raw.join('').includes('?') ? ' ???' : '') + '</span> · ' + esc(snBranchName(k)) + '</div>' +
        '<div class="sn-meta">' + esc(loc.length ? loc.join(' · ') : snT('Place not recorded', 'Místo není zaznamenáno')) + '</div></div></li>';
    }).join('') + '</ol></div>';
}
function snRenderList() {
  const box = $('#sn-list'); if (!box) return;
  const q = snFold(SN.q);
  let list = [...SN.groups.values()].map(g => ({ g, members: snFiltered(g) })).filter(x => x.members.length);
  if (q) list = list.filter(({ g }) => {
    const text = [g.label, ...g.forms.keys(), ...g.stats.places].join(' ');
    return snFold(text).includes(q);
  });
  const cmp = (a, b) => a.g.label.localeCompare(b.g.label, snCz() ? 'cs' : 'en', { sensitivity: 'base' });
  list.sort((a, b) => {
    if (SN.sort === 'az') return cmp(a, b);
    if (SN.sort === 'old') return (a.g.stats.min == null ? Infinity : a.g.stats.min) - (b.g.stats.min == null ? Infinity : b.g.stats.min) || cmp(a, b);
    return b.members.length - a.members.length || cmp(a, b);
  });
  $('#sn-count').textContent = snT('Showing ', 'Zobrazeno: ') + list.length + snT(' of ', ' z ') + SN.groups.size + snT(' surnames', ' příjmení');
  if (!list.length) {
    box.innerHTML = '<p class="sn-empty">' + snT('No surnames match this search and filter.', 'Tomuto hledání a filtru neodpovídá žádné příjmení.') + '</p>';
    return;
  }
  box.innerHTML = '<div class="sn-row sn-head" aria-hidden="true"><span>' + snT('Surname', 'Příjmení') + '</span><span>' + snT('People', 'Osoby') + '</span><span>' + snT('Date span', 'Časové rozpětí') + '</span><span>' + snT('Generations', 'Generace') + '</span><span>' + snT('Main places', 'Hlavní místa') + '</span></div>' +
    list.map(({ g, members }) => {
      const open = SN.open === g.key;
      const married = members.filter(m => m.roles.has('married')).length;
      return '<div class="sn-item' + (open ? ' open' : '') + '"><button type="button" class="sn-row" data-sn-key="' + esc(g.key) + '" aria-expanded="' + open + '"' + (open ? ' aria-controls="sn-detail"' : '') + '>' +
        '<span class="sn-name"><span class="sn-caret">' + (open ? '▾' : '▸') + '</span><span>' + esc(g.label) + (married ? '<small>' + snT('Including by marriage: ', 'Z toho po sňatku: ') + married + '</small>' : '') + '</span></span>' +
        '<span data-label="' + snT('People', 'Osoby') + '"><b>' + members.length + '</b></span>' +
        '<span data-label="' + snT('Dates', 'Data') + '">' + esc(snSpan(g.stats)) + '</span>' +
        '<span data-label="' + snT('Generations', 'Generace') + '">' + esc(snGen(g.stats.generations)) + '</span>' +
        '<span data-label="' + snT('Places', 'Místa') + '">' + esc(snPlaces(g.stats)) + '</span></button>' +
        (open ? snDetail(g, members) : '') + '</div>';
    }).join('');
}
function snRender() {
  const root = $('#surnames'); if (!root) return;
  const nav = $('#tabs [data-tab="surnames"]');
  if (nav) nav.textContent = snT('Surnames', 'Příjmení');
  const d = snBuild();
  if (SN.open && !SN.groups.has(SN.open)) SN.open = null;
  const source = sfNone() ? snT('No information source selected', 'Není vybrán žádný zdroj informací') :
    sfAll() ? snT('Family info and Researched info', 'Rodinné informace a informace z výzkumu') :
    SF.family ? snT('Family info only', 'Pouze rodinné informace') : snT('Researched info only', 'Pouze informace z výzkumu');
  const stat = (n, label) => '<div class="sn-stat"><b>' + esc(n) + '</b><span>' + esc(label) + '</span></div>';
  const unknown = d.people.filter(p => !snVariants(p.surname).length && !snVariants(p.maidenName).length).length;
  root.innerHTML = '<div class="sn-title"><h2>' + snT('Surnames & branches', 'Příjmení a rodové větve') + '</h2><p>' +
    snT('Explore the family names, places and generations in the tree.', 'Prozkoumejte rodinná příjmení, místa a generace v rodokmenu.') + ' <span>' + esc(source) + '.</span></p></div>' +
    '<div class="sn-summary">' + stat(d.people.length, snT('People', 'Osoby')) + stat(d.families.length, snT('Families', 'Rodiny')) +
    stat(d.groups.size, snT('Distinct surnames', 'Různá příjmení')) + stat(d.all.min == null ? '—' : snSpan(d.all), snT('Recorded date span', 'Rozpětí zaznamenaných dat')) +
    '<div class="sn-region"><b>' + snT('Main countries & regions', 'Hlavní země a oblasti') + '</b><div>' +
    esc(d.countries.length ? d.countries.map(x => x[0] + ' (' + x[1] + ')').join(' · ') : snT('Not recorded', 'Nezaznamenáno')) + '</div>' +
    (d.regions.length ? '<small>' + esc(d.regions.map(x => x[0]).join(', ')) + '</small>' : '') + '</div></div>' +
    '<h3 class="sn-section">' + snT('Family branches', 'Rodové větve') + '</h3><div class="sn-branches">' +
    [...d.branchStats.entries()].filter(([k, s]) => s.count || k !== 'other').map(([k, s]) =>
      '<article class="sn-branch" style="--sn-color:' + esc((TREES[k] || TREES.other).color) + '"><button type="button" class="sn-branch-main" data-sn-jump="' + esc(k) + '">' +
      '<span class="sn-branch-title">' + snDot(k) + esc(snBranchName(k)) + '</span><span class="sn-branch-count">' + esc(snCount(s.count)) + '</span>' +
      '<span>' + esc(snSpan(s)) + ' · ' + esc(snGen(s.generations)) + '</span><span class="sn-muted">' + esc(snPlaces(s)) + '</span>' +
      '<span class="sn-go">' + snT('Open branch on tree →', 'Otevřít větev v rodokmenu →') + '</span></button>' +
      '<button type="button" class="sn-branch-filter' + (SN.branch === k ? ' on' : '') + '" data-sn-filter="' + esc(k) + '" aria-pressed="' + (SN.branch === k) + '">' +
      (SN.branch === k ? snT('Show all branches’ surnames', 'Zobrazit příjmení všech větví') : snT('Filter surnames in this branch', 'Filtrovat příjmení této větve')) + '</button></article>').join('') +
    '</div><p class="sn-note">' + snT('People who connect two branches are counted in each branch where they appear.', 'Osoby propojující dvě větve jsou započítány v každé větvi, kde se objevují.') + '</p>' +
    '<h3 class="sn-section" id="sn-list-title">' + snT('All surnames', 'Všechna příjmení') + '</h3>' +
    '<p class="sn-note">' + snT('Czech masculine and feminine forms are grouped together. Married women appear under both their recorded birth surname and married surname; each person is counted once within a surname.', 'České mužské a ženské tvary jsou sloučeny. Vdané ženy jsou uvedeny pod zaznamenaným rodným příjmením i příjmením po sňatku; v rámci jednoho příjmení je každá osoba započítána pouze jednou.') +
    (unknown ? ' ' + snT('People without a recorded surname: ', 'Osoby bez zaznamenaného příjmení: ') + unknown + '.' : '') + '</p>' +
    '<div class="sn-tools"><input id="sn-search" type="search" value="' + esc(SN.q) + '" placeholder="' + snT('Search surnames or places…', 'Hledat příjmení nebo místa…') + '" aria-label="' + snT('Search surnames or places', 'Hledat příjmení nebo místa') + '">' +
    '<label>' + snT('Sort', 'Řazení') + ' <select id="sn-sort">' +
    [['count', snT('Most people', 'Nejvíce osob')], ['old', snT('Oldest first', 'Od nejstarších')], ['az', snT('A–Z', 'A–Z')]].map(([v, l]) => '<option value="' + v + '"' + (SN.sort === v ? ' selected' : '') + '>' + l + '</option>').join('') +
    '</select></label><label>' + snT('Branch', 'Větev') + ' <select id="sn-branch"><option value="">' + snT('All branches', 'Všechny větve') + '</option>' +
    [...d.branches.keys()].map(k => '<option value="' + esc(k) + '"' + (SN.branch === k ? ' selected' : '') + '>' + esc(snBranchName(k)) + '</option>').join('') + '</select></label></div>' +
    '<div id="sn-count" class="sn-note" aria-live="polite"></div><div id="sn-list"></div>';
  snRenderList();
}

function snApplyHighlight() {
  const h = SN.hl;
  $('#treebox').classList.toggle('sn-highlighting', !!h);
  cardsAll.forEach(c => { if (c.el) c.el.classList.toggle('sn-hl', !!(h && h.ids.has(c.pid))); });
}
function snBanner() {
  let b = $('#sn-banner');
  if (!SN.hl) { if (b) b.remove(); return; }
  if (!b) {
    b = document.createElement('div'); b.id = 'sn-banner'; b.className = 'pr-manual'; b.setAttribute('role', 'status');
    $('#treebox').appendChild(b);
  }
  const h = SN.hl, p = P.get(h.order[SN.index]);
  b.innerHTML = '<div class="sn-banner-text"><b>' + snT('Highlighted surname: ', 'Zvýrazněné příjmení: ') + esc(h.label) + '</b><span>' +
    esc(snCount(h.ids.size)) + (p ? ' · ' + esc(fullName(p)) + ' (' + (SN.index + 1) + '/' + h.order.length + ')' : '') + '</span></div>' +
    '<div class="sn-actions"><button type="button" class="btn small" data-sn-step="-1" aria-label="' + snT('Previous person', 'Předchozí osoba') + '">←</button>' +
    '<button type="button" class="btn small" data-sn-step="1" aria-label="' + snT('Next person', 'Další osoba') + '">→</button>' +
    '<button type="button" class="btn small" data-sn-all>' + snT('Whole surname', 'Celé příjmení') + '</button>' +
    '<button type="button" class="btn small" data-sn-back>' + snT('Back to surnames', 'Zpět na příjmení') + '</button>' +
    '<button type="button" class="btn small primary" data-sn-clear>' + snT('Clear highlight', 'Zrušit zvýraznění') + '</button></div>';
}
function snClear() {
  SN.hl = null; snApplyHighlight(); snBanner();
}
function snFit(cards, ms) {
  if (!cards.length) return;
  const r = treeBox.getBoundingClientRect(), b = bboxOf(cards);
  const banner = $('#sn-banner'), jump = $('#jump');
  const top = Math.min(r.height * .3, (jump ? jump.offsetTop + jump.offsetHeight : 0) + 16);
  const bottom = Math.min(r.height * .45, (banner ? banner.offsetHeight : 0) + 28);
  const right = window.innerWidth > 700 ? 60 : 12, left = 16;
  const w = Math.max(80, r.width - left - right), h = Math.max(80, r.height - top - bottom);
  const k = Math.max(.04, Math.min(w / b.w, h / b.h, 1));
  tpz.animateTo(left + w / 2 - (b.x + b.w / 2) * k, top + h / 2 - (b.y + b.h / 2) * k, k, ms == null ? 450 : ms);
}
function snFocusIndex(ms) {
  if (!SN.hl) return;
  const pid = SN.hl.order[SN.index], c = primaryInst(pid);
  if (!c) return;
  snBanner();
  const near = personUnitCards(pid).filter(x => Math.abs(x.x - c.x) < 650 && Math.abs(x.y - c.y) < 500);
  const r = treeBox.getBoundingClientRect();
  if (r.width <= 700) snFit([c], ms);
  else snFit(near.length ? near : [c], ms);
}
function snShowTree(key) {
  const g = SN.groups.get(key); if (!g) return;
  const list = snFiltered(g).filter(m => primaryInst(m.info.p.id));
  if (!list.length) return;
  const order = list.map(m => m.info.p.id), ids = new Set(order);
  clearHighlight();
  SN.hl = { key, label: g.label, ids, order };
  // Anchor on the member with the most nearby people of the same surname.
  let best = -1;
  order.forEach((pid, ix) => {
    const c = primaryInst(pid);
    const score = order.reduce((n, other) => {
      const o = primaryInst(other);
      return n + (o && o.tree === c.tree && Math.abs(o.x - c.x) < 1000 && Math.abs(o.y - c.y) < 800 ? 1 : 0);
    }, 0) + (list[ix].members ? 0 : (list[ix].roles.has('married') ? 0 : .5));
    if (score > best) { best = score; SN.index = ix; }
  });
  switchTab('tree');
  snApplyHighlight(); snBanner();
  requestAnimationFrame(() => {
    if (!SN.hl || SN.hl.key !== key) return;
    const cards = order.map(primaryInst).filter(Boolean), r = treeBox.getBoundingClientRect();
    const scale = cs => { const b = bboxOf(cs); return Math.min((r.width - 80) / b.w, (r.height - 240) / b.h, 1); };
    const anchor = primaryInst(order[SN.index]);
    const branch = cards.filter(c => c.tree === anchor.tree);
    const minimum = r.width <= 700 ? .3 : .2;
    if (scale(cards) >= minimum) snFit(cards);
    else if (branch.length && scale(branch) >= minimum) snFit(branch);
    else {
      const near = branch.slice().sort((a, b) => Math.hypot(a.x - anchor.x, a.y - anchor.y) - Math.hypot(b.x - anchor.x, b.y - anchor.y));
      let chosen = [anchor];
      for (let n = 2; n <= near.length; n++) {
        const next = near.slice(0, n);
        if (scale(next) < minimum) break;
        chosen = next;
      }
      snFit(chosen);
    }
  });
}
(function snInit() {
  const root = $('#surnames'); if (!root) return;
  const origSwitch = switchTab;
  switchTab = function (name, keepProfile) {
    origSwitch(name, keepProfile);
    if (name === 'surnames') { snRender(); $('#tab-surnames').scrollTop = 0; }
  };
  const origSet = sfSet;
  sfSet = function () {
    const result = origSet.apply(this, arguments);
    snClear();
    if ($('#tab-surnames').classList.contains('active')) snRender();
    return result;
  };
  const origDraw = drawTree;
  drawTree = function () {
    const result = origDraw.apply(this, arguments);
    if (SN.hl) snApplyHighlight();
    return result;
  };
  const origHighlight = highlightPath;
  highlightPath = function () {
    const result = origHighlight.apply(this, arguments);
    if (SN.hl) snClear();
    return result;
  };
  const origJump = jumpToBranch;
  jumpToBranch = function () { if (SN.hl) snClear(); return origJump.apply(this, arguments); };
  window.addEventListener('ft-lang', () => {
    const nav = $('#tabs [data-tab="surnames"]');
    if (nav) nav.textContent = snT('Surnames', 'Příjmení');
    if ($('#tab-surnames').classList.contains('active')) snRender();
    snBanner();
  });
  root.addEventListener('input', e => { if (e.target.id === 'sn-search') { SN.q = e.target.value; snRenderList(); } });
  root.addEventListener('change', e => {
    if (e.target.id === 'sn-sort') { SN.sort = e.target.value; snRenderList(); }
    if (e.target.id === 'sn-branch') { SN.branch = e.target.value; snRender(); }
  });
  root.addEventListener('click', e => {
    const person = e.target.closest('[data-sn-person]');
    if (person) { openProfile(person.dataset.snPerson, { noFocus: true }); return; }
    const row = e.target.closest('[data-sn-key]');
    if (row) {
      const key = row.dataset.snKey;
      SN.open = SN.open === key ? null : key;
      snRenderList();
      const again = $$('[data-sn-key]', root).find(x => x.dataset.snKey === key);
      if (again) { again.focus({ preventScroll: true }); if (SN.open) again.scrollIntoView({ block: 'nearest' }); }
      return;
    }
    if (e.target.closest('[data-sn-close]')) { SN.open = null; snRenderList(); return; }
    const tree = e.target.closest('[data-sn-tree]');
    if (tree) { snShowTree(tree.dataset.snTree); return; }
    const jump = e.target.closest('[data-sn-jump]');
    if (jump) {
      const k = jump.dataset.snJump;
      switchTab('tree');
      jumpToBranch(k);
      return;
    }
    const filter = e.target.closest('[data-sn-filter]');
    if (filter) {
      SN.branch = SN.branch === filter.dataset.snFilter ? '' : filter.dataset.snFilter;
      SN.open = null;
      snRender();
      if (SN.branch) $('#sn-list-title').scrollIntoView({ block: 'start' });
    }
  });
  $('#treebox').addEventListener('click', e => {
    if (!e.target.closest('#sn-banner') || !SN.hl) return;
    const step = e.target.closest('[data-sn-step]');
    if (step) {
      const n = SN.hl.order.length;
      SN.index = (SN.index + Number(step.dataset.snStep) + n) % n;
      snFocusIndex();
    } else if (e.target.closest('[data-sn-all]')) {
      snFit(SN.hl.order.map(primaryInst).filter(Boolean));
    } else if (e.target.closest('[data-sn-back]')) {
      SN.open = SN.hl.key;
      switchTab('surnames');
      const detail = $('#sn-detail'); if (detail) detail.scrollIntoView({ block: 'start' });
    } else if (e.target.closest('[data-sn-clear]')) snClear();
  });
  // Touching the banner must not pan the tree underneath it.
  ['pointerdown','dblclick','wheel'].forEach(type => $('#treebox').addEventListener(type, e => {
    if (e.target.closest('#sn-banner')) e.stopPropagation();
  }, { capture: true }));
})();
