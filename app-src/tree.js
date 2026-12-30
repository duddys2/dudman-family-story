/* ================= Tree layout ================= */
// Build the original roots first so every filtered view can return to the exact default layout.
const CW = 156, CH = 82, ROWH = 174, TOPY = 90, COLW = 270, LEFTX = 440;
// Orientation: 'v' = generations run top-to-bottom (default), 'h' = generations run left-to-right (cards stay upright).
// The layout works in an abstract (spread, generation) space; addCard maps it onto x/y for the chosen orientation.
let ORIENT = 'v';
try { if (localStorage.getItem('ft_tree_orient') === 'h') ORIENT = 'h'; } catch (_) {}
const isH = () => ORIENT === 'h';
let SW = CW, SPG = 46, SIBG = 24, FAMG = 54, TREEGAP = 170; // SW = how much room a card needs along the "spread" axis
function applyMetrics() { if (isH()) { SW = 128; SPG = 10; SIBG = 6; FAMG = 26; TREEGAP = 90; } else { SW = CW; SPG = 46; SIBG = 24; FAMG = 54; TREEGAP = 170; } }
applyMetrics();
const TREES = {
  dudman:   { label: 'Dudman family (Keith’s father’s side)', short: 'Dudman', color: '#b4532f' },
  franklin: { label: 'Franklin (Joan Dudman’s family, Keith’s cousins)', short: 'Franklin', color: '#3f6f9f' },
  baker:    { label: 'Baker & Long (Elizabeth Baker’s Somerset family)', short: 'Baker & Long', color: '#4d7c59' },
  gilbert:  { label: 'Gilbert & Watson (Keith’s mother’s side)', short: 'Gilbert & Watson', color: '#2f6b66' },
  tims:     { label: 'Tims (Hilary’s second husband’s family)', short: 'Tims', color: '#b8862b' },
  richter:  { label: 'Richter (Simona’s side)', short: 'Richter', color: '#7b4b78' },
  fink:     { label: 'Fink (Lenka Richterová’s family)', short: 'Fink', color: '#9e5063' },
  moriarty: { label: 'Moriarty & Gladwin (from Dad’s extras sheet)', short: 'Moriarty & Gladwin', color: '#5c6f8f' },
  other:    { label: 'Names with no clear link yet', short: 'Unlinked', color: '#7a786e' }
};
const BRANCH_ORDER = ['dudman', 'franklin', 'baker', 'gilbert', 'richter', 'fink', 'tims', 'moriarty', 'other'];
// Branch visibility filter: 0 = visible (default), 1 = faded, 2 = hidden
const BRANCH_STATE = {};
// Gilbert & Watson branch: once Dad's scan 5 (the Gilbert-Watson chart) is merged, the branch is drawn from its four oldest couples
// (ids are fixed, so renaming anyone never breaks the layout); before that, from Cyril as before.
const G5_ROOTS = [['P107', 6], ['P111', 6], ['P113', 5], ['P118', 6]];
// Default branch roots, computed from the complete dataset, including people loaded from live Supabase data.
// Filtered views derive their own roots from these defaults, so a hidden root must remain here to find its visible descendants.
function computeBaseRoots() {
  const filtered = typeof SF !== 'undefined' && !sfAll() && !sfNone();
  const rootPeople = filtered ? SF_P : P;
  const rootParents = filtered ? {} : parentFam;
  if (filtered) {
    SF_ORIGINAL.families.forEach(f => f.children.forEach(c => { if (!rootParents[c]) rootParents[c] = f.id; }));
  }
  const rootFind = (given, surname, midStart) => {
    if (!filtered) return findP(given, surname, midStart);
    const key = [given, surname == null ? '' : surname, midStart || ''].join('|');
    if (typeof ANCHORS !== 'undefined' && ANCHORS[key] && rootPeople.get(ANCHORS[key])) return rootPeople.get(ANCHORS[key]);
    return SF_ORIGINAL.people.find(p => p.given === given && (!surname || p.surname === surname || p.maidenName === surname) && (!midStart || (p.middle || '').startsWith(midStart)));
  };
  const gilbertRoots = G5_ROOTS.every(([id]) => rootPeople.has(id)) ? G5_ROOTS.map(([id, row]) => ({ tree: 'gilbert', pid: id, row })) : [{ tree: 'gilbert', pid: rootFind('Cyril', 'Gilbert').id, row: 8 }];
  const R_ROOTS = [['P216', 0], ['P168', 3], ['P250', 3], ['P183', 4], ['P181', 4], ['P185', 4], ['P155', 4], ['P191', 4], ['P193', 4], ['P162', 4], ['P195', 4], ['P197', 4], [rootPeople.has('P342') ? 'P342' : 'P223', rootPeople.has('P342') ? 3 : 4], ['P225', 4]];
  const richterRoots = R_ROOTS.every(([id]) => rootPeople.has(id)) ? R_ROOTS.map(([id, row]) => ({ tree: 'richter', pid: id, row })) : [{ tree: 'richter', pid: rootFind('Milan', 'Richter').id, row: 9 }];
  return [
    ...[
      ['dudman', 'P264', 3], // Jonathan Dudman ??? -> Thomas -> David
      ['dudman', 'P268', 3], // James Kemish ???
      ['dudman', 'P272', 4], // George Moody ???
      ['dudman', 'P273', 4], // Henry England ???
      ['dudman', 'P278', 4], // Charles Moody
      ['dudman', 'P318', 5], // Eliza Dudman of Brighton ???
      ['franklin', 'P040', 9], // Michael Franklin -> m. Joan Dudman (F014): Joan's family drawn as its own branch, Joan shown again as a married-out ghost
      ['baker', 'P295', 6],  // George Baker ???
      ['baker', 'P292', 6],  // Evan Long ???
      ['baker', 'P326', 5],  // Alfred Long ???
      ['gilbert', 'P307', 7], // Harry John Nash ???
      ['richter', 'P311', 0], // Jakub Šíma
      ['richter', 'P313', 4], // Josef Suntych
      ['richter', 'P315', 3], // František Wagenknecht
      ['richter', 'P345', 3], // Jan Podzimek -> Anna Podzimková
      ['richter', 'P347', 4], // František Opplt -> Karel Oplt
      ['richter', 'P213', 6], // Antonín Důras -> m. Kateřina Landová
      ['richter', 'P332', 8], // Josef "Pepa" Landa (Jemníky)
      // Tentative SOA Praha Fink lead (P349 Jaroslav Fink, 1875-1938): drawn from him when he is an ancestor of Miroslav Fink.
      ...(rootPeople.has('P349') ? [['fink', 'P349', 7]] : []),
      ...(!rootPeople.has('P339') ? [] : [['fink', 'P339', 9]]),    // Miroslav Fink -> Lenka & Alena Finková; redundant if drawn below Jaroslav Fink
      ['fink', 'P348', 9],    // Petr Karfík -> m. Alena Karfíková
      ['moriarty', 'P130', 10] // Lisa Moriarty -> Ryan Cox
    ].filter(([, pid]) => rootPeople.has(pid)).map(([tree, pid, row]) => ({ tree, pid, row })),
    ...(rootPeople.has('P264') ? [] : [{ tree: 'dudman', pid: rootFind('David', 'Dudman').id, row: 5 }]),
    ...gilbertRoots,
    { tree: 'tims', pid: rootFind('Gladis').id, row: 8 },
    ...richterRoots,
    { tree: 'moriarty', pid: rootFind('Christine', 'Moriarty').id, row: 9 }
  ];
}
// Layout-only view of parentFam (lpf): a parent family that no branch root can reach (e.g. a newly added parent, or a sibling group
// that has no parents yet) must not hide its children from the layout, so those people are drawn as ordinary unlinked cards instead.
// The relationship data itself (parentFam) is untouched, so profiles and "How are we related?" still see the real links.
const lpf = Object.assign({}, parentFam);
const owner = {};
function computeOwners() {
  D.families.forEach(f => {
    const wp = f.partners.filter(id => lpf[id]);
    if (wp.length === 0) owner[f.id] = null;
    else if (wp.length === 1) owner[f.id] = wp[0];
    else owner[f.id] = wp.find(id => P.get(id).gender === 'M') || wp[0];
  });
  // root families are owned by the chosen root person (or by the male/first partner)
  D.families.forEach(f => {
    if (owner[f.id] !== null) return;
    const root = rootsForOwnership().find(r => f.partners.includes(r.pid));
    owner[f.id] = root ? root.pid : (f.partners.find(id => P.get(id).gender === 'M') || f.partners[0]);
  });
  // Franklin branch: Michael Franklin (P040) owns his marriage to Joan Dudman (P039), so Sue, Philip and Chris and their families
  // are drawn from Michael as the Franklin branch; Joan stays on the Dudman tree and appears beside Michael as a ghost.
  D.families.forEach(f => {
    if (f.partners.includes('P040') && f.partners.includes('P039') && !lpf['P040'] && P.has('P040')) owner[f.id] = 'P040';
  });
}
function reachablePrimaries() {
  const seen = new Set();
  const walk = pid => { if (seen.has(pid)) return; seen.add(pid); (famsOf[pid] || []).forEach(fid => { if (owner[fid] === pid) FM.get(fid).children.forEach(walk); }); };
  rootsForOwnership().forEach(r => walk(r.pid));
  return seen;
}
function sfComputeLayoutLinks() {
  Object.keys(lpf).forEach(k => delete lpf[k]);
  Object.assign(lpf, parentFam);
  Object.keys(owner).forEach(k => delete owner[k]);
  for (let i = 0; i < 8; i++) {
    computeOwners();
    const R = reachablePrimaries(); let changed = false;
    Object.keys(lpf).forEach(pid => { if (lpf[pid] && !R.has(owner[lpf[pid]])) { delete lpf[pid]; changed = true; } });
    if (!changed) break;
  }
  computeOwners();
}
// Compute roots from the complete dataset, even when the current view is filtered.
let rootsBeingComputed = null;
function rootsForOwnership() { return rootsBeingComputed || ROOTS; }

