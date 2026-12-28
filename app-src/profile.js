function linkifyText(s) {
  return esc(s).replace(/(https?:\/\/[^\s<]+)/g, function(u) { return '<a href="' + u + '" target="_blank" rel="noopener noreferrer" class="cz-link">' + u + '</a>'; });
}
function renderNote(text, textEn) {
  if (!text) return '';
  if (!textEn) return '<div class="note">' + linkifyText(text) + '</div>';
  return '<div class="note cz-note" data-lang="cz">' +
    '<div class="cz-bar"><span class="cz-tag">\ud83c\udde8\ud83c\uddff Original Czech</span>' +
    '<button type="button" class="cz-btn" data-cz-toggle aria-expanded="false">\ud83c\uddec\ud83c\udde7 Show English translation</button></div>' +
    '<div class="cz-text cz-orig">' + linkifyText(text) + '</div>' +
    '<div class="cz-text cz-en" hidden>' + linkifyText(textEn) + '</div></div>';
}
document.addEventListener('click', function(e) {
  const btn = e.target.closest('[data-cz-toggle]');
  if (!btn) return;
  const box = btn.closest('.cz-note');
  if (!box) return;
  const toEn = box.dataset.lang !== 'en';
  box.dataset.lang = toEn ? 'en' : 'cz';
  box.querySelector('.cz-orig').hidden = toEn;
  box.querySelector('.cz-en').hidden = !toEn;
  box.querySelector('.cz-tag').textContent = toEn ? '\ud83c\uddec\ud83c\udde7 English translation' : '\ud83c\udde8\ud83c\uddff Original Czech';
  btn.textContent = toEn ? '\ud83c\udde8\ud83c\uddff Show original Czech' : '\ud83c\uddec\ud83c\udde7 Show English translation';
  btn.setAttribute('aria-expanded', toEn ? 'true' : 'false');
});

