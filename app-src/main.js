/* ================= Wiring ================= */
function switchTab(name, keepProfile) {
  if (name === 'jemniky' && typeof jemShow === 'function') setTimeout(jemShow, 0);
  if (name === 'england' && typeof engShow === 'function') setTimeout(engShow, 0);
  if (name === 'history' && typeof loadHistoryTab === 'function') loadHistoryTab();
  if (!keepProfile) closeProfile();
  $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === name));
  $$('.tab').forEach(t => t.classList.toggle('active', t.id === 'tab-' + name));
  if (name === 'tree' && !switchTab.fitted) { switchTab.fitted = true; }
}
function goPerson(pid) { switchTab('tree', true); setTimeout(() => openProfile(pid), 30); }
function openScan(n) { openLightbox(n - 1); }

$('#tabs').addEventListener('click', e => { const a = e.target.closest('button[data-alanq]'); if (a) { goAlanQuestions(); return; } const b = e.target.closest('button[data-tab]'); if (b) switchTab(b.dataset.tab); });
document.addEventListener('click', e => {
  const t = e.target;
  const pl = t.closest('.plink[data-pid],[data-pid].plink'); // person links in profile/lists
  if (pl && !pl.closest('#tlchart')) { openProfile(pl.dataset.pid, { noFocus: !$('#tab-tree').classList.contains('active') }); return; }
  const gt = t.closest('[data-goto]'); if (gt) { switchTab(gt.dataset.goto); return; }
  const sc = t.closest('[data-scan]'); if (sc) { openScan(+sc.dataset.scan); return; }
  const op = t.closest('[data-open]'); if (op) { openLightbox(+op.dataset.open); return; }
  const sh = t.closest('[data-show]'); if (sh) { switchTab('tree', true); clearHighlight(); setTimeout(() => focusPerson(sh.dataset.show), 30); return; }
  const rl = t.closest('[data-rel]'); if (rl) { closeProfile(); switchTab('relate'); setRelatePair(KEITH_ID, rl.dataset.rel === KEITH_ID ? null : rl.dataset.rel); return; }
  if (t.closest('#pclose')) { closeProfile(); return; }
  const zh = t.closest('[data-zoomhere]'); if (zh) { zoomHere(zh.dataset.zoomhere, { closeDrawer: true }); return; }
  const pill = t.closest('.pill'); if (pill && !tpz.wasDrag()) { goTo(pill.dataset.go); return; }
  const card = t.closest('.card');
  if (card && !tpz.wasDrag()) { openProfile(card.dataset.pid); return; }
  if (t.closest('#aboutbtn')) { $('#about').classList.add('open'); return; }
  if (t === $('#about')) { $('#about').classList.remove('open'); return; }
  if (t.closest('#hint')) { $('#hint').remove(); return; }
});
function goTo(pid) { clearHighlight(); openProfile(pid); }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('#editmodal') && $('#editmodal').classList.contains('open')) { if (!$('#ef') && !$('#af')) closeEditModal(); } else if ($('#lightbox').classList.contains('open')) $('#lightbox').classList.remove('open'); else if ($('#about').classList.contains('open')) $('#about').classList.remove('open'); else closeProfile(); }
  if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.classList && document.activeElement.classList.contains('card')) { e.preventDefault(); openProfile(document.activeElement.dataset.pid); }
});
$('#zin').onclick = () => tpz.zoomBy(1.35);
$('#zout').onclick = () => tpz.zoomBy(1 / 1.35);
$('#zfit').onclick = () => { clearHighlight(); showAll(500); };
$('#zpct').onclick = () => tpz.zoomBy(1 / tpz.s.k);
$('#treebox').addEventListener('dblclick', e => { const c = e.target.closest('.card'); if (c) { e.preventDefault(); zoomHere(c.dataset.pid, { closeDrawer: true }); } });
const BRANCH_JUMPS = {
  dudman:   () => jumpToBranch('dudman', () => findP('Keith', 'Dudman'), { keithView: true }),
  // Fit the whole (small) Franklin branch so Michael & Joan and Sue, Philip and Chris are all on screen, also on phones.
  franklin: () => jumpToBranch('franklin'),
  baker:    () => jumpToBranch('baker', () => P.get('P297') || P.get('P295') || P.get('P304')),
  gilbert:  () => jumpToBranch('gilbert', () => findP('Cyril', 'Gilbert')),
  richter:  () => jumpToBranch('richter', () => findP('Milan', 'Richter')),
  fink:     () => jumpToBranch('fink', () => P.get('P339') || P.get('P087')),
  tims:     () => jumpToBranch('tims', () => findP('Terry', 'Tims')),
  moriarty: () => jumpToBranch('moriarty', () => findP('Christine', 'Moriarty')),
  other:    () => jumpToBranch('other')
};
function syncBranchChips() {
  const cz = typeof ftIsCz === 'function' && ftIsCz();
  const statesEn = ['Visible — click to fade', 'Faded — click to hide', 'Hidden — click to show'];
  const statesCz = ['Viditelná — kliknutím zeslabíte', 'Zeslabená — kliknutím skryjete', 'Skrytá — kliknutím zobrazíte'];
  const present = new Set(cardsAll.map(c => c.tree));
  $$('#jump .br-chip').forEach(el => {
    const k = el.dataset.branch;
    const st = typeof getBranchState === 'function' ? getBranchState(k) : 0;
    el.hidden = !present.has(k);
    el.dataset.state = String(st);
    el.classList.toggle('is-faded', st === 1);
    el.classList.toggle('is-hidden', st === 2);
    const tip = (cz ? statesCz : statesEn)[st] || '';
    const mainBtn = el.querySelector('.br-tog');
    if (mainBtn) {
      mainBtn.title = tip;
      mainBtn.setAttribute('aria-label', (TREES[k] ? TREES[k].short : k) + ': ' + tip);
    }
  });
  const rst = $('#br-reset');
  if (rst) rst.hidden = !(typeof anyBranchFiltered === 'function' && anyBranchFiltered());
  const hid = $('#br-hideall');
  if (hid) {
    hid.textContent = cz ? 'Skrýt vše' : 'Hide all';
    hid.title = cz ? 'Skrýt všechny větve; potom kliknutím na jednu větev zobrazíte jen ji' : 'Hide every branch, then click one branch to show just that family';
    hid.hidden = typeof allBranchesHidden === 'function' && allBranchesHidden();
  }
}
(function jumpChips() {
  const j = $('#jump');
  const seg = document.createElement('div'); seg.className = 'seg'; seg.id = 'orient'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Tree direction');
  seg.innerHTML = '<button data-o="v" title="Generations run top to bottom">Vertical</button><button data-o="h" title="Generations run left to right">Horizontal</button>';
  seg.addEventListener('click', e => { const b = e.target.closest('button[data-o]'); if (b) setOrient(b.dataset.o); });
  j.appendChild(seg); setOrient(ORIENT, { force: true });

  BRANCH_ORDER.forEach(k => {
    const t = TREES[k];
    if (!t) return;
    const wrap = document.createElement('div');
    wrap.className = 'chip br-chip br-' + k;
    wrap.dataset.branch = k;
    wrap.dataset.state = '0';
    wrap.style.setProperty('--br-c', t.color);
    wrap.innerHTML =
      '<button type="button" class="br-tog"><i style="background:' + t.color + '"></i><span>' + esc(t.short) + '</span></button>' +
      '<button type="button" class="br-go" title="Jump to branch" aria-label="Jump to branch">↗</button>';
    wrap.querySelector('.br-tog').addEventListener('click', () => cycleBranchState(k));
    wrap.querySelector('.br-go').addEventListener('click', e => {
      e.stopPropagation();
      if (BRANCH_JUMPS[k]) BRANCH_JUMPS[k]();
    });
    j.appendChild(wrap);
  });

  const rst = document.createElement('button');
  rst.type = 'button'; rst.id = 'br-reset'; rst.className = 'chip br-reset'; rst.hidden = true;
  rst.textContent = 'Show all';
  rst.addEventListener('click', resetAllBranches);
  j.appendChild(rst);

  const hid = document.createElement('button');
  hid.type = 'button'; hid.id = 'br-hideall'; hid.className = 'chip br-hideall';
  hid.textContent = 'Hide all';
  hid.addEventListener('click', hideAllBranches);
  j.appendChild(hid);

  const lgLinksGroup = document.createElement('div');
  lgLinksGroup.className = 'jump-legend-links';
  const lg = document.createElement('button'); lg.className = 'chip tog'; lg.dataset.legendToggle = '1'; lg.textContent = 'Legend'; lg.onclick = () => { lg.classList.toggle('on'); $('#legend').classList.toggle('show', lg.classList.contains('on')); };
  const l = document.createElement('button'); l.className = 'chip tog on'; l.textContent = 'Links between branches'; l.onclick = () => { l.classList.toggle('on'); $('#treebox').classList.toggle('hide-links', !l.classList.contains('on')); };
  lgLinksGroup.appendChild(lg); lgLinksGroup.appendChild(l);
  j.appendChild(lgLinksGroup);

  const hint = document.createElement('div');
  hint.id = 'br-hint'; hint.className = 'br-hint';
  hint.textContent = 'Click a branch: visible → faded → hidden';
  j.appendChild(hint);

  syncBranchChips();
})();
$('#treebox').addEventListener('click', e => { if (!e.target.closest('.card,.pill') && !tpz.wasDrag()) closeProfile(); });
/* Click anywhere outside the open person panel to close it (as well as the X). */
document.addEventListener('click', e => {
  if (!profile.classList.contains('open') || !e.isTrusted) return;
  const t = e.target; if (!t || !t.isConnected || t.closest('#treebox')) return;
  if (t.closest('#profile, .card, .pill, [data-pid], [data-zoomhere], [data-rel], #editmodal, #lightbox, #about, .modal, [role=dialog], #tabs, header, button, a, input, select, textarea, label')) return;
  closeProfile();
});