function computeDefaultRoots() {
  const base = computeBaseRoots();
  const filtered = typeof SF !== 'undefined' && !sfAll() && !sfNone();
  const replaceMap = (m, entries) => { m.clear(); entries.forEach(([k, v]) => m.set(k, v)); };
  const replaceObj = (o, entries) => { Object.keys(o).forEach(k => delete o[k]); Object.assign(o, entries); };
  let saved = null;
  if (filtered) {
    saved = { people: D.people, families: D.families, P: [...P], FM: [...FM], parentFam: Object.assign({}, parentFam), famsOf: Object.assign({}, famsOf) };
    D.people = SF_ORIGINAL.people; D.families = SF_ORIGINAL.families;
    replaceMap(P, D.people.map(p => [p.id, p]));
    replaceMap(FM, D.families.map(f => [f.id, f]));
    const pf = {}, fo = {};
    D.families.forEach(f => {
      f.children.forEach(c => { if (!pf[c]) pf[c] = f.id; });
      f.partners.forEach(p => { (fo[p] = fo[p] || []).push(f.id); });
    });
    replaceObj(parentFam, pf); replaceObj(famsOf, fo);
  }
  const savedLpf = Object.assign({}, lpf), savedOwner = Object.assign({}, owner);
  try {
    const parentFamily = pid => {
      const f = FM.get(parentFam[pid]);
      return f && f.partners.some(x => P.has(x) && x !== pid) ? f : null;
    };
    const orderedPartners = f => f.partners.filter(x => P.has(x)).slice()
      .sort((a, b) => Number(P.get(b).gender === 'M') - Number(P.get(a).gender === 'M'));

    // One root draws both partners of a couple. Separate parental lines are drawn side by side,
    // using the existing dashed cards where the two lines meet.
    const climb = (pid, path = new Set()) => {
      const f = parentFamily(pid);
      if (!f || path.has(pid)) return [{ pid, depth: 0 }];
      const next = new Set(path); next.add(pid);
      const pars = orderedPartners(f).filter(x => x !== pid && !next.has(x));
      if (!pars.length) return [{ pid, depth: 0 }];
      const further = pars.filter(x => {
        const up = parentFamily(x);
        return up && up.partners.some(y => P.has(y) && y !== x && !next.has(y));
      });
      const tops = further.length
        ? further.flatMap(x => climb(x, next))
        : [{ pid: pars[0], depth: 0 }];
      return tops.map(t => ({ pid: t.pid, depth: t.depth + 1 }));
    };
    const rootsAbove = (pid, tree, row) => {
      const tops = climb(pid);
      const shift = Math.max(0, ...tops.map(t => t.depth - row));
      return tops.map(t => ({ tree, pid: t.pid, row: Math.max(0, row - t.depth + shift) }));
    };

    const simulate = roots => {
      rootsBeingComputed = roots;
      sfComputeLayoutLinks();
      const primary = new Map(), drawn = new Map(), families = new Set(), counts = new Map();
      roots.forEach((r, ri) => {
        const seen = new Set();
        const walk = (pid, row) => {
          if (seen.has(pid) || !P.has(pid)) return;
          seen.add(pid);
          counts.set(pid, (counts.get(pid) || 0) + 1);
          if (!primary.has(pid)) primary.set(pid, { ri, row, pid });
          if (!drawn.has(pid) || !drawn.get(pid).primary) drawn.set(pid, { ri, row, primary: true, pid });
          (famsOf[pid] || []).forEach(fid => {
            if (owner[fid] !== pid) return;
            families.add(fid);
            const f = FM.get(fid);
            const sp = f.partners.find(x => x !== pid);
            if (sp && !lpf[sp]) counts.set(sp, (counts.get(sp) || 0) + 1);
            if (sp && !drawn.has(sp)) drawn.set(sp, { ri, row, primary: false, ghost: !!lpf[sp], pid: sp });
            f.children.forEach(c => walk(c, row + 1));
          });
        };
        walk(r.pid, r.row);
      });
      return { primary, drawn, families, counts };
    };
    const preserves = (before, after) =>
      [...before.primary.keys()].every(id => after.primary.has(id) || (after.drawn.has(id) && !after.drawn.get(id).ghost)) &&
      [...before.drawn.keys()].every(id => after.drawn.has(id)) &&
      [...before.families].every(id => after.families.has(id));

    let roots = base.flatMap(r => parentFamily(r.pid) ? rootsAbove(r.pid, r.tree, r.row) : [Object.assign({}, r)]);
    const unique = new Set();
    roots = roots.filter(r => {
      if (unique.has(r.pid)) return false;
      unique.add(r.pid); return true;
    });

    const dedupe = () => {
      // Prefer removing roots that are themselves below other people.
      const candidates = roots.map((r, i) => ({ r, i }))
        .sort((a, b) => Number(!!parentFamily(b.r.pid)) - Number(!!parentFamily(a.r.pid)) || b.i - a.i)
        .map(x => x.r);
      let before = simulate(roots);
      candidates.forEach(r => {
        // A root drawn nowhere else cannot normally be removed without losing its person.
        if ((before.counts.get(r.pid) || 0) < 2) return;
        const remaining = roots.filter(x => x !== r);
        // Only remove a root when another root reaches the person, as a descendant or a spouse.
        const after = simulate(remaining);
        const cover = after.drawn.get(r.pid);
        if (!cover || cover.ghost) return;
        if (preserves(before, after)) { roots = remaining; before = after; }
      });
    };
    dedupe();

    // Add ancestor lines of married-in spouses and any other linked families that the roots cannot reach.
    const tried = new Set();
    for (let guard = 0; guard < D.families.length + D.people.length; guard++) {
      const state = simulate(roots);
      let added = false;
      const pending = D.families.filter(f => !state.families.has(f.id) && !tried.has(f.id));
      const connected = pending.filter(f => f.partners.concat(f.children).some(id => state.drawn.has(id)));
      if (!connected.length) break;
      // Parent links get first priority over additional marriages.
      connected.sort((a, b) =>
        Number(b.children.some(c => parentFam[c] === b.id && state.drawn.has(c))) -
        Number(a.children.some(c => parentFam[c] === a.id && state.drawn.has(c))));
      for (const f of connected) {
        const child = f.children.find(c => parentFam[c] === f.id && state.drawn.has(c));
        const anchorId = child || f.partners.find(id => state.drawn.has(id)) || f.children.find(id => state.drawn.has(id));
        const anchor = state.primary.get(anchorId) || state.drawn.get(anchorId);
        const anchorRoot = roots[anchor.ri];
        const options = [];
        if (child) options.push(rootsAbove(child, anchorRoot.tree, anchor.row));
        orderedPartners(f).forEach(id => options.push(rootsAbove(id, anchorRoot.tree, anchor.row)));
        for (const option of options) {
          const fresh = option.filter(o => !roots.some(r => r.pid === o.pid));
          if (!fresh.length) continue;
          const candidate = roots.slice();
          let insert = anchor.ri + 1;
          while (insert < candidate.length && candidate[insert]._attachedTo === anchorRoot.pid) insert++;
          fresh.forEach(o => { o._attachedTo = anchorRoot.pid; });
          candidate.splice(insert, 0, ...fresh);
          const after = simulate(candidate);
          const gains = [...after.families].some(id => !state.families.has(id)) || [...after.drawn.keys()].some(id => !state.drawn.has(id));
          if (gains && preserves(state, after)) {
            roots = candidate; added = true; break;
          }
        }
        if (added) break;
        tried.add(f.id);
      }
      if (!added) break;
      // A new root can make another family reachable; retry previously unsuccessful families.
      tried.clear();
    }
    dedupe();
    return roots.map(({ tree, pid, row }) => ({ tree, pid, row }));
  } finally {
    rootsBeingComputed = null;
    if (saved) {
      D.people = saved.people; D.families = saved.families;
      replaceMap(P, saved.P); replaceMap(FM, saved.FM);
      replaceObj(parentFam, saved.parentFam); replaceObj(famsOf, saved.famsOf);
    }
    replaceObj(lpf, savedLpf); replaceObj(owner, savedOwner);
  }
}