/* ================= Relationships maths ================= */
const parentsOf = id => parentFam[id] ? FM.get(parentFam[id]).partners.filter(x => x !== id) : [];
const childrenOf = id => { const out = []; (famsOf[id] || []).forEach(fid => FM.get(fid).children.forEach(c => out.push(c))); return out; };
const spousesOf = id => { const out = []; (famsOf[id] || []).forEach(fid => FM.get(fid).partners.forEach(x => { if (x !== id && !out.includes(x)) out.push(x); })); return out; };
function ancestors(id) {
  const m = new Map([[id, 0]]); let fr = [id], d = 0;
  while (fr.length) { d++; const nx = []; fr.forEach(x => parentsOf(x).forEach(p => { if (!m.has(p)) { m.set(p, d); nx.push(p); } })); fr = nx; }
  return m;
}
function bloodRel(a, b) {
  const A = ancestors(a), B = ancestors(b); let best = null;
  A.forEach((da, id) => { if (B.has(id)) { const db = B.get(id), tot = da + db; if (!best || tot < best.tot) best = { tot, da, db, lcas: [id] }; else if (tot === best.tot && da === best.da) best.lcas.push(id); } });
  return best;
}
const greats = n => n <= 0 ? '' : n <= 3 ? 'great-'.repeat(n) : n + '\u00d7great-';
const ordinal = n => n + (['th', 'st', 'nd', 'rd'][(n % 100 > 10 && n % 100 < 14) ? 0 : (n % 10 < 4 ? n % 10 : 0)]);
function termFor(da, db, g, a, b) {
  const pick = (m, f, n) => g === 'M' ? m : g === 'F' ? f : n;
  if (da === 0 && db === 0) return 'the same person';
  if (da === 0) { if (db === 1) return pick('son', 'daughter', 'child'); return greats(db - 2) + pick('grandson', 'granddaughter', 'grandchild'); }
  if (db === 0) { if (da === 1) return pick('father', 'mother', 'parent'); return greats(da - 2) + pick('grandfather', 'grandmother', 'grandparent'); }
  if (da === 1 && db === 1) {
    const half = a && b && parentFam[a] !== parentFam[b];
    return (half ? 'half-' : '') + pick('brother', 'sister', 'sibling');
  }
  if (da === 1) return greats(db - 2) + pick('nephew', 'niece', 'nephew/niece');
  if (db === 1) return greats(da - 2) + pick('uncle', 'aunt', 'uncle/aunt');
  const n = Math.min(da, db) - 1, r = Math.abs(da - db);
  return ordinal(n) + ' cousin' + (r ? ' ' + (r === 1 ? 'once' : r === 2 ? 'twice' : r + ' times') + ' removed' : '');
}
const genderWord = (g, m, f, n) => g === 'M' ? m : g === 'F' ? f : n;
function bfsPath(a, b) {
  const prev = new Map([[a, null]]); let fr = [a];
  while (fr.length && !prev.has(b)) {
    const nx = [];
    fr.forEach(x => {
      const ns = [].concat(parentsOf(x).map(y => [y, 'parent']), childrenOf(x).map(y => [y, 'child']), spousesOf(x).map(y => [y, 'spouse']));
      ns.forEach(([y, k]) => { if (!prev.has(y)) { prev.set(y, [x, k]); nx.push(y); } });
    });
    fr = nx;
  }
  if (!prev.has(b)) return null;
  const path = []; let cur = b;
  while (cur) { const pr = prev.get(cur); path.unshift({ id: cur, via: pr ? pr[1] : null }); cur = pr ? pr[0] : null; }
  return path;
}
function pathLabel(step) {
  const g = P.get(step.id).gender;
  return step.via === 'parent' ? genderWord(g, 'father', 'mother', 'parent') : step.via === 'child' ? genderWord(g, 'son', 'daughter', 'child') : genderWord(g, 'husband', 'wife', 'partner');
}
function relate(a, b) {
  const A = P.get(a), B = P.get(b);
  const res = { a, b, kind: 'none', path: bfsPath(a, b) };
  if (a === b) { res.kind = 'same'; res.text = 'That is the same person.'; return res; }
  const name = p => displayShort(p);
  const br = bloodRel(a, b);
  if (br) {
    const t = termFor(br.da, br.db, B.gender, a, b), rt = termFor(br.db, br.da, A.gender, b, a);
    res.kind = 'blood'; res.da = br.da; res.db = br.db; res.lcas = br.lcas;
    res.text = `${name(B)} is ${name(A)}\u2019s ${t}.`;
    res.reverse = `${name(A)} is ${name(B)}\u2019s ${rt}.`;
    res.short = t;
    if (br.da > 0 && br.db > 0 && br.lcas.length) res.common = `Their closest shared ancestor${br.lcas.length > 1 ? 's are' : ' is'} ${br.lcas.map(x => name(P.get(x))).join(' and ')}.`;
    return res;
  }
  if (spousesOf(a).includes(b)) { res.kind = 'spouse'; res.text = `${name(B)} is ${name(A)}\u2019s ${genderWord(B.gender, 'husband', 'wife', 'partner')}.`; res.reverse = `${name(A)} is ${name(B)}\u2019s ${genderWord(A.gender, 'husband', 'wife', 'partner')}.`; return res; }
  // step-parent / step-sibling
  const bPar = parentsOf(b), aPar = parentsOf(a);
  for (const q of aPar) { if (spousesOf(q).includes(b) && !aPar.includes(b)) { res.kind = 'step'; res.text = `${name(B)} is ${name(A)}\u2019s step${genderWord(B.gender, 'father', 'mother', 'parent')} (married to ${name(P.get(q))}).`; res.reverse = `${name(A)} is ${name(B)}\u2019s step${genderWord(A.gender, 'son', 'daughter', 'child')}.`; return res; } }
  for (const q of bPar) { if (spousesOf(q).includes(a) && !bPar.includes(a)) { res.kind = 'step'; res.text = `${name(B)} is ${name(A)}\u2019s step${genderWord(B.gender, 'son', 'daughter', 'child')} (child of ${name(P.get(q))}).`; res.reverse = `${name(A)} is ${name(B)}\u2019s step${genderWord(A.gender, 'father', 'mother', 'parent')}.`; return res; } }
  for (const q of aPar) for (const s of spousesOf(q)) { if (!aPar.includes(s) && parentsOf(b).includes(s)) { res.kind = 'step'; res.text = `${name(B)} is ${name(A)}\u2019s step-${genderWord(B.gender, 'brother', 'sister', 'sibling')} (their parent ${name(P.get(s))} is married to ${name(P.get(q))}).`; res.reverse = `${name(A)} is ${name(B)}\u2019s step-${genderWord(A.gender, 'brother', 'sister', 'sibling')}.`; return res; } }
  // in-law via A's spouse
  for (const s of spousesOf(a)) {
    const r = bloodRel(s, b);
    if (r) {
      const t = termFor(r.da, r.db, B.gender, s, b);
      let label;
      if (r.da === 1 && r.db === 0) label = genderWord(B.gender, 'father', 'mother', 'parent') + '-in-law';
      else if (r.da === 1 && r.db === 1) label = genderWord(B.gender, 'brother', 'sister', 'sibling') + '-in-law';
      else if (r.da === 0 && r.db === 1) label = 'step' + genderWord(B.gender, 'son', 'daughter', 'child');
      else label = t + ' by marriage';
      res.kind = 'inlaw'; res.short = label;
      res.text = `${name(B)} is ${name(A)}\u2019s ${label}: ${name(B)} is the ${t} of ${name(A)}\u2019s ${genderWord(P.get(s).gender, 'husband', 'wife', 'partner')} ${name(P.get(s))}.`;
      return res;
    }
  }
  for (const s of spousesOf(b)) {
    const r = bloodRel(a, s);
    if (r) {
      const t = termFor(r.da, r.db, P.get(s).gender, a, s);
      let label;
      if (r.da === 0 && r.db === 1) label = genderWord(B.gender, 'son', 'daughter', 'child') + '-in-law';
      else if (r.da === 1 && r.db === 1) label = genderWord(B.gender, 'brother', 'sister', 'sibling') + '-in-law';
      else if (r.da === 1 && r.db === 0) label = 'step' + genderWord(B.gender, 'father', 'mother', 'parent');
      else label = 'spouse of ' + name(A) + '\u2019s ' + t;
      res.kind = 'inlaw'; res.short = label;
      res.text = `${name(B)} is ${name(A)}\u2019s ${label}: ${name(B)} is married to ${name(A)}\u2019s ${t}, ${name(P.get(s))}.`;
      return res;
    }
  }
  if (res.path) { res.kind = 'path'; res.text = `${name(A)} and ${name(B)} are connected through marriage or step-families (see the chain below).`; }
  else { res.kind = 'none'; res.text = `The records do not connect ${name(A)} and ${name(B)} (yet).`; }
  return res;
}
const DUPES = (() => { const c = {}; D.people.forEach(p => { const k = (p.given + '|' + (p.surname || '')).toLowerCase(); c[k] = (c[k] || 0) + 1; }); return c; })();
function displayShort(p) {
  const dupe = DUPES[(p.given + '|' + (p.surname || '')).toLowerCase()] > 1 && p.middle;
  const mid = dupe ? p.middle.split(/\s+/)[0] : null;
  return [p.given, mid, p.surname].filter(Boolean).join(' ') || fullName(p);
}

