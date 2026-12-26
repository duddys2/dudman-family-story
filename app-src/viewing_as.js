/* ================= Viewing as: relationship context and viewer interface ================= */
const VA = { selected: null, defaultId: null };
const vaCz = () => typeof window.ftGetLang === 'function' && window.ftGetLang() === 'cz';
const vaT = (en, cz) => vaCz() ? cz : en;
const vaViewer = () => typeof EDIT !== 'undefined' && EDIT.on && EDIT.role === 'viewer';
const vaRoleLabel = role => ({
  admin: vaT('Admin', 'Administrátor'),
  editor: vaT('Editor', 'Úpravy'),
  viewer: vaT('Viewer', 'Pouze prohlížení')
}[role] || role || '');

function vaCzechTerm(da, db, g, half) {
  const pick = (m, f, n) => g === 'M' ? m : g === 'F' ? f : n;
  const pre = n => n <= 0 ? '' : n <= 3 ? 'pra'.repeat(n) : n + '× pra-';
  if (da === 0 && db === 0) return 'tatáž osoba';
  if (da === 0) {
    if (db === 1) return pick('syn', 'dcera', 'dítě');
    return pre(db - 2) + pick('vnuk', 'vnučka', 'vnouče');
  }
  if (db === 0) {
    if (da === 1) return pick('otec', 'matka', 'rodič');
    return pre(da - 2) + pick('dědeček', 'babička', 'prarodič');
  }
  if (da === 1 && db === 1) {
    const base = pick('bratr', 'sestra', 'sourozenec');
    return half ? pick('polorodý ', 'polorodá ', 'polorodý ') + base : base;
  }
  if (da === 1) return pre(db - 2) + pick('synovec', 'neteř', 'synovec/neteř');
  if (db === 1) return pre(da - 2) + pick('strýc', 'teta', 'strýc/teta');
  const n = Math.min(da, db) - 1, rem = Math.abs(da - db);
  const ords = ['', 'prvního', 'druhého', 'třetího', 'čtvrtého', 'pátého', 'šestého', 'sedmého', 'osmého', 'devátého', 'desátého'];
  let t = pick('bratranec', 'sestřenice', 'bratranec/sestřenice');
  if (n > 1) t += ' z ' + (ords[n] || n + '.') + ' kolene';
  if (rem) t += ' (rozdíl ' + vaGenerations(rem, true) + ')';
  return t;
}
function vaGenerations(n, cz) {
  if (cz) return n + (n === 1 ? ' generace' : n >= 2 && n <= 4 ? ' generace' : ' generací');
  return n + (n === 1 ? ' generation' : ' generations');
}
function vaYour(term, g) {
  if (!vaCz()) return 'Your ' + term;
  return (g === 'F' || term === 'dítě' || /vnouče$/.test(term) ? 'Vaše ' : 'Váš ') + term;
}
function vaDistance(diff) {
  if (!diff) return vaT('same generation', 'stejná generace');
  const n = Math.abs(diff);
  return vaGenerations(n, vaCz()) + (diff > 0 ? vaT(' up', ' zpět') : vaT(' down', ' níže'));
}
function vaSteps(n) {
  return vaCz() ? n + (n === 1 ? ' krok' : n >= 2 && n <= 4 ? ' kroky' : ' kroků') + ' od vás'
    : n + (n === 1 ? ' step away' : ' steps away');
}

