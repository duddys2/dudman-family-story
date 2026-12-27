
/* ================= New Discoveries tab ("New Discoveries" / "Nové objevy") =================
   "People you might not know": everyone whose origin is research, using the same sfOrigin() test as the
   "Discovered through research" segment of the source ratio bar, so the numbers always match.
   Any signed-in family member (including view-only accounts) can tap "I knew about them" (019_discovery_acks). */
const ND = { filter: 'all', acks: [], loaded: false, loading: null, error: '', busy: new Set(), built: false };
const ndSignedIn = () => typeof EDIT !== 'undefined' && EDIT.on && !!(window.FT && FT.tokenKey);
const ndMe = () => String((typeof EDIT !== 'undefined' && EDIT.me) || '').trim().toLowerCase();
const ndCz = () => typeof ftIsCz === 'function' && ftIsCz();
const ndT = (en, cs) => ndCz() ? cs : en;

const ND_GROUPS = [
  ['all', 'All', 'Vše'],
  ['dudman', 'Dudman & Baker', 'Dudmanovi a Bakerovi'],
  ['gilbert', 'Gilbert & Watson', 'Gilbertovi a Watsonovi'],
  ['richter', 'Richter & Fink', 'Richterovi a Finkovi'],
  ['other', 'Other branches', 'Další větve']
];
function ndGroupOf(pid) {
  let k = 'other';
  try { k = typeof snBranch === 'function' ? snBranch(pid) : 'other'; } catch (_) {}
  if (k === 'dudman' || k === 'baker' || k === 'moriarty' || k === 'franklin') return 'dudman';
  if (k === 'gilbert' || k === 'tims') return 'gilbert';
  if (k === 'richter' || k === 'fink') return 'richter';
  return 'other';
}
function ndTreeKey(pid) {
  try { const c = typeof primaryInst === 'function' ? primaryInst(pid) : null; return c && TREES[c.tree] ? c.tree : 'other'; } catch (_) { return 'other'; }
}
function ndPeople() {
  const all = (typeof SF_ORIGINAL !== 'undefined' && SF_ORIGINAL.people) || D.people;
  return all.filter(p => { try { return sfOrigin(p, 'person') === 'research'; } catch (_) { return false; } });
}
function ndBirthYear(p) {
  try { const y = yearOf(p, 'birth'); if (y) return y; const d = yearOf(p, 'death'); return d ? d - 40 : 9999; } catch (_) { return 9999; }
}
function ndAcksFor(pid) { return ND.acks.filter(a => a.person_id === pid); }
function ndMine(pid) { const me = ndMe(); return !!me && ndAcksFor(pid).some(a => String(a.username || '').trim().toLowerCase() === me); }
function ndShort(n) { return String(n || '').split(/\s+/)[0] || String(n || ''); }