const ROOTS = computeDefaultRoots();
const SF_DEFAULT_ROOTS = ROOTS.map(r => Object.assign({}, r));
function refreshDefaultRoots() {
  const next = computeDefaultRoots();
  SF_DEFAULT_ROOTS.splice(0, SF_DEFAULT_ROOTS.length, ...next.map(r => Object.assign({}, r)));
}
function sfSetTreeRoots() {
  ROOTS.splice(0, ROOTS.length);
  if (sfAll() || sfNone()) {
    SF_DEFAULT_ROOTS.forEach(r => ROOTS.push(Object.assign({}, r)));
    sfComputeLayoutLinks();
    return;
  }
  const meta = SF_DEFAULT_META;
  const add = (pid, tree, row) => {
    if (!P.has(pid) || ROOTS.some(r => r.pid === pid)) return;
    const m = meta[pid] || { tree: tree || 'other', row: row == null ? 9 : row };
    ROOTS.push({ tree: tree || m.tree, pid, row: row == null ? m.row : row });
  };
  SF_DEFAULT_ROOTS.forEach(r => {
    if (P.has(r.pid)) {
      // If this original root is now below another visible root, keep the original structure
      // only when its parents are not part of another branch.
      add(r.pid, r.tree, r.row);
      // A visible ancestor may have a hidden generation below it. Start new roots at
      // the first visible people beyond that gap, keeping them in the same branch.
      const seen = new Set();
      const scan = (pid, gap) => {
        const key = pid + (gap ? ':gap' : ':visible');
        if (seen.has(key)) return;
        seen.add(key);
        SF_ORIGINAL.families.forEach(f => {
          if (!f.partners.includes(pid)) return;
          if (gap) f.partners.forEach(sp => {
            if (sp !== pid && P.has(sp) && !parentFam[sp]) add(sp, r.tree, (meta[sp] || r).row);
          });
          f.children.forEach(ch => {
            if (P.has(ch)) {
              if (gap) add(ch, r.tree, (meta[ch] || r).row);
              scan(ch, false);
            } else scan(ch, true);
          });
        });
      };
      scan(r.pid, false);
      return;
    }
    // Replace a hidden research root with the first visible descendants.
    const seen = new Set();
    const walk = pid => {
      if (seen.has(pid)) return;
      seen.add(pid);
      SF_ORIGINAL.families.forEach(f => {
        if (!f.partners.includes(pid)) return;
        f.partners.forEach(sp => {
          if (sp !== pid && P.has(sp) && !parentFam[sp]) add(sp, r.tree, (meta[sp] || r).row);
        });
        f.children.forEach(ch => {
          if (P.has(ch)) add(ch, r.tree, (meta[ch] || r).row);
          else walk(ch);
        });
      });
    };
    walk(r.pid);
  });
  if (sfFamilyOnly()) {
    const david = findP('David', 'Dudman');
    if (david && P.has(david.id)) {
      const i = ROOTS.findIndex(r => r.pid === david.id);
      if (i >= 0) ROOTS.splice(i, 1);
      ROOTS.unshift({ tree: 'dudman', pid: david.id, row: 5 });
    }
  }

  // Keep default roots that are themselves descendants only if no other root reaches them.
  sfComputeLayoutLinks();
  const initial = ROOTS.slice();
  ROOTS.splice(0, ROOTS.length);
  const covered = new Set();
  const cover = pid => {
    if (covered.has(pid)) return;
    covered.add(pid);
    (famsOf[pid] || []).forEach(fid => {
      if (owner[fid] !== pid) return;
      const f = FM.get(fid);
      f.partners.forEach(x => { if (x !== pid && !lpf[x]) covered.add(x); });
      f.children.forEach(cover);
    });
  };

  // Prefer people without visible parents, then preserve existing branch order.
  const ordered = initial.slice().sort((x, y) => Number(!!parentFam[x.pid]) - Number(!!parentFam[y.pid]));
  const chosen = new Set();
  ordered.forEach(r => {
    if (covered.has(r.pid)) return;
    chosen.add(r.pid);
    cover(r.pid);
  });
  initial.forEach(r => { if (chosen.has(r.pid)) ROOTS.push(r); });
  sfComputeLayoutLinks();

  // Any remaining linked group becomes its own branch; isolated people use the existing unlinked area.
  for (let guard = 0; guard <= D.people.length; guard++) {
    const R = reachablePrimaries();
    const drawn = new Set(R);
    R.forEach(pid => (famsOf[pid] || []).forEach(fid => {
      if (owner[fid] === pid) FM.get(fid).partners.forEach(x => drawn.add(x));
    }));
    const left = D.people.filter(p => !drawn.has(p.id));
    const linked = left.filter(p => parentFam[p.id] || (famsOf[p.id] || []).length);
    if (!linked.length) break;
    const next = linked.find(p => !parentFam[p.id]) ||
      linked.find(p => !FM.get(parentFam[p.id]).partners.some(x => linked.some(y => y.id === x))) ||
      linked[0];
    if (ROOTS.some(r => r.pid === next.id)) break;
    add(next.id);
    sfComputeLayoutLinks();
  }
}
const SF_DEFAULT_META = {};
sfComputeLayoutLinks();
function sortedKids(f) {
  const ys = f.children.map(c => yearOf(P.get(c), 'birth'));
  if (ys.every(y => y)) return f.children.slice().sort((a, b) => yearOf(P.get(a), 'birth') - yearOf(P.get(b), 'birth'));
  return f.children.slice();
}
const placedPrimary = new Set(), placedSpouse = new Set();
function buildUnit(pid, tree) {
  placedPrimary.add(pid);
  const u = { pid, tree, fams: [], pills: [] };
  (famsOf[pid] || []).forEach(fid => {
    const f = FM.get(fid);
    if (owner[fid] === pid) {
      const sp = f.partners.find(x => x !== pid) || null;
      const entry = { fid, spouse: sp, spouseGhost: !!(sp && lpf[sp]), children: [] };
      if (sp && !lpf[sp]) placedSpouse.add(sp);
      sortedKids(f).forEach(c => entry.children.push(buildUnit(c, tree)));
      u.fams.push(entry);
    } else {
      const other = f.partners.find(x => x !== pid);
      if (other) u.pills.push({ fid, other });
    }
  });
  return u;
}
function layoutUnit(u) {
  u.fams.forEach(f => f.children.forEach(layoutUnit));
  const spouseFams = u.fams.filter(f => f.spouse);
  spouseFams.forEach((f, i) => {
    const step = SW + SPG;
    f.off = spouseFams.length >= 2 ? (i === 0 ? -step : i * step) : step;
  });
  u.fams.forEach(f => { f.j = f.spouse ? f.off / 2 : 0; });
  let cur = 0, blocks = 0;
  u.fams.forEach(f => {
    if (!f.children.length) return;
    if (blocks++) cur += FAMG;
    const start = cur;
    f.children.forEach((c, i) => { if (i) cur += SIBG; c.rel = cur; cur += c.w; });
    f.bx0 = start; f.bx1 = cur;
    const first = f.children[0], last = f.children[f.children.length - 1];
    f.center = (first.rel + first.px + last.rel + last.px) / 2;
  });
  const kidsW = cur;
  const cards = [0].concat(spouseFams.map(f => f.off));
  const minC = Math.min(...cards) - SW / 2, maxC = Math.max(...cards) + SW / 2;
  const withKids = u.fams.filter(f => f.children.length);
  let px;
  if (withKids.length) px = withKids.reduce((s, f) => s + (f.center - f.j), 0) / withKids.length;
  else px = -minC;
  const left = Math.min(0, px + minC), right = Math.max(kidsW, px + maxC);
  const shift = -left;
  u.w = right - left;
  u.px = px + shift;
  u.fams.forEach(f => f.children.forEach(c => { c.rel += shift; }));
}
const cardsAll = [], edgesAll = [], pillsAll = [], instances = {};
function addCard(pid, s, row, role, tree) {
  // s = position along the spread axis (x when vertical, vertical centre when horizontal)
  const c = isH() ? { pid, s, row, x: LEFTX + row * COLW, y: s - CH / 2, role, tree } : { pid, s, row, x: s, y: TOPY + row * ROWH, role, tree };
  cardsAll.push(c); (instances[pid] = instances[pid] || []).push(c);
  return c;
}
function placeUnit(u, x0, row) {
  const pc = addCard(u.pid, x0 + u.px, row, 'primary', u.tree);
  u.pills.forEach((pl, i) => pillsAll.push({ card: pc, to: pl.other, text: `m. ${firstName(P.get(pl.other))} ${P.get(pl.other).surname || ''}`.trim(), idx: i, fid: pl.fid }));
  u.fams.forEach(f => {
    const fam = FM.get(f.fid);
    let sc = null;
    if (f.spouse) {
      sc = addCard(f.spouse, pc.s + f.off, row, f.spouseGhost ? 'ghost' : 'spouse', u.tree);
      if (f.spouseGhost) pillsAll.push({ card: sc, to: f.spouse, text: '\u2197 see their own family', idx: 0, fid: f.fid, ghostPill: true });
    }
    const e = { fid: f.fid, js: pc.s + f.j, a: pc, b: sc, kids: [], div: !!fam.divorced };
    f.children.forEach(c => { placeUnit(c, x0 + c.rel, row + 1); });
    e.kids = f.children.map(c => instances[c.pid].find(i => i.role === 'primary'));
    edgesAll.push(e);
  });
}
function buildAll() {
  const units = [];
  ROOTS.forEach(r => { const u = buildUnit(r.pid, r.tree); layoutUnit(u); units.push({ u, row: r.row, tree: r.tree }); });
  // anyone left over with no parents and no spouse role is shown as an unlinked name
  const orphans = D.people.filter(p => !placedPrimary.has(p.id) && !placedSpouse.has(p.id) && !lpf[p.id]);
  const treeBoxes = [];
  let x = 60;
  units.forEach(({ u, row, tree }) => {
    const x0 = x; placeUnit(u, x0, row);
    treeBoxes.push({ tree, x0, x1: x0 + u.w, row });
    x += u.w + TREEGAP;
  });
  if (orphans.length) {
    const x0 = x;
    if (isH()) orphans.forEach((p, i) => addCard(p.id, x0 + SW / 2 + Math.floor(i / 2) * (SW + 6), 9.2 + (i % 2) * 0.75, 'primary', 'other'));
    else orphans.forEach((p, i) => addCard(p.id, x0 + CW / 2 + (i % 2) * (CW + 20), 9 + Math.floor(i / 2) * 0.9 + 0.2, 'primary', 'other'));
    treeBoxes.push({ tree: 'other', x0, x1: x0 + 2 * CW + 20, row: 9 });
  }
  return treeBoxes;
}
const treeBoxes = buildAll();
cardsAll.forEach(c => { if (!SF_DEFAULT_META[c.pid] || c.role === 'primary') SF_DEFAULT_META[c.pid] = { tree: c.tree, row: c.row }; });
function resetLayout() {
  cardsAll.length = 0; edgesAll.length = 0; pillsAll.length = 0; treeBoxes.length = 0;
  Object.keys(instances).forEach(k => delete instances[k]);
  placedPrimary.clear(); placedSpouse.clear();
}
const missing = D.people.filter(p => !instances[p.id]);
if (missing.length) console.warn('People not drawn on the tree:', missing.map(p => p.id));

/* ================= Drawing ================= */
const SVGNS = 'http://www.w3.org/2000/svg';
function S(tag, attrs, parent) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
const world = $('#world'), svg = $('#treesvg');
const svgDefs = S('defs', {}, svg);
const cardPhotoClip = S('clipPath', { id: 'card-photo-clip' }, svgDefs);
const CARD_PHOTO_Y = (CH - 42) / 2;
S('rect', { x: 13, y: CARD_PHOTO_Y, width: 42, height: 42, rx: 8 }, cardPhotoClip);
const cardTextClip = S('clipPath', { id: 'card-text-clip-ph' }, svgDefs);
S('rect', { x: 60, y: 2, width: CW - 66, height: CH - 4 }, cardTextClip);
const gEdges = S('g', { id: 'edges' }, world), gLinks = S('g', { id: 'links' }, world), gBoxes = S('g', {}, world), gCards = S('g', { id: 'cards' }, world), gPills = S('g', {}, world);
world.insertBefore(gBoxes, gEdges);
const cardEls = [];

/* ================= Portrait thumbnails & focus crop ================= */
const TREE_PORTRAITS = {}; // pid -> { src, focus: { x, y, zoom }, caption, source }
const PORTRAIT_DIMS = new Map(); // src -> { w, h }

function normalizeFocus(f) {
  if (!f || typeof f !== 'object') return { x: 50, y: 50, zoom: 1 };
  const x = Math.max(0, Math.min(100, Number.isFinite(+f.x) ? +f.x : 50));
  const y = Math.max(0, Math.min(100, Number.isFinite(+f.y) ? +f.y : 50));
  const zoom = Math.max(1, Math.min(4, Number.isFinite(+f.zoom) ? +f.zoom : 1));
  return { x, y, zoom };
}

function computeFocusRect(natW, natH, boxSize, focus) {
  const f = normalizeFocus(focus);
  const w0 = natW > 0 ? natW : 1, h0 = natH > 0 ? natH : 1;
  let baseW, baseH;
  if (w0 >= h0) { baseH = boxSize; baseW = boxSize * (w0 / h0); }
  else { baseW = boxSize; baseH = boxSize * (h0 / w0); }
  const iw = baseW * f.zoom, ih = baseH * f.zoom;
  let left = boxSize / 2 - (f.x / 100) * iw;
  let top = boxSize / 2 - (f.y / 100) * ih;
  left = Math.max(boxSize - iw, Math.min(0, left));
  top = Math.max(boxSize - ih, Math.min(0, top));
  return { left, top, width: iw, height: ih };
}

function loadPortraitDims(src, cb) {
  if (!src) return;
  const cached = PORTRAIT_DIMS.get(src);
  if (cached) { cb(cached.w, cached.h); return; }
  const im = new Image();
  im.onload = () => {
    const dims = { w: im.naturalWidth || 1, h: im.naturalHeight || 1 };
    PORTRAIT_DIMS.set(src, dims);
    cb(dims.w, dims.h);
  };
  im.src = src;
}

