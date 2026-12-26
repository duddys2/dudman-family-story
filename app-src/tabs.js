/* ================= How are we related ================= */
function personOptions(sel) {
  const sorted = D.people.filter(p => sfMatches(p.id)).slice().sort((a, b) => fullName(a).localeCompare(fullName(b)));
  return sorted.map(p => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${esc(displayName(p))}${lifeYears(p) ? ' \u00b7 ' + esc(lifeYears(p)) : ''}</option>`).join('');
}
function buildRelate() {
  const keith = KEITH_ID;
  if (!sfAll() && !sfNone()) {
    const available = D.people.filter(p => sfMatches(p.id));
    if (!available.length) { $('#relate').innerHTML = '<h2>How are we related?</h2><p>No people match this selection.</p>'; return; }
  }
  const ex = [['Keith', 'Neil'], ['Keith', 'David'], ['Keith', 'Tomas'], ['Keith', 'Terry'], ['Keith', 'Mabel'], ['Jonas', 'Frank Harold'], ['Keith', 'Philip John'], ['Clive', 'Emma']];
  const find = n => D.people.find(p => (p.given + (p.middle ? ' ' + p.middle : '')).startsWith(n) && (p.given !== 'Robert' || true));
  $('#relate').innerHTML = `<h2>How are we related?</h2><p class="lede">Pick any two people. The app works the relationship out from the parent and partner links in the records. It never guesses beyond them.</p>
  <div class="relbox"><select id="relA" aria-label="First person">${personOptions(sfAll() || sfNone() || sfMatches(keith) ? keith : D.people.find(p => sfMatches(p.id)).id)}</select><button class="btn" id="relSwap" title="Swap">&#8646;</button><select id="relB" aria-label="Second person">${personOptions(sfAll() || sfNone() || sfMatches('P001') ? findP('David', 'Dudman').id : D.people.find(p => sfMatches(p.id)).id)}</select></div>
  <div class="ex" id="relEx">Try: ${ex.map(([a, b], i) => `<button data-i="${i}">${esc(a)} &amp; ${esc(b)}</button>`).join('')}</div>
  <div class="relout panel" id="relOut"></div>`;
  const A = $('#relA'), B = $('#relB');
  function go() {
    if (!P.get(A.value) || !P.get(B.value)) { $('#relOut').innerHTML = '<p>Choose two people shown by the current information filter.</p>'; return; }
    const r = relate(A.value, B.value), a = P.get(A.value), b = P.get(B.value);
    const parts = r.text.split(': ');
    let h = `<div class="answer">${esc(parts[0])}</div>`;
    if (parts[1]) h += `<div>${esc(parts.slice(1).join(': '))}</div>`;
    if (r.reverse) h += `<div>${esc(r.reverse)}</div>`;
    if (r.common) h += `<div class="asw" style="margin-top:4px">${esc(r.common)}</div>`;
    if (r.path && r.path.length > 1) {
      h += '<h4 style="font:700 12px var(--sans);text-transform:uppercase;letter-spacing:.08em;color:#7b6a58;margin:14px 0 4px">The chain through the records</h4><div class="chain">';
      r.path.forEach((st, i) => { if (i) h += `<span class="arr">&rarr; ${esc(pathLabel(st))}</span>`; h += `<button class="node plink" data-pid="${st.id}" style="border-bottom:0">${esc(displayShort(P.get(st.id)))}</button>`; });
      h += '</div>';
      h += `<div class="actions"><button class="btn primary" id="relShow">Show this chain on the tree</button><button class="btn" id="relClear">Clear highlight</button></div>`;
    }
    const conf = [a, b].filter(p => !['confirmed', 'keith'].includes(levelOf(p)));
    h += `<div class="asw" style="margin-top:10px">Confidence: ${esc(displayShort(a))} \u2013 ${esc(LEVELS[levelOf(a)][0])}; ${esc(displayShort(b))} \u2013 ${esc(LEVELS[levelOf(b)][0])}. Links further along the chain may be only \u201cprobable\u201d where they come from Dad\u2019s scans.</div>`;
    $('#relOut').innerHTML = h;
    const sh = $('#relShow');
    if (sh) sh.onclick = () => { const ids = r.path.map(s => s.id); switchTab('tree', true); setTimeout(() => { highlightPath(ids); closeProfile(); const cs = cardsAll.filter(c => ids.includes(c.pid)); const bx = bboxOf(cs); tpz.fitBox(bx, 60, 600, 1); }, 60); };
    const cl = $('#relClear'); if (cl) cl.onclick = clearHighlight;
  }
  A.onchange = B.onchange = go;
  $('#relSwap').onclick = () => { const t = A.value; A.value = B.value; B.value = t; go(); };
  $('#relEx').onclick = e => { const b = e.target.closest('button'); if (!b) return; const [x, y] = ex[+b.dataset.i]; const pa = pick(x), pb = pick(y);
    if (!pa || !pb || (!sfAll() && !sfNone() && (!sfMatches(pa.id) || !sfMatches(pb.id)))) { $('#relOut').innerHTML = '<p>One of these people is hidden by the current information filter. <button class="btn" data-sf-showall="">Show all</button></p>'; return; }
    A.value = pa.id; B.value = pb.id; go(); };
  function pick(n) {
    // Look up only the requested person, and never read .id of a missing person (Tomáš is stored with the Czech spelling).
    const look = {
      'Keith': () => P.get(KEITH_ID), 'Neil': () => findP('Neil'), 'David': () => findP('David', 'Dudman'),
      'Tomas': () => findP('Tomáš', 'Richter') || findP('Tomas') || D.people.find(p => /^Tom[aá]š?$/.test(p.given || '') && p.surname === 'Richter'),
      'Terry': () => findP('Terry'), 'Mabel': () => findP('Mabel'), 'Jonas': () => findP('Jonas'),
      'Frank Harold': () => findP('Frank', 'Dudman', 'Harold'), 'Philip John': () => findP('Philip', 'Franklin', 'John'),
      'Clive': () => findP('Clive'), 'Emma': () => findP('Emma')
    };
    return look[n] ? look[n]() : undefined;
  }
  go();
  window.setRelatePair = (a, b) => { A.value = a; if (b) B.value = b; go(); };
}

/* ================= Timeline ================= */
const WORLD = [
  { y: 1876, m: 3, d: 7, t: 'Alexander Graham Bell patents the telephone' },
  { y: 1877, m: 1, d: 1, t: 'Queen Victoria proclaimed Empress of India' },
  { from: 1899, to: 1902, t: 'Second Boer War', band: true },
  { y: 1901, m: 1, d: 22, t: 'Death of Queen Victoria' },
  { y: 1903, m: 12, d: 17, t: 'The Wright brothers make the first powered flight' },
  { y: 1912, m: 4, d: 15, t: 'The Titanic sinks' },
  { from: 1914, to: 1918, t: 'First World War', band: true, major: true },
  { from: 1918, to: 1920, t: 'Influenza pandemic ("Spanish flu")', band: true, minor: true },
  { y: 1926, m: 5, d: 3, t: 'General Strike in Britain' },
  { y: 1936, m: 12, d: 11, t: 'Edward VIII abdicates' },
  { from: 1939, to: 1945, t: 'Second World War', band: true, major: true },
  { y: 1948, m: 7, d: 5, t: 'The NHS is launched' },
  { y: 1952, m: 2, d: 6, t: 'Queen Elizabeth II becomes Queen' },
  { y: 1953, m: 6, d: 2, t: 'Coronation of Queen Elizabeth II' },
  { y: 1966, m: 7, d: 30, t: 'England win the World Cup at Wembley' },
  { y: 1969, m: 7, d: 20, t: 'Apollo 11 Moon landing' },
  { y: 1973, m: 1, d: 1, t: 'The UK joins the European Economic Community' },
  { y: 1989, m: 11, d: 9, t: 'The Berlin Wall falls' },
  { y: 1989, m: 11, d: 17, t: 'Velvet Revolution begins in Czechoslovakia' },
  { y: 1993, m: 1, d: 1, t: 'The Czech Republic becomes an independent country' },
  { y: 1994, m: 5, d: 6, t: 'The Channel Tunnel opens' },
  { y: 2004, m: 5, d: 1, t: 'The Czech Republic joins the European Union' },
  { y: 2012, m: 7, d: 27, t: 'London Olympic Games open' },
  { y: 2020, m: 3, d: 11, t: 'WHO declares COVID-19 a pandemic' }
];
function familyEvents() {
  const ev = [];
  D.people.forEach(p => {
    const b = dateOf(p, 'birth'), d = dateOf(p, 'death');
    if (b && b.y) ev.push({ y: b.y, m: b.m || 0, dd: b.d || 0, text: `${displayShort(p)} born`, pid: p.id, kind: 'birth', approx: b.approx });
    if (d && d.y) ev.push({ y: d.y, m: d.m || 0, dd: d.d || 0, text: `${displayShort(p)} died`, pid: p.id, kind: 'death', approx: d.approx });
  });
  D.families.forEach(f => {
    const m = parseDate(f.marriage && f.marriage.date);
    if (m && m.y && f.partners.length === 2) ev.push({ y: m.y, m: m.m || 0, dd: m.d || 0, text: `${displayShort(P.get(f.partners[0]))} & ${displayShort(P.get(f.partners[1]))} married`, pid: f.partners[0], fid: f.id, kind: 'marriage', approx: m.approx });
  });
  return ev;
}
const FAMILY_EVENTS = familyEvents();
function sfRefreshEvents() {
  let ev = familyEvents();
  if (sfResearchOnly()) ev = ev.filter(e => e.kind === 'marriage'
    ? sfEventResearched(e.fid, 'marriage') && FM.get(e.fid).partners.some(sfMatches)
    : sfMatches(e.pid) && sfEventResearched(e.pid, e.kind));
  FAMILY_EVENTS.splice(0, FAMILY_EVENTS.length, ...ev);
}
function buildTimeline() {
  const el = $('#timeline');
  el.innerHTML = `<h2>The family against the world</h2><p class="lede">Lifespans of everyone with a recorded birth year. The <span style="color:#3b5a85;font-weight:700">blue</span> items are <b>general history</b>, added for context. They are not from the family records.</p>
  <div class="tlfilters" id="tlf">${Object.entries(TREES).filter(([k]) => k !== 'other').map(([k, t]) => `<button class="chip tog on" data-b="${k}"><i style="background:${t.color}"></i>${esc(t.label.split(' (')[0])}</button>`).join('')}<button class="chip tog on" data-w="1"><i style="background:#8aa7cf"></i>General history</button></div>
  <div class="tlwrap" id="tlchart"></div>
  <div class="yl" id="yearlist"></div>`;
  const branchOf = pid => { const i = (instances[pid] || []).find(c => c.role === 'primary') || (instances[pid] || [])[0]; return i ? i.tree : 'other'; };
  const state = window.sfTimelineState || (window.sfTimelineState = { branches: new Set(Object.keys(TREES)), world: true });
  $$('#tlf button').forEach(b => {
    const on = b.dataset.w ? state.world : state.branches.has(b.dataset.b);
    b.classList.toggle('on', on);
  });
  const x0 = 1830, x1 = 2030, PX = 7.2, ROW = 22, LEFT = 14, TOP = 112;
  function chart() {
    const ppl = D.people.filter(p => {
      if (!yearOf(p, 'birth') || !state.branches.has(branchOf(p.id))) return false;
      if (sfAll() || sfNone()) return true;
      return sfMatches(p.id) && (!sfResearchOnly() || sfEventResearched(p.id, 'birth'));
    }).sort((a, b) => yearOf(a, 'birth') - yearOf(b, 'birth') || fullName(a).localeCompare(fullName(b)));
    const W = LEFT + (x1 - x0) * PX + 360, H = TOP + ppl.length * ROW + 20;
    const X = y => LEFT + (y - x0) * PX;
    let s = `<svg xmlns="${SVGNS}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Lifespans of family members against world events">`;
    // decade grid
    for (let y = 1830; y <= 2030; y += 10) s += `<line x1="${X(y)}" x2="${X(y)}" y1="${TOP - 8}" y2="${H}" stroke="${y % 50 === 0 ? '#d3bd96' : '#eadcc2'}"/><text x="${X(y)}" y="${TOP - 14}" font-size="11" fill="#7b6a58" text-anchor="middle">${y}</text>`;
    if (state.world) {
      WORLD.filter(w => w.band).forEach(w => { if (w.minor) return; s += `<rect x="${X(w.from)}" y="${TOP - 8}" width="${(w.to + 1 - w.from) * PX}" height="${H - TOP + 8}" fill="#8aa7cf" opacity=".18"><title>${esc(w.t)} ${w.from}\u2013${w.to} (general history)</title></rect>`; });
      const ends = [];
      WORLD.forEach(w => {
        const yr = w.band ? w.from : w.y;
        const xx = X(yr + (w.m ? (w.m - 1) / 12 : 0));
        const label = (w.band ? w.from + '\u2013' + w.to + ' ' : yr + ' ') + w.t;
        const wpx = label.length * 5.4 + 10;
        let ln = 0; while ((ends[ln] || -1e9) > xx) ln++;
        ends[ln] = xx + 3 + wpx;
        if (!w.band) s += `<line x1="${xx}" x2="${xx}" y1="${TOP - 8}" y2="${H}" stroke="#6b8cbf" stroke-dasharray="3 4" opacity=".7"/>`;
        s += `<g><text x="${xx + 3}" y="${12 + ln * 11}" font-size="10" fill="#3b5a85">${esc(label)}</text><title>${esc(w.t)} (general history)</title></g>`;
      });
    }
    ppl.forEach((p, i) => {
      const b = yearOf(p, 'birth'), dthy = (!sfResearchOnly() || sfEventResearched(p.id, 'death')) ? yearOf(p, 'death') : null, y = TOP + i * ROW, col = TREES[branchOf(p.id)].color;
      const nm = esc(displayShort(p));
      if (dthy) {
        s += `<g class="tlp" data-pid="${p.id}" style="cursor:pointer"><rect x="${X(b)}" y="${y}" width="${Math.max(4, (dthy - b) * PX)}" height="14" rx="7" fill="${col}" opacity=".85"/><text x="${X(dthy) + 6}" y="${y + 11}" font-size="12" fill="#3a2a1f">${nm} <tspan fill="#7b6a58">${b}\u2013${dthy}</tspan></text><title>${esc(fullName(p))} ${b}\u2013${dthy}</title></g>`;
      } else if (b >= 1940) {
        s += `<g class="tlp" data-pid="${p.id}" style="cursor:pointer"><rect x="${X(b)}" y="${y}" width="${Math.max(4, (2026 - b) * PX)}" height="14" rx="7" fill="${col}" opacity=".45"/><text x="${X(2026) + 6}" y="${y + 11}" font-size="12" fill="#3a2a1f">${nm} <tspan fill="#7b6a58">b. ${b}</tspan></text><title>${esc(fullName(p))} born ${b}; no death date recorded</title></g>`;
      } else {
        s += `<g class="tlp" data-pid="${p.id}" style="cursor:pointer"><circle cx="${X(b) + 7}" cy="${y + 7}" r="6" fill="none" stroke="${col}" stroke-width="2.2" stroke-dasharray="3 2"/><text x="${X(b) + 18}" y="${y + 11}" font-size="12" fill="#3a2a1f">${nm} <tspan fill="#7b6a58">b. ${b}${yearOf(p, 'birth') && dateOf(p, 'birth').approx ? '?' : ''}, death not recorded</tspan></text></g>`;
      }
    });
    s += '</svg>';
    $('#tlchart').innerHTML = s;
  }
  function list() {
    const fam = FAMILY_EVENTS.filter(e => state.branches.has(branchOf(e.pid)));
    let all = fam.map(e => ({ ...e, world: false }));
    if (state.world) WORLD.forEach(w => { all.push({ y: w.band ? w.from : w.y, m: w.m || 0, dd: w.d || 0, text: w.band ? `${w.t} begins (${w.from}\u2013${w.to})` : w.t, world: true }); });
    all.sort((a, b) => a.y - b.y || a.m - b.m || a.dd - b.dd);
    let h = '<h2 style="font-size:22px">Year by year</h2><p class="lede">Births, marriages and deaths from the records, with general history in blue for context.</p>', dec = null;
    all.forEach(e => {
      const d = Math.floor(e.y / 10) * 10;
      if (d !== dec) { dec = d; h += `<div class="dec">${d}s</div>`; }
      const when = e.world ? `${e.dd ? e.dd + ' ' : ''}${e.m ? MONTHS[e.m - 1] + ' ' : ''}${e.y}` : `${e.dd ? e.dd + ' ' : ''}${e.m ? MONTHS[e.m - 1] + ' ' : ''}${e.y}${e.approx ? '?' : ''}`;
      h += e.world ? `<div class="ev world"><span class="y">${when}</span><span><span class="w">General history</span>${esc(e.text)}</span></div>`
        : `<div class="ev"><span class="y">${when}</span><span>${e.kind === 'marriage' ? '' : ''}<button class="plink" data-pid="${e.pid}">${esc(e.text)}</button></span></div>`;
    });
    $('#yearlist').innerHTML = h;
  }
  chart(); list();
  $('#tlf').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    b.classList.toggle('on');
    if (b.dataset.w) state.world = b.classList.contains('on');
    else { b.classList.contains('on') ? state.branches.add(b.dataset.b) : state.branches.delete(b.dataset.b); if (b.dataset.b === 'moriarty') b.classList.contains('on') ? state.branches.add('other') : state.branches.delete('other'); }
    chart(); list();
  };
  $('#tlchart').onclick = e => { const g = e.target.closest('.tlp'); if (g) openProfile(g.dataset.pid, { noFocus: true }); };
}

/* ================= Fun facts ================= */
function longestChain() {
  const memo = {};
  const depth = id => { if (memo[id] != null) return memo[id]; let m = 1, best = [id]; childrenOf(id).forEach(c => { const r = depth(c); if (r.n + 1 > m) { m = r.n + 1; best = [id].concat(r.path); } }); return (memo[id] = { n: m, path: best }); };
  let top = { n: 0 }; D.people.forEach(p => { if (!parentFam[p.id]) { const r = depth(p.id); if (r.n > top.n) top = r; } });
  return top;
}
function fbFactSlug(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 150) || 'item';
}
function fbFactId(f) {
  const title = String(f.title || '');
  const dated = title === 'a Christmas Day wedding' || /^Christmas Day, /.test(title);
  return fbFactSlug(dated ? title + '-' + f.big : title);
}
function buildFacts() {
  const facts = [];
  if (!sfAll() && !sfNone() && (!D.people.length || !D.people.some(p => yearOf(p, 'birth')))) {
    $('#facts').innerHTML = '<h2>Fun facts</h2><p>No facts are available for this selection.</p>';
    return;
  }
  const L = pid => `<button class="plink" data-pid="${pid}">${esc(displayShort(P.get(pid)))}</button>`;
  // twins
  const twinSets = [];
  D.families.forEach(f => { const g = {}; f.children.forEach(c => { const b = dateOf(P.get(c), 'birth'); if (b && b.d && b.m && b.y) { const k = `${b.y}-${b.m}-${b.d}`; (g[k] = g[k] || []).push(c); } }); Object.values(g).forEach(a => { if (a.length > 1) twinSets.push(a); }); });
  // Baker twins: Cecil & Cyril are twins in the family (Hilary Tims), but their recorded births are Q1 1921 and 7.1.1921 ???, so the same-day check above does not pair them.
  const bakerTwins = P.has('P304') && P.has('P305');
  const bi = (en, cz) => `<span class="ft-en-only">${en}</span><span class="ft-cz-only" lang="cs">${cz}</span>`;
  const twinPhoto = `<figure class="hist-photo twin-photo"><button type="button" class="hist-enlarge" data-twin-photo aria-label="Enlarge image"><img loading="lazy" decoding="async" src="${esc(histAsset(TWIN_PHOTO_SRC))}" alt="${TWIN_PHOTO_ALT_EN}"></button><figcaption>${bi(`<span class="hist-desc">${TWIN_PHOTO_CAP_EN}</span>`, `<span class="hist-desc">${TWIN_PHOTO_CAP_CZ}</span>`)}<span class="hist-credit">${bi('Family collection, photo supplied by Keith Dudman.', 'Rodinná sbírka, fotografii poskytl Keith Dudman.')}</span></figcaption></figure>`;
  const richterEn = (P.has('P087') && P.has('P338')) || (P.has('P088') && P.has('P089')) ? `<p>On the Richter side, Keith also told us about two more pairs of twins: ${P.has('P087') && P.has('P338') ? `${L('P087')} and her twin sister ${L('P338')}` : ''}${(P.has('P087') && P.has('P338')) && (P.has('P088') && P.has('P089')) ? ', and ' : ''}${P.has('P088') && P.has('P089') ? `${L('P089')} and ${L('P088')}, the twin daughters of ${L('P086')} and ${L('P087')} (about 14 in 2026, born ~2012 ???)` : ''}. Their exact birth dates are not known, so they are not included in the count above.</p>` : '';
  const richterCz = (P.has('P087') && P.has('P338')) || (P.has('P088') && P.has('P089')) ? `<p>Na straně Richterových nám Keith řekl ještě o dvou dalších párech dvojčat: ${P.has('P087') && P.has('P338') ? `${L('P087')} a její sestra-dvojče ${L('P338')}` : ''}${(P.has('P087') && P.has('P338')) && (P.has('P088') && P.has('P089')) ? ' a ' : ''}${P.has('P088') && P.has('P089') ? `${L('P089')} a ${L('P088')}, dcery-dvojčata rodičů ${L('P086')} a ${L('P087')} (v roce 2026 jim bylo asi 14 let, nar. ~2012 ???)` : ''}. Jejich přesná data narození nejsou známa, proto nejsou započítána do počtu výše.</p>` : '';
  const bakerEn = bakerTwins ? `<p>On Alan Dudman’s side there is one more pair of twins: ${L('P304')} and ${L('P305')}, brothers of his mother ${L('P021')}. Keith’s mum, Hilary Tims, confirmed that Cecil and Cyril were Alan’s uncles — his mother’s brothers. A nationwide FreeBMD search (1890–1930) found only one pair of Cecil and Cyril Baker registered together after 1911 with the same mother: in the March quarter of 1921 in Axbridge, Somerset (vol 5c, page 711, mother’s maiden name Long). That matches Elizabeth Baker’s probable birth, registered in the March quarter of 1912 in Axbridge (5c 778, mother’s maiden name Long). Hilary confirmed that they were Elizabeth’s twin brothers; the Somerset registration is still a strong probable match, not yet proved by a birth certificate. Both are in the tree as uncertain profiles. Cecil’s birth is recorded only as Q1 1921, so they are not included in the count above.</p>` : '';
  const bakerCz = bakerTwins ? `<p>Na straně Alana Dudmana je ještě jeden pár dvojčat: ${L('P304')} a ${L('P305')}, bratři jeho matky ${L('P021')}. Keithova maminka Hilary Tims potvrdila, že Cecil a Cyril byli Alanovi strýcové — bratři jeho matky. Celostátní vyhledávání ve FreeBMD (1890–1930) našlo po roce 1911 jen jeden pár Cecila a Cyrila Bakerových zapsaný společně se stejnou matkou: v 1. čtvrtletí 1921 v Axbridge v Somersetu (sv. 5c, str. 711, rodné příjmení matky Long). To odpovídá pravděpodobnému narození Elizabeth Bakerové, zapsanému v 1. čtvrtletí 1912 v Axbridge (5c 778, rodné příjmení matky Long). Hilary potvrdila, že to byli bratři-dvojčata Elizabeth; somersetský zápis je stále silná pravděpodobná shoda, zatím nedoložená rodným listem. Oba jsou v rodokmenu jako nejisté profily. Cecilovo narození je zapsáno jen jako 1. čtvrtletí 1921, proto nejsou započítáni do počtu výše.</p>` : '';
  facts.push({ big: twinSets.length, title: 'sets of twins', tag: 'Family', html: `<p>${twinSets.map(a => a.map(L).join(' &amp; ') + ' (' + fmtDate(dateOf(P.get(a[0]), 'birth')) + ')').join('; ')}.</p><p class="asw">${bi('Keith and Neil are confirmed by Keith and by FreeBMD (both registered in Q3 1974, Barnet). The Dudman sets come from Dad\u2019s scan 1, and Julie &amp; Josefa Landov\u00e1 (1878, Jemn\u00edky) come from Milan Richter\u2019s Czech records.', 'Keith a Neil jsou potvrzeni Keithem a záznamy FreeBMD (oba zapsáni ve 3. čtvrtletí 1974 v Barnetu). Dudmanovská dvojčata pocházejí z tátova skenu 1 a Julie a Josefa Landovy (1878, Jemníky) z českých záznamů Milana Richtera.')}</p>${bi(richterEn, richterCz)}${bi(bakerEn, bakerCz)}${bakerTwins ? twinPhoto : ''}` });
  // christmas wedding
  D.families.forEach(f => { const m = parseDate(f.marriage && f.marriage.date); if (m && m.d === 25 && m.m === 12) facts.push({ big: m.y, title: 'a Christmas Day wedding', tag: 'Family', html: `<p>${f.partners.map(L).join(' and ')} married on Christmas Day, ${fmtDate(m)}, according to Dad\u2019s scan 1.</p>` }); });
  // death on christmas
  D.people.forEach(p => { const d = dateOf(p, 'death'); if (d && d.d === 25 && d.m === 12) {
    const sp = spousesOf(p.id).find(s => { const dd = dateOf(P.get(s), 'death'); return dd && dd.y === d.y; });
    facts.push({ big: d.y, title: 'Christmas Day, ' + d.y, tag: 'Family', html: `<p>${L(p.id)} died on Christmas Day ${d.y} (${esc(d.raw)})${sp ? `, in the same year as ${L(sp)}, who died on ${esc(fmtDate(dateOf(P.get(sp), 'death')))}` : ''}.</p>` }); } });
  // generations
  const ch = longestChain();
  if (ch.path) facts.push({ big: ch.n, title: 'generations on the longest line', tag: 'Family', html: `<p>From ${L(ch.path[0])} down to ${L(ch.path[ch.path.length - 1])}: ${ch.path.map(L).join(' &rarr; ')}.</p>` });
  // oldest ancestor
  let old = null; D.people.forEach(p => { const y = yearOf(p, 'birth'); if (y && (!old || y < old.y)) old = { y, p }; });
  const kr = P.has(KEITH_ID) ? relate(KEITH_ID, old.p.id) : {};
  const oldNote = (old.p.notesEn || old.p.notes || '').split('\n')[0];
  facts.push({ big: old.y, title: 'oldest recorded birth', tag: 'Family', html: `<p>${L(old.p.id)} has the earliest recorded birth in the tree (born ${esc(fmtDate(dateOf(old.p, 'birth')))}). ${esc(kr.short ? 'Relation to Keith: ' + kr.short + '.' : '')} ${oldNote ? esc(oldNote) : ''}</p>` });
  // longest life
  let ll = null; D.people.forEach(p => { const a = ageAt(dateOf(p, 'birth'), dateOf(p, 'death')); if (a != null && (!ll || a > ll.a)) ll = { a, p }; });
  if (ll) facts.push({ big: ll.a, title: 'longest recorded life', tag: 'Family', html: `<p>${L(ll.p.id)} (${esc(lifeYears(ll.p))}) lived the longest of anyone with both dates written down.</p>` });
  // names
  const cnt = {}; D.people.forEach(p => new Set([p.given, ...(p.middle || '').split(/\s+/)].filter(w => w && w.length > 2 && /^[A-Za-z]+$/.test(w))).forEach(w => { cnt[w] = (cnt[w] || 0) + 1; }));
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5);
  if (top.length) facts.push({ big: top[0][1], title: `people have \u201c${top[0][0]}\u201d in their name`, tag: 'Family', html: `<p>The most-used first and middle names: ${top.map(([w, n]) => `<b>${esc(w)}</b> (${n})`).join(', ')}.</p>` });
  // middle names
  const midPeople = D.people.filter(p => (p.middle || '').split(/\s+/).some(w => w === 'Fraser' || w === 'Spencer'));
  facts.push({ big: 'Fraser & Spencer', small: true, title: 'surnames that became middle names', tag: 'Family', html: `<p>Dad\u2019s scan 1 shows Emily Spencer marrying Frank Leslie Dudman and, by its connecting lines (a probable reading), their son Frank Harold marrying Emily Grace Fraser. Frank Harold\u2019s children carry the middle names <b>Fraser</b> and <b>Spencer</b>: ${midPeople.map(p => L(p.id)).join(', ')}.</p>` });
  // barnet
  let barnet = 0; D.people.forEach(p => (p.publicRecords || []).forEach(r => { if (/Barnet/.test(r.detail) && !/Daughter/.test(r.event)) barnet++; }));
  facts.push({ big: barnet, title: 'public-record entries mention Barnet', tag: 'Family', html: '<p>Hilary\u2019s birth in 1948, Clive\u2019s in 1972, the twins\u2019 in 1974, and the 1976 deaths of Robert Albert and Elizabeth Dudman were all registered in Barnet. The same district is on the 1936 marriage record that FreeBMD suggests.</p>' });
  // lived through both wars
  const both = D.people.filter(p => { const b = yearOf(p, 'birth'), d = yearOf(p, 'death'); return b && d && b <= 1918 && d >= 1945; });
  facts.push({ big: both.length, title: 'lived through both World Wars (recorded dates)', tag: 'Family + history', html: `<p>${both.map(p => L(p.id) + ' (' + lifeYears(p) + ')').join(', ')}. <span class="asw">World War dates are general history, not family records. Nothing is claimed about anyone\u2019s wartime service.</span></p>` });
  // family meets world
  const meets = [];
  WORLD.filter(w => !w.band).forEach(w => { const hits = FAMILY_EVENTS.filter(e => e.y === w.y && e.kind !== 'death').slice(0, 2); if (hits.length) meets.push({ w, hits }); });
  const mh = meets.map(({ w, hits }) => `<li><b>${w.y}</b>: ${esc(w.t)} <span class="asw">(general history)</span> &mdash; ${hits.map(e => `<button class="plink" data-pid="${e.pid}">${esc(e.text)}${e.dd ? ' on ' + e.dd + ' ' + MONTHS[e.m - 1] : e.m ? ' in ' + MONTHS[e.m - 1] : ''}</button>`).join(', ')}</li>`).join('');
  facts.push({ big: meets.length, title: 'years where the family met the wider world', tag: 'Family + history', wide: true, html: `<ul style="margin:6px 0;padding-left:18px">${mh}</ul><p class="asw">The blue years come from general history; the family events come from the records.</p>` });

  /* -------- Bilingual Czech family side interesting facts (EN + CZ) -------- */
  const Lp = (pid, fallback) => P.has(pid) ? L(pid) : esc(fallback);
  const czFacts = [
    {
      big: '320+ yrs', small: true,
      tagEn: 'Czech side · Jemníky', tagCz: 'Česká větev · Jemníky',
      titleEn: 'Three centuries in Jemníky (č.p. 7 and neighbouring houses)',
      titleCz: 'Tři století v Jemníkách (č.p. 7 a sousední chalupy)',
      en: `<p>${Lp('P216','Václav Landa')} and ${Lp('P217','Dorota Kalinová')} married on <b>12 Sep 1706</b> in Vinařice and lived at <b>Jemníky 7</b> — the very same village where Keith, Simona and their sons live today! Across 10 generations, <b>40 relatives</b> in Milan’s tree are linked to Jemníky across eight house numbers (<b>č.p. 6, 7, 8, 9, 15, 33, 35, 45</b>), including ${Lp('P159','Antonín Landa')} (1807–1886), who was born and died at Jemníky 7.</p><p class="asw">Historical note: Empress Maria Theresa introduced permanent Bohemian house numbers (<i>čísla popisná</i>, č.p.) in 1770, which is why we can trace the exact same homestead across centuries.</p>`,
      cz: `<p>${Lp('P216','Václav Landa')} a ${Lp('P217','Dorota Kalinová')} se vzali <b>12. září 1706</b> ve Vinařicích a žili v <b>Jemníkách č.p. 7</b> — ve stejné obci, kde dnes žijí Keith, Simona a jejich synové! Napříč 10 generacemi je v Milanově rodokmenu s Jemníky spojeno celkem <b>40 příbuzných</b> v osmi číslech popisných (<b>č.p. 6, 7, 8, 9, 15, 33, 35, 45</b>), včetně ${Lp('P159','Antonína Landy')} (1807–1886), který se v Jemníkách 7 narodil i zemřel.</p><p class="asw">Historická poznámka: Marie Terezie zavedla v roce 1770 stálá čísla popisná (č.p.), díky nimž můžeme sledovat tentýž statek či chalupu po celá staletí.</p>`
    },
    {
      big: '1879',
      tagEn: 'Czech side · Military & estates', tagCz: 'Česká větev · Armáda a dvory',
      titleEn: 'Imperial-Royal estate bailiff & Baron Mendel’s regiment',
      titleCz: 'Poklasný ve dvoře a četař pluku barona Mendla',
      en: `<p>When ${Lp('P146','Josef Richter')} (born 14 Feb 1855 in Onšovec 1) married ${Lp('P147','Anna Wagenknechtová')} on <b>17 Nov 1879</b> in Pohled č. 1, the parish register recorded him as <b>estate bailiff</b> (<i>poklasný</i>) at the Vestec manor farm and <b>corporal</b> (<i>četař</i>) in the <b>21st Reserve Regiment of Baron Mendel</b>. He later served as Imperial &amp; Royal (<i>c. a k.</i>) farm steward (<i>šafář</i>) in Pomezí (Laubendorf) 160, following his father ${Lp('P150','Jan Richter')} of Chabeřice 11.</p>`,
      cz: `<p>Když se ${Lp('P146','Josef Richter')} (nar. 14. 2. 1855 v Onšovci 1) dne <b>17. listopadu 1879</b> v Pohledu č. 1 ženil s ${Lp('P147','Annou Wagenknechtovou')}, zapsal jej farář jako <b>poklasného ve dvoře ve Vestci</b> a <b>četaře 21. záložního pluku barona Mendla</b>. Později působil jako c. a k. šafář v Pomezí (Laubendorf) č. 160 — stejně jako před ním jeho otec ${Lp('P150','Jan Richter')} v Chabeřicích č. 11.</p>`
    },
    {
      big: '1893 / 1919', small: true,
      tagEn: 'Czech side · Borderland', tagCz: 'Česká větev · Hřebečsko',
      titleEn: 'Bohemian–Moravian borderland (Banín, Lavičné & Pomezí)',
      titleCz: 'Českomoravské pomezí (Hřebečsko — Banín, Lavičné a Pomezí)',
      en: `<p>${Lp('P139','Julius Richter')} (born 1889 in Pomezí 160) and ${Lp('P145','Anna Felklová')} (born 1891 in Banín) married on <b>2 Jun 1919</b> at the parish church in Banín (Bohnau). The Felkl, Stand and Killer ancestors lived in historic German-speaking borderland villages (<i>Hřebečsko / Schönhengstgau</i>), where parish entries were written in German <i>Kurrent</i> script. Tragically, Anna’s parents ${Lp('P152','Johann Felkl')} and ${Lp('P153','Anna Maria Killer')} both died in Banín 13 just <b>23 days apart</b> in June 1893 (4 Jun and 27 Jun), when Anna was not yet two years old.</p>`,
      cz: `<p>${Lp('P139','Julius Richter')} (nar. 1889 v Pomezí 160) a ${Lp('P145','Anna Felklová')} (nar. 1891 v Baníně) měli svatbu <b>2. června 1919</b> ve farním kostele v Baníně (Bohnau). Rodiny Felklových, Standových a Killerových pocházely z historických německojazyčných obcí na Hřebečsku (Schönhengstgau), kde se matriky psaly německým kurentem. Tragédií bylo, že Annini rodiče ${Lp('P152','Johann Felkl')} a ${Lp('P153','Anna Maria Killer')} zemřeli v Baníně 13 v červnu 1893 pouhých <b>23 dní po sobě</b> (4. a 27. června), když Anně ještě nebyly ani dva roky.</p>`
    },
    {
      big: 'Teutsch → Dajč', small: true,
      tagEn: 'Czech side · Surnames', tagCz: 'Česká větev · Příjmení',
      titleEn: 'How a German surname became Czech: Teutsch → Deutsch → Dajč',
      titleCz: 'Jak se příjmení počeštilo: Teutsch → Deutsch → Dajč',
      en: `<p>Milan’s maternal surname shows Czech phonetic spelling in action across four generations in the Kladno coal-mining area: ${Lp('P250','Josef Dajč - Teutsch')} &rarr; ${Lp('P226','Jan Dajč - Teutsch')} (d. 1886, Hnidousy 20) &rarr; ${Lp('P187','František Dajč - Teutsch - Deutsch')} (b. 1838, Hnidousy 20) &rarr; ${Lp('P136','Jan Dajč')} (b. 1869, Motyčín 69) &rarr; ${Lp('P135','František Dajč')} (b. 1900, Motyčín 89; later Jemníky 45) &rarr; ${Lp('P133','Drahoslava Richterová née Dajčová')}. German <i>Teutsch / Deutsch</i> (“German”) was simply written the way it sounded in Czech: <b>Dajč</b>.</p>`,
      cz: `<p>Příjmení po Milanově matce krásně ukazuje, jak se německá jména na Kladensku foneticky počešťovala napříč generacemi: ${Lp('P250','Josef Dajč - Teutsch')} &rarr; ${Lp('P226','Jan Dajč - Teutsch')} (zemř. 1886, Hnidousy 20) &rarr; ${Lp('P187','František Dajč - Teutsch - Deutsch')} (nar. 1838, Hnidousy 20) &rarr; ${Lp('P136','Jan Dajč')} (nar. 1869, Motyčín 69) &rarr; ${Lp('P135','František Dajč')} (nar. 1900, Motyčín 89, později Jemníky 45) &rarr; ${Lp('P133','Drahoslava Richterová roz. Dajčová')}. Německé <i>Teutsch / Deutsch</i> se jednoduše začalo psát tak, jak se vyslovovalo: <b>Dajč</b>.</p>`
    },
    {
      big: '7 trades', small: true,
      tagEn: 'Czech side · Everyday life', tagCz: 'Česká větev · Řemesla',
      titleEn: 'Butchers, stewards, miners & master shoemakers',
      titleCz: 'Řezníci, šafáři, havíři a ševcovští mistři',
      en: `<p>Milan’s records preserve vivid glimpses of everyday working life in Bohemia: estate farm stewards (<i>šafáři</i>) in Chabeřice, Pomezí and Slatina (${Lp('P150','Jan Richter')}, ${Lp('P146','Josef Richter')}, ${Lp('P139','Julius Richter')}); master shoemaker (<i>ševcovský mistr</i>) ${Lp('P154','Johann Felkl')} in Banín 13; landowner (<i>statkář</i>) ${Lp('P148','Johann Wagenknecht')} in Debř 1; miner (<i>havíř</i>) ${Lp('P195','Jan Lajbl')} in Neprobylice 15; and Milan’s father ${Lp('P132','Josef Richter')} (1920–1989), butcher and smoked-meat maker (<i>řezník a uzenář</i>) in Slatina 3 and Jemníky.</p>`,
      cz: `<p>Záznamy v Milanově rodokmenu zachycují pestrý obraz každodenní práce v Čechách: panské šafáře v Chabeřicích, Pomezí a Slatině (${Lp('P150','Jan Richter')}, ${Lp('P146','Josef Richter')}, ${Lp('P139','Julius Richter')}), ševcovského mistra ${Lp('P154','Johanna Felkla')} z Banína 13, statkáře ${Lp('P148','Johanna Wagenknechta')} z Debře 1, havíře ${Lp('P195','Jana Lajbla')} z Neprobylic 15 i Milanova otce ${Lp('P132','Josefa Richtera')} (1920–1989), řezníka a uzenáře ze Slatiny 3 a Jemník.</p>`
    },
    {
      big: '1778 ?',
      tagEn: 'Czech side · Detective puzzle', tagCz: 'Česká větev · Matriční záhada',
      titleEn: 'The 1778 Jemníky 7 naming mystery (Jan, Josef, or Václav?)',
      titleCz: 'Záhada jmen z roku 1778 v Jemníkách 7 (Jan, Josef, nebo Václav?)',
      en: `<p>One of Milan’s favourite research puzzles involves ${Lp('P209','Jan Landa')} (1778–1812) at Jemníky 7: at his baptism on 7/8 Dec 1778 the clerk wrote <b>Josef</b>; in the 1782 serf register (<i>soupis poddaných</i>) he is listed as <b>Jan</b>, aged 3; at his 1804 wedding to Kateřina Kalinová the clerk wrote <b>Václav</b>; yet on every single one of their children’s baptisms he appears as <b>Jan</b>! Eighteenth-century parish clerks frequently mixed up a groom’s name with his father’s or brother’s.</p>`,
      cz: `<p>Jedna z nejzajímavějších badatelských záhad v Milanových poznámkách se týká ${Lp('P209','Jana Landy')} (1778–1812) z Jemník 7: při křtu 7./8. prosince 1778 zapsal farář jméno <b>Josef</b>, v soupisu poddaných z roku 1782 je v Jemníkách 7 uveden tříletý <b>Jan</b>, při svatbě v roce 1804 s Kateřinou Kalinovou stojí v matrice <b>Václav</b> — a u všech jejich dětí jsou pak rodiče důsledně zapsáni jako <b>Jan a Kateřina</b>! V 18. století faráři nezřídka zaměnili jméno ženicha za jméno jeho otce či bratra.</p>`
    },
    {
      big: '10 kids', small: true,
      tagEn: 'Czech side · Big families', tagCz: 'Česká větev · Velké rodiny',
      titleEn: 'Largest Czech family & the 1878 Jemníky twins',
      titleCz: 'Největší česká rodina a dvojčata z Jemník (1878)',
      en: `<p>${Lp('P158','Antonín Landa')} and ${Lp('P161','Františka Tůmová')} (married 23 Nov 1869 at Jemníky 7 &amp; 8) had <b>10 recorded children</b> — the largest family on the Czech side — including twin daughters ${Lp('P257','Julie Landová')} and ${Lp('P261','Josefa Landová')}, born on <b>13 Aug 1878</b> at Jemníky 35. Earlier at Jemníky 7, ${Lp('P199','Václav Landa')} and ${Lp('P200','Magdalena Brožová')} (married 1774) raised <b>8 children</b>.</p>`,
      cz: `<p>${Lp('P158','Antonín Landa')} a ${Lp('P161','Františka Tůmová')} (oddáni 23. 11. 1869 v Jemníkách č. 7 a 8) měli <b>10 zaznamenaných dětí</b> — největší rodinu v české větvi — včetně dvojčat ${Lp('P257','Julie Landové')} a ${Lp('P261','Josefy Landové')}, narozených <b>13. srpna 1878</b> v Jemníkách č. 35. O století dříve měli ${Lp('P199','Václav Landa')} a ${Lp('P200','Magdalena Brožová')} (oddáni 1774) v Jemníkách 7 celkem <b>8 dětí</b>.</p>`
    },
    {
      big: '1948',
      tagEn: 'Czech side · Journey', tagCz: 'Česká větev · Cesta Čechami',
      titleEn: 'How two corners of Bohemia met in Pchery & Jemníky',
      titleCz: 'Jak se v Pcherech a Jemníkách potkaly dva kouty Čech',
      en: `<p>Milan’s tree brings together two distinct regions of Bohemia: his father’s <b>Richter &amp; Wagenknecht</b> ancestors lived along the Sázava river (Chabeřice, Onšovec, Debř, Horka II) and on the Polička–Svitavy borderland (Pomezí, Banín, Jedlová u Poličky), before ${Lp('P139','Julius Richter')} moved west to Slatina and Buštěhrad. On <b>7 Feb 1948</b> in Pchery, Julius’s son ${Lp('P132','Josef Richter')} married ${Lp('P133','Drahoslava Dajčová')}, uniting them with the <b>Landa &amp; Dajč</b> lines who had lived around Jemníky, Slaný and Motyčín for more than 240 years.</p>`,
      cz: `<p>Milanův rodokmen spojuje dvě různé části Čech: předkové po otci (<b>Richterovi a Wagenknechtovi</b>) žili v Posázaví (Chabeřice, Onšovec, Debř, Horka II) a na Poličsku a Svitavsku (Pomezí, Banín, Jedlová u Poličky), než se ${Lp('P139','Julius Richter')} přestěhoval na západ do Slatiny a Buštěhradu. Dne <b>7. února 1948</b> v Pcherech si jeho syn ${Lp('P132','Josef Richter')} vzal ${Lp('P133','Drahoslavu Dajčovou')}, čímž se jejich rod spojil s <b>Landovými a Dajčovými</b>, kteří kolem Jemník, Slaného a Motyčína žili už přes 240 let.</p>`
    }
  ];
  const czCardsHtml = czFacts.map((f, i) => `<div class="panel fact cz-fact" data-lang="en" data-fb-fact="cz-fact-${esc(fbFactSlug(f.titleEn))}" data-fb-title="${esc(f.titleEn)}">
    <div class="cz-fbar">
      <span class="tag cz-ftag" data-en="${esc(f.tagEn)}" data-cz="${esc(f.tagCz)}">${esc(f.tagEn)}</span>
      <button type="button" class="cz-btn cz-fbtn" data-czf-toggle aria-expanded="false">🇨🇿 Česky</button>
    </div>
    <div class="big" ${f.small ? 'style="font-size:24px"' : ''}>${esc(f.big)}</div>
    <h3 class="cz-ftitle" style="font-size:17px;margin-top:2px" data-en="${esc(f.titleEn)}" data-cz="${esc(f.titleCz)}">${esc(f.titleEn)}</h3>
    <div class="cz-fbody cz-fen">${f.en}</div>
    <div class="cz-fbody cz-fcz" hidden>${f.cz}</div>
  </div>`).join('');
  const czSectionHtml = `<div class="cz-fsec" id="cz-facts-sec">
    <div class="cz-fhead">
      <div>
        <h2 style="margin:0;color:#5a2e58">Czech family side — Interesting facts <span style="font-weight:400;color:#7b6a58">/ Česká větev — Zajímavosti</span></h2>
        <p class="lede" style="margin:4px 0 0">Verified highlights from Milan Richter’s 10-generation Czech family research (Richter, Landa, Felkl, Dajč &amp; Wagenknecht lines). Switch any card or the whole section between English and Czech.</p>
      </div>
      <div class="cz-fall" role="group" aria-label="Czech facts language">
        <button type="button" class="cz-btn on" data-czf-all="en">🇬🇧 All English</button>
        <button type="button" class="cz-btn" data-czf-all="cz">🇨🇿 Vše česky</button>
      </div>
    </div>
    <div class="cards">${czCardsHtml}</div>
  </div>`;
  const el = $('#facts');
  if (!sfAll() && !sfNone()) {
    for (let i = facts.length - 1; i >= 0; i--) {
      const f = facts[i];
      const html = f.html || '';
      const hiddenLink = Array.from(html.matchAll(/data-pid="([^"]+)"/g)).some(m => !sfMatches(m[1]));
      const fixedFamily = ['surnames that became middle names'].includes(f.title);
      const fixedResearch = f.title === 'public-record entries mention Barnet';
      if (hiddenLink || (sfFamilyOnly() && fixedResearch) || (sfResearchOnly() && fixedFamily)) facts.splice(i, 1);
      else if (f.title === 'sets of twins') f.html = html.replace(/<p class="asw">[\s\S]*?<\/p>/, '');
    }
  }
  el.innerHTML = `<h2>Fun facts</h2><p class="lede">Worked out from the records in this app. Items marked <span style="color:#3b5a85;font-weight:700">Family + history</span> mix in general history for fun.</p>
  <div class="cards">${facts.map(f => `<div class="panel fact"${f.title === 'sets of twins' ? ' id="twins-fact"' : ''} data-fb-fact="fact-${esc(fbFactId(f))}" data-fb-title="${esc(f.title)}" style="${f.wide ? 'grid-column:1/-1' : ''}"><span class="tag" ${f.tag !== 'Family' ? '' : 'style="background:#f3e3c3;color:#7a4a1c"'}>${esc(f.tag)}</span><div class="big" ${f.small ? 'style="font-size:26px"' : ''}>${esc(f.big)}</div><h3 style="font-size:17px;margin-top:2px">${esc(f.title)}</h3>${f.html}</div>`).join('')}</div>` + (SF.family ? czSectionHtml : '');
  function setCzCardLang(card, lang) {
    const isCz = lang === 'cz';
    card.dataset.lang = lang;
    card.querySelector('.cz-fen').hidden = isCz;
    card.querySelector('.cz-fcz').hidden = !isCz;
    const tag = card.querySelector('.cz-ftag');
    tag.textContent = isCz ? tag.dataset.cz : tag.dataset.en;
    const title = card.querySelector('.cz-ftitle');
    title.textContent = isCz ? title.dataset.cz : title.dataset.en;
    const btn = card.querySelector('[data-czf-toggle]');
    btn.textContent = isCz ? '🇬🇧 English' : '🇨🇿 Česky';
    btn.setAttribute('aria-expanded', isCz ? 'true' : 'false');
  }
  const sec = $('#cz-facts-sec');
  if (sec) {
    sec.addEventListener('click', e => {
      const b = e.target.closest('[data-czf-toggle]');
      if (b) {
        const card = b.closest('.cz-fact');
        if (card) setCzCardLang(card, card.dataset.lang === 'cz' ? 'en' : 'cz');
        return;
      }
      const allBtn = e.target.closest('[data-czf-all]');
      if (allBtn) {
        const lang = allBtn.dataset.czfAll;
        $$('.cz-fact', sec).forEach(c => setCzCardLang(c, lang));
        $$('[data-czf-all]', sec).forEach(x => x.classList.toggle('on', x === allBtn));
      }
    });
  }
}
