/* ================= How are we related ================= */
function personOptions(sel) {
  const sorted = D.people.slice().sort((a, b) => fullName(a).localeCompare(fullName(b)));
  return sorted.map(p => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${esc(displayName(p))}${lifeYears(p) ? ' \u00b7 ' + esc(lifeYears(p)) : ''}</option>`).join('');
}
function buildRelate() {
  const keith = KEITH_ID;
  const ex = [['Keith', 'Neil'], ['Keith', 'David'], ['Keith', 'Tomas'], ['Keith', 'Terry'], ['Keith', 'Mabel'], ['Jonas', 'Frank Harold'], ['Keith', 'Philip John'], ['Clive', 'Emma']];
  const find = n => D.people.find(p => (p.given + (p.middle ? ' ' + p.middle : '')).startsWith(n) && (p.given !== 'Robert' || true));
  $('#relate').innerHTML = `<h2>How are we related?</h2><p class="lede">Pick any two people. The app works the relationship out from the parent and partner links in the records. It never guesses beyond them.</p>
  <div class="relbox"><select id="relA" aria-label="First person">${personOptions(keith)}</select><button class="btn" id="relSwap" title="Swap">&#8646;</button><select id="relB" aria-label="Second person">${personOptions(findP('David', 'Dudman').id)}</select></div>
  <div class="ex" id="relEx">Try: ${ex.map(([a, b], i) => `<button data-i="${i}">${esc(a)} &amp; ${esc(b)}</button>`).join('')}</div>
  <div class="relout panel" id="relOut"></div>`;
  const A = $('#relA'), B = $('#relB');
  function go() {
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
  $('#relEx').onclick = e => { const b = e.target.closest('button'); if (!b) return; const [x, y] = ex[+b.dataset.i]; const pa = pick(x), pb = pick(y); A.value = pa.id; B.value = pb.id; go(); };
  function pick(n) {
    const map = { 'Keith': KEITH_ID, 'Neil': findP('Neil').id, 'David': findP('David', 'Dudman').id, 'Tomas': findP('Tomas').id, 'Terry': findP('Terry').id, 'Mabel': findP('Mabel').id, 'Jonas': findP('Jonas').id, 'Frank Harold': findP('Frank', 'Dudman', 'Harold').id, 'Philip John': findP('Philip', 'Franklin', 'John').id, 'Clive': findP('Clive').id, 'Emma': findP('Emma').id };
    return P.get(map[n]);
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
    if (m && m.y && f.partners.length === 2) ev.push({ y: m.y, m: m.m || 0, dd: m.d || 0, text: `${displayShort(P.get(f.partners[0]))} & ${displayShort(P.get(f.partners[1]))} married`, pid: f.partners[0], kind: 'marriage', approx: m.approx });
  });
  return ev;
}
const FAMILY_EVENTS = familyEvents();
function buildTimeline() {
  const el = $('#timeline');
  el.innerHTML = `<h2>The family against the world</h2><p class="lede">Lifespans of everyone with a recorded birth year. The <span style="color:#3b5a85;font-weight:700">blue</span> items are <b>general history</b>, added for context. They are not from the family records.</p>
  <div class="tlfilters" id="tlf">${Object.entries(TREES).filter(([k]) => k !== 'other').map(([k, t]) => `<button class="chip tog on" data-b="${k}"><i style="background:${t.color}"></i>${esc(t.label.split(' (')[0])}</button>`).join('')}<button class="chip tog on" data-w="1"><i style="background:#8aa7cf"></i>General history</button></div>
  <div class="tlwrap" id="tlchart"></div>
  <div class="yl" id="yearlist"></div>`;
  const branchOf = pid => { const i = (instances[pid] || []).find(c => c.role === 'primary') || (instances[pid] || [])[0]; return i ? i.tree : 'other'; };
  const state = { branches: new Set(Object.keys(TREES)), world: true };
  const x0 = 1830, x1 = 2030, PX = 7.2, ROW = 22, LEFT = 14, TOP = 112;
  function chart() {
    const ppl = D.people.filter(p => yearOf(p, 'birth') && state.branches.has(branchOf(p.id))).sort((a, b) => yearOf(a, 'birth') - yearOf(b, 'birth') || fullName(a).localeCompare(fullName(b)));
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
      const b = yearOf(p, 'birth'), dthy = yearOf(p, 'death'), y = TOP + i * ROW, col = TREES[branchOf(p.id)].color;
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
function buildFacts() {
  const facts = [];
  const L = pid => `<button class="plink" data-pid="${pid}">${esc(displayShort(P.get(pid)))}</button>`;
  // twins
  const twinSets = [];
  D.families.forEach(f => { const g = {}; f.children.forEach(c => { const b = dateOf(P.get(c), 'birth'); if (b && b.d && b.m && b.y) { const k = `${b.y}-${b.m}-${b.d}`; (g[k] = g[k] || []).push(c); } }); Object.values(g).forEach(a => { if (a.length > 1) twinSets.push(a); }); });
  facts.push({ big: twinSets.length, title: 'sets of twins', tag: 'Family', html: `<p>${twinSets.map(a => a.map(L).join(' &amp; ') + ' (' + fmtDate(dateOf(P.get(a[0]), 'birth')) + ')').join('; ')}.</p><p class="asw">Keith and Neil are confirmed by Keith and by FreeBMD (both registered in Q3 1974, Barnet). The other two sets come from Dad\u2019s scan 1.</p>` });
  // christmas wedding
  D.families.forEach(f => { const m = parseDate(f.marriage && f.marriage.date); if (m && m.d === 25 && m.m === 12) facts.push({ big: m.y, title: 'a Christmas Day wedding', tag: 'Family', html: `<p>${f.partners.map(L).join(' and ')} married on Christmas Day, ${fmtDate(m)}, according to Dad\u2019s scan 1.</p>` }); });
  // death on christmas
  D.people.forEach(p => { const d = dateOf(p, 'death'); if (d && d.d === 25 && d.m === 12) {
    const sp = spousesOf(p.id).find(s => { const dd = dateOf(P.get(s), 'death'); return dd && dd.y === d.y; });
    facts.push({ big: d.y, title: 'Christmas Day, ' + d.y, tag: 'Family', html: `<p>${L(p.id)} died on Christmas Day ${d.y} (${esc(d.raw)})${sp ? `, in the same year as ${L(sp)}, who died on ${esc(fmtDate(dateOf(P.get(sp), 'death')))}` : ''}.</p>` }); } });
  // generations
  const ch = longestChain();
  facts.push({ big: ch.n, title: 'generations on the longest line', tag: 'Family', html: `<p>From ${L(ch.path[0])} down to ${L(ch.path[ch.path.length - 1])}: ${ch.path.map(L).join(' &rarr; ')}.</p>` });
  // oldest ancestor
  let old = null; D.people.forEach(p => { const y = yearOf(p, 'birth'); if (y && (!old || y < old.y)) old = { y, p }; });
  const kr = relate(KEITH_ID, old.p.id);
  const oldNote = (old.p.notesEn || old.p.notes || '').split('\n')[0];
  facts.push({ big: old.y, title: 'oldest recorded birth', tag: 'Family', html: `<p>${L(old.p.id)} has the earliest recorded birth in the tree (born ${esc(fmtDate(dateOf(old.p, 'birth')))}). ${esc(kr.short ? 'Relation to Keith: ' + kr.short + '.' : '')} ${oldNote ? esc(oldNote) : ''}</p>` });
  // longest life
  let ll = null; D.people.forEach(p => { const a = ageAt(dateOf(p, 'birth'), dateOf(p, 'death')); if (a != null && (!ll || a > ll.a)) ll = { a, p }; });
  facts.push({ big: ll.a, title: 'longest recorded life', tag: 'Family', html: `<p>${L(ll.p.id)} (${esc(lifeYears(ll.p))}) lived the longest of anyone with both dates written down.</p>` });
  // names
  const cnt = {}; D.people.forEach(p => new Set([p.given, ...(p.middle || '').split(/\s+/)].filter(w => w && w.length > 2 && /^[A-Za-z]+$/.test(w))).forEach(w => { cnt[w] = (cnt[w] || 0) + 1; }));
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5);
  facts.push({ big: top[0][1], title: `people have \u201c${top[0][0]}\u201d in their name`, tag: 'Family', html: `<p>The most-used first and middle names: ${top.map(([w, n]) => `<b>${esc(w)}</b> (${n})`).join(', ')}.</p>` });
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
  const el = $('#facts');
  el.innerHTML = `<h2>Fun facts</h2><p class="lede">Worked out from the records in this app. Items marked <span style="color:#3b5a85;font-weight:700">Family + history</span> mix in general history for fun.</p>
  <div class="cards">${facts.map(f => `<div class="panel fact" style="${f.wide ? 'grid-column:1/-1' : ''}"><span class="tag" ${f.tag !== 'Family' ? '' : 'style="background:#f3e3c3;color:#7a4a1c"'}>${esc(f.tag)}</span><div class="big" ${f.small ? 'style="font-size:26px"' : ''}>${esc(f.big)}</div><h3 style="font-size:17px;margin-top:2px">${esc(f.title)}</h3>${f.html}</div>`).join('')}</div>`;
}