function getPersonPortrait(pid) {
  if (TREE_PORTRAITS[pid] && TREE_PORTRAITS[pid].src) return TREE_PORTRAITS[pid];
  // Bundled family portraits (never parish register scans or church/place photos)
  if ((pid === 'P304' || pid === 'P305') && typeof histAsset === 'function') {
    return {
      src: histAsset(typeof TWIN_PHOTO_SRC === 'string' ? TWIN_PHOTO_SRC : 'media/history/cecil-cyril-baker.jpg'),
      focus: { x: 50, y: 36, zoom: 1.15 },
      caption: (typeof ftIsCz === 'function' && ftIsCz() && typeof TWIN_PHOTO_CAP_CZ !== 'undefined') ? TWIN_PHOTO_CAP_CZ : (typeof TWIN_PHOTO_CAP_EN !== 'undefined' ? TWIN_PHOTO_CAP_EN : ''),
      source: 'bundled'
    };
  }
  const p = P.get(pid);
  if (p && Array.isArray(p.historicalPhotos)) {
    const port = p.historicalPhotos.find(ph => ph && ph.portrait && ph.src);
    if (port) {
      const src = typeof histAsset === 'function' ? histAsset(port.src) : port.src;
      return { src, focus: normalizeFocus(port.focus), caption: port.caption || '', source: 'bundled' };
    }
  }
  return null;
}

function applySvgPortraitCrop(imgEl, bx, by, size, src, focus) {
  const dims = PORTRAIT_DIMS.get(src);
  if (dims) {
    const r = computeFocusRect(dims.w, dims.h, size, focus);
    imgEl.setAttribute('x', (bx + r.left).toFixed(2));
    imgEl.setAttribute('y', (by + r.top).toFixed(2));
    imgEl.setAttribute('width', r.width.toFixed(2));
    imgEl.setAttribute('height', r.height.toFixed(2));
    imgEl.setAttribute('preserveAspectRatio', 'none');
  } else {
    imgEl.setAttribute('x', bx);
    imgEl.setAttribute('y', by);
    imgEl.setAttribute('width', size);
    imgEl.setAttribute('height', size);
    imgEl.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    loadPortraitDims(src, (w, h) => {
      if (!imgEl.isConnected) return;
      const r = computeFocusRect(w, h, size, focus);
      imgEl.setAttribute('x', (bx + r.left).toFixed(2));
      imgEl.setAttribute('y', (by + r.top).toFixed(2));
      imgEl.setAttribute('width', r.width.toFixed(2));
      imgEl.setAttribute('height', r.height.toFixed(2));
      imgEl.setAttribute('preserveAspectRatio', 'none');
    });
  }
}

// Fit portrait-card text without cutting off names. Canvas measurement also works while the tree is hidden.
const cardMeasure = document.createElement('canvas').getContext('2d');
function fitPhotoCardText(g) {
  if (!g.classList.contains('has-photo') || !cardMeasure) return;
  const p = P.get(g.dataset.pid);
  g.querySelectorAll('.n1, .n2, .nmaiden, .n3, .star').forEach(el => {
    if (el.classList.contains('star')) el.setAttribute('style', 'font:700 10px var(--sans);fill:#b07d10');
    else el.style.removeProperty('font-size');
    el.removeAttribute('textLength');
    el.removeAttribute('lengthAdjust');
    if (!el.textContent) return;
    const cs = getComputedStyle(el);
    const size = parseFloat(cs.fontSize) || 12;
    const font = [cs.fontStyle, cs.fontWeight, cs.fontSize, cs.fontFamily].join(' ');
    const measure = text => { cardMeasure.font = font; return cardMeasure.measureText(text).width; };
    let width = measure(el.textContent);
    const x = Number(el.getAttribute('x'));
    const y = Number(el.getAttribute('y'));
    let right = CW - 7;
    const dot = g.querySelector('.cdot');
    if (dot && el.classList.contains('n1') && Number(dot.getAttribute('cy')) + 6 >= y - size && Number(dot.getAttribute('cy')) - 6 <= y + 3) right = CW - 21;
    const available = right - x;
    // Use the existing middle-initial convention when a full given name would become too small.
    if (el.classList.contains('n1') && p && p.given && p.middle && !el.textContent.includes('???') && size * available / width < 11) {
      const initials = p.middle.split(/\s+/).filter(Boolean).map(w => /[^A-Za-z\u00C0-\u024F]/.test(w) ? w : w[0] + '.').join(' ');
      const short = p.given + ' ' + initials;
      if (measure(short) < width) {
        el.textContent = short;
        width = measure(short);
      }
    }
    if (width > available + 0.2 && available > 0) {
      const fitted = Math.floor(size * available / width * 10) / 10;
      const minimum = 9.5;
      el.style.fontSize = Math.max(fitted, Math.min(size, minimum)) + 'px';
      if (fitted < minimum) {
        el.setAttribute('textLength', available.toFixed(1));
        el.setAttribute('lengthAdjust', 'spacingAndGlyphs');
      }
    }
  });
}

function applyCardPortrait(g, pid, treeColor) {
  if (!g) return;
  const old = g.querySelector('.card-photo-wrap');
  if (old) old.remove();
  const oldMaiden = g.querySelector('.nmaiden');
  if (oldMaiden) oldMaiden.remove();
  const port = getPersonPortrait(pid);
  const p = P.get(pid);
  const n1 = g.querySelector('.n1'), n2 = g.querySelector('.n2'), n3 = g.querySelector('.n3');
  const star = g.querySelector('.star'), dot = g.querySelector('.cdot');
  const lines = [n1, n2, n3].filter(Boolean);
  [...lines, star].filter(Boolean).forEach(el => {
    if (el.classList.contains('star')) el.setAttribute('style', 'font:700 10px var(--sans);fill:#b07d10');
    else el.style.removeProperty('font-size');
    el.removeAttribute('textLength');
    el.removeAttribute('lengthAdjust');
    el.removeAttribute('clip-path');
  });
  // Draw rebuilds the card, but refreshing a portrait can add or remove the maiden-name line.
  const names = p ? cardName(p) : null;
  if (names && n1 && n1.dataset.shortened) {
    n1.textContent = names[0];
    delete n1.dataset.shortened;
  }
  if (names && n2) {
    n2.classList.remove('card-literal-name');
    n2.textContent = names[1];
  }
  if (star) {
    star.setAttribute('x', CW - 22);
    star.setAttribute('y', 64);
    star.setAttribute('text-anchor', 'end');
  }
  if (dot) dot.setAttribute('cy', 13);
  if (!port) {
    g.classList.remove('has-photo');
    lines.forEach((el, i) => {
      el.setAttribute('x', 17);
      el.setAttribute('y', [30, 47, 64][i]);
    });
    return;
  }
  g.classList.add('has-photo');
  if (p && n2 && p.maidenName && p.maidenName !== p.surname && p.surname) {
    const clean = x => String(x).replace(/\s*\(\?\?\?\)/g, '').replace(/\s*\?\?\?/g, '').trim();
    const uncertain = names && ((names[0] + ' ' + names[1]).includes('???'));
    const surname = uncertain ? clean(p.surname) : p.surname;
    const maiden = uncertain ? clean(p.maidenName) : p.maidenName;
    n2.classList.add('card-literal-name');
    n2.textContent = (uncertain ? '??? ' : '') + surname;
    const maidenLine = S('text', { class: 'nmaiden', x: 61, y: 53, 'clip-path': 'url(#card-text-clip-ph)' });
    maidenLine.textContent = 'n\u00e9e ' + maiden;
    n2.insertAdjacentElement('afterend', maidenLine);
    lines.splice(2, 0, maidenLine);
  } else if (p && n2 && p.maidenName && p.maidenName !== p.surname && !p.surname) {
    n2.textContent = (names[1].startsWith('??? ') ? '??? ' : '') + 'n\u00e9e ' + p.maidenName.replace(/\s*\(\?\?\?\)|\s*\?\?\?/g, '').trim();
  }
  // Give the starting person's label its own line beside the portrait.
  if (star && lines.length < 4) {
    lines.push(star);
    star.setAttribute('text-anchor', 'start');
  } else if (star) {
    // Exceptional case: starting person also has a maiden name. Put the label on the bottom edge.
    star.setAttribute('y', CH + 13);
  }
  const ys = lines.length === 4 ? [17, 35, 53, 72] : [30, 47, 64];
  lines.forEach((el, i) => {
    el.setAttribute('x', 61);
    el.setAttribute('y', ys[i]);
    el.setAttribute('clip-path', 'url(#card-text-clip-ph)');
  });
  // On four-line cards, keep the confidence marker on the upper edge to leave room for the name.
  if (dot && lines.length === 4) dot.setAttribute('cy', 1);
  const pw = S('g', { class: 'card-photo-wrap' });
  const clipG = S('g', { 'clip-path': 'url(#card-photo-clip)' }, pw);
  S('rect', { x: 13, y: CARD_PHOTO_Y, width: 42, height: 42, rx: 8, fill: '#efe5d2' }, clipG);
  const im = S('image', { class: 'card-photo-img', href: port.src }, clipG);
  applySvgPortraitCrop(im, 13, CARD_PHOTO_Y, 42, port.src, port.focus);
  S('rect', { class: 'card-photo-ring', x: 13, y: CARD_PHOTO_Y, width: 42, height: 42, rx: 8, fill: 'none', stroke: treeColor || '#cdb690', 'stroke-width': 1.4 }, pw);
  if (dot) g.insertBefore(pw, dot); else g.appendChild(pw);
  fitPhotoCardText(g);
  if (n1 && names && n1.textContent !== names[0]) n1.dataset.shortened = '1';
}

window.addEventListener('ft-lang', () => {
  requestAnimationFrame(() => cardEls.forEach(g => fitPhotoCardText(g)));
});

function updateTreeCardPortrait(pid) {
  (instances[pid] || []).forEach(c => {
    if (c.el) applyCardPortrait(c.el, pid, (TREES[c.tree] || {}).color);
  });
}
function refreshPortraitsEverywhere() {
  // Tree cards plus every portrait avatar beside a name anywhere on the site.
  cardsAll.forEach(c => {
    if (c.el) applyCardPortrait(c.el, c.pid, (TREES[c.tree] || {}).color);
  });
  if (typeof hydratePortraitAvatars === 'function') hydratePortraitAvatars();
}

function refreshTreePortraits() {
  refreshPortraitsEverywhere();
}

