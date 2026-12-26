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
(function jumpChips() {
  const chips = [
    ['Keith\u2019s family', () => jumpToBranch('dudman', () => findP('Keith', 'Dudman'), { keithView: true }), '#b4532f'],
    ['David & Ellen (oldest)', () => jumpToBranch('dudman', () => findP('David', 'Dudman')), '#b4532f'],
    ['Gilbert & Watson', () => jumpToBranch('gilbert', () => findP('Cyril', 'Gilbert')), '#2f6b66'],
    ['Richter family', () => jumpToBranch('richter', () => findP('Milan', 'Richter')), '#7b4b78'],
    ['Tims family', () => jumpToBranch('tims', () => findP('Terry', 'Tims')), '#b8862b'],
    ['Moriarty & Gladwin', () => jumpToBranch('moriarty', () => findP('Christine', 'Moriarty')), '#5c6f8f']
  ];
  const j = $('#jump');
  const seg = document.createElement('div'); seg.className = 'seg'; seg.id = 'orient'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Tree direction');
  seg.innerHTML = '<button data-o="v" title="Generations run top to bottom">Vertical</button><button data-o="h" title="Generations run left to right">Horizontal</button>';
  seg.addEventListener('click', e => { const b = e.target.closest('button[data-o]'); if (b) setOrient(b.dataset.o); });
  j.appendChild(seg); setOrient(ORIENT, { force: true });
  chips.forEach(([t, fn, c]) => { const b = document.createElement('button'); b.className = 'chip'; b.innerHTML = `<i style="background:${c}"></i>${esc(t)}`; b.onclick = fn; j.appendChild(b); });
  const lg = document.createElement('button'); lg.className = 'chip tog'; lg.textContent = 'Legend'; lg.onclick = () => { lg.classList.toggle('on'); $('#legend').classList.toggle('show', lg.classList.contains('on')); }; j.appendChild(lg);
  const l = document.createElement('button'); l.className = 'chip tog on'; l.textContent = 'Links between branches'; l.onclick = () => { l.classList.toggle('on'); $('#treebox').classList.toggle('hide-links', !l.classList.contains('on')); }; j.appendChild(l);
})();
$('#treebox').addEventListener('click', e => { if (!e.target.closest('.card,.pill') && !tpz.wasDrag() && window.innerWidth <= 700) closeProfile(); });

initLightbox(); buildRelate(); buildTimeline(); buildFacts(); buildScans(); buildQuestions(); buildAlanQuestions(); buildRecords(); buildAbout();
sfInit();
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
window.__app = { sfSet, SF, SF_ORIGINAL, edgesAll, pillsAll, tpz, cardsAll, instances, relate, P, FM, openProfile, switchTab, D, showAll, focusPerson, zoomHere, setOrient, get orient() { return ORIENT; } };
