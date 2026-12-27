/* ================= Family info / Researched info =================
   The stored dataset is never changed by these controls. Filtered views are separate copies. */
const SF_ORIGINAL = { people: D.people, families: D.families };
const SF_P = new Map(SF_ORIGINAL.people.map(p => [p.id, p]));
const SF_F = new Map(SF_ORIGINAL.families.map(f => [f.id, f]));
const SF_BASE = typeof SOURCE_BASELINE !== 'undefined' ? SOURCE_BASELINE : {};
const SF_KEY = 'ft_source_filter';
const SF = { family: true, research: true, connectors: new Set(), ready: false };
try {
  const saved = JSON.parse(localStorage.getItem(SF_KEY) || 'null');
  if (saved && typeof saved.family === 'boolean' && typeof saved.research === 'boolean') {
    SF.family = saved.family; SF.research = saved.research;
  }
} catch (_) {}

const sfClone = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
const sfSame = (a, b) => JSON.stringify(a == null ? null : a) === JSON.stringify(b == null ? null : b);
const sfAll = () => SF.family && SF.research;
const sfNone = () => !SF.family && !SF.research;
const sfFamilyOnly = () => SF.family && !SF.research;
const sfResearchOnly = () => !SF.family && SF.research;

function sfSourceKind(s) {
  s = String(s || '');
  if (/^(Corrected|Added) by /i.test(s)) return 'family';
  if (/Milan Richter|MacFamilyTree|^MFT9|^(Dad|Mum|Mom)[’']s|^Keith\b|^Alan\b|^Hilary\b|^Simona\b|^Simi\b|^family\b/i.test(s)) return 'family';
  if (/FreeBMD|FreeCEN|FreeREG|Probate|\bSOA\b|\bGRO\b|Ancestry|WikiTree|parish|census|censuses|archive|Orys|Emory|Royal Academy|Findmypast|FamilySearch|National Archives|public record|research/i.test(s)) return 'research';
  return 'family';
}
function sfNum(id) { const m = /^[PF](\d+)$/.exec(String(id || '')); return m ? +m[1] : 0; }

const SF_RESEARCH_HEAD = /^\s*(?:(?:Research|Parish research|Occupations and life stories) added\b[^\n]*:|(?:Matriční výzkum|Výzkum) doplněný[^\n]*:)/i;
const SF_FAMILY_HEAD = /^\s*(?:(?:Family|Keith|Alan|Hilary|Milan|Simona)[^\n]{0,60}(?:added|note|answer)[^\n]{0,30}:|Rodina doplnila[^\n]*:)/i;

function sfSplitLegacyLine(line, out) {
  // Older profiles sometimes contain a separate FreeBMD sentence inside a family note.
  const m = /(^|\s)(FreeBMD:)/.exec(line);
  if (!m) { out.family.push(line); return; }
  const start = m.index + m[1].length;
  const before = line.slice(0, start).trimEnd();
  const rest = line.slice(start);
  // End of a sentence: punctuation followed by whitespace and a capital letter.
  // Keep initials (F. S.) and common abbreviations together.
  let end = rest.length;
  const re = /[.!?]['’"”)]?\s+(?=[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ“"‘])/g;
  let t;
  while ((t = re.exec(rest))) {
    const chunk = rest.slice(0, t.index + 1);
    if (/(?:\b[A-Z]|\b(?:St|Mr|Mrs|Dr|reg|vol|p|c|approx))\.$/.test(chunk)) continue;
    if (/(?:^|[\s(])(?:d|b|m|c|e\.g|i\.e)\.$/.test(chunk)) continue;
    end = t.index + t[0].length;
    break;
  }
  const research = rest.slice(0, end).trim();
  let after = rest.slice(end).trim();
  out.research.push(research);
  // A following sentence that only explains the public record belongs with it.
  if (/^(This matches the scan|Birth day and month come from)/.test(after)) {
    const m2 = /^.*?[.!?](?:\s+|$)/.exec(after);
    if (m2) { out.research.push(m2[0].trim()); after = after.slice(m2[0].length).trim(); }
  }
  const family = [before, after].filter(Boolean).join(' ');
  if (family) out.family.push(family);
}

function sfSplitNotes(text, researchOrigin) {
  const out = { family: [], research: [] };
  if (!text) return { family: '', research: '' };
  let mode = researchOrigin ? 'research' : 'family';
  String(text).split('\n').forEach(line => {
    if (SF_RESEARCH_HEAD.test(line)) { mode = 'research'; out.research.push(line); return; }
    if (SF_FAMILY_HEAD.test(line)) { mode = 'family'; out.family.push(line); return; }
    if (/^\s*Public record verified by /i.test(line)) {
      // Keep any family testimony embedded in a verified public-record note.
      const fm = /(Keith|Alan|Hilary|Milan|Simona) \(\d{1,2} \w+ \d{4}\):.*?[.!?](?:\s|$)/.exec(line);
      if (fm) {
        out.family.push(fm[0].trim());
        out.research.push((line.slice(0, fm.index) + line.slice(fm.index + fm[0].length)).trim());
      } else out.research.push(line);
      mode = researchOrigin ? 'research' : 'family';
      return;
    }
    if (mode === 'family') sfSplitLegacyLine(line, out);
    else out.research.push(line);
  });
  const clean = a => a.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return { family: clean(out.family), research: clean(out.research) };
}

function sfOrigin(x, kind) {
  const sources = x.sources || [];
  const n = sfNum(x.id);
  const original = kind === 'family' ? (n >= 1 && n <= 89) : (n >= 1 && n <= 263);
  const hasFamilySource = sources.some(s => sfSourceKind(s) === 'family');
  const hasResearchSource = sources.some(s => sfSourceKind(s) === 'research');
  if (x.addedBy) return 'family';
  if (original) return 'family';
  if (hasResearchSource && !hasFamilySource) return 'research';
  if (hasFamilySource) {
    // A later family correction adds a source but does not change where the person came from.
    const onlyCorrections = sources.filter(s => sfSourceKind(s) === 'family').every(s => /^Corrected by /i.test(s));
    if (hasResearchSource && onlyCorrections) return 'research';
    return 'family';
  }
  if (hasResearchSource) return 'research';
  if ((kind === 'family' && n >= 90 && n <= 107) || (kind !== 'family' && n >= 264 && n <= 331)) return 'research';
  return 'family';
}

function sfGet(x, path) {
  return path.split('.').reduce((v, k) => v == null ? undefined : v[k], x);
}
function sfSetField(x, path, value) {
  const ks = path.split('.');
  if (ks.length === 1) {
    if (value == null) delete x[path]; else x[path] = sfClone(value);
  } else {
    if (!x[ks[0]]) x[ks[0]] = { date: null, place: null };
    x[ks[0]][ks[1]] = sfClone(value == null ? null : value);
  }
}
function sfChanged(x, path) {
  const b = SF_BASE[x.id] && SF_BASE[x.id][path];
  return b && sfSame(sfGet(x, path), b.after) ? b : null;
}

function sfOccupations(p) {
  const split = text => {
    const f = [], r = [];
    if (!text) return { family: '', research: '' };
    if (sfOrigin(p, 'person') === 'research') return { family: '', research: String(text) };
    String(text).split(/;\s*/).forEach(part => {
      if (/family (chart|margin|notes?|record)|according to (Keith|Alan|Hilary|Milan)|Milan Richter/i.test(part)) f.push(part);
      else r.push(part);
    });
    return { family: f.join('; '), research: r.join('; ') };
  };
  return { occupation: split(p.occupation), occupationEn: split(p.occupationEn) };
}

const SF_CLASS = new Map();
function sfClassify(x, kind) {
  kind = kind || (x && Array.isArray(x.partners) ? 'family' : 'person');
  if (SF_CLASS.has(x.id)) return SF_CLASS.get(x.id);
  const origin = sfOrigin(x, kind);
  const sources = x.sources || [];
  const notes = sfSplitNotes(x.notes, origin === 'research');
  const notesEn = sfSplitNotes(x.notesEn, origin === 'research');
  const corrections = Object.keys(x.corrections || {});
  const hasFamily = origin === 'family' || corrections.length > 0;
  let hasResearch = origin === 'research' ||
    sources.some(s => sfSourceKind(s) === 'research') ||
    !!(x.publicRecords && x.publicRecords.length) ||
    !!(x.historicalPhotos && x.historicalPhotos.length) ||
    !!(x.relatedPeople && x.relatedPeople.length) ||
    !!notes.research || !!notesEn.research ||
    Object.keys(SF_BASE[x.id] || {}).some(k => sfChanged(x, k));
  const c = { origin, hasFamily, hasResearch };
  SF_CLASS.set(x.id, c);
  return c;
}

// A marriage or family record shown on a person's profile also counts as research about that person.
function sfPersonClass(p) {
  const c = sfClassify(p, 'person');
  if (c.hasResearch) return c;
  const linked = SF_ORIGINAL.families.some(f => f.partners.includes(p.id) && sfClassify(f, 'family').hasResearch);
  return linked ? Object.assign({}, c, { hasResearch: true }) : c;
}

function sfMatches(id) {
  if (sfNone()) return false;
  const p = SF_P.get(id);
  if (!p) return false;
  if (sfAll()) return true;
  const c = sfPersonClass(p);
  return SF.family ? c.origin === 'family' || !!p.addedBy : c.hasResearch;
}

function sfProject(x, kind) {
  const c = sfClassify(x, kind);
  const v = sfClone(x);
  const fam = sfFamilyOnly();
  const side = fam ? 'family' : 'research';
  const base = SF_BASE[x.id] || {};

  Object.keys(base).forEach(k => {
    if (k === 'children' || k === 'partners') return;
    const b = base[k];
    const current = sfGet(x, k);
    if (!sfSame(current, b.after)) {
      // The family changed this field after the research was added: keep their correction.
      if (!fam) {
        if (k === 'birth.date' || k === 'death.date') return;
        sfSetField(v, k, null);
      }
      return;
    }
    if (fam) {
      sfSetField(v, k, b.before);
    } else if (k === 'conflicts') {
      const before = b.before || [];
      const added = (current || []).filter(t => !before.includes(t));
      sfSetField(v, k, added.length ? added : null);
    }
  });

  if (!fam && c.origin === 'family') {
    ['birth', 'death', 'marriage'].forEach(ev => {
      if (!v[ev]) return;
      const records = x.publicRecords || [];
      const supported = records.some(r => {
        const e = String(r.event || '').toLowerCase();
        return ev === 'birth' ? /^birth|^born/.test(e) : ev === 'death' ? /^death|^died/.test(e) : /^marriage|^married/.test(e);
      });
      if (ev === 'marriage') {
        if (!sfChanged(x, 'marriage.date') && !supported) v.marriage.date = null;
        if (!sfChanged(x, 'marriage.place') && !supported) v.marriage.place = null;
      } else {
        if (!sfChanged(x, ev + '.place') && !supported) v[ev].place = null;
      }
    });
    if (!sfChanged(x, 'conflicts')) {
      const cs = (x.conflicts || []).filter(t => /FreeBMD|FreeCEN|FreeREG|Probate|parish|census/i.test(t));
      if (cs.length) v.conflicts = cs; else delete v.conflicts;
    }
    if (!sfChanged(x, 'alternateNames')) delete v.alternateNames;
    if (!sfChanged(x, 'confidence')) delete v.confidence;
    delete v.nickname;
    delete v.corrections;
    delete v.addedBy;
  }

  ['notes', 'notesEn'].forEach(k => {
    if (x[k]) {
      const parts = sfSplitNotes(x[k], c.origin === 'research');
      v[k] = parts[side];
    }
  });
  // If only one language has content in this view, still show that content.
  if (!v.notes && v.notesEn) { v.notes = v.notesEn; v.notesEn = ''; }

  v.sources = (x.sources || []).filter(s => sfSourceKind(s) === side);
  if (fam) {
    delete v.publicRecords;
    delete v.historicalPhotos;
    delete v.relatedPeople;
    if (c.origin === 'research') {
      // Only a family correction could make a research-origin person relevant here.
    }
  }
  if (kind === 'person' && x.occupation) {
    const occ = sfOccupations(x);
    v.occupation = occ.occupation[side];
    v.occupationEn = occ.occupationEn[side];
    if (!v.occupation && v.occupationEn) { v.occupation = v.occupationEn; v.occupationEn = ''; }
  }
  return v;
}

function sfApplyData() {
  SF.connectors = new Set();
  let people, families;
  if (sfAll() || sfNone()) {
    people = SF_ORIGINAL.people;
    families = SF_ORIGINAL.families;
  } else {
    const keep = new Set(SF_ORIGINAL.people.filter(p => sfMatches(p.id)).map(p => p.id));
    if (sfResearchOnly()) {
      // Keep an unresearched person only when they sit between researched generations.
      const up = {}, down = {};
      const add = (m, a, b) => { (m[a] = m[a] || []).push(b); };
      SF_ORIGINAL.families.forEach(f => {
        f.partners.forEach(par => f.children.forEach(ch => { add(up, ch, par); add(down, par, ch); }));
      });
      const reach = (id, graph, memo, stack) => {
        if (id in memo) return memo[id];
        if (stack.has(id)) return false;
        stack.add(id);
        let found = false;
        for (const n of graph[id] || []) {
          if (keep.has(n) || reach(n, graph, memo, stack)) { found = true; break; }
        }
        stack.delete(id);
        memo[id] = found;
        return found;
      };
      const ma = {}, md = {};
      SF_ORIGINAL.people.forEach(p => {
        if (keep.has(p.id)) return;
        if (reach(p.id, up, ma, new Set()) && reach(p.id, down, md, new Set())) SF.connectors.add(p.id);
      });
      SF.connectors.forEach(id => keep.add(id));
    }
    people = SF_ORIGINAL.people.filter(p => keep.has(p.id)).map(p => sfProject(p, 'person'));
    families = [];
    SF_ORIGINAL.families.forEach(f => {
      const c = sfClassify(f, 'family');
      if (sfNone()) return;
      if (sfFamilyOnly() && c.origin === 'research') return;
      const v = sfProject(f, 'family');
      let partners = (f.partners || []).slice(), children = (f.children || []).slice();
      if (sfFamilyOnly()) {
        ['partners', 'children'].forEach(k => {
          const b = SF_BASE[f.id] && SF_BASE[f.id][k];
          if (!b) return;
          const added = (b.after || []).filter(id => !(b.before || []).includes(id));
          if (k === 'partners') partners = partners.filter(id => !added.includes(id));
          else children = children.filter(id => !added.includes(id));
        });
      }
      v.partners = partners.filter(id => keep.has(id));
      v.children = children.filter(id => keep.has(id));
      if (!v.partners.length) return;
      if (v.partners.length + v.children.length < 2 && !(v.notes || (v.publicRecords || []).length || (v.marriage && v.marriage.date))) return;
      if (sfResearchOnly()) {
        const members = v.partners.concat(v.children);
        const researchedMembers = members.filter(id => !SF.connectors.has(id));
        if (!c.hasResearch && researchedMembers.length === 0) {
          // Still retain a family if it is part of a connector chain.
          if (!v.children.length) return;
        }
      }
      families.push(v);
    });
  }
  D.people = people;
  D.families = families;
  P.clear(); people.forEach(p => P.set(p.id, p));
  FM.clear(); families.forEach(f => FM.set(f.id, f));
  Object.keys(parentFam).forEach(k => delete parentFam[k]);
  Object.keys(famsOf).forEach(k => delete famsOf[k]);
  families.forEach(f => {
    f.children.forEach(c => { if (!parentFam[c]) parentFam[c] = f.id; });
    f.partners.forEach(p => { (famsOf[p] = famsOf[p] || []).push(f.id); });
  });
}

function sfEventResearched(id, kind) {
  const x = kind === 'marriage' ? SF_F.get(id) : SF_P.get(id);
  if (!x) return false;
  const c = sfClassify(x, kind === 'marriage' ? 'family' : 'person');
  if (c.origin === 'research') return true;
  if (sfChanged(x, kind + '.date') || sfChanged(x, kind + '.place')) return true;
  return (x.publicRecords || []).some(r => {
    const e = String(r.event || '').toLowerCase();
    return kind === 'birth' ? /^birth|^born/.test(e) : kind === 'death' ? /^death|^died/.test(e) : /^marriage|^married/.test(e);
  });
}

function sfBadge() {
  if (sfAll()) return '';
  const label = sfFamilyOnly() ? 'Showing Family info only' : sfResearchOnly() ? 'Showing Researched info only' : 'Both sources are switched off';
  return '<div class="sf-badge ' + (sfFamilyOnly() ? 'sf-family' : 'sf-research') + '">' + label + '</div>';
}

// Use a separate container so switching views never replaces or mutates the loaded dataset.

/* ---------- Toggle controls and live refresh ---------- */
function sfSave() {
  try { localStorage.setItem(SF_KEY, JSON.stringify({ family: SF.family, research: SF.research })); } catch (_) {}
}

function sfSectionNotice(id, hidden, message) {
  const host = document.getElementById(id);
  if (!host) return;
  let notice = host.querySelector(':scope > .sf-section-notice');
  if (!notice) {
    notice = document.createElement('div');
    notice.className = 'sf-section-notice panel';
    notice.innerHTML = '<p></p><button type="button" class="btn primary" data-sf-showall="">Show all</button>';
    host.insertBefore(notice, host.firstChild);
  }
  notice.hidden = !hidden;
  notice.querySelector('p').textContent = message;
  Array.from(host.children).forEach(ch => {
    if (ch !== notice) ch.classList.toggle('sf-section-hidden', hidden);
  });
}

function sfRefreshQuestions() {
  const host = $('#questions'); if (!host) return;
  const all = sfAll() || sfNone();
  $$('#alanq, #questions > .q, #questions > .qfilter', host.parentElement).forEach(el => {
    el.classList.toggle('sf-section-hidden', !all && !SF.family);
  });
  // The original questions are family questions; keep their unsaved answers intact.
  const headings = Array.from(host.querySelectorAll('h3'));
  const conflictHead = headings.find(h => /^Every flagged conflict in the data/.test(h.textContent));
  if (conflictHead) {
    const panel = conflictHead.nextElementSibling;
    const ul = panel && panel.querySelector('ul');
    if (ul) {
      let count = 0;
      Array.from(ul.children).forEach(li => {
        const b = li.querySelector('[data-pid]');
        const pid = b && b.dataset.pid;
        const text = li.textContent;
        let show = true;
        if (!all) {
          const p = pid && P.get(pid);
          show = !!(p && sfMatches(pid) && (p.conflicts || []).some(c => text.endsWith(c)));
        }
        li.classList.toggle('sf-section-hidden', !show);
        if (show) count++;
      });
      conflictHead.textContent = 'Every flagged conflict in the data (' + count + ')';
    }
  }
}

// Three disjoint groups covering everyone in the complete tree.
function sfRatioCounts() {
  const counts = { family: 0, both: 0, research: 0 };
  SF_ORIGINAL.people.forEach(p => {
    if (sfOrigin(p, 'person') === 'research') counts.research++;
    else if (sfPersonClass(p).hasResearch) counts.both++;
    else counts.family++;
  });
  return counts;
}

function sfSyncRatio() {
  const ratio = $('#sf-ratio');
  if (!ratio) return;
  const keys = ['family', 'both', 'research'];
  const counts = sfRatioCounts();
  const total = keys.reduce((n, k) => n + counts[k], 0);
  const pct = { family: 0, both: 0, research: 0 };
  if (total) {
    keys.forEach(k => { pct[k] = Math.floor(counts[k] * 100 / total); });
    let remaining = 100 - keys.reduce((n, k) => n + pct[k], 0);
    keys.slice().sort((a, b) =>
      (counts[b] * 100 / total - pct[b]) - (counts[a] * 100 / total - pct[a])
    ).forEach(k => { if (remaining > 0) { pct[k]++; remaining--; } });
  }
  keys.forEach(k => {
    const seg = ratio.querySelector('[data-sf-ratio="' + k + '"]');
    seg.style.width = (total ? counts[k] * 100 / total : 0) + '%';
    const visible = k === 'family' ? SF.family : k === 'research' ? SF.research : !sfNone();
    seg.classList.toggle('sf-ratio-off', !visible);
  });
  const label = pct.family + '% family · ' + pct.both + '% both · ' + pct.research + '% researched';
  const tip = 'Whole tree: ' + total + ' people. Family info only: ' + counts.family +
    '. Both family and researched info: ' + counts.both +
    '. Discovered through research: ' + counts.research + '.';
  const text = ratio.querySelector('.sf-ratio-label');
  if (text.textContent !== label) text.textContent = label;
  if (ratio.dataset.tip !== tip) {
    ratio.dataset.tip = tip;
    ratio.title = tip;
    ratio.setAttribute('aria-label', tip);
  }
  if (typeof ftWalk === 'function' && typeof ftIsCz === 'function' && ftIsCz()) ftWalk(ratio);
}

function sfSyncControls() {
  $$('[data-sf-toggle]').forEach(b => {
    const on = SF[b.dataset.sfToggle];
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
    const check = b.querySelector('.sf-check');
    const mark = on ? '✓' : '';
    if (check.textContent !== mark) check.textContent = mark;
    const state = b.querySelector('.sf-state');
    let stateText = on ? 'On' : 'Off';
    if (typeof ftIsCz === 'function' && ftIsCz()) stateText = on ? 'Zap.' : 'Vyp.';
    if (state && state.textContent !== stateText) state.textContent = stateText;
  });
  sfSyncRatio();
  document.body.classList.toggle('sf-filtered', !sfAll());
  document.body.classList.toggle('sf-family-only', sfFamilyOnly());
  document.body.classList.toggle('sf-research-only', sfResearchOnly());
  const status = $('#sf-status');
  if (status) {
    status.hidden = sfAll();
    const count = SF_ORIGINAL.people.filter(p => sfMatches(p.id)).length;
    status.querySelector('.sf-status-text').textContent = sfNone()
      ? 'Both sources are switched off'
      : (sfFamilyOnly() ? 'Showing Family info only' : 'Showing Researched info only') + ' · ' + count + ' people' +
        (sfResearchOnly() && SF.connectors.size ? ' · faded cards connect researched generations' : '');
  }
  let empty = $('#sf-empty');
  if (!empty) {
    empty = document.createElement('div');
    empty.id = 'sf-empty';
    empty.setAttribute('role', 'status');
    empty.innerHTML = '<div class="panel"><h2>No information selected</h2><p>Turn on Family info or Researched info above to view the tree.</p><button type="button" class="btn primary" data-sf-showall="">Show all</button></div>';
    $('main').appendChild(empty);
  }
  empty.hidden = !sfNone();
  $$('main > .tab').forEach(t => { t.inert = sfNone(); });
}

function sfSet(family, research, opts) {
  opts = opts || {};
  const wasOpen = $('#profile').classList.contains('open');
  const pid = opts.pid || (wasOpen ? $('#profile').dataset.pid : null);
  const scroll = $('#pb').scrollTop;
  const relA = $('#relA') && $('#relA').value, relB = $('#relB') && $('#relB').value;

  // Remember the person nearest the centre of the tree.
  let anchor = selPid;
  if (!anchor && cardsAll.length) {
    const { r } = viewCentre(), s = tpz.s;
    const wx = (r.width / 2 - s.x) / s.k, wy = (r.height / 2 - s.y) / s.k;
    let best = Infinity;
    cardsAll.forEach(c => { const d = Math.hypot(c.x - wx, c.y + CH / 2 - wy); if (d < best) { best = d; anchor = c.pid; } });
  }
  const zoomedOut = tpz.s.k < 0.3;

  SF.family = !!family; SF.research = !!research;
  sfSave();
  const viewer = $('#hist-viewer'); if (viewer) viewer.remove();

  sfApplyData();
  sfSyncControls();
  sfSetTreeRoots();
  clearHighlight();
  rebuildTree();
  sfRefreshEvents();

  buildTimeline();
  buildRelate();
  if ($('#relA') && $('#relB') && relA && relB &&
      (sfAll() || sfNone() || (sfMatches(relA) && sfMatches(relB))) &&
      typeof window.setRelatePair === 'function') {
    window.setRelatePair(relA, relB);
  }
  buildFacts();
  buildScans();
  buildAbout();
  sfRefreshQuestions();
  sfSectionNotice('scans', sfResearchOnly(), 'These original scans and transcriptions are Family info. Turn on Family info to see them.');
  sfSectionNotice('records', sfFamilyOnly(), 'These new relatives and records are Researched info. Turn on Researched info to see them.');
  sfApplyMap();

  sfSyncControls();
  if (window.sfRefreshSearch) window.sfRefreshSearch();

  if (sfNone()) {
    closeProfile();
  } else if (pid) {
    openProfile(pid, { noFocus: true });
    if (wasOpen && pid === $('#profile').dataset.pid) $('#pb').scrollTop = scroll;
  } else {
    markSelection(null);
  }
  placeProfile();

  if ($('#tab-tree').classList.contains('active') && !sfNone()) {
    if (pid && primaryInst(pid) && $('#profile').classList.contains('open')) focusPerson(pid, 0);
    else if (zoomedOut) showAll(0);
    else if (anchor && primaryInst(anchor)) focusPerson(anchor, 0);
    else if (primaryInst(KEITH_ID)) focusPerson(KEITH_ID, 0);
    else showAll(0);
  }
}

function sfInit() {
  const header = $('.top');
  const box = document.createElement('div');
  box.id = 'sf-controls';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', 'Choose which information to show');
  box.innerHTML =
    '<button type="button" class="sf-toggle sf-family" data-sf-toggle="family" aria-pressed="true" title="Info given by the family (Keith, Alan, Hilary, Milan)"><span class="sf-check" aria-hidden="true">✓</span>Family info<span class="sf-state" aria-hidden="true">On</span></button>' +
    '<button type="button" class="sf-toggle sf-research" data-sf-toggle="research" aria-pressed="true" title="Info found in public records, parish registers &amp; archives"><span class="sf-check" aria-hidden="true">✓</span>Researched info<span class="sf-state" aria-hidden="true">On</span></button>' +
    '<div id="sf-ratio" role="img"><div class="sf-ratio-bar" aria-hidden="true"><span data-sf-ratio="family"></span><span data-sf-ratio="both"></span><span data-sf-ratio="research"></span></div><span class="sf-ratio-label"></span></div>';
  header.insertBefore(box, header.querySelector('.search'));

  const status = document.createElement('div');
  status.id = 'sf-status'; status.hidden = true;
  status.setAttribute('aria-live', 'polite');
  status.innerHTML = '<span class="sf-status-text"></span><button type="button" class="plink" data-sf-showall="">Show all</button>';
  $('#privacy').insertAdjacentElement('afterend', status);

  box.addEventListener('click', e => {
    const b = e.target.closest('[data-sf-toggle]'); if (!b) return;
    const k = b.dataset.sfToggle;
    sfSet(k === 'family' ? !SF.family : SF.family, k === 'research' ? !SF.research : SF.research);
    b.focus({ preventScroll: true });
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-sf-showall]'); if (!b) return;
    sfSet(true, true, { pid: b.dataset.sfShowall || undefined });
  });

  // Editing always uses the complete saved record, never a filtered copy.
  const wrapEdit = name => {
    const fn = name === 'openEdit' ? openEdit : name === 'openDelete' ? openDelete : name === 'arOpen' ? arOpen : name === 'rvVerify' ? rvVerify : openAdd;
    return function () {
      if (!sfAll()) sfSet(true, true, { pid: typeof arguments[0] === 'string' && SF_P.has(arguments[0]) ? arguments[0] : undefined });
      return fn.apply(this, arguments);
    };
  };
  openEdit = wrapEdit('openEdit');
  openDelete = wrapEdit('openDelete');
  openAdd = wrapEdit('openAdd');
  arOpen = wrapEdit('arOpen');
  rvVerify = wrapEdit('rvVerify');

  window.addEventListener('ft-lang', () => {
    sfSyncRatio();
    if (typeof ftWalk === 'function') {
      ftWalk($('#sf-controls'));
      ftWalk($('#sf-status'));
    }
  });

  SF.ready = true;
  if (!sfAll()) sfSet(SF.family, SF.research);
  else sfSyncControls();
}

function sfMapEventResearch(x, e) {
  if (e.source === 'family') return false;
  const note = (e.notes && e.notes.en) || '';
  if (/compiled tree records this place/i.test(note)) return false;
  if ((e.links && e.links.length) || /1782 list|parish/i.test(note)) return true;
  if (!x.id) return true;
  const p = SF_P.get(x.id);
  if (!p) return false;
  if (sfOrigin(p, 'person') === 'research') return true;
  return false;
}
let SF_MAP_ORIGINAL = null;
function sfApplyMap() {
  if (typeof JEMNIKY === 'undefined') return;
  if (!SF_MAP_ORIGINAL) SF_MAP_ORIGINAL = { houses: JEMNIKY.houses, village: JEMNIKY.village };
  if (sfAll() || sfNone()) {
    JEMNIKY.houses = SF_MAP_ORIGINAL.houses;
    JEMNIKY.village = SF_MAP_ORIGINAL.village;
  } else {
    const filterPerson = x => {
      if (x.id && !sfMatches(x.id) && !(sfFamilyOnly() && SF_P.has(x.id) && sfOrigin(SF_P.get(x.id), 'person') === 'family')) return null;
      const events = x.events.filter(e => {
        const research = sfMapEventResearch(x, e);
        return sfFamilyOnly() ? !research : research;
      }).map(e => sfClone(e));
      if (!events.length) return null;
      const v = sfClone(x);
      v.events = events;
      if (events.length !== x.events.length) {
        const ys = events.filter(e => e.year != null).map(e => +e.year);
        v.period = ys.length ? (Math.min(...ys) === Math.max(...ys) ? String(ys[0]) : Math.min(...ys) + '–' + Math.max(...ys)) : '';
        if (events.some(e => e.certainty !== 'recorded') && v.period) v.period += ' ???';
      }
      const occ = (x.occupation && x.occupation.en) || '';
      const occResearch = /1782 list|wife’s record/.test(occ);
      if ((sfFamilyOnly() && occResearch) || (sfResearchOnly() && !occResearch)) v.occupation = { en: 'not recorded', cs: 'neuvedeno' };
      return v;
    };
    JEMNIKY.houses = SF_MAP_ORIGINAL.houses.map(h => {
      const people = h.people.map(filterPerson).filter(Boolean);
      const v = Object.assign({}, h, { people });
      const ys = people.flatMap(p => p.events.filter(e => e.year != null).map(e => +e.year));
      const starts = people.flatMap(p => p.events.filter(e => e.residenceFrom != null).map(e => +e.residenceFrom));
      v.years = Array.from(new Set(ys)).sort((a, b) => a - b);
      if (ys.length) { v.first = Math.min(...ys, ...starts); v.last = Math.max(...ys); }
      else { v.sfEmpty = true; }
      if (!people.length) v.sfEmpty = true;
      if (sfResearchOnly()) v.notes = { en: 'Parish and archive records for this house.', cs: 'Matriční a archivní záznamy k tomuto domu.' };
      else if (h.n === 7) v.notes = { en: 'Main Landa family house.', cs: 'Hlavní dům rodiny Landových.' };
      return v;
     });
    JEMNIKY.village = SF_MAP_ORIGINAL.village.map(filterPerson).filter(Boolean);
    if (JEM.selected && !JEMNIKY.houses.some(h => h.n === JEM.selected && !h.sfEmpty)) JEM.selected = null;
  }
  const host = document.getElementById('jemniky');
  if (host && host.dataset.ready) {
    jemRememberCenter();
    jemRender();
  }
  if (typeof engRefresh === 'function') engRefresh();
}