function ndCleanText(s) {
  return String(s || '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/^\s*(?:(?:Research|Parish research|Occupations and life stories) added[^\n:]*:|(?:Matriční výzkum|Výzkum) doplněný[^\n:]*:|(?:Family|Keith|Alan|Hilary|Milan|Simona)[^\n]{0,60}(?:added|note|answer)[^\n]{0,30}:|Rodina doplnila[^\n]*:)\s*/gim, '')
    .replace(/\s+/g, ' ').replace(/^[\s?]+/, '').trim();
}
function ndSnippet(p) {
  const cz = ndCz();
  let text = '';
  try {
    const research = sfOrigin(p, 'person') === 'research';
    const primary = cz ? (p.notes || p.notesEn) : (p.notesEn || p.notes);
    const secondary = cz ? p.notesEn : p.notes;
    text = sfSplitNotes(primary, research).research || '';
    if (!ndCleanText(text) && secondary) text = sfSplitNotes(secondary, research).research || '';
    if (!ndCleanText(text)) text = primary || secondary || '';
  } catch (_) { text = p.notesEn || p.notes || ''; }
  text = ndCleanText(text);
  if (!text) {
    const src = (p.sources || []).filter(s => { try { return sfSourceKind(s) === 'research'; } catch (_) { return true; } });
    text = src.length ? ndT('Found in: ', 'Nalezeno v: ') + src.join(', ') : '';
  }
  if (text.length > 230) {
    let cut = text.slice(0, 230);
    const sp = cut.lastIndexOf(' ');
    if (sp > 140) cut = cut.slice(0, sp);
    text = cut.replace(/[,;:\s]+$/, '') + '…';
  }
  return text;
}
function ndInitials(p) {
  const a = String(p.given || '').trim()[0] || '';
  const b = String(p.surname || p.maidenName || '').replace(/[^\p{L}]/gu, '')[0] || '';
  return ((a + b) || '?').toUpperCase();
}
function ndDates(p) {
  const b = p.birth && p.birth.date, d = p.death && p.death.date;
  if (b && d) return b + ' – ' + d;
  if (b) return ndT('b. ', 'nar. ') + b;
  if (d) return ndT('d. ', 'zemř. ') + d;
  return '';
}

/* ---------- Tab button + section ---------- */
function ndBuildTab() {
  const nav = $('#tabs'), main = $('main');
  if (!nav || !main || $('#tab-discoveries')) return;
  const nb = document.createElement('button');
  nb.dataset.tab = 'discoveries'; nb.className = 'nd-tab';
  nb.innerHTML = 'New Discoveries <span class="badge" id="ndcount" hidden></span>';
  const anchor = nav.querySelector('button[data-tab="records"]');
  if (anchor) nav.insertBefore(nb, anchor.nextSibling); else nav.appendChild(nb);
  const sec = document.createElement('section');
  sec.id = 'tab-discoveries'; sec.className = 'tab';
  sec.innerHTML = '<div class="wrap nd-wrap" id="discoveries"></div>';
  main.appendChild(sec);
  ND.built = true;
  ndRender();
  ndBadge();
  const orig = switchTab;
  switchTab = function (name, keepProfile) {
    orig(name, keepProfile);
    if (name === 'discoveries') { ndRender(); ndLoad(); }
  };
  window.addEventListener('ft-lang', () => { if (ND.built) ndRender(); });
}
function ndBadge() {
  const b = $('#ndcount'); if (!b) return;
  const n = ndPeople().length;
  b.textContent = n ? String(n) : '';
  b.hidden = !n;
}

async function ndLoad() {
  if (!ndSignedIn()) return;
  if (ND.loading) return ND.loading;
  ND.loading = (async () => {
    try {
      const r = await ftRpc('list_discovery_acks', {});
      ND.acks = Array.isArray(r) ? r : [];
      ND.loaded = true; ND.error = '';
    } catch (e) {
      ND.error = (e && e.message) || 'Could not load';
    } finally {
      ND.loading = null;
      ndRenderList();
    }
  })();
  return ND.loading;
}

function ndRender() {
  const host = $('#discoveries'); if (!host) return;
  const people = ndPeople();
  host.innerHTML =
    '<div class="nd-hero">' +
      '<div class="nd-kicker">' + esc(ndT('People you might not know', 'Lidé, které možná neznáte')) + '</div>' +
      '<h2>' + esc(ndT('New Discoveries', 'Nové objevy')) + '</h2>' +
      '<p class="nd-intro">' + esc(ndT(
        'These are relatives who were found through parish registers, censuses and archives while researching the family tree. Some of them may be people the family never knew existed.',
        'Toto jsou příbuzní, kteří byli při zkoumání rodokmenu nalezeni v matrikách, sčítáních lidu a archivech. Některé z nich rodina možná vůbec neznala.')) + '</p>' +
      '<p class="nd-intro">' + esc(ndT(
        'If you already knew about someone, please tap “✓ I knew about them” on their card, so everyone can see which discoveries are new to the family and which were already remembered.',
        'Pokud jste o někom už věděli, klepněte prosím na jeho kartě na „✓ Věděl(a) jsem o nich“, aby všichni viděli, které objevy jsou pro rodinu nové a které si už někdo pamatoval.')) + '</p>' +
    '</div>' +
    '<div class="nd-summary" id="nd-summary"></div>' +
    '<div class="nd-filters" role="group" aria-label="' + esc(ndT('Show a branch', 'Zobrazit větev')) + '" id="nd-filters"></div>' +
    '<div class="nd-grid" id="nd-grid"></div>';
  host.querySelector('#nd-filters').addEventListener('click', e => {
    const b = e.target.closest('[data-ndfilter]'); if (!b) return;
    ND.filter = b.dataset.ndfilter; ndRenderList();
  });
  host.querySelector('#nd-grid').addEventListener('click', async e => {
    const go = e.target.closest('[data-ndgo]');
    if (go) { e.preventDefault(); goPerson(go.dataset.ndgo); return; }
    const ack = e.target.closest('[data-ndack]');
    if (ack) { e.preventDefault(); await ndToggle(ack.dataset.ndack); }
  });
  ndRenderList();
  if (ndSignedIn() && !ND.loaded) ndLoad();
}

function ndRenderList() {
  const host = $('#discoveries'); if (!host || !host.querySelector('#nd-grid')) return;
  const people = ndPeople();
  const known = new Set(ND.acks.map(a => a.person_id).filter(id => people.some(p => p.id === id)));
  const summary = host.querySelector('#nd-summary');
  summary.innerHTML =
    '<div class="nd-stat"><b>' + people.length + '</b><span>' + esc(ndT('relatives discovered through research', 'příbuzných objevených výzkumem')) + '</span></div>' +
    '<div class="nd-stat"><b>' + (ND.loaded ? known.size : '–') + '</b><span>' + esc(ndT('already known by someone in the family', 'o kterých už někdo z rodiny věděl')) + '</span></div>' +
    (ND.error ? '<div class="nd-note nd-err">' + esc(ndT('The “I knew about them” answers could not be loaded just now.', 'Odpovědi „Věděl(a) jsem o nich“ se teď nepodařilo načíst.')) + '</div>' : '') +
    (!ndSignedIn() ? '<div class="nd-note">' + esc(ndT('Sign in to say which relatives you already knew about.', 'Přihlaste se, abyste mohli označit příbuzné, o kterých jste už věděli.')) + '</div>' : '');

  const counts = { all: people.length };
  people.forEach(p => { const g = ndGroupOf(p.id); counts[g] = (counts[g] || 0) + 1; });
  const filters = host.querySelector('#nd-filters');
  filters.innerHTML = ND_GROUPS.filter(([k]) => k !== 'other' || counts.other).map(([k, en, cs]) =>
    '<button type="button" class="nd-pill' + (ND.filter === k ? ' on' : '') + '" data-ndfilter="' + k + '" aria-pressed="' + (ND.filter === k) + '">' +
    esc(ndT(en, cs)) + ' <span class="nd-pill-n">' + (counts[k] || 0) + '</span></button>').join('');

  const order = ['dudman', 'gilbert', 'richter', 'other'];
  const list = people.filter(p => ND.filter === 'all' || ndGroupOf(p.id) === ND.filter)
    .sort((a, b) => (ND.filter === 'all' ? order.indexOf(ndGroupOf(a.id)) - order.indexOf(ndGroupOf(b.id)) : 0) ||
      ndBirthYear(a) - ndBirthYear(b) || fullName(a).localeCompare(fullName(b)));
  const grid = host.querySelector('#nd-grid');
  grid.innerHTML = list.length ? list.map(ndCard).join('') :
    '<p class="nd-empty">' + esc(ndT('No discovered relatives in this branch.', 'V této větvi nejsou žádní objevení příbuzní.')) + '</p>';
  ndPortraits(grid);
}

function ndCard(p) {
  const tk = ndTreeKey(p.id);
  const tree = (typeof TREES !== 'undefined' && (TREES[tk] || TREES.other)) || { short: tk, color: '#7a786e' };
  let branchLabel = tree.short || tk;
  try { if (ndCz() && typeof snBranchName === 'function') branchLabel = snBranchName(tk); } catch (_) {}
  const acks = ndAcksFor(p.id);
  const mine = ndMine(p.id);
  const dates = ndDates(p);
  const snip = ndSnippet(p);
  const busy = ND.busy.has(p.id);
  return '<article class="nd-card' + (acks.length ? ' nd-known' : '') + '" data-ndcard="' + esc(p.id) + '">' +
    '<div class="nd-top">' +
      '<span class="nd-av" data-ndav="' + esc(p.id) + '" style="--nd-c:' + esc(tree.color) + '"><span class="nd-ini">' + esc(ndInitials(p)) + '</span></span>' +
      '<div class="nd-id">' +
        '<button type="button" class="nd-name" data-ndgo="' + esc(p.id) + '">' + esc(displayName(p)) + '</button>' +
        (dates ? '<div class="nd-dates">' + esc(dates) + '</div>' : '') +
        '<span class="nd-branch" style="--nd-c:' + esc(tree.color) + '">' + esc(branchLabel) + '</span>' +
      '</div>' +
    '</div>' +
    (snip ? '<p class="nd-snip">' + esc(snip) + '</p>' : '') +
    '<div class="nd-actions">' +
      '<button type="button" class="nd-profile" data-ndgo="' + esc(p.id) + '">' + esc(ndT('View profile on the tree →', 'Zobrazit profil v rodokmenu →')) + '</button>' +
      (ndSignedIn() ? '<button type="button" class="nd-ack' + (mine ? ' on' : '') + '" data-ndack="' + esc(p.id) + '" aria-pressed="' + mine + '"' + (busy ? ' disabled' : '') + '>' +
        esc(mine ? ndT('✓ You knew about them', '✓ Věděl(a) jste o nich') : ndT('✓ I knew about them', '✓ Věděl(a) jsem o nich')) + '</button>' : '') +
    '</div>' +
    (acks.length ? '<div class="nd-who"><span class="nd-who-l">' + esc(ndT('Already known by:', 'Už znali:')) + '</span>' +
      acks.map(a => '<span class="nd-pill-who' + (String(a.username || '').trim().toLowerCase() === ndMe() ? ' me' : '') + '" title="' + esc(a.display_name || a.username) + '">' + esc(ndShort(a.display_name || a.username)) + '</span>').join('') +
      '</div>' : '') +
  '</article>';
}

function ndPortraits(grid) {
  grid.querySelectorAll('[data-ndav]').forEach(av => {
    const pid = av.dataset.ndav;
    let port = null;
    try { port = typeof getPersonPortrait === 'function' ? getPersonPortrait(pid) : null; } catch (_) {}
    if (port && typeof PAV_FAILED !== 'undefined' && PAV_FAILED.has(port.src)) port = null;
    const old = av.querySelector('.pav');
    if (!port) { if (old) old.remove(); av.classList.remove('has-port'); return; }
    av.classList.add('has-port');
    if (!old) {
      const el = pavMake(pid, 'lg', port);
      el.classList.add('nd-pav');
      av.appendChild(el);
    } else pavFill(old, pid, 'lg', port);
  });
}

async function ndToggle(pid) {
  if (!ndSignedIn() || ND.busy.has(pid)) return;
  ND.busy.add(pid);
  const btn = document.querySelector('[data-ndack="' + pid + '"]'); if (btn) btn.disabled = true;
  try {
    const r = await ftRpc('toggle_discovery_ack', { p_person_id: pid });
    if (r && Array.isArray(r.acks)) ND.acks = r.acks;
    else await ndLoad();
    ND.loaded = true; ND.error = '';
  } catch (e) {
    alert((e && e.message) || ndT('That could not be saved. Please try again.', 'Nepodařilo se to uložit. Zkuste to prosím znovu.'));
  } finally {
    ND.busy.delete(pid);
    ndRenderList();
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ndBuildTab); else ndBuildTab();