/* ================= Smooth hover-zoom portrait pop-out ================= */
let hoverPopEl = null, hoverPopPid = null;
function hidePortraitPop() {
  hoverPopPid = null;
  if (hoverPopEl) hoverPopEl.classList.remove('show');
}
function showPortraitPop(cardEl, pid) {
  const port = getPersonPortrait(pid);
  if (!port || !cardEl) { hidePortraitPop(); return; }
  const treeKey = cardEl.getAttribute('data-tree') || 'other';
  if ((BRANCH_STATE[treeKey] || 0) === 2) { hidePortraitPop(); return; }
  const thumb = cardEl.querySelector('.card-photo-ring');
  if (!thumb) { hidePortraitPop(); return; }
  const box = $('#treebox');
  if (!box) return;
  if (!hoverPopEl) {
    hoverPopEl = document.createElement('div');
    hoverPopEl.id = 'card-photo-pop';
    hoverPopEl.className = 'card-photo-pop';
    hoverPopEl.innerHTML = '<div class="cpp-frame"><img alt=""></div><div class="cpp-name"></div>';
    box.appendChild(hoverPopEl);
  }
  const br = box.getBoundingClientRect();
  const tr = thumb.getBoundingClientRect();
  const popSize = Math.round(Math.max(96, Math.min(144, Math.max(tr.width, tr.height) * 2.15)));
  const cx = tr.left - br.left + tr.width / 2;
  const cy = tr.top - br.top + tr.height / 2;
  const left = Math.max(10, Math.min(br.width - popSize - 10, cx - popSize / 2));
  const top = Math.max(10, Math.min(br.height - popSize - 34, cy - popSize / 2));
  const t = TREES[treeKey] || { color: '#cdb690' };
  hoverPopEl.style.left = left + 'px';
  hoverPopEl.style.top = top + 'px';
  hoverPopEl.style.setProperty('--cpp-size', popSize + 'px');
  hoverPopEl.style.setProperty('--cpp-color', t.color);
  const frame = hoverPopEl.querySelector('.cpp-frame');
  const img = hoverPopEl.querySelector('img');
  const nm = hoverPopEl.querySelector('.cpp-name');
  const p = P.get(pid);
  nm.textContent = p ? fullName(p) : '';
  frame.style.width = popSize + 'px';
  frame.style.height = popSize + 'px';
  if (img.getAttribute('src') !== port.src) img.src = port.src;
  const applyHtmlCrop = (w, h) => {
    const r = computeFocusRect(w, h, popSize, port.focus);
    img.style.left = r.left.toFixed(1) + 'px';
    img.style.top = r.top.toFixed(1) + 'px';
    img.style.width = r.width.toFixed(1) + 'px';
    img.style.height = r.height.toFixed(1) + 'px';
  };
  const dims = PORTRAIT_DIMS.get(port.src);
  if (dims) applyHtmlCrop(dims.w, dims.h);
  else {
    img.style.left = '0px'; img.style.top = '0px'; img.style.width = popSize + 'px'; img.style.height = popSize + 'px';
    loadPortraitDims(port.src, (w, h) => { if (hoverPopPid === pid) applyHtmlCrop(w, h); });
  }
  hoverPopPid = pid;
  hoverPopEl.classList.add('show');
}


/* ================= Portrait avatars beside names across the site =================
   Every place that shows a person's name as a link/chip gets a small round portrait (when the person has one),
   using getPersonPortrait(pid) and the saved face-focus crop. Slots are marked data-portrait-pid so they can be
   refreshed whenever portraits load or change (refreshAllPortraits). */
var PAV_FAILED = new Set(); // portrait sources that failed to load: never show a broken image
var PAV_SIZES = { sm: 22, md: 34, lg: 60 };
var PAV_TARGETS = [
  ['.plink[data-pid]', 'pid', 'sm'],
  ['#results button[data-id]', 'id', 'md'],
  ['[data-va-person]', 'vaPerson', 'md'],
  ['[data-sn-person]', 'snPerson', 'md'],
  ['[data-jem-person]', 'jemPerson', 'sm']
];
function pavBranchColor(pid) {
  try {
    const list = (typeof instances !== 'undefined' && instances[pid]) || [];
    const prim = list.find(i => i.role === 'primary') || list[0];
    const t = prim && TREES[prim.tree];
    return (t && t.color) || '#cdb690';
  } catch (_) { return '#cdb690'; }
}
function pavCropImg(img, sizePx, src, focus) {
  const f = normalizeFocus(focus);
  const apply = (w, h) => {
    if (!img.isConnected && img.dataset.pavDone !== '1') { /* still fine to set styles */ }
    const r = computeFocusRect(w, h, sizePx, f);
    img.style.objectFit = 'fill';
    img.style.left = r.left.toFixed(2) + 'px';
    img.style.top = r.top.toFixed(2) + 'px';
    img.style.width = r.width.toFixed(2) + 'px';
    img.style.height = r.height.toFixed(2) + 'px';
    img.dataset.pavDone = '1';
  };
  const dims = PORTRAIT_DIMS.get(src);
  if (dims) { apply(dims.w, dims.h); return; }
  // Before the natural size is known: cover, centred on the saved focus point.
  img.style.left = '0px'; img.style.top = '0px'; img.style.width = '100%'; img.style.height = '100%';
  img.style.objectFit = 'cover';
  img.style.objectPosition = f.x + '% ' + f.y + '%';
  loadPortraitDims(src, (w, h) => { if (img.getAttribute('src') === src) apply(w, h); });
}
function pavMake(pid, size, port) {
  const el = document.createElement('span');
  el.className = 'pav pav-' + size;
  el.setAttribute('data-portrait-pid', pid);
  el.setAttribute('data-portrait-size', size);
  el.setAttribute('aria-hidden', 'true');
  const img = document.createElement('img');
  img.alt = '';
  img.draggable = false;
  img.decoding = 'async';
  el.appendChild(img);
  pavFill(el, pid, size, port);
  return el;
}
function pavFill(el, pid, size, port) {
  port = port || getPersonPortrait(pid);
  if (!port) return;
  const sizePx = PAV_SIZES[size] || PAV_SIZES.sm;
  el.style.setProperty('--pav-c', pavBranchColor(pid));
  const img = el.querySelector('img');
  const f = normalizeFocus(port.focus);
  const key = port.src + '|' + f.x + ',' + f.y + ',' + f.zoom;
  if (el.dataset.pavKey === key) return;
  el.dataset.pavKey = key;
  if (img.getAttribute('src') !== port.src) img.src = port.src;
  img.onerror = () => { PAV_FAILED.add(port.src); el.remove(); };
  pavCropImg(img, sizePx, port.src, f);
}
function pavSyncSlot(host, pid, size, before) {
  if (!host || !pid) return;
  let port = getPersonPortrait(pid);
  if (port && PAV_FAILED.has(port.src)) port = null;
  let slot = null;
  for (const ch of host.children) { if (ch.classList && ch.classList.contains('pav') && ch.parentNode === host) { slot = ch; break; } }
  if (!port) { if (slot) slot.remove(); return; }
  if (slot && slot.getAttribute('data-portrait-pid') !== pid) { slot.remove(); slot = null; }
  if (!slot) {
    slot = pavMake(pid, size, port);
    if (before) host.insertBefore(slot, before); else host.insertBefore(slot, host.firstChild);
  } else {
    if (slot.getAttribute('data-portrait-size') !== size) { slot.setAttribute('data-portrait-size', size); slot.className = 'pav pav-' + size; slot.dataset.pavKey = ''; }
    pavFill(slot, pid, size, port);
  }
}
function pavSyncProfileHeader() {
  const prof = document.getElementById('profile');
  const ph = document.getElementById('ph');
  if (!prof || !ph) return;
  const pid = prof.dataset.pid;
  const h3 = ph.querySelector('h3');
  if (!h3) return;
  let wrap = ph.querySelector('.ph-id');
  let port = pid ? getPersonPortrait(pid) : null;
  if (port && PAV_FAILED.has(port.src)) port = null;
  if (!port) {
    if (wrap) {
      const txt = wrap.querySelector('.ph-id-text');
      if (txt) while (txt.firstChild) wrap.parentNode.insertBefore(txt.firstChild, wrap);
      wrap.remove();
    }
    return;
  }
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.className = 'ph-id';
    const txt = document.createElement('div');
    txt.className = 'ph-id-text';
    ph.insertBefore(wrap, h3);
    let n = wrap.nextSibling;
    while (n) { const nx = n.nextSibling; if (n.nodeType === 1 && n.classList.contains('close')) { n = nx; continue; } txt.appendChild(n); n = nx; }
    wrap.appendChild(txt);
  }
  pavSyncSlot(wrap, pid, 'lg', wrap.firstChild);
}
function pavSyncViewingAs() {
  document.querySelectorAll('.va-context').forEach(ctx => {
    let a = null;
    try { a = (VA && VA.selected) || null; } catch (_) { a = null; }
    if (!a) return;
    // put the avatar right before the name: after the "Viewing as:" label text
    let port = getPersonPortrait(a);
    if (port && PAV_FAILED.has(port.src)) port = null;
    let slot = ctx.querySelector('.pav');
    if (!port) { if (slot) slot.remove(); return; }
    if (!slot) {
      slot = pavMake(a, 'sm', port);
      // insert after leading label text if present
      const first = ctx.firstChild;
      if (first && first.nodeType === 3) {
        const idx = first.nodeValue.indexOf(':');
        if (idx >= 0 && idx < first.nodeValue.length - 1) {
          const rest = first.splitText(idx + 1);
          ctx.insertBefore(slot, rest);
          if (rest.nodeValue.charAt(0) !== ' ') rest.nodeValue = ' ' + rest.nodeValue;
        } else ctx.insertBefore(slot, first);
      } else ctx.insertBefore(slot, first);
    } else {
      if (slot.getAttribute('data-portrait-pid') !== a) { slot.remove(); return pavSyncViewingAs(); }
      pavFill(slot, a, 'sm', port);
    }
  });
}
const SVGNS_PAV = 'http://www.w3.org/2000/svg';
function pavSyncTimeline() {
  document.querySelectorAll('g.tlp[data-pid]').forEach(g => {
    const pid = g.getAttribute('data-pid');
    const text = g.querySelector('text');
    if (!text) return;
    let port = getPersonPortrait(pid);
    if (port && PAV_FAILED.has(port.src)) port = null;
    let fo = g.querySelector('foreignObject.pav-fo');
    if (!port) {
      if (fo) { fo.remove(); if (text.dataset.pavX0 != null) text.setAttribute('x', text.dataset.pavX0); }
      return;
    }
    if (text.dataset.pavX0 == null) text.dataset.pavX0 = text.getAttribute('x');
    const x0 = parseFloat(text.dataset.pavX0) || 0;
    const y = (parseFloat(text.getAttribute('y')) || 11) - 11;
    const size = 16;
    if (!fo || fo.getAttribute('data-portrait-pid') !== pid) {
      if (fo) fo.remove();
      fo = document.createElementNS(SVGNS_PAV, 'foreignObject');
      fo.setAttribute('class', 'pav-fo');
      fo.setAttribute('data-portrait-pid', pid);
      fo.setAttribute('width', size);
      fo.setAttribute('height', size);
      fo.style.overflow = 'visible';
      fo.appendChild(pavMake(pid, 'xs', port));
      g.insertBefore(fo, text);
    } else {
      const slot = fo.querySelector('.pav');
      if (slot) pavFill(slot, pid, 'xs', port);
    }
    fo.setAttribute('x', x0);
    fo.setAttribute('y', y - 1);
    text.setAttribute('x', (x0 + size + 4).toFixed(1));
  });
}
var pavBusy = false;
function hydratePortraitAvatars() {
  if (pavBusy) return;
  pavBusy = true;
  try {
    PAV_TARGETS.forEach(([sel, key, size]) => {
      document.querySelectorAll(sel).forEach(el => {
        const pid = el.dataset[key];
        if (!pid || !/^P\d+$/.test(pid)) return;
        pavSyncSlot(el, pid, size);
      });
    });
    pavSyncProfileHeader();
    pavSyncViewingAs();
    pavSyncTimeline();
  } catch (err) {
    if (window.console && console.warn) console.warn('portrait avatars', err);
  } finally {
    pavBusy = false;
  }
}
function refreshAllPortraits() {
  if (typeof refreshTreePortraits === 'function') refreshTreePortraits();
  hydratePortraitAvatars();
}
var pavObserverStarted = false, pavScheduled = false;
function pavSchedule() {
  if (pavScheduled) return;
  pavScheduled = true;
  requestAnimationFrame(() => { pavScheduled = false; hydratePortraitAvatars(); });
}
function startPortraitAvatars() {
  if (pavObserverStarted || typeof MutationObserver !== 'function') { hydratePortraitAvatars(); return; }
  pavObserverStarted = true;
  const mo = new MutationObserver(muts => {
    // Ignore mutations that only touch avatar nodes themselves.
    const relevant = muts.some(m => {
      const t = m.target;
      if (t && t.nodeType === 1 && t.closest && t.closest('.pav, .pav-fo')) return false;
      if (m.type === 'attributes') return true;
      const nodes = [...m.addedNodes, ...m.removedNodes];
      return nodes.some(n => !(n.nodeType === 1 && n.classList && (n.classList.contains('pav') || n.classList.contains('pav-fo'))));
    });
    if (relevant) pavSchedule();
  });
  mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-pid'] });
  hydratePortraitAvatars();
}