/* ================= Profile ================= */
const profile = $('#profile');
function link(pid, label) { const p = P.get(pid); return `<button class="plink" data-pid="${pid}">${esc(label || displayShort(p))}</button>`; }
function placeStr(pl) { return pl ? ` in ${esc(pl)}` : ''; }
function openProfile(pid, opts) {
  opts = opts || {};
  const p = P.get(pid);
  if (!sfAll() && SF_P.has(pid) && (!p || !sfMatches(pid))) {
    const original = SF_P.get(pid);
    $('#ph').innerHTML = '<button class="close" aria-label="Close" id="pclose">&times;</button><h3>' + esc(fullName(original)) + '</h3>' + sfBadge();
    $('#pb').innerHTML = '<div class="sf-hidden-profile"><p>' + (sfNone() ? 'Turn on Family info or Researched info above to view this person.' : 'This person is hidden by the current information filter.') + '</p><button class="btn primary" data-sf-showall="' + esc(pid) + '">Show all</button></div>';
    profile.dataset.pid = pid;
    placeProfile(); profile.classList.add('open'); markSelection(null);
    return;
  }
  if (!p) return;
  profile.dataset.pid = pid;
  const lv = levelOf(p);
  const b = dateOf(p, 'birth'), d = dateOf(p, 'death');
  const age = ageAt(b, d);
  const subtitle = [p.maidenName && p.maidenName !== p.surname ? `born ${p.maidenName}` : null, lifeYears(p)].filter(Boolean).join(' \u00b7 ');
  $('#ph').innerHTML = `<button class="close" aria-label="Close" id="pclose">&times;</button><h3>${esc(fullName(p))}</h3><div class="sub">${esc(subtitle)}</div><div style="margin-top:6px">${sfResearchOnly() ? (p.confidence ? badge(confKey(p.confidence) || 'uncertain') : '<span class="src">Researched info</span>') : badge(lv)} ${p.id === KEITH_ID && !sfResearchOnly() ? '<span class="src">Start person of the old tree</span>' : ''}</div>${sfBadge()}${editedNote(p)}`;
  let h = pvPanel(pid, false);
  if (p.alternateNames && p.alternateNames.length) h += `<div class="asw" style="margin-top:6px">Also written as: ${p.alternateNames.map(esc).join('; ')}</div>`;
  h += '<h4>Life</h4><dl class="kv">';
  if (sfResearchOnly() && !sfEventResearched(pid, 'birth')) h += '<dt>Born</dt><dd><span class="asw">No researched birth record</span></dd>';
  else if (b) h += `<dt>Born</dt><dd>${esc(fmtDate(b))}${placeStr(p.birth.place)}${b.raw && fmtDate(b) !== b.raw ? ` <span class="asw">(as written: ${esc(b.raw)})</span>` : ''}</dd>`;
  else h += '<dt>Born</dt><dd><span class="asw">not recorded</span></dd>';
  if (d && (!sfResearchOnly() || sfEventResearched(pid, 'death'))) h += `<dt>Died</dt><dd>${esc(fmtDate(d))}${placeStr(p.death.place)}${age != null ? ` <span class="asw">(aged about ${age})</span>` : ''}${d.raw && fmtDate(d) !== d.raw ? ` <span class="asw">(as written: ${esc(d.raw)})</span>` : ''}</dd>`;
  h += renderOccupation(p);
  h += '</dl>';
  h += renderHistoricalPhotos(p);
  if (typeof renderTwinPortrait === 'function') h += renderTwinPortrait(p);
  // relationships
  h += '<h4>Family</h4>';
  const canEdit = EDIT.on && EDIT.role !== 'viewer';
  const pInst = typeof primaryInst === 'function' ? primaryInst(pid) : null;
  const isUnlinked = !parentFam[pid] && !(famsOf[pid] || []).length || (pInst && pInst.tree === 'other');
  if (canEdit && isUnlinked) {
    h += `<div class="unl-banner"><span><b>Unlinked relative</b> &mdash; not connected to the main tree yet.</span><button type="button" class="btn small primary" data-connect-tree="${esc(pid)}">Connect to tree…</button></div>`;
  }
  const sfRel = x => !sfResearchOnly() || sfMatches(x);
  const pars = parentFam[pid] ? FM.get(parentFam[pid]).partners.filter(x => x !== pid && sfRel(x)) : [];
  const parBtns = canEdit
    ? (pars.length < 2 ? `<button type="button" class="btn small fam-act" data-add-parent-choice="${esc(pid)}">+ Add parent</button>` : '') +
      (parentFam[pid] ? `<button type="button" class="btn small fam-act danger-soft" data-unlink-parents="${esc(pid)}">Remove / change parents</button>` : '')
    : '';
  const parStoryBtn = parentFam[pid] ? ` <button type="button" class="btn-story btn-story-soft" data-play-story="${esc(parentFam[pid])}">🎬 Play Parents’ Story</button>` : '';
  h += `<div class="rel"><small>Parents:</small> ${pars.length ? pars.map(x => link(x)).join(' and ') : '<span class="asw">not in the records</span>'}${parBtns}${parStoryBtn}</div>`;
  if (parentFam[pid]) {
    const sibs = FM.get(parentFam[pid]).children.filter(x => x !== pid && sfRel(x));
    if (sibs.length) h += `<div class="rel"><small>Brothers &amp; sisters:</small> ${sibs.map(x => link(x)).join(', ')}</div>`;
  }
  h += renderRelatedHistory(p);
  (famsOf[pid] || []).forEach(fid => {
    const f = FM.get(fid), other = f.partners.filter(x => x !== pid && sfRel(x));
    const visibleChildren = f.children.filter(sfRel);
    if (sfResearchOnly() && !other.length && !visibleChildren.length && !f.notes && !(f.publicRecords || []).length && !(f.marriage && f.marriage.date)) return;
    const md = f.marriage && f.marriage.date ? parseDate(f.marriage.date) : null;
    let line = `<div class="rel"><small>${other.length ? 'Partner:' : 'Children:'}</small> ${other.map(x => link(x)).join(' and ')}`;
    if (md) line += ` <small>married ${esc(fmtDate(md))}${f.marriage.place ? ' in ' + esc(f.marriage.place) : ''}</small>`;
    else if (f.marriage && f.marriage.place) line += ` <small>married in ${esc(f.marriage.place)}</small>`;
    if (f.divorced) line += ` <small>(${esc(/^yes/.test(f.divorced) ? 'divorced' : 'end of marriage: ' + f.divorced)})</small>`;
    if (canEdit && other.length) line += ` <button type="button" class="btn small fam-act" data-edit-marriage="${esc(fid)}" data-mpid="${esc(pid)}">✎ Edit marriage</button>`;
    line += '</div>';
    if (visibleChildren.length) line += `<div class="rel" style="margin-left:14px"><small>Children${other.length ? ' together' : ''}:</small> ${visibleChildren.map(x => link(x)).join(', ')}</div>`;
    line += `<div class="rel" style="margin-left:14px"><button type="button" class="btn-story" data-play-story="${esc(fid)}">🎬 Play Family Story</button></div>`;
    h += line;
    if (f.notes) h += renderNote(f.notes, f.notesEn);
    (f.publicRecords || []).forEach(r => { h += `<div class="rec"><b>${esc(r.event)}</b> (${esc(r.source)}): ${esc(r.detail)} ${badge(confKey(r.confidence) || 'likely', r.confidence)}</div>`; });
  });
  if (EDIT.on && SF.family) h += '<div id="phsec"></div>';
  if (EDIT.on) h += '<div id="memsec" class="memsec pr-manual" data-pid="' + pid + '"></div>';
  if (sfResearchOnly() && !p.notes && !(p.publicRecords || []).length && !(p.historicalPhotos || []).length && !p.occupation) h += '<p class="asw">No separate researched notes for this person.</p>';
  if (p.notes) h += `<h4>Notes</h4>${renderNote(p.notes, p.notesEn)}`;
  if (p.publicRecords && p.publicRecords.length) {
    h += '<h4>Public records (FreeBMD index)</h4>';
    p.publicRecords.forEach(r => { h += `<div class="rec"><b>${esc(r.event)}:</b> ${esc(r.detail)} ${badge(confKey(r.confidence) || 'likely', r.confidence)}</div>`; });
  }
  if (p.conflicts && p.conflicts.length) {
    h += '<h4>Open question</h4>' + p.conflicts.map(c => `<div class="warn">${esc(c)}</div>`).join('') + '<div class="asw"><button class="plink" data-goto="questions">See all open questions</button></div>';
  }
  h += '<h4>Where this comes from</h4><div>';
  (p.sources || []).forEach(s => { const n = scanNo(s); h += n ? `<button class="src plink" data-scan="${n}" title="Open this scan">${esc(s)} \u2197</button>` : `<span class="src">${esc(srcLabel(s))}</span>`; });
  h += '</div>';
  if (p.confidence) h += `<div class="asw" style="margin-top:4px">Confidence note: ${esc(p.confidence)}</div>`;
  h += `<div class="actions"><button class="btn primary" data-show="${pid}">Show on the tree</button><button class="btn" data-rel="${pid}">How are we related?</button></div>${EDIT.on ? `<div class="actions">${EDIT.role === 'viewer' ? '' : '<button class="btn" data-edit="' + pid + '">\u270e Edit</button>'}<button class="btn" data-hist="${pid}">History</button></div>` : ''}`;
  $('#ph').insertAdjacentHTML('beforeend', '<div class="phzoom"><button class="btn small primary" data-zoomhere="' + pid + '" title="Zoom the tree in on this person and their immediate family"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6M10 7v6M7 10h6"/></svg>Zoom in here</button></div>');
  $('#pb').innerHTML = h;
  if (EDIT.on && typeof phLoad === 'function') phLoad(pid);
  $('#pb').scrollTop = 0;
  placeProfile();
  profile.classList.add('open');
  markSelection(pid);
  if (!opts.noFocus && $('#tab-tree').classList.contains('active')) focusPerson(pid);
}
function placeProfile() { profile.style.top = window.innerWidth > 700 ? $('.top').offsetHeight + 'px' : ''; }
window.addEventListener('resize', placeProfile);
function closeProfile() { profile.classList.remove('open'); markSelection(null); }