// Extend the existing engine's result without changing its classification or its original text.
const vaOriginalRelate = relate;
relate = function (a, b) {
  const r = vaOriginalRelate(a, b);
  if (r.kind === 'blood' && r.da > 0 && (r.da > 1 || r.db > 0)) {
    const sides = new Set();
    parentsOf(a).forEach(par => {
      const anc = ancestors(par);
      if ((r.lcas || []).some(id => anc.has(id) && anc.get(id) + 1 === r.da)) {
        const g = P.get(par) && P.get(par).gender;
        if (g === 'M' || g === 'F') sides.add(g);
      }
    });
    if (sides.size === 1) r.side = [...sides][0];
  }
  if (r.kind === 'inlaw') {
    for (const s of spousesOf(a)) {
      const br = bloodRel(s, b);
      if (br) { r.link = { type: 'viaSpouse', id: s, da: br.da, db: br.db }; break; }
    }
    if (!r.link) {
      for (const s of spousesOf(b)) {
        const br = bloodRel(a, s);
        if (br) { r.link = { type: 'spouseOf', id: s, da: br.da, db: br.db }; break; }
      }
    }
  }
  if (r.kind === 'step') {
    const ap = parentsOf(a), bp = parentsOf(b);
    if (ap.some(q => spousesOf(q).includes(b) && !ap.includes(b))) r.step = 'parent';
    else if (bp.some(q => spousesOf(q).includes(a) && !bp.includes(a))) r.step = 'child';
    else r.step = 'sibling';
  }
  return r;
};

function vaRelationshipText(a, b) {
  if (!P.get(a) || !P.get(b)) return vaT('This relationship is hidden by the current information filter', 'Tento příbuzenský vztah je skryt aktuálním filtrem');
  const r = relate(a, b), B = P.get(b), g = B.gender, cz = vaCz();
  const pick = (m, f, n) => genderWord(g, m, f, n);
  const yours = t => vaYour(t, g);
  const steps = r.path ? r.path.length - 1 : 0;
  const pathDiff = () => (r.path || []).reduce((n, s) => n + (s.via === 'parent' ? 1 : s.via === 'child' ? -1 : 0), 0);
  if (r.kind === 'same') return vaT('Yourself', 'Jste to vy');
  if (r.kind === 'blood') {
    const half = parentFam[a] !== parentFam[b];
    let t = cz ? vaCzechTerm(r.da, r.db, g, half) : r.short;
    if (r.side) {
      if (cz) t += r.side === 'M' ? ' z otcovy strany' : ' z matčiny strany';
      else t = (r.side === 'M' ? 'paternal ' : 'maternal ') + t;
    }
    return yours(t) + ' · ' + vaDistance(r.da - r.db);
  }
  if (r.kind === 'spouse') {
    return yours(cz ? pick('manžel', 'manželka', 'partner/partnerka') : pick('husband', 'wife', 'partner')) + ' · ' + vaDistance(0);
  }
  if (r.kind === 'step') {
    let t, diff = 0;
    if (r.step === 'parent') {
      diff = 1;
      t = cz ? pick('nevlastní otec', 'nevlastní matka', 'nevlastní rodič') : 'step' + pick('father', 'mother', 'parent');
    } else if (r.step === 'child') {
      diff = -1;
      t = cz ? pick('nevlastní syn', 'nevlastní dcera', 'nevlastní dítě') : 'step' + pick('son', 'daughter', 'child');
    } else {
      t = cz ? pick('nevlastní bratr', 'nevlastní sestra', 'nevlastní sourozenec') : 'step-' + pick('brother', 'sister', 'sibling');
    }
    return yours(t) + ' · ' + vaDistance(diff);
  }
  if (r.kind === 'inlaw' && r.link) {
    const l = r.link;
    let t;
    if (!cz) t = r.short;
    else if (l.type === 'viaSpouse') {
      if (l.da === 1 && l.db === 0) t = pick('tchán', 'tchyně', 'tchán/tchyně');
      else if (l.da === 1 && l.db === 1) t = pick('švagr', 'švagrová', 'švagr/švagrová');
      else if (l.da === 0 && l.db === 1) t = pick('nevlastní syn', 'nevlastní dcera', 'nevlastní dítě');
    } else {
      if (l.da === 0 && l.db === 1) t = pick('zeť', 'snacha', 'zeť/snacha');
      else if (l.da === 1 && l.db === 1) t = pick('švagr', 'švagrová', 'švagr/švagrová');
      else if (l.da === 1 && l.db === 0) t = pick('nevlastní otec', 'nevlastní matka', 'nevlastní rodič');
    }
    let label = t ? yours(t) : vaT('Related by marriage', 'Příbuzní sňatkem');
    if (!cz && t && t.startsWith('spouse of ')) {
      const relative = P.get(l.id);
      const rel = termFor(l.da, l.db, relative.gender, a, l.id);
      label = 'Your ' + rel + '’s ' + pick('husband', 'wife', 'partner');
    }
    return label + ' · ' + vaDistance(l.da - l.db);
  }
  if (r.kind === 'path') return vaT('Related by marriage', 'Příbuzní sňatkem') + ' · ' + vaSteps(steps);
  return vaT('No recorded relationship', 'Žádný zaznamenaný příbuzenský vztah');
}