/* ================= 3-State Branch Filter ================= */
function getBranchState(k) { return BRANCH_STATE[k] || 0; }
function setBranchState(k, st) {
  BRANCH_STATE[k] = ((st % 3) + 3) % 3;
  applyBranchFilter();
  if (typeof syncBranchChips === 'function') syncBranchChips();
}
function cycleBranchState(k) { setBranchState(k, getBranchState(k) + 1); }
function resetAllBranches() {
  Object.keys(BRANCH_STATE).forEach(k => { BRANCH_STATE[k] = 0; });
  applyBranchFilter();
  if (typeof syncBranchChips === 'function') syncBranchChips();
}
function hideAllBranches() {
  Object.keys(TREES).forEach(k => { BRANCH_STATE[k] = 2; });
  applyBranchFilter();
  if (typeof syncBranchChips === 'function') syncBranchChips();
}
function allBranchesHidden() {
  const present = new Set(cardsAll.map(c => c.tree));
  const keys = Object.keys(TREES).filter(k => present.has(k));
  return keys.length > 0 && keys.every(k => getBranchState(k) === 2);
}
function anyBranchFiltered() {
  return Object.values(BRANCH_STATE).some(v => v === 1 || v === 2);
}
function applyBranchFilter() {
  const applyEl = (el, k) => {
    const st = getBranchState(k);
    el.classList.toggle('br-faded', st === 1);
    el.classList.toggle('br-hidden', st === 2);
  };
  gCards.querySelectorAll('[data-tree]').forEach(el => applyEl(el, el.getAttribute('data-tree')));
  gEdges.querySelectorAll('[data-tree]').forEach(el => applyEl(el, el.getAttribute('data-tree')));
  gBoxes.querySelectorAll('[data-tree]').forEach(el => applyEl(el, el.getAttribute('data-tree')));
  gPills.querySelectorAll('[data-tree]').forEach(el => applyEl(el, el.getAttribute('data-tree')));
  gLinks.querySelectorAll('.xlink').forEach(el => {
    const sa = getBranchState(el.getAttribute('data-tree-a'));
    const sb = getBranchState(el.getAttribute('data-tree-b'));
    el.classList.toggle('br-hidden', sa === 2 || sb === 2);
    el.classList.toggle('br-faded', sa !== 2 && sb !== 2 && (sa === 1 || sb === 1));
  });
  hidePortraitPop();
}

function drawTree() {
  [gEdges, gLinks, gBoxes, gCards, gPills].forEach(g => { while (g.firstChild) g.removeChild(g.firstChild); });
  cardEls.length = 0;
  const labelled = new Set();
  treeBoxes.forEach(tb => {
    if (labelled.has(tb.tree)) return; labelled.add(tb.tree);
    const t = TREES[tb.tree];
    const rootCard = cardsAll.find(c => c.tree === tb.tree && c.role === 'primary' && c.row === tb.row);
    let lx, ly, anchor = 'start';
    if (!isH()) { lx = rootCard ? rootCard.x - CW / 2 : tb.x0; ly = TOPY + tb.row * ROWH - 30; }
    else if (rootCard) { lx = rootCard.x - CW / 2 - 14; ly = rootCard.y + CH / 2 + 5; anchor = 'end'; }
    else { lx = LEFTX + tb.row * COLW - CW / 2; ly = tb.x0 + 4; }
    const lbl = S('text', { x: lx, y: ly, class: 'treelabel', 'text-anchor': anchor, 'data-tree': tb.tree }, gBoxes); lbl.textContent = t.label; lbl.setAttribute('fill', t.color);
    lbl.style.fill = t.color;
  });
  // edges (vertical: couple line is horizontal, children hang below; horizontal: couple line is vertical, children go out to the right with elbow connectors)
  edgesAll.forEach(e => {
    const cls = 'edge' + (e.div ? ' div' : '');
    const treeKey = e.a.tree;
    const H = isH();
    const jx = H ? e.a.x : e.js, jy = H ? e.js : e.a.y + CH / 2;
    if (e.b) {
      if (!H) {
        const x1 = Math.min(e.a.x, e.b.x) + CW / 2, x2 = Math.max(e.a.x, e.b.x) - CW / 2;
        S('line', { x1, x2, y1: jy, y2: jy, class: cls, 'data-tree': treeKey }, gEdges);
      } else {
        const y1 = Math.min(e.a.y, e.b.y) + CH, y2 = Math.max(e.a.y, e.b.y);
        S('line', { x1: jx, x2: jx, y1, y2, class: cls, 'data-tree': treeKey }, gEdges);
      }
      S('circle', { cx: jx, cy: jy, r: 5, class: 'mjoin', 'data-tree': treeKey }, gEdges);
      const fam = FM.get(e.fid), md = parseDate(fam.marriage && fam.marriage.date);
      if (md && md.y) {
        const t = H ? S('text', { x: jx + 11, y: jy - 6, class: 'mtext', 'text-anchor': 'start', 'data-tree': treeKey }, gEdges) : S('text', { x: jx, y: jy - 10, class: 'mtext', 'data-tree': treeKey }, gEdges);
        t.textContent = 'm. ' + md.y + (String(md.raw).includes('???') ? '???' : '');
      }
    }
    if (e.kids.length) {
      let d;
      if (!H) {
        const startY = e.b ? jy : e.a.y + CH;
        const busY = e.a.y + CH + 40;
        const xs = e.kids.map(k => k.x).concat([jx]);
        const minX = Math.min(...xs), maxX = Math.max(...xs);
        d = `M${jx},${startY}V${busY}`;
        if (maxX > minX) d += `M${minX},${busY}H${maxX}`;
        e.kids.forEach(k => { d += `M${k.x},${busY}V${k.y}`; });
      } else {
        const startX = e.b ? jx : e.a.x + CW / 2;
        const busX = e.a.x + CW / 2 + 46;
        const ys = e.kids.map(k => k.y + CH / 2).concat([jy]);
        const minY = Math.min(...ys), maxY = Math.max(...ys);
        d = `M${startX},${jy}H${busX}`;
        if (maxY > minY) d += `M${busX},${minY}V${maxY}`;
        e.kids.forEach(k => { d += `M${busX},${k.y + CH / 2}H${k.x - CW / 2}`; });
      }
      S('path', { d, class: 'edge', 'data-tree': treeKey }, gEdges);
    }
  });
  // cards
  cardsAll.forEach(c => {
    const p = P.get(c.pid), t = TREES[c.tree] || TREES.other;
    const g = S('g', { class: `card ${c.role}`, 'data-pid': c.pid, 'data-tree': c.tree, transform: `translate(${c.x - CW / 2},${c.y})`, tabindex: 0, role: 'button', 'aria-label': fullName(p) }, gCards);
    S('rect', { class: 'bg', width: CW, height: CH, rx: 11, stroke: t.color }, g);
    S('rect', { class: 'strip', width: 9, height: CH, rx: 5, fill: t.color }, g);
    S('rect', { width: 5, height: CH, x: 4, fill: t.color }, g);
    const [l1, l2] = cardName(p);
    const a = S('text', { class: 'n1', x: 17, y: 30 }, g); a.textContent = l1;
    const b = S('text', { class: 'n2', x: 17, y: 47 }, g); b.textContent = l2;
    const cc = S('text', { class: 'n3', x: 17, y: 64 }, g); cc.textContent = lifeYears(p);
    const lv = levelOf(p);
    const col = { confirmed: '#3b7a4b', probable: '#b9801f', likely: '#c0902f', uncertain: '#a63d2f', unlinked: '#6f6a62', scans: '#7b5a3c', mft: '#5c6f8f', keith: '#2f6b66', corrected: '#1f7a8c', added: '#1f7a8c' }[lv];
    S('circle', { class: 'cdot', cx: CW - 12, cy: 13, r: 5.5, fill: col }, g);
    if (c.pid === KEITH_ID) { const st = S('text', { x: CW - 22, y: 64, class: 'star', 'font-size': 13, 'text-anchor': 'end' }, g); st.textContent = 'start person'; st.setAttribute('style', 'font:700 10px var(--sans);fill:#b07d10'); }
    c.el = g; cardEls.push(g);
    const tt = S('title', {}, g); tt.textContent = fullName(p) + ' – ' + LEVELS[lv][0];
    pvDrawBadge(g, c.pid);
    applyCardPortrait(g, c.pid, t.color);
    if (sfResearchOnly()) {
      if (SF.connectors.has(c.pid)) {
        g.classList.add('sf-connector');
        cc.textContent = 'Connecting relative';
        fitPhotoCardText(g);
        tt.textContent = fullName(p) + ' – connecting relative; no researched details';
      } else g.classList.add('sf-researched');
    }
  });
  // pills
  pillsAll.forEach(pl => {
    const w = 128, h = 19;
    const x = pl.card.x - w / 2, y = pl.card.y + CH + 5 + (pl.idx || 0) * 24;
    const g = S('g', { class: 'pill', 'data-go': pl.to, 'data-tree': pl.card.tree, transform: `translate(${x},${y})`, role: 'button' }, gPills);
    S('rect', { width: w, height: h }, g);
    const t = S('text', { x: w / 2, y: 13.5 }, g);
    t.textContent = pl.text.length > 22 ? pl.text.slice(0, 21) + '…' : pl.text;
    pl.el = g;
  });
  // cross-tree links: from every ghost to the person's own card
  cardsAll.filter(c => c.role === 'ghost').forEach(gh => {
    const prim = instances[gh.pid].find(i => i.role === 'primary');
    if (!prim) return;
    const x1 = gh.x, y1 = gh.y + CH + 28, x2 = prim.x, y2 = prim.y + CH + 28;
    const dx = Math.abs(x2 - x1);
    S('path', { class: 'xlink', 'data-tree-a': gh.tree, 'data-tree-b': prim.tree, d: `M${x1},${y1} C${x1},${y1 + 70 + dx * 0.04} ${x2},${y2 + 70 + dx * 0.04} ${x2},${y2}` }, gLinks);
  });
  applyBranchFilter();
  if (typeof syncBranchChips === 'function') syncBranchChips();
}
const KEITH_ID = findP('Keith', 'Dudman').id;
drawTree();
function rebuildTree() {
  refreshDefaultRoots();
  if (typeof sfSetTreeRoots === 'function') sfSetTreeRoots();
  resetLayout(); applyMetrics();
  buildAll().forEach(b => treeBoxes.push(b)); drawTree();
  if (typeof sfSyncRatio === 'function') sfSyncRatio();
}

