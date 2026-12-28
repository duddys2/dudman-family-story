/* ================= Mini family tree in "How are we related?" (FT-96, 28 Dec 2026) =================
   When two people are chosen and the records connect them, a small tree shows ONLY the part of the family
   that connects them: the shared ancestor(s) (or the marriage link) at the top, and the exact branch down to
   each of the two people. Cards show the portrait (same face-focus crop as the tree), name and life years,
   and open the person's profile. Fully bilingual; rendered in the current language and redrawn on 'ft-lang'. */
(function () {
  const MT = { key: '', model: null, pop: null };
  const cz = () => (typeof ftIsCz === 'function' ? ftIsCz() : false);
  const T = (en, cs) => (cz() ? cs : en);

  /* ---------- graph helpers (respect the information filter, like the rest of the relate tab) ---------- */
  const vis = id => { try { return typeof sfMatches !== 'function' || sfMatches(id); } catch (_) { return true; } };
  const pars = id => parentsOf(id).filter(x => P.has(x) && vis(x));
  const kids = id => childrenOf(id).filter(x => P.has(x) && vis(x));
  const sps = id => spousesOf(id).filter(x => P.has(x) && vis(x));
  function ancMap(id) {
    const m = new Map([[id, 0]]); let fr = [id], d = 0;
    while (fr.length) { d++; const nx = []; fr.forEach(x => pars(x).forEach(p => { if (!m.has(p)) { m.set(p, d); nx.push(p); } })); fr = nx; }
    return m;
  }
  function blood(a, b) {
    const A = ancMap(a), B = ancMap(b); let best = null;
    A.forEach((da, id) => { if (B.has(id)) { const db = B.get(id), tot = da + db;
      if (!best || tot < best.tot) best = { tot, da, db, lcas: [id] };
      else if (tot === best.tot && da === best.da) best.lcas.push(id); } });
    return best;
  }
  // Shortest way UP from 'from' to any ancestor in 'targets' (inclusive). Returns [from, ..., target] or null.
  function upPath(from, targets) {
    const prev = new Map([[from, null]]); let fr = [from];
    while (fr.length) {
      for (const x of fr) if (targets.has(x)) { const out = []; let c = x; while (c) { out.push(c); c = prev.get(c); } return out.reverse(); }
      const nx = [];
      fr.forEach(x => pars(x).forEach(q => { if (!prev.has(q)) { prev.set(q, x); nx.push(q); } }));
      fr = nx;
    }
    return null;
  }
  function famOfCouple(a, b) {
    for (const fid of (famsOf[a] || [])) { const f = FM.get(fid); if (f && f.partners.includes(b)) return f; }
    return null;
  }
  function shortPath(a, b) {
    const prev = new Map([[a, null]]); let fr = [a];
    while (fr.length && !prev.has(b)) {
      const nx = [];
      fr.forEach(x => {
        [].concat(pars(x).map(y => [y, 'parent']), kids(x).map(y => [y, 'child']), sps(x).map(y => [y, 'spouse']))
          .forEach(([y, k]) => { if (!prev.has(y)) { prev.set(y, [x, k]); nx.push(y); } });
      });
      fr = nx;
    }
    if (!prev.has(b)) return null;
    const path = []; let cur = b;
    while (cur) { const pr = prev.get(cur); path.push({ id: cur, via: pr ? pr[1] : null }); cur = pr ? pr[0] : null; }
    return path.reverse();
  }

  /* ---------- model: nodes + links ---------- */
  function newModel(a, b) { return { a, b, nodes: new Set(), pc: [], sp: [], top: new Set(), kind: '' }; }
  function addPC(m, p, c) { if (p !== c && !m.pc.some(e => e[0] === p && e[1] === c)) m.pc.push([p, c]); }
  function addSP(m, x, y) { if (x !== y && !m.sp.some(e => (e[0] === x && e[1] === y) || (e[0] === y && e[1] === x))) m.sp.push([x, y]); }
  function linkParents(m, child) { pars(child).forEach(p => { if (m.nodes.has(p)) addPC(m, p, child); }); }

  // Blood relatives: shared ancestors on top, one branch down to each person.
  function bloodPart(m, x, y, br) {
    const lset = new Set(br.lcas);
    const px = upPath(x, lset) || [x], py = upPath(y, lset) || [y];
    px.concat(py).forEach(id => m.nodes.add(id));
    // both shared parents of a couple, when both are recorded
    const tops = new Set(px.slice(-1).concat(py.slice(-1)));
    [...tops].forEach(t => br.lcas.forEach(l => { if (l !== t && famOfCouple(t, l)) { m.nodes.add(l); tops.add(l); } }));
    tops.forEach(t => m.top.add(t));
    [...m.nodes].forEach(id => linkParents(m, id));
    const tl = [...tops];
    for (let i = 0; i < tl.length; i++) for (let j = i + 1; j < tl.length; j++) if (famOfCouple(tl[i], tl[j])) addSP(m, tl[i], tl[j]);
    return tops;
  }

  function buildModel(a, b) {
    if (!P.has(a) || !P.has(b) || a === b) return null;
    const m = newModel(a, b);
    const br = blood(a, b);
    if (br) { m.kind = 'blood'; bloodPart(m, a, b, br); return m; }
    if (sps(a).includes(b)) { m.kind = 'spouse'; m.nodes.add(a); m.nodes.add(b); addSP(m, a, b); m.top.add(a); m.top.add(b); return m; }
    // step-parent / step-child / step-sibling
    const aP = pars(a), bP = pars(b);
    for (const q of aP) if (sps(q).includes(b) && !aP.includes(b)) {
      m.kind = 'step'; [a, q, b].forEach(x => m.nodes.add(x)); addPC(m, q, a); addSP(m, q, b); m.top.add(q); m.top.add(b); return m; }
    for (const q of bP) if (sps(q).includes(a) && !bP.includes(a)) {
      m.kind = 'step'; [b, q, a].forEach(x => m.nodes.add(x)); addPC(m, q, b); addSP(m, q, a); m.top.add(q); m.top.add(a); return m; }
    for (const q of aP) for (const s of sps(q)) if (!aP.includes(s) && bP.includes(s)) {
      m.kind = 'step'; [a, q, s, b].forEach(x => m.nodes.add(x)); addPC(m, q, a); addPC(m, s, b); addSP(m, q, s); m.top.add(q); m.top.add(s); return m; }
    // in-laws: one of the two is married to a blood relative of the other
    for (const s of sps(a)) { const r = blood(s, b); if (r) { m.kind = 'inlaw'; bloodPart(m, s, b, r); m.nodes.add(a); addSP(m, a, s); return m; } }
    for (const s of sps(b)) { const r = blood(a, s); if (r) { m.kind = 'inlaw'; bloodPart(m, a, s, r); m.nodes.add(b); addSP(m, b, s); return m; } }
    // anything else the records connect (e.g. through a sibling's marriage): follow the shortest chain
    const path = shortPath(a, b);
    if (!path || path.length < 2) return null;
    m.kind = 'path';
    path.forEach(st => m.nodes.add(st.id));
    for (let i = 1; i < path.length; i++) {
      const prev = path[i - 1].id, cur = path[i].id, via = path[i].via;
      if (via === 'parent') addPC(m, cur, prev);
      else if (via === 'child') addPC(m, prev, cur);
      else addSP(m, prev, cur);
    }
    // siblings on the chain: show their shared parent(s) instead of a sideways hop
    let changed = true, guard = 0;
    while (changed && guard++ < 20) {
      changed = false;
      const ids = [...m.nodes];
      for (const x of ids) for (const y of ids) {
        if (x >= y) continue;
        const fx = parentFam[x], fy = parentFam[y];
        if (!fx || fx !== fy) continue;
        const linked = m.pc.some(e => e[1] === x && m.pc.some(e2 => e2[1] === y && e2[0] === e[0]));
        if (linked) continue;
        const ps = pars(x);
        if (!ps.length) continue;
        ps.forEach(p => { m.nodes.add(p); addPC(m, p, x); addPC(m, p, y); });
        for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) addSP(m, ps[i], ps[j]);
        changed = true;
      }
    }
    // top = nodes with nobody above them
    m.nodes.forEach(id => { if (!m.pc.some(e => e[1] === id)) m.top.add(id); });
    return m;
  }

  /* ---------- layout ---------- */
  const CW = 118, CH = 150, HG = 30, CPL = 40, RG = 62, PAD = 14;
  function layout(m) {
    const ids = [...m.nodes];
    const gen = new Map(); const tops = [...m.top];
    tops.forEach(t => gen.set(t, 0));
    // propagate generations: child = parent + 1, partners share a row
    for (let it = 0; it < 200; it++) {
      let ch = false;
      m.pc.forEach(([p, c]) => { if (gen.has(p) && (!gen.has(c) || gen.get(c) < gen.get(p) + 1)) { gen.set(c, gen.get(p) + 1); ch = true; } });
      m.sp.forEach(([x, y]) => {
        if (gen.has(x) && !gen.has(y)) { gen.set(y, gen.get(x)); ch = true; }
        if (gen.has(y) && !gen.has(x)) { gen.set(x, gen.get(y)); ch = true; }
        if (gen.has(x) && gen.has(y) && gen.get(x) !== gen.get(y)) { const g = Math.max(gen.get(x), gen.get(y)); gen.set(x, g); gen.set(y, g); ch = true; }
      });
      if (!ch && ids.every(i => gen.has(i))) break;
    }
    ids.forEach(i => { if (!gen.has(i)) gen.set(i, 0); });
    const maxG = Math.max(...ids.map(i => gen.get(i)));

    // units: a person, or a partner pair side by side
    const unitOf = new Map(), units = [];
    const partnerIn = id => { const e = m.sp.find(e => e[0] === id || e[1] === id); return e ? (e[0] === id ? e[1] : e[0]) : null; };
    // order: blood side of A on the left. Walk from A.
    const order = []; const seen = new Set();
    const visit = id => { if (seen.has(id) || !m.nodes.has(id)) return; seen.add(id); order.push(id);
      const pt = partnerIn(id); if (pt && !seen.has(pt)) { seen.add(pt); order.push(pt); }
      pars(id).forEach(p => { if (m.nodes.has(p)) visit(p); });
      kids(id).forEach(c => { if (m.nodes.has(c)) visit(c); });
      sps(id).forEach(s => { if (m.nodes.has(s)) visit(s); });
    };
    visit(m.a); ids.forEach(visit);
    const rank = new Map(order.map((id, i) => [id, i]));
    order.forEach(id => {
      if (unitOf.has(id)) return;
      const pt = partnerIn(id);
      if (pt && !unitOf.has(pt) && gen.get(pt) === gen.get(id)) {
        // keep the person nearer to A on the left
        const leftFirst = rank.get(id) <= rank.get(pt);
        const u = { members: leftFirst ? [id, pt] : [pt, id], gen: gen.get(id), pair: true };
        units.push(u); unitOf.set(id, u); unitOf.set(pt, u);
      } else { const u = { members: [id], gen: gen.get(id), pair: false }; units.push(u); unitOf.set(id, u); }
    });
    units.forEach(u => { u.w = u.pair ? CW * 2 + CPL : CW; u.rank = Math.min(...u.members.map(x => rank.get(x))); });
    const rows = []; for (let g = 0; g <= maxG; g++) rows.push(units.filter(u => u.gen === g).sort((p, q) => p.rank - q.rank));
    // parents / children between units
    const parentsOfU = u => { const s = new Set(); u.members.forEach(c => m.pc.forEach(([p, ch]) => { if (ch === c) s.add(unitOf.get(p)); })); return [...s]; };
    const childrenOfU = u => { const s = new Set(); u.members.forEach(p => m.pc.forEach(([pp, c]) => { if (pp === p) s.add(unitOf.get(c)); })); return [...s]; };
    const GAPU = 26;
    const pack = (row, want) => {
      // place in order, each as close as possible to its wanted centre, without overlap
      row.forEach((u, i) => { let x = want[i] - u.w / 2; if (i) x = Math.max(x, row[i - 1].x + row[i - 1].w + GAPU); u.x = x; });
      // relax backwards so children/parents pulls are shared
      for (let k = row.length - 2; k >= 0; k--) { const lim = row[k + 1].x - GAPU - row[k].w; if (row[k].x > lim) row[k].x = lim; }
      row.forEach((u, i) => { let x = want[i] - u.w / 2; if (i) x = Math.max(x, row[i - 1].x + row[i - 1].w + GAPU); if (x > row[i].x) row[i].x = x; });
    };
    const centre = u => u.x + u.w / 2;
    rows.forEach(row => { let x = 0; row.forEach(u => { u.x = x; x += u.w + GAPU; }); });
    for (let it = 0; it < 12; it++) {
      for (let g = 1; g <= maxG; g++) { const row = rows[g]; if (!row.length) continue;
        pack(row, row.map(u => { const ps = parentsOfU(u); return ps.length ? ps.reduce((s, p) => s + centre(p), 0) / ps.length : centre(u); })); }
      for (let g = maxG - 1; g >= 0; g--) { const row = rows[g]; if (!row.length) continue;
        pack(row, row.map(u => { const cs = childrenOfU(u); const ps = parentsOfU(u);
          if (cs.length) return cs.reduce((s, c) => s + centre(c), 0) / cs.length;
          if (ps.length && it > 0) return centre(u);
          return centre(u); })); }
    }
    // normalise
    let minX = Infinity, maxX = -Infinity;
    units.forEach(u => { minX = Math.min(minX, u.x); maxX = Math.max(maxX, u.x + u.w); });
    const pos = new Map();
    units.forEach(u => {
      u.x += PAD - minX;
      u.members.forEach((id, i) => { pos.set(id, { x: u.x + i * (CW + CPL), y: PAD + u.gen * (CH + RG), u }); });
    });
    return { pos, units, W: maxX - minX + PAD * 2, H: PAD * 2 + (maxG + 1) * CH + maxG * RG, gen };
  }

  /* ---------- drawing ---------- */
  function initials(p) { const g = (p.given || '').trim(), s = (p.surname || p.maidenName || '').trim(); return ((g[0] || '') + (s[0] || '')).toUpperCase() || '?'; }
  function yrs(p) { const y = lifeYears(p) || ''; return cz() ? y.replace(/^b\. /, 'nar. ').replace(/^d\. /, 'zemř. ') : y; }
  function nm(p) { let n = [p.given, p.surname].filter(Boolean).join(' ') || fullName(p); return n; }
  function maiden(p) { return (p.maidenName && p.maidenName !== p.surname) ? (cz() ? 'roz. ' : 'née ') + p.maidenName : ''; }

  function cardHTML(m, id, pt) {
    const p = P.get(id);
    const port = typeof getPersonPortrait === 'function' ? getPersonPortrait(id) : null;
    const isA = id === m.a, isB = id === m.b, isTop = m.top.has(id) && !isA && !isB;
    const role = isA && isB ? '' : isA ? T('Person 1', 'Osoba 1') : isB ? T('Person 2', 'Osoba 2') : '';
    const topLbl = m.top.has(id) ? (m.kind === 'spouse' ? '' : (m.kind === 'blood' || m.kind === 'inlaw') ? (m.top.size > 1 ? T('Shared ancestors', 'Společní předci') : T('Shared ancestor', 'Společný předek')) : '') : '';
    const cls = ['mt-card', isA ? 'mt-a' : '', isB ? 'mt-b' : '', isTop ? 'mt-top' : '', (m.top.has(id) && (isA || isB)) ? 'mt-top' : ''].filter(Boolean).join(' ');
    const badge = role || (isTop || ((isA || isB) && m.top.has(id) && m.kind !== 'spouse') ? topLbl : '');
    const badge2 = role && m.top.has(id) && topLbl ? topLbl : '';
    let pic;
    if (port && port.src) pic = '<span class="mt-pic"><img alt="" draggable="false" data-mt-src="' + esc(port.src) + '"></span>';
    else pic = '<span class="mt-pic mt-mono" aria-hidden="true"><span>' + esc(initials(p)) + '</span></span>';
    const md = maiden(p);
    return '<button type="button" class="' + cls + '" data-mt-pid="' + esc(id) + '" style="left:' + pt.x.toFixed(1) + 'px;top:' + pt.y.toFixed(1) + 'px;width:' + CW + 'px;height:' + CH + 'px" aria-label="' + esc(displayName(p)) + '">' +
      (badge ? '<span class="mt-badge">' + esc(badge) + '</span>' : '') +
      (badge2 ? '<span class="mt-badge mt-badge2">' + esc(badge2) + '</span>' : '') +
      pic +
      '<span class="mt-name">' + esc(nm(p)) + '</span>' +
      (md ? '<span class="mt-md">' + esc(md) + '</span>' : '') +
      '<span class="mt-yrs">' + esc(yrs(p)) + '</span>' +
      '</button>';
  }

  function childWord(id) { const g = (P.get(id) || {}).gender; return g === 'M' ? T('son of', 'syn') : g === 'F' ? T('daughter of', 'dcera') : T('child of', 'dítě'); }
  function parentWord(id) { const g = (P.get(id) || {}).gender; return g === 'M' ? T('father of', 'otec') : g === 'F' ? T('mother of', 'matka') : T('parent of', 'rodič'); }

  function linesSVG(m, L) {
    const pos = L.pos; let s = '';
    const labels = [];
    // partner links
    m.sp.forEach(([x, y]) => {
      const a = pos.get(x), b = pos.get(y); if (!a || !b) return;
      const l = a.x < b.x ? a : b, r = a.x < b.x ? b : a;
      const y0 = l.y + 40;
      const x1 = l.x + CW, x2 = r.x;
      const f = famOfCouple(x, y);
      const married = !!(f && f.marriage && (f.marriage.date || f.marriage.place));
      const lab = married || !f || f.marriage !== undefined ? T('married', 'sňatek') : T('partners', 'partneři');
      const lab2 = (f && f.divorced) ? T('divorced', 'rozvedeni') : '';
      if (x2 - x1 > 2 && x2 - x1 < CPL + 4) {
        s += '<line class="mt-spl" x1="' + x1 + '" y1="' + (y0 - 2) + '" x2="' + x2 + '" y2="' + (y0 - 2) + '"/><line class="mt-spl" x1="' + x1 + '" y1="' + (y0 + 2) + '" x2="' + x2 + '" y2="' + (y0 + 2) + '"/>';
        labels.push({ x: (x1 + x2) / 2, y: y0 - 12, t: lab, k: 'sp' });
        if (lab2) labels.push({ x: (x1 + x2) / 2, y: y0 + 16, t: lab2, k: 'sp' });
      } else {
        // partners that are not side by side: dashed link under the cards
        const cx1 = l.x + CW / 2, cx2 = r.x + CW / 2, yy = l.y + CH + 14;
        s += '<path class="mt-spl mt-dash" d="M' + cx1 + ' ' + (l.y + CH) + ' V' + yy + ' H' + cx2 + ' V' + (r.y + CH) + '"/>';
        labels.push({ x: (cx1 + cx2) / 2, y: yy, t: lab, k: 'sp' });
      }
    });
    // parent -> child links, grouped by child
    const byChild = new Map();
    m.pc.forEach(([p, c]) => { if (!byChild.has(c)) byChild.set(c, []); byChild.get(c).push(p); });
    byChild.forEach((ps, c) => {
      const cp = pos.get(c); if (!cp) return;
      const pps = ps.map(p => pos.get(p)).filter(Boolean); if (!pps.length) return;
      const cx = cp.x + CW / 2, cy = cp.y;
      let sx, sy;
      if (pps.length >= 2) {
        const xs = pps.map(q => q.x + CW / 2).sort((u, v) => u - v);
        sx = (xs[0] + xs[xs.length - 1]) / 2; sy = pps[0].y + 40;
        // from the couple line down
        const base = Math.max(...pps.map(q => q.y)) + CH;
        sy = base;
      } else { sx = pps[0].x + CW / 2; sy = pps[0].y + CH; }
      const midY = sy + (cy - sy) / 2;
      s += '<path class="mt-pcl" d="M' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' V' + midY.toFixed(1) + ' H' + cx.toFixed(1) + ' V' + cy.toFixed(1) + '"/>';
      s += '<circle class="mt-dot" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="3"/>';
      labels.push({ x: cx, y: cy - 15, t: childWord(c), k: 'pc' });
    });
    const lab = labels.map(l => '<span class="mt-lab mt-lab-' + l.k + '" style="left:' + l.x.toFixed(1) + 'px;top:' + l.y.toFixed(1) + 'px">' + esc(l.t) + '</span>').join('');
    return { svg: '<svg class="mt-lines" width="' + L.W.toFixed(0) + '" height="' + L.H.toFixed(0) + '" viewBox="0 0 ' + L.W.toFixed(0) + ' ' + L.H.toFixed(0) + '" aria-hidden="true">' + s + '</svg>', lab };
  }

  function fillPics(root) {
    root.querySelectorAll('img[data-mt-src]').forEach(img => {
      const src = img.getAttribute('data-mt-src');
      const card = img.closest('[data-mt-pid]'); const pid = card && card.dataset.mtPid;
      const port = pid && typeof getPersonPortrait === 'function' ? getPersonPortrait(pid) : null;
      if (img.getAttribute('src') !== src) img.src = src;
      img.onerror = () => { const pic = img.parentNode; if (pic) { pic.classList.add('mt-mono'); pic.innerHTML = '<span>' + esc(initials(P.get(pid) || {})) + '</span>'; } };
      const size = img.parentNode.clientWidth || 62;
      if (typeof pavCropImg === 'function') pavCropImg(img, size, src, port ? port.focus : null);
      else { img.style.width = '100%'; img.style.height = '100%'; img.style.objectFit = 'cover'; }
    });
  }

  function diagramHTML(m) {
    const L = layout(m);
    const ln = linesSVG(m, L);
    let cards = '';
    L.pos.forEach((pt, id) => { cards += cardHTML(m, id, pt); });
    return { html: '<div class="mt-canvas" style="width:' + L.W.toFixed(0) + 'px;height:' + L.H.toFixed(0) + 'px">' + ln.svg + cards + ln.lab + '</div>', W: L.W, H: L.H };
  }

  function fitInto(stage) {
    const canvas = stage.querySelector('.mt-canvas'); if (!canvas) return;
    const W = parseFloat(canvas.style.width), H = parseFloat(canvas.style.height);
    const avail = stage.clientWidth - 4;
    let k = Math.min(1, avail / W);
    const full = stage.classList.contains('mt-stage-full');
    if (full) { const ah = stage.clientHeight - 4; k = Math.min(k, ah / H); }
    k = Math.max(k, full ? 0.45 : 0.72);
    canvas.style.transform = 'scale(' + k.toFixed(4) + ')';
    const holder = stage.querySelector('.mt-holder');
    holder.style.width = (W * k).toFixed(1) + 'px';
    holder.style.height = (H * k).toFixed(1) + 'px';
    stage.classList.toggle('mt-scroll', W * k > avail + 1);
  }

  function legendHTML(m) {
    const items = [];
    items.push('<span><i class="mt-sw mt-sw-a"></i>' + esc(T('Person 1', 'Osoba 1')) + ': ' + esc(displayShort(P.get(m.a))) + '</span>');
    items.push('<span><i class="mt-sw mt-sw-b"></i>' + esc(T('Person 2', 'Osoba 2')) + ': ' + esc(displayShort(P.get(m.b))) + '</span>');
    if (m.kind !== 'spouse' && [...m.top].some(t => t !== m.a && t !== m.b) && (m.kind === 'blood' || m.kind === 'inlaw'))
      items.push('<span><i class="mt-sw mt-sw-top"></i>' + esc(m.top.size > 1 ? T('Shared ancestors', 'Společní předci') : T('Shared ancestor', 'Společný předek')) + '</span>');
    return '<div class="mt-legend">' + items.join('') + '<span class="mt-hint">' + esc(T('Tap a person to open their profile.', 'Klepnutím na osobu otevřete její profil.')) + '</span></div>';
  }

  function panelHTML(m) {
    const d = diagramHTML(m);
    return '<section class="mt-panel" aria-label="' + esc(T('Mini family tree', 'Malý rodokmen')) + '">' +
      '<div class="mt-head"><h4>' + esc(T('Mini family tree: just the part that connects them', 'Malý rodokmen: jen část, která je spojuje')) + '</h4>' +
      '<button type="button" class="btn small mt-pop">' + esc(T('⛶ Full screen', '⛶ Celá obrazovka')) + '</button></div>' +
      legendHTML(m) +
      '<div class="mt-stage"><div class="mt-holder">' + d.html + '</div></div>' +
      '</section>';
  }

  function openPop(m) {
    closePop();
    const pop = document.createElement('div');
    pop.className = 'mt-modal'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true');
    const d = diagramHTML(m);
    pop.innerHTML = '<div class="mt-modal-box"><div class="mt-head"><h4>' + esc(displayShort(P.get(m.a)) + ' & ' + displayShort(P.get(m.b)) + ' — ' + T('mini family tree', 'malý rodokmen')) + '</h4>' +
      '<button type="button" class="btn small mt-close">' + esc(T('✕ Close', '✕ Zavřít')) + '</button></div>' +
      legendHTML(m) + '<div class="mt-stage mt-stage-full"><div class="mt-holder">' + d.html + '</div></div></div>';
    document.body.appendChild(pop);
    MT.pop = pop; MT.popModel = m;
    fillPics(pop); fitInto(pop.querySelector('.mt-stage'));
    pop.addEventListener('click', e => {
      if (e.target === pop || e.target.closest('.mt-close')) { closePop(); return; }
      const c = e.target.closest('[data-mt-pid]');
      if (c) { closePop(); openProfile(c.dataset.mtPid, { noFocus: true }); }
    });
    const btn = pop.querySelector('.mt-close'); if (btn) btn.focus({ preventScroll: true });
  }
  function closePop() { if (MT.pop) { MT.pop.remove(); MT.pop = null; MT.popModel = null; } }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && MT.pop) closePop(); });

  function render() {
    const out = document.getElementById('relOut');
    const A = document.getElementById('relA'), B = document.getElementById('relB');
    if (!out || !A || !B) return;
    const old = out.querySelector('.mt-panel'); if (old) old.remove();
    let m = null;
    try { m = buildModel(A.value, B.value); } catch (e) { console.warn('mini tree', e); m = null; }
    MT.model = m;
    if (!m || !m.nodes.size) return;
    // only when the result actually shows a connection
    if (!out.querySelector('.answer')) return;
    const tmp = document.createElement('div'); tmp.innerHTML = panelHTML(m);
    const panel = tmp.firstChild;
    const conf = out.querySelector('.asw[style*="margin-top:10px"]');
    if (conf) out.insertBefore(panel, conf); else out.appendChild(panel);
    const stage = panel.querySelector('.mt-stage');
    const holder = stage.querySelector('.mt-holder');
    fillPics(panel); fitInto(stage);
    panel.querySelector('.mt-pop').onclick = () => openPop(m);
    panel.addEventListener('click', e => { const c = e.target.closest('[data-mt-pid]'); if (c) openProfile(c.dataset.mtPid, { noFocus: true }); });
    if (typeof ResizeObserver === 'function') { const ro = new ResizeObserver(() => fitInto(stage)); ro.observe(stage); }
    void holder;
  }
  MT.render = render; MT.buildModel = buildModel;

  // Redraw whenever the relate result is redrawn.
  let pending = false;
  const schedule = () => { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; render(); }); };
  function watch() {
    const host = document.getElementById('relate'); if (!host) return;
    new MutationObserver(muts => {
      const mine = muts.every(mu => {
        const t = mu.target;
        if (t.closest && t.closest('.mt-panel')) return true;
        const ns = [...mu.addedNodes, ...mu.removedNodes];
        return ns.length && ns.every(n => n.nodeType === 1 && n.classList && n.classList.contains('mt-panel'));
      });
      if (!mine) schedule();
    }).observe(host, { childList: true, subtree: true });
    schedule();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
  window.addEventListener('ft-lang', () => { const pm = MT.popModel; schedule(); if (pm) setTimeout(() => openPop(pm), 0); });
  window.addEventListener('resize', () => { document.querySelectorAll('.mt-stage').forEach(fitInto); });
  // portraits can arrive after the page loads
  window.mtRefresh = () => { document.querySelectorAll('.mt-panel, .mt-modal').forEach(fillPics); };
  window.MT_DEBUG = MT;
})();
