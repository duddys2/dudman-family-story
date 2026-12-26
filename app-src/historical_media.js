/* ================= Historical photos and self-hosted media ================= */
function histAsset(path) {
  if (location.protocol === 'file:' || location.hostname === 'duddys2.github.io' || location.hostname === 'localhost' || location.hostname === '127.0.0.1') return path;
  return 'https://duddys2.github.io/dudman-family-story/' + path;
}
function histCaption(ph) {
  const lic = ph.licenseUrl ? '<a href="' + esc(ph.licenseUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(ph.license) + '</a>' : esc(ph.license);
  return '<span class="hist-desc">' + esc(ph.caption) + '</span><span class="hist-credit">' + esc(ph.credit) + ' · ' + lic +
    ' · <a href="' + esc(ph.source) + '" target="_blank" rel="noopener noreferrer">Source</a></span>';
}
function renderHistoricalPhotos(p) {
  const list = p.historicalPhotos || [];
  if (!list.length) return '';
  return '<h4>Historical images</h4><div class="hist-gallery">' + list.map((ph, i) =>
    '<figure class="hist-photo"><button type="button" class="hist-enlarge" data-hist-person="' + esc(p.id) + '" data-hist-index="' + i + '" aria-label="Enlarge image">' +
    '<img loading="lazy" decoding="async" src="' + esc(histAsset(ph.src)) + '" alt="' + esc(ph.caption) + '"></button>' +
    '<figcaption>' + histCaption(ph) + '</figcaption></figure>').join('') + '</div>';
}
function renderOccupation(p) {
  if (!p.occupation) return '';
  if (p.occupationEn) return '<dt>Occupation</dt><dd>' + esc(p.occupationEn) + '<div class="asw" lang="cs">' + esc(p.occupation) + '</div></dd>';
  return '<dt>Occupation</dt><dd>' + esc(p.occupation) + '</dd>';
}
function renderRelatedHistory(p) {
  const rel = (p.relatedPeople || []).filter(id => P.has(id));
  let h = '';
  if (rel.length) {
    const label = p.id === 'P003' ? 'Brighton family recorded in the census ???:' : 'Related person ???:';
    h += '<div class="rel"><small>' + label + '</small> ' + rel.map(id => link(id)).join(', ') + '</div>';
  }
  if (typeof JEMNIKY !== 'undefined') {
    const hs = JEMNIKY.houses.filter(x => x.people.some(y => y.id === p.id));
    if (hs.length) h += '<div class="rel"><small>Jemníky:</small> ' + hs.map(x => '<button type="button" class="plink" data-jem-house="' + x.n + '">č.p. ' + x.n + '</button>').join(', ') + '</div>';
  }
  return h;
}
function histOpenImage(src, alt, captionHtml) {
  const old = document.getElementById('hist-viewer'); if (old) old.remove();
  const v = document.createElement('div');
  v.id = 'hist-viewer'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', alt);
  v.innerHTML = '<button type="button" class="btn hist-close">Close ×</button><img src="' + esc(src) + '" alt="' + esc(alt) + '"><div class="hist-viewcap">' + (captionHtml || '') + '</div>';
  document.body.appendChild(v);
  v.querySelector('.hist-close').focus();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-hist-person]');
  if (b) {
    const p = P.get(b.dataset.histPerson), ph = p && (p.historicalPhotos || [])[+b.dataset.histIndex];
    if (ph) histOpenImage(histAsset(ph.src), ph.caption, histCaption(ph));
    return;
  }
  const v = e.target.closest('#hist-viewer');
  if (v && (e.target === v || e.target.closest('.hist-close'))) { v.remove(); return; }
  const j = e.target.closest('[data-jem-house]');
  if (j) { switchTab('jemniky'); jemSelect(+j.dataset.jemHouse, true); }
});
document.addEventListener('keydown', e => {
  const v = document.getElementById('hist-viewer');
  if (v && e.key === 'Escape') { v.remove(); e.stopImmediatePropagation(); }
}, true);