/* legend + jump chips */
(function () {
  const lg = $('#legend');
  lg.innerHTML = '<b>Colours show the branch</b><div class="row">' +
    Object.entries(TREES).filter(([k]) => k !== 'other').map(([k, t]) => `<span><span class="sw" style="border-color:${t.color};background:${t.color}22"></span>${esc(t.label.split(' (')[0])}</span>`).join('') +
    '</div><div class="row"><span><span class="sw" style="border-color:#999;border-style:dashed"></span>dashed card = same person shown again (married in); the dashed teal line leads to their own family</span></div>' +
    '<div class="row"><span>Dot: <span style="color:#3b7a4b">&#9679;</span> confirmed &middot; <span style="color:#b9801f">&#9679;</span> probable/likely &middot; <span style="color:#a63d2f">&#9679;</span> uncertain (needs checking) &middot; <span style="color:#1f7a8c">&#9679;</span> corrected/added online &middot; <span style="color:#7b5a3c">&#9679;</span> Mum &amp; Dad\u2019s scans &middot; <span style="color:#2f6b66">&#9679;</span> Keith &middot; <span style="color:#5c6f8f">&#9679;</span> old file</span></div>';
  lg.insertAdjacentHTML('afterbegin', '<div id="pv-legend" class="pr-manual">' + pvLegend() + '</div>');
  lg.insertAdjacentHTML('afterbegin', '<button type="button" class="legend-close" aria-label="Close legend" title="Close legend">&times;</button>');
})();
function legendToggleButtons() {
  return $$('#jump .chip.tog').filter(b => b.dataset.legendToggle === '1' || /^(Legend|Legenda)$/.test(b.textContent.trim()));
}
function closeLegend() {
  const lg = $('#legend');
  if (lg) lg.classList.remove('show');
  legendToggleButtons().forEach(b => b.classList.remove('on'));
}
// Keep the legend just below the branch toolbar, which can wrap onto several rows.
function placeLegend() {
  const lg = $('#legend'), j = $('#jump'), box = $('#treebox');
  if (!lg || !j || !box) return;
  const jr = j.getBoundingClientRect(), br = box.getBoundingClientRect();
  if (!jr.height || !br.height) return;
  lg.style.top = Math.max(8, Math.round(jr.bottom - br.top + 8)) + 'px';
}
window.addEventListener('resize', () => { if ($('#legend') && $('#legend').classList.contains('show')) placeLegend(); });
function syncLegendCloseLabel() {
  const b = $('#legend .legend-close');
  if (!b) return;
  const cz = typeof ftIsCz === 'function' && ftIsCz();
  const t = cz ? 'Zavřít legendu' : 'Close legend';
  b.setAttribute('aria-label', t); b.title = t;
}
(function legendDismiss() {
  const lg = $('#legend');
  if (!lg) return;
  lg.addEventListener('click', e => { if (e.target.closest('.legend-close')) { e.stopPropagation(); closeLegend(); } });
  new MutationObserver(() => { if (lg.classList.contains('show')) placeLegend(); }).observe(lg, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('click', e => {
    if (!lg.classList.contains('show')) return;
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (lg.contains(t)) return;
    if (legendToggleButtons().some(b => b.contains(t))) return;
    closeLegend();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lg.classList.contains('show')) closeLegend();
  });
})();
window.addEventListener('ft-lang', () => { syncLegendCloseLabel(); hydratePortraitAvatars(); });
syncLegendCloseLabel();