/* ================= Search ================= */
(function () {
  const q = $('#q'), res = $('#results');
  let idx = D.people.map(p => ({ id: p.id, text: (fullName(p) + ' ' + (p.maidenName || '') + ' ' + (p.alternateNames || []).join(' ')).toLowerCase() }));
  const rank = (t, ws) => ws.every(w => t.includes(w)) ? (ws.every(w => t.split(/\s+/).some(x => x.startsWith(w))) ? 0 : 1) : 9;
  let items = [], act = -1;
  function render() {
    idx = D.people.filter(p => sfMatches(p.id)).map(p => ({ id: p.id, text: (fullName(p) + ' ' + (p.maidenName || '') + ' ' + (p.alternateNames || []).join(' ')).toLowerCase() }));
    const ws = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!ws.length) { res.style.display = 'none'; return; }
    items = idx.map(i => ({ id: i.id, r: rank(i.text, ws) })).filter(i => i.r < 9).sort((a, b) => a.r - b.r).slice(0, 9);
    act = -1;
    res.innerHTML = items.length ? items.map(i => { const p = P.get(i.id), inst = instances[i.id] && instances[i.id][0]; const col = inst ? TREES[inst.tree].color : '#999';
      return `<button data-id="${i.id}"><span class="dot" style="background:${col}"></span><span>${esc(displayName(p))}</span><small>${esc(lifeYears(p))}</small></button>`; }).join('') : '<div style="padding:10px 12px;color:#7b6a58">No one by that name in the tree</div>';
    res.style.display = 'block';
  }
  function choose(id) { res.style.display = 'none'; q.value = ''; q.blur(); goPerson(id); }
  q.addEventListener('input', render);
  q.addEventListener('focus', render);
  window.sfRefreshSearch = () => { act = -1; if (q.value.trim() && document.activeElement === q) render(); else res.style.display = 'none'; };
  q.addEventListener('keydown', e => {
    const bs = $$('button', res);
    if (e.key === 'ArrowDown') { act = Math.min(bs.length - 1, act + 1); } else if (e.key === 'ArrowUp') { act = Math.max(0, act - 1); }
    else if (e.key === 'Enter') { const t = bs[act >= 0 ? act : 0]; if (t) choose(t.dataset.id); return; }
    else if (e.key === 'Escape') { res.style.display = 'none'; return; } else return;
    bs.forEach((b, i) => b.classList.toggle('act', i === act)); e.preventDefault();
  });
  res.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (b) choose(b.dataset.id); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) res.style.display = 'none'; });
})();