(function () {
  const mapping = {
    'keith dudman': 'P075',
    'alan dudman': 'P062',
    'alan.dudman.bot': 'P062',
    'hilary tims': 'P063',
    'simi.dudman': 'P077',
    'jonas.dudman': 'P078',
    'prokop.dudman': 'P079',
    'kvido.dudman': 'P080',
    'tomas richter': 'P086',
    'tomáš richter': 'P086',
    'lenka richter': 'P087'
  };
  const user = String(D.me || '').trim().toLowerCase();
  const key = 'ft_viewing_as:' + (user || 'offline');
  const mapped = Object.prototype.hasOwnProperty.call(mapping, user) ? mapping[user] : null;
  VA.defaultId = mapped && SF_P.has(mapped) ? mapped : (SF_P.has('P075') ? 'P075' : (SF_ORIGINAL.people[0] || {}).id);
  VA.selected = VA.defaultId;
  try { const saved = localStorage.getItem(key); if (saved && SF_P.has(saved)) VA.selected = saved; } catch (_) {}

  const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const bar = document.createElement('div');
  bar.id = 'va-bar'; bar.className = 'pr-manual';
  bar.innerHTML = '<span id="va-label"></span><button type="button" id="va-toggle" aria-haspopup="dialog" aria-expanded="false" aria-controls="va-popup"></button>' +
    '<button type="button" id="va-reset" class="va-reset" hidden></button>' +
    '<div id="va-popup" role="dialog" aria-labelledby="va-label" hidden><input type="search" id="va-search" autocomplete="off"><div id="va-list" role="listbox"></div></div>';
  const privacy = $('#privacy');
  if (privacy) privacy.prepend(bar); else document.querySelector('header.top').appendChild(bar);

  const toggle = $('#va-toggle'), popup = $('#va-popup'), search = $('#va-search'), list = $('#va-list'), reset = $('#va-reset');
  function renderList() {
    const words = norm(search.value).trim().split(/\s+/).filter(Boolean);
    const people = SF_ORIGINAL.people.filter(p => {
      const text = norm([fullName(p), p.maidenName, ...(p.alternateNames || [])].join(' '));
      return words.every(w => text.includes(w));
    }).sort((a, b) => fullName(a).localeCompare(fullName(b)));
    list.innerHTML = people.length ? people.map(p => '<button type="button" role="option" data-va-person="' + esc(p.id) + '" aria-selected="' + (p.id === VA.selected) + '"><span>' + esc(displayName(p)) + '</span><small>' + esc(lifeYears(p)) + '</small></button>').join('')
      : '<p class="va-empty">' + esc(vaT('No matching people', 'Žádná odpovídající osoba')) + '</p>';
  }
  function close(focus) {
    popup.hidden = true; toggle.setAttribute('aria-expanded', 'false');
    if (focus) toggle.focus({ preventScroll: true });
  }
  function renderBadge() {
    const el = $('#va-badge'); if (!el) return;
    const pid = el.dataset.vaTarget, a = VA.selected;
    if (!a || !SF_P.has(pid)) { el.innerHTML = ''; return; }
    const person = SF_P.get(a);
    el.title = vaT('Viewing as: ', 'Prohlížím jako: ') + fullName(person);
    let h = '<span class="va-reltext">' + esc(vaRelationshipText(a, pid)) + '</span>';
    if (a !== VA.defaultId) h += '<span class="va-context">' + esc(vaT('Viewing as: ', 'Prohlížím jako: ') + displayShort(person)) + '</span>';
    if (a !== pid) h += '<button type="button" class="va-path" data-va-path="' + esc(pid) + '">' + esc(vaT('Show path', 'Ukázat cestu')) + '</button>';
    el.innerHTML = h;
  }
  function render() {
    $('#va-label').textContent = vaT('Viewing as:', 'Prohlížím jako:');
    const p = SF_P.get(VA.selected);
    toggle.textContent = (p ? fullName(p) : '') + ' ▾';
    toggle.setAttribute('aria-label', vaT('Viewing as: ', 'Prohlížím jako: ') + (p ? fullName(p) : ''));
    reset.textContent = vaT('Reset to me', 'Zpět na mě');
    let saved = null; try { saved = localStorage.getItem(key); } catch (_) {}
    reset.hidden = VA.selected === VA.defaultId && !saved;
    search.placeholder = vaT('Search any person…', 'Hledat libovolnou osobu…');
    search.setAttribute('aria-label', search.placeholder);
    if (!popup.hidden) renderList();
    renderBadge();
    const acct = document.querySelector('.ft-acct');
    if (acct && vaViewer()) {
      let pill = $('#va-viewer-pill', acct);
      if (!pill) {
        pill = document.createElement('span'); pill.id = 'va-viewer-pill'; pill.className = 'pr-manual';
        acct.prepend(pill);
      }
      const label = vaT('Viewer', 'Pouze prohlížení');
      if (pill.textContent !== label) pill.textContent = label;
    }
  }
  function choose(id, resetToMe) {
    if (!SF_P.has(id)) return;
    VA.selected = id;
    try { if (resetToMe) localStorage.removeItem(key); else localStorage.setItem(key, id); } catch (_) {}
    close(false); render();
  }
  toggle.addEventListener('click', () => {
    if (!popup.hidden) { close(false); return; }
    popup.hidden = false; toggle.setAttribute('aria-expanded', 'true');
    search.value = ''; renderList();
    const rect = toggle.getBoundingClientRect();
    const width = Math.min(340, window.innerWidth - 16);
    popup.style.width = width + 'px';
    popup.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)) + 'px';
    popup.style.top = Math.max(8, rect.bottom + 5) + 'px';
    popup.style.maxHeight = Math.max(160, window.innerHeight - rect.bottom - 20) + 'px';
    search.focus({ preventScroll: true });
  });
  search.addEventListener('input', renderList);
  list.addEventListener('click', e => { const b = e.target.closest('[data-va-person]'); if (b) choose(b.dataset.vaPerson, false); });
  reset.addEventListener('click', () => choose(VA.defaultId, true));
  bar.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !popup.hidden) { e.preventDefault(); e.stopPropagation(); close(true); }
    else if (e.key === 'Enter' && e.target === search) {
      e.preventDefault(); const first = $('[data-va-person]', list); if (first) choose(first.dataset.vaPerson, false);
    } else if (e.key === 'ArrowDown' && (e.target === search || e.target.matches('[data-va-person]'))) {
      e.preventDefault(); const next = e.target === search ? $('[data-va-person]', list) : e.target.nextElementSibling;
      if (next) next.focus();
    } else if (e.key === 'ArrowUp' && e.target.matches('[data-va-person]')) {
      e.preventDefault(); (e.target.previousElementSibling || search).focus();
    }
  });
  document.addEventListener('click', e => {
    if (!popup.hidden && !bar.contains(e.target)) close(false);
    const b = e.target.closest && e.target.closest('[data-va-path]');
    if (!b) return;
    const a = VA.selected, target = b.dataset.vaPath;
    closeProfile();
    if (!sfAll() && (!sfMatches(a) || !sfMatches(target) || !P.get(a) || !P.get(target))) sfSet(true, true);
    switchTab('relate');
    if (!$('#relA') || !$('#relB')) buildRelate();
    if ($('#relA') && $('#relB')) {
      $('#relA').value = a; $('#relB').value = target;
      $('#relA').dispatchEvent(new Event('change', { bubbles: true }));
    }
    const out = $('#relate'); if (out) out.scrollIntoView({ block: 'nearest' });
  });
  window.addEventListener('resize', () => { if (!popup.hidden) close(false); });
  window.addEventListener('ft-lang', render);
  window.addEventListener('storage', e => {
    if (e.key === key) { VA.selected = e.newValue && SF_P.has(e.newValue) ? e.newValue : VA.defaultId; render(); }
  });

  const originalOpen = openProfile;
  openProfile = function (pid, opts) {
    const result = originalOpen.apply(this, arguments);
    const ph = $('#ph'), sub = ph && $('.sub', ph);
    if (sub && P.get(pid) && $('#profile').dataset.pid === pid) {
      const old = $('#va-badge'); if (old) old.remove();
      const badgeEl = document.createElement('div');
      badgeEl.id = 'va-badge'; badgeEl.className = 'va-badge pr-manual'; badgeEl.dataset.vaTarget = pid;
      sub.insertAdjacentElement('afterend', badgeEl);
      renderBadge();
    }
    return result;
  };
  const originalFilter = sfSet;
  sfSet = function () { const result = originalFilter.apply(this, arguments); renderBadge(); return result; };

  if (vaViewer()) {
    document.body.classList.add('ft-viewer');
    openEdit = function () {};
    openAdd = function () {};
    openDelete = function () {};
    arOpen = function () {};
    if (typeof rvVerify === 'function') rvVerify = function () {};
    $$('#questions .qdone').forEach(el => { el.disabled = true; });
    $$('#questions .qnote, #questions .aqnote').forEach(el => {
      el.readOnly = true;
      el.placeholder = '';
      if (!el.value) el.closest('.q,.aq')?.classList.add('va-no-answer');
    });
    const renderLeads = () => {
      const q = $('#questions > .lede');
      if (q) { q.classList.add('pr-manual'); q.textContent = vaT('Places where the sources disagree or the handwriting is unclear. You can read the answers saved here.', 'Místa, kde se prameny liší nebo je rukopis nečitelný. Můžete si zde přečíst uložené odpovědi.'); }
      const aq = $('#alanq > .lede');
      if (aq) { aq.classList.add('pr-manual'); aq.textContent = vaT('Questions for Alan and the answers saved by the family.', 'Otázky pro Alana a uložené odpovědi rodiny.'); }
      const h = $('#history > .lede');
      if (h) { h.classList.add('pr-manual'); h.textContent = vaT('Corrections, additions and deletions made to the family tree, newest first.', 'Opravy, doplnění a odstranění v rodokmenu, od nejnovějších.'); }
    };
    renderLeads();
    window.addEventListener('ft-lang', renderLeads);
  }
  const top = document.querySelector('header.top');
  if (top && vaViewer()) {
    const obs = new MutationObserver(() => {
      if (top.querySelector('.ft-acct')) { render(); obs.disconnect(); }
    });
    obs.observe(top, { childList: true, subtree: true });
  }
  window.vaOpenExample = () => {
    closeProfile(); switchTab('tree', true);
    if (!sfAll()) sfSet(true, true);
    const parents = parentsOf(VA.selected);
    const target = parents[0] || (VA.selected !== 'P075' ? 'P075' : 'P062');
    goPerson(target);
  };
  render();
})();