initLightbox(); buildRelate(); buildTimeline(); buildFacts(); buildScans(); buildQuestions(); buildAlanQuestions(); buildRecords(); buildAbout();
sfInit();
if (typeof refreshTreePortraits === 'function') refreshTreePortraits();
if (typeof startPortraitAvatars === 'function') startPortraitAvatars();
if (EDIT.on && typeof phLoadTreePortraits === 'function') phLoadTreePortraits();
const doFit = () => { if (window.innerWidth <= 700) focusPerson(KEITH_ID, 0); else showKeithFamily(0); };
requestAnimationFrame(() => { doFit(); });
setTimeout(() => { const h = $('#hint'); if (h) h.remove(); }, 9000);
$('#treebox').addEventListener('pointerdown', () => { const h = $('#hint'); if (h) h.remove(); });
window.addEventListener('resize', () => { if (!selPid) doFit(); });
(function reopenAfterEdit() {
  let pid = null, tab = null;
  try { pid = sessionStorage.getItem('ft_reopen'); tab = sessionStorage.getItem('ft_tab'); sessionStorage.removeItem('ft_reopen'); sessionStorage.removeItem('ft_tab'); } catch (_) {}
  if (tab) switchTab(tab);
  else if (pid && P.get(pid)) setTimeout(() => goPerson(pid), 350);
})();
window.__app = { sfSet, SF, SF_ORIGINAL, edgesAll, pillsAll, tpz, cardsAll, instances, relate, P, FM, openProfile, switchTab, D, showAll, focusPerson, zoomHere, setOrient, BRANCH_STATE, setBranchState, cycleBranchState, resetAllBranches, openFamilyStory, TREE_PORTRAITS, get orient() { return ORIENT; } };