/* ================= Pan & zoom ================= */
function PanZoom(el, apply, opt) {
  opt = opt || {};
  const s = { x: 0, y: 0, k: 1 }, min = opt.min || 0.04, max = opt.max || 4;
  const pts = new Map(); let moved = false, startDist = 0, startK = 1, anim = 0, downPos = null, lastMid = null, tgt = null, lastTrackpad = 0, gestK = 1;
  const clampK = k => Math.max(min, Math.min(max, k));
  const set = (x, y, k) => { s.x = x; s.y = y; s.k = clampK(k); apply(s); };
  const stop = () => { cancelAnimationFrame(anim); tgt = null; };
  function zoomAt(cx, cy, f) {
    const r = el.getBoundingClientRect();
    const px = cx - r.left, py = cy - r.top;
    const k2 = clampK(s.k * f), ff = k2 / s.k;
    set(px - (px - s.x) * ff, py - (py - s.y) * ff, k2);
  }
  // Wheel: pinch on a Mac trackpad (ctrlKey) and a classic mouse wheel zoom under the cursor;
  // two-finger trackpad scrolling pans in BOTH directions.
  el.addEventListener('wheel', e => {
    e.preventDefault(); stop();
    let dx = e.deltaX, dy = e.deltaY;
    if (e.deltaMode === 1) { dx *= 33; dy *= 33; } else if (e.deltaMode === 2) { dx *= el.clientWidth; dy *= el.clientHeight; }
    if (e.ctrlKey || e.metaKey) { zoomAt(e.clientX, e.clientY, Math.exp(-dy * (Math.abs(dy) >= 50 ? 0.0025 : 0.01))); return; }
    const now = performance.now();
    const wd = e.wheelDeltaY;
    const mouseLike = dx === 0 && (e.deltaMode !== 0 || (Number.isInteger(dy) && Math.abs(dy) >= 50 && (!wd || wd % 120 === 0)));
    if (!mouseLike) lastTrackpad = now;
    if (mouseLike && now - lastTrackpad > 450) zoomAt(e.clientX, e.clientY, Math.exp(-dy * 0.0016));
    else set(s.x - dx, s.y - dy, s.k);
  }, { passive: false });
  // Safari trackpad pinch
  el.addEventListener('gesturestart', e => { e.preventDefault(); gestK = s.k; });
  el.addEventListener('gesturechange', e => { e.preventDefault(); zoomAt(e.clientX, e.clientY, (gestK * e.scale) / s.k); });
  el.addEventListener('gestureend', e => e.preventDefault());
  el.addEventListener('pointerdown', e => {
    if (e.button && e.button !== 0) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) { moved = false; downPos = { x: e.clientX, y: e.clientY }; }
    if (pts.size === 2) { const [a, b] = [...pts.values()]; startDist = Math.hypot(a.x - b.x, a.y - b.y) || 1; startK = s.k; lastMid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; moved = true; }
    stop();
  });
  window.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId);
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) {
      if (!moved && Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 5) { moved = true; el.classList.add('drag'); }
      if (moved) set(s.x + e.clientX - prev.x, s.y + e.clientY - prev.y, s.k);
    } else if (pts.size === 2) {
      // pinch to zoom around the fingers' midpoint, and drag the midpoint to pan at the same time
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1, mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      zoomAt(mid.x, mid.y, (startK * d / startDist) / s.k);
      if (lastMid) set(s.x + mid.x - lastMid.x, s.y + mid.y - lastMid.y, s.k);
      lastMid = mid;
    }
  });
  const up = e => { pts.delete(e.pointerId); if (pts.size < 2) lastMid = null; if (pts.size === 1) { const [a] = [...pts.values()]; downPos = { x: a.x, y: a.y }; } if (!pts.size) setTimeout(() => el.classList.remove('drag'), 0); };
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  el.addEventListener('dblclick', e => { if (!e.target.closest('.card,.pill')) zoomAt(e.clientX, e.clientY, 1.6); });
  const api = {
    s, set, zoomAt, min, max, wasDrag: () => moved,
    zoomBy(f) { // smooth button zoom around the middle of the canvas; repeated presses build on the previous target
      const r = el.getBoundingClientRect(), b = tgt || { x: s.x, y: s.y, k: s.k };
      const px = r.width / 2, py = r.height / 2, k2 = clampK(b.k * f), ff = k2 / b.k;
      api.animateTo(px - (px - b.x) * ff, py - (py - b.y) * ff, k2, 220);
    },
    animateTo(x, y, k, ms) {
      cancelAnimationFrame(anim);
      if (ms === 0) { tgt = null; set(x, y, k); return; }
      k = clampK(k);
      const from = { x: s.x, y: s.y, k: s.k }, t0 = performance.now(); ms = ms == null ? 450 : ms;
      tgt = { x, y, k };
      const tick = t => {
        const q = Math.min(1, (t - t0) / ms), e = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
        const lk = Math.exp(Math.log(from.k) + (Math.log(k) - Math.log(from.k)) * e);
        set(from.x + (x - from.x) * e, from.y + (y - from.y) * e, lk);
        if (q < 1) anim = requestAnimationFrame(tick); else tgt = null;
      };
      anim = requestAnimationFrame(tick);
    },
    fitBox(b, pad, ms, maxK) {
      const r = el.getBoundingClientRect();
      pad = pad == null ? 50 : pad;
      const k = Math.min((r.width - 2 * pad) / b.w, (r.height - 2 * pad) / b.h, maxK || 1.1);
      const x = r.width / 2 - (b.x + b.w / 2) * k, y = r.height / 2 - (b.y + b.h / 2) * k;
      if (ms === 0) set(x, y, k); else api.animateTo(x, y, k, ms);
    }
  };
  return api;
}
const treeBox = $('#treebox');
const tpz = PanZoom(treeBox, s => {
  world.setAttribute('transform', `translate(${s.x},${s.y}) scale(${s.k})`);
  const z = document.getElementById('zpct'); if (z) z.textContent = Math.round(s.k * 100) + '%';
}, { min: 0.04, max: 4 });
function bboxOf(cards, extraBottom) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  cards.forEach(c => { x0 = Math.min(x0, c.x - CW / 2); x1 = Math.max(x1, c.x + CW / 2); y0 = Math.min(y0, c.y); y1 = Math.max(y1, c.y + CH + (extraBottom || 30)); });
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}
function personUnitCards(pid) {
  // the person's own card, their spouses, children and grandchildren nearby
  const set = new Set([pid]);
  (famsOf[pid] || []).forEach(fid => { const f = FM.get(fid); f.partners.concat(f.children).forEach(x => set.add(x)); });
  return cardsAll.filter(c => set.has(c.pid));
}
function descendantCards(pid) {
  const set = new Set(), walk = id => { if (set.has(id)) return; set.add(id); (famsOf[id] || []).forEach(fid => { const f = FM.get(fid); f.partners.forEach(x => set.add(x)); f.children.forEach(walk); }); };
  walk(pid);
  return cardsAll.filter(c => set.has(c.pid));
}
const allBox = () => { const vis = cardsAll.filter(c => getBranchState(c.tree) !== 2); const b = bboxOf(vis.length ? vis : cardsAll); if (isH() && b.x > 20) { b.w += b.x - 20; b.x = 20; } return b; }; // horizontal: keep the branch names (left of the first generation) in view
function showAll(ms) { treeBox.getBoundingClientRect(); const b = allBox(); tpz.fitBox({ x: b.x - 40, y: isH() ? b.y - 40 : 0, w: b.w + 80, h: isH() ? b.h + 80 : b.h + TOPY }, 20, ms, 1); }
function showKeithFamily(ms) { if (!findP('Alan', 'Dudman')) { showAll(ms); return; } tpz.fitBox(bboxOf(descendantCards(findP('Alan', 'Dudman').id).filter(c => c.tree === 'dudman')), 40, ms, 1); }
// where the visible middle of the canvas is (the profile panel covers part of it on desktop; the bottom sheet covers the lower part on a phone)
function viewCentre() {
  const r = treeBox.getBoundingClientRect(), open = $('#profile').classList.contains('open'), mobile = window.innerWidth <= 700;
  return { r, cx: (open && !mobile) ? (r.width - 440) / 2 : r.width / 2, cy: (open && mobile) ? r.height * 0.18 : r.height / 2 };
}
function primaryInst(pid) { return (instances[pid] || []).find(i => i.role === 'primary') || (instances[pid] || [])[0]; }
function focusPerson(pid, ms) {
  const inst = primaryInst(pid);
  if (!inst) return;
  if (getBranchState(inst.tree) === 2) setBranchState(inst.tree, 0);
  const { r, cx, cy } = viewCentre();
  const H = isH();
  const near = personUnitCards(pid).filter(c => Math.abs(c.x - inst.x) < (H ? 450 : 700) && Math.abs(c.y - inst.y) < (H ? 700 : 400));
  const b = bboxOf(near.length ? near : [inst]);
  let k = Math.min((r.width - 100) / b.w, (r.height - 140) / b.h, 1);
  k = Math.max(k, Math.min(0.75, (r.width - 40) / (CW * 2)));
  tpz.animateTo(cx - inst.x * k, cy - (inst.y + CH / 2) * k, k, ms);
}
// Branch jump chips: always land on the branch, whatever source filter is on.
// 1) preferred anchor visible -> focus it (or the chip's own view); 2) else fit the branch's visible cards;
// 3) else the branch is hidden by the filter: turn the missing source back on, rebuild, and zoom to the branch.
function jumpBranchNote(en, cs) {
  let n = document.getElementById('jumpnote');
  if (!n) { n = document.createElement('div'); n.id = 'jumpnote'; n.setAttribute('role', 'status'); treeBox.appendChild(n); }
  n.setAttribute('data-en', en); n.setAttribute('data-cs', cs);
  n.textContent = (document.documentElement.lang === 'cs') ? cs : en;
  n.classList.add('show'); clearTimeout(jumpBranchNote.t);
  jumpBranchNote.t = setTimeout(() => n.classList.remove('show'), 4200);
}
function jumpToBranch(treeKey, preferredPersonFinder, opts) {
  opts = opts || {};
  if (getBranchState(treeKey) === 2) setBranchState(treeKey, 0);
  const land = () => {
    const p = typeof preferredPersonFinder === 'function' ? preferredPersonFinder() : null;
    // focusPerson centres on the person's primary card, so only use it when that card is in this branch
    // (otherwise, e.g. Christine Moriarty shown only as a married-in card, fit the branch's own cards instead).
    const prim = p && (instances[p.id] || []).find(i => i.role === 'primary');
    const inBranch = !!(prim && prim.tree === treeKey);
    if (p && primaryInst(p.id) && (inBranch || opts.keithView)) {
      if (opts.keithView && findP('Alan', 'Dudman') && primaryInst(findP('Alan', 'Dudman').id)) showKeithFamily(500);
      else focusPerson(p.id);
      return true;
    }
    const cs = cardsAll.filter(c => c.tree === treeKey);
    if (cs.length) { treeBox.getBoundingClientRect(); tpz.fitBox(bboxOf(cs), 40, 500, 1); return true; }
    return false;
  };
  if (land()) return;
  if (typeof sfSet !== 'function' || typeof SF === 'undefined') return;
  const turnedFamily = !SF.family, turnedResearch = !SF.research;
  if (!turnedFamily && !turnedResearch) return;
  sfSet(true, true);
  land();
  const what = turnedFamily && turnedResearch ? ['Family info and Researched info', 'Rodinné informace a informace z výzkumu']
    : turnedFamily ? ['Family info', 'Rodinné informace'] : ['Researched info', 'Informace z výzkumu'];
  jumpBranchNote('Turned ' + what[0] + ' back on to show this branch.', 'Pro zobrazení této větve bylo znovu zapnuto: ' + what[1] + '.');
}
// "Zoom in here": close-up (about 1.6x to 2x) on a person and their immediate family (parents, partners, children)
function zoomHere(pid, opts) {
  opts = opts || {};
  const inst = primaryInst(pid);
  if (!inst) return;
  if (opts.closeDrawer && window.innerWidth <= 700) $('#profile').classList.remove('open');
  const ids = new Set([pid]);
  (typeof parentsOf === 'function' ? parentsOf(pid) : []).forEach(x => ids.add(x));
  (typeof spousesOf === 'function' ? spousesOf(pid) : []).forEach(x => ids.add(x));
  (typeof childrenOf === 'function' ? childrenOf(pid) : []).forEach(x => ids.add(x));
  const fam = [];
  ids.forEach(id => { const list = instances[id] || []; if (!list.length) return; fam.push(list.slice().sort((a, b) => Math.hypot(a.x - inst.x, a.y - inst.y) - Math.hypot(b.x - inst.x, b.y - inst.y))[0]); });
  const b = bboxOf(fam);
  const { r, cx, cy } = viewCentre();
  const kfit = Math.min((r.width - 60 - (window.innerWidth > 700 ? 0 : 0)) / b.w, (r.height - 120) / b.h);
  const k = Math.max(1.6, Math.min(2.0, kfit));
  tpz.animateTo(cx - inst.x * k, cy - (inst.y + CH / 2) * k, k, opts.ms == null ? 600 : opts.ms);
  markSelection(pid);
}
let selPid = null;
function markSelection(pid, hlSet) {
  cardEls.forEach(el => el.classList.remove('sel', 'kin'));
  selPid = pid;
  if (pid) {
    const kin = new Set();
    const pf = parentFam[pid]; if (pf) FM.get(pf).partners.forEach(x => kin.add(x));
    (famsOf[pid] || []).forEach(fid => { const f = FM.get(fid); f.partners.forEach(x => kin.add(x)); f.children.forEach(x => kin.add(x)); });
    cardsAll.forEach(c => { if (c.pid === pid) c.el.classList.add('sel'); else if (kin.has(c.pid)) c.el.classList.add('kin'); });
  }
}
function highlightPath(ids) {
  const set = new Set(ids);
  cardsAll.forEach(c => c.el.classList.toggle('hl', set.has(c.pid)));
  world.classList.toggle('dimmed', set.size > 0);
  document.querySelector('#treebox').classList.toggle('dimmed', set.size > 0);
}
function clearHighlight() { highlightPath([]); }

/* ================= Vertical / Horizontal orientation ================= */
function setOrient(o, opts) {
  opts = opts || {};
  if (o !== 'v' && o !== 'h') return;
  try { localStorage.setItem('ft_tree_orient', o); } catch (_) {}
  const syncBtns = () => $$('#orient button').forEach(b => b.classList.toggle('on', b.dataset.o === ORIENT));
  if (o === ORIENT && !opts.force) { syncBtns(); return; }
  // remember what the viewer is looking at: the selected person, else whoever is closest to the middle of the canvas
  const { r, cx, cy } = viewCentre(), s = tpz.s;
  let anchor = selPid && primaryInst(selPid) ? selPid : null;
  if (!anchor) {
    const wx = (r.width / 2 - s.x) / s.k, wy = (r.height / 2 - s.y) / s.k;
    let best = 1e18;
    cardsAll.forEach(c => { const d = Math.hypot(c.x - wx, c.y + CH / 2 - wy); if (d < best) { best = d; anchor = c.pid; } });
  }
  const zoomedOut = s.k < 0.3, k0 = s.k;
  const hl = cardsAll.filter(c => c.el && c.el.classList.contains('hl')).map(c => c.pid);
  ORIENT = o;
  rebuildTree();
  syncBtns();
  if (selPid) markSelection(selPid);
  if (hl.length) highlightPath(hl);
  if (zoomedOut) showAll(0);
  else { const inst = anchor && primaryInst(anchor); if (inst) tpz.set(cx - inst.x * k0, cy - (inst.y + CH / 2) * k0, k0); }
}


// Smooth portrait hover-zoom on tree cards (desktop pointer hover only)
treeBox.addEventListener('pointerover', e => {
  if (e.pointerType === 'touch' || treeBox.classList.contains('drag')) return;
  const c = e.target.closest('.card.has-photo');
  if (c) showPortraitPop(c, c.dataset.pid);
});
treeBox.addEventListener('pointerout', e => {
  const c = e.target.closest('.card.has-photo');
  if (c && (!e.relatedTarget || !c.contains(e.relatedTarget))) hidePortraitPop();
});
treeBox.addEventListener('pointerdown', hidePortraitPop);
treeBox.addEventListener('wheel', hidePortraitPop, { passive: true });
