const TWIN_PHOTO_SRC = 'media/history/cecil-cyril-baker.jpg';
const TWIN_PHOTO_ALT_EN = 'Vintage portrait of the twins Cecil and Cyril Baker in sailor suits';
const TWIN_PHOTO_CAP_EN = 'Vintage portrait of Cecil and Cyril Baker, about 1926–1928, from the family collection.';
const TWIN_PHOTO_CAP_CZ = 'Dobový portrét Cecila a Cyrila Bakerových, asi 1926–1928, z rodinné sbírky.';
function renderTwinPortrait(p) {
  if (!p || (p.id !== 'P304' && p.id !== 'P305')) return '';
  const other = p.id === 'P304' ? 'P305' : 'P304';
  const bi = (en, cz) => `<span class="ft-en-only">${en}</span><span class="ft-cz-only" lang="cs">${cz}</span>`;
  return '<h4>' + bi('Family portrait', 'Rodinná fotografie') + '</h4><div class="hist-gallery"><figure class="hist-photo twin-photo"><button type="button" class="hist-enlarge" data-twin-photo aria-label="Enlarge image">' +
    '<img loading="lazy" decoding="async" src="' + esc(histAsset(TWIN_PHOTO_SRC)) + '" alt="' + TWIN_PHOTO_ALT_EN + '"></button>' +
    '<figcaption><span class="hist-desc">' + bi(TWIN_PHOTO_CAP_EN, TWIN_PHOTO_CAP_CZ) + '</span><span class="hist-credit">' +
    bi('Family collection, photo supplied by Keith Dudman. Shown with ' + (P.has(other) ? link(other) : 'his twin') + ', his twin brother.',
       'Rodinná sbírka, fotografii poskytl Keith Dudman. Zobrazeno spolu s jeho bratrem-dvojčetem' + (P.has(other) ? ': ' + link(other) : '') + '.') +
    '</span></figcaption></figure></div>';
}
/* ================= Historical photos and self-hosted media ================= */
function histAsset(path) {
  if (location.protocol === 'file:' || location.hostname === 'duddys2.github.io' || location.hostname === 'localhost' || location.hostname === '127.0.0.1') return path;
  return 'https://duddys2.github.io/dudman-family-story/' + path;
}
function histCaption(ph) {
  const bi = (en, cz) => cz ? '<span class="ft-en-only">' + en + '</span><span class="ft-cz-only" lang="cs">' + cz + '</span>' : en;
  const licEn = ph.licenseUrl ? '<a href="' + esc(ph.licenseUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(ph.license) + '</a>' : esc(ph.license || '');
  const licCz = ph.licenseCz ? (ph.licenseUrl ? '<a href="' + esc(ph.licenseUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(ph.licenseCz) + '</a>' : esc(ph.licenseCz)) : '';
  const desc = bi(esc(ph.caption), ph.captionCz ? esc(ph.captionCz) : '');
  const credEn = esc(ph.credit) + (licEn ? ' · ' + licEn : '') + ' · <a href="' + esc(ph.source) + '" target="_blank" rel="noopener noreferrer">Source</a>';
  const credCz = ph.creditCz ? (esc(ph.creditCz) + (licCz ? ' · ' + licCz : (licEn ? ' · ' + licEn : '')) + ' · <a href="' + esc(ph.source) + '" target="_blank" rel="noopener noreferrer">Originál v archivu</a>') : '';
  return '<span class="hist-desc">' + desc + '</span><span class="hist-credit">' + bi(credEn, credCz) + '</span>';
}
function renderHistoricalPhotos(p) {
  const list = p.historicalPhotos || [];
  if (!list.length) return '';
  return '<h4><span class="ft-en-only">Historical images &amp; records</span><span class="ft-cz-only" lang="cs">Historické snímky a matriky</span></h4><div class="hist-gallery">' + list.map((ph, i) =>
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
  const tp = e.target.closest('[data-twin-photo]');
  if (tp) {
    const cz = typeof ftIsCz === 'function' && ftIsCz();
    histOpenImage(histAsset(TWIN_PHOTO_SRC), TWIN_PHOTO_ALT_EN, '<span class="hist-desc">' + esc(cz ? TWIN_PHOTO_CAP_CZ : TWIN_PHOTO_CAP_EN) + '</span>');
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
