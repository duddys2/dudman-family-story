/* ================= Family photos on each person's card (hosted version only) =================
   Photos live in family_tree.person_photos (RPCs list/add/delete/update_person_photo_focus + list_tree_portraits). Shrunk in the browser before upload. */
const PH = { pid: null, list: [] };
const PH_MAX = 1200, PH_Q = 0.82, PH_LIMIT = 1200000;
const phTimeout = (p, ms, what) => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error(what + ' is taking too long. Please check your internet connection and try again.')), ms); p.then(v => { clearTimeout(t); res(v); }, e => { clearTimeout(t); rej(e); }); });
const phRpc = (fn, args, ms, what) => phTimeout(ftRpc(fn, args), ms || 30000, what || 'That');
// On a Mac the picker for the wildcard image type has to load the whole Photos library first, which can freeze the browser for a long time,
// so on a desktop Mac we ask for plain file extensions instead. Phones and other computers keep the normal photo picker.
const PH_MAC = /Mac/i.test(navigator.platform || '') && !(navigator.maxTouchPoints > 1);
const PH_ACCEPT = PH_MAC ? '.jpg,.jpeg,.png,.webp,.gif,.heic,.heif' : 'image/*';
const PH_MAX_FILE = 60 * 1024 * 1024;
const phCanEdit = () => EDIT.on && EDIT.role !== 'viewer';
const phCanDelete = ph => phCanEdit() && (String(ph.uploaded_by).toLowerCase() === String(EDIT.me).toLowerCase() || String(EDIT.me).trim().toLowerCase() === 'keith dudman');
const phWhen = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
const phCz = () => typeof ftIsCz === 'function' && ftIsCz();
const phT = (en, cs) => phCz() ? cs : en;

/* ---------- Sync uploaded primary portraits onto tree cards ---------- */
function phSyncPersonPortrait(pid, list) {
  if (typeof TREE_PORTRAITS === 'undefined') return;
  const arr = list || [];
  if (!arr.length) {
    delete TREE_PORTRAITS[pid];
  } else {
    const best = arr.find(x => x.is_primary) || arr[0];
    TREE_PORTRAITS[pid] = {
      id: best.id,
      src: best.data_url,
      focus: typeof normalizeFocus === 'function' ? normalizeFocus(best.focus) : (best.focus || { x: 50, y: 50, zoom: 1 }),
      caption: best.caption || '',
      source: 'uploaded'
    };
  }
  if (typeof refreshPortraitsEverywhere === 'function') refreshPortraitsEverywhere();
  else if (typeof updateTreeCardPortrait === 'function') updateTreeCardPortrait(pid);
}

function phLoadTreePortraits() {
  if (!EDIT.on || typeof TREE_PORTRAITS === 'undefined') return;
  phRpc('list_tree_portraits', {}, 30000, 'Loading tree portraits').then(list => {
    (list || []).forEach(row => {
      if (!row || !row.person_id || !row.data_url) return;
      TREE_PORTRAITS[row.person_id] = {
        id: row.id,
        src: row.data_url,
        focus: typeof normalizeFocus === 'function' ? normalizeFocus(row.focus) : (row.focus || { x: 50, y: 50, zoom: 1 }),
        caption: row.caption || '',
        source: 'uploaded'
      };
    });
    if (typeof refreshTreePortraits === 'function') refreshTreePortraits();
  }).catch(() => {});
}

/* ---------- Reusable interactive face-framing picker ---------- */
function phBuildFramer(container, dataUrl, initialFocus, onChange) {
  const state = typeof normalizeFocus === 'function' ? normalizeFocus(initialFocus) : { x: 50, y: 50, zoom: 1 };
  let natW = 1, natH = 1;
  container.innerHTML =
    '<div class="phframe">' +
      '<div class="phframe-hint">' + esc(phT('Click on the person’s face, then adjust zoom for the tree thumbnail', 'Klikněte na obličej osoby a upravte přiblížení pro miniaturu v rodokmenu')) + '</div>' +
      '<div class="phframe-row">' +
        '<div class="phframe-stage" tabindex="0" role="application" aria-label="' + esc(phT('Click to choose face position', 'Kliknutím vyberte polohu obličeje')) + '">' +
          '<img class="phframe-src" src="' + esc(dataUrl) + '" alt="" draggable="false">' +
          '<div class="phframe-dot" aria-hidden="true"></div>' +
        '</div>' +
        '<div class="phframe-side">' +
          '<div class="phframe-pv-wrap phframe-pv-bigwrap">' +
            '<div class="phframe-pv phframe-pv-big"><img src="' + esc(dataUrl) + '" alt=""></div>' +
            '<div class="phframe-pv-lbl">' + esc(phT('Face preview', 'Náhled obličeje')) + '</div>' +
          '</div>' +
          '<div class="phframe-pv-wrap">' +
            '<div class="phframe-pv"><img src="' + esc(dataUrl) + '" alt=""></div>' +
            '<div class="phframe-pv-lbl">' + esc(phT('Tree preview', 'Náhled v rodokmenu')) + '</div>' +
          '</div>' +
          '<label class="phframe-z">' +
            '<span>' + esc(phT('Zoom', 'Přiblížení')) + ': <b class="phframe-zv">' + state.zoom.toFixed(1) + '×</b></span>' +
            '<input type="range" min="1" max="4" step="0.05" value="' + state.zoom + '">' +
          '</label>' +
          '<button type="button" class="btn phframe-reset">' + esc(phT('Reset', 'Resetovat')) + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  const stage = $('.phframe-stage', container);
  const srcImg = $('.phframe-src', container);
  const dot = $('.phframe-dot', container);
  const pvImg = $('.phframe-pv:not(.phframe-pv-big) img', container);
  const pvBig = $('.phframe-pv-big', container);
  const pvBigImg = pvBig && pvBig.querySelector('img');
  const zInput = $('.phframe-z input', container);
  const zVal = $('.phframe-zv', container);
  const resetBtn = $('.phframe-reset', container);
  const PV_SIZE = 54;

  function render() {
    dot.style.left = state.x.toFixed(1) + '%';
    dot.style.top = state.y.toFixed(1) + '%';
    zInput.value = state.zoom;
    zVal.textContent = state.zoom.toFixed(1) + '×';
    if (typeof computeFocusRect === 'function') {
      const r = computeFocusRect(natW, natH, PV_SIZE, state);
      pvImg.style.left = r.left.toFixed(1) + 'px';
      pvImg.style.top = r.top.toFixed(1) + 'px';
      pvImg.style.width = r.width.toFixed(1) + 'px';
      pvImg.style.height = r.height.toFixed(1) + 'px';
      if (pvBigImg && pvBig.offsetWidth) {
        const rb = computeFocusRect(natW, natH, pvBig.clientWidth, state);
        pvBigImg.style.left = rb.left.toFixed(1) + 'px';
        pvBigImg.style.top = rb.top.toFixed(1) + 'px';
        pvBigImg.style.width = rb.width.toFixed(1) + 'px';
        pvBigImg.style.height = rb.height.toFixed(1) + 'px';
      }
    }
    if (onChange) onChange({ x: Math.round(state.x * 10) / 10, y: Math.round(state.y * 10) / 10, zoom: Math.round(state.zoom * 100) / 100 });
  }

  srcImg.addEventListener('load', () => {
    natW = srcImg.naturalWidth || 1;
    natH = srcImg.naturalHeight || 1;
    if (typeof PORTRAIT_DIMS !== 'undefined') PORTRAIT_DIMS.set(dataUrl, { w: natW, h: natH });
    render();
  });
  if (srcImg.complete && srcImg.naturalWidth) {
    natW = srcImg.naturalWidth; natH = srcImg.naturalHeight;
  }

  function pickAt(clientX, clientY) {
    const r = srcImg.getBoundingClientRect();
    if (!r.width || !r.height) return;
    state.x = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
    state.y = Math.max(0, Math.min(100, ((clientY - r.top) / r.height) * 100));
    render();
  }

  let dragging = false;
  stage.addEventListener('pointerdown', e => {
    e.preventDefault();
    dragging = true;
    if (stage.setPointerCapture) try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    pickAt(e.clientX, e.clientY);
  });
  stage.addEventListener('pointermove', e => { if (dragging) pickAt(e.clientX, e.clientY); });
  const stopDrag = () => { dragging = false; };
  stage.addEventListener('pointerup', stopDrag);
  stage.addEventListener('pointercancel', stopDrag);

  zInput.addEventListener('input', () => {
    state.zoom = Math.max(1, Math.min(4, parseFloat(zInput.value) || 1));
    render();
  });
  resetBtn.addEventListener('click', () => {
    state.x = 50; state.y = 50; state.zoom = 1;
    render();
  });

  render();
  return { getFocus: () => ({ x: Math.round(state.x * 10) / 10, y: Math.round(state.y * 10) / 10, zoom: Math.round(state.zoom * 100) / 100 }) };
}

/* ---------- Profile photo section ---------- */
function phLoad(pid) {
  const host = $('#phsec');
  if (!host || !EDIT.on) return;
  PH.pid = pid;
  host.innerHTML = '<h4>' + esc(phT('Photos', 'Fotografie')) + '</h4><div class="asw">' + esc(phT('Loading photos…', 'Načítám fotografie…')) + '</div>';
  phRpc('list_person_photos', { p_person_id: pid }, 30000, 'Loading photos').then(list => {
    if (PH.pid !== pid || $('#phsec') !== host) return;
    PH.list = list || [];
    phSyncPersonPortrait(pid, PH.list);
    phRender(host, pid);
  }).catch(e => { if (PH.pid === pid) host.innerHTML = '<h4>' + esc(phT('Photos', 'Fotografie')) + '</h4><div class="asw">' + esc(phT('Could not load photos: ', 'Fotografie se nepodařilo načíst: ')) + esc(e.message) + '</div>'; });
}

function phRender(host, pid) {
  const primaryIdx = PH.list.findIndex(x => x.is_primary);
  const effectivePrimary = primaryIdx >= 0 ? primaryIdx : (PH.list.length ? 0 : -1);
  const th = PH.list.map((ph, i) => {
    const isMain = i === effectivePrimary;
    return '<button type="button" class="phthumb' + (isMain ? ' is-main' : '') + '" data-phi="' + i + '" aria-label="' + esc(phT('Open photo', 'Otevřít fotografii')) + (ph.caption ? ': ' + esc(ph.caption) : '') + '">' +
      '<img src="' + esc(ph.data_url) + '" alt="' + esc(ph.caption || 'Family photo') + '" loading="lazy">' +
      (isMain ? '<span class="phmain-badge" title="' + esc(phT('Main tree portrait', 'Hlavní portrét v rodokmenu')) + '">★</span>' : '') +
      '</button>';
  }).join('');

  const emptyHtml = '<div class="asw">' + (EDIT.role === 'viewer'
    ? '<span class="pr-manual">' + esc(phT('No photos yet.', 'Zatím žádné fotografie.')) + '</span>'
    : esc(phT('No photos yet. Add the first one!', 'Zatím žádné fotografie. Přidejte první!'))) + '</div>';

  const barHtml = !phCanEdit() ? '' :
    '<div class="phbar">' +
      '<button type="button" class="btn" id="phadd">📷 ' + esc(phT('Add a photo', 'Přidat fotku')) + '</button>' +
      '<div class="phdrop" id="phdrop" tabindex="0" role="button" aria-label="' + esc(phT('Drop photo here or paste with Command V', 'Sem přetáhněte fotku nebo vložte pomocí Ctrl+V')) + '">' +
        '<span class="phdrop-txt">' + esc(phT('Drop photo here or paste (⌘V)', 'Sem přetáhněte fotku nebo vložte (⌘V)')) + '</span>' +
      '</div>' +
      '<input type="file" id="phquickfile" accept="' + PH_ACCEPT + '" hidden>' +
    '</div>';

  host.innerHTML = '<h4>' + esc(phT('Photos', 'Fotografie')) + '</h4>' +
    (PH.list.length ? '<div class="phgrid">' + th + '</div>' : emptyHtml) +
    barHtml + '<div id="phform"></div>';

  host.querySelectorAll('.phthumb').forEach(b => b.addEventListener('click', () => phOpen(+b.dataset.phi)));

  if (phCanEdit()) {
    const quickFile = $('#phquickfile', host);
    const addBtn = $('#phadd', host);
    const dropEl = $('#phdrop', host);

    if (addBtn && quickFile) {
      addBtn.addEventListener('click', () => { quickFile.value = ''; quickFile.click(); });
    }
    if (quickFile) {
      quickFile.addEventListener('change', () => {
        const f = quickFile.files && quickFile.files[0];
        if (f) phStartUploadWithFile(host, pid, f);
      });
    }
    if (dropEl) {
      dropEl.addEventListener('click', () => { if (quickFile) { quickFile.value = ''; quickFile.click(); } });
      dropEl.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (quickFile) { quickFile.value = ''; quickFile.click(); } }
      });
      const setOver = on => dropEl.classList.toggle('dragover', on);
      dropEl.addEventListener('dragenter', e => { e.preventDefault(); setOver(true); });
      dropEl.addEventListener('dragover', e => { e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; setOver(true); });
      dropEl.addEventListener('dragleave', e => { if (!dropEl.contains(e.relatedTarget)) setOver(false); });
      dropEl.addEventListener('drop', e => {
        e.preventDefault(); setOver(false);
        const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) phStartUploadWithFile(host, pid, f);
      });
    }
  }
}

function phStartUploadWithFile(host, pid, file) {
  if (!phCanEdit()) return;
  const box = $('#phform', host);
  if (!box) return;
  phForm(host, pid, file);
}

function phForm(host, pid, initialFile) {
  if (!phCanEdit()) return;
  const box = $('#phform', host);
  if (!initialFile && box.firstChild) { box.innerHTML = ''; return; }
  const defaultPrimary = PH.list.length === 0;
  box.innerHTML = '<div class="phform">' +
    '<div class="phform-drop" id="phformdrop">' +
      '<label class="phform-pick">' + esc(phT('Drop a photo here, paste (⌘V), or choose a file', 'Přetáhněte fotku sem, vložte (⌘V), nebo vyberte soubor')) +
        '<input type="file" id="phfile" accept="' + PH_ACCEPT + '">' +
      '</label>' +
    '</div>' +
    '<div id="phframer" hidden></div>' +
    '<label class="phcheck"><input type="checkbox" id="phprimary"' + (defaultPrimary ? ' checked' : '') + '> <span>' + esc(phT('Use as main tree portrait', 'Použít jako hlavní portrét v rodokmenu')) + '</span></label>' +
    '<label>' + esc(phT('Caption (optional)', 'Popisek (volitelný)')) + '<input type="text" id="phcap" maxlength="200" placeholder="' + esc(phT('Who is in it, where, what was happening', 'Kdo je na fotce, kde a kdy to bylo')) + '"></label>' +
    '<label>' + esc(phT('Rough date (optional)', 'Přibližné datum (volitelné)')) + '<input type="text" id="phdate" maxlength="60" placeholder="' + esc(phT('e.g. summer 1962, or c. 1988', 'např. léto 1962 nebo kolem 1988')) + '"></label>' +
    '<div class="actions"><button type="button" class="btn primary" id="phup" disabled>' + esc(phT('Upload photo', 'Nahrát fotku')) + '</button><button type="button" class="btn" id="phcancel">' + esc(phT('Cancel', 'Zrušit')) + '</button></div>' +
    '<div class="asw" id="phmsg" role="status"></div></div>';

  let dataUrl = null, focusVal = { x: 50, y: 50, zoom: 1 }, focusTouched = false, ticket = 0, busy = false;
  const msg = t => { const m = $('#phmsg', box); if (m) m.textContent = t || ''; };
  $('#phcancel', box).addEventListener('click', () => { ticket++; box.innerHTML = ''; });

  async function handleFile(f) {
    const my = ++ticket;
    dataUrl = null; focusVal = { x: 50, y: 50, zoom: 1 }; focusTouched = false;
    $('#phup', box).disabled = true;
    const fr = $('#phframer', box); fr.hidden = true; fr.innerHTML = '';
    if (!f) return;
    msg(phT('Preparing photo…', 'Připravuji fotku…'));
    try {
      const out = await phTimeout(phShrink(f), 30000, 'Preparing the photo');
      if (my !== ticket) return;
      dataUrl = out;
      fr.hidden = false;
      phBuildFramer(fr, out, focusVal, nf => { focusVal = nf; focusTouched = true; });
      msg(phT('Ready to upload (' + Math.round(out.length * 0.75 / 1024) + ' KB after shrinking).', 'Připraveno k nahrání (' + Math.round(out.length * 0.75 / 1024) + ' KB po zmenšení).'));
    } catch (err) {
      if (my !== ticket) return;
      msg(err && err.message ? err.message : phT('That photo could not be prepared. Please try a different one.', 'Tuto fotografii se nepodařilo připravit. Zkuste prosím jinou.'));
    } finally {
      if (my === ticket && dataUrl && !busy) { const b = $('#phup', box); if (b) b.disabled = false; }
    }
  }

  $('#phfile', box).addEventListener('change', e => {
    const f = e.target.files && e.target.files[0];
    if (f) handleFile(f);
  });

  const fdrop = $('#phformdrop', box);
  fdrop.addEventListener('dragenter', e => { e.preventDefault(); fdrop.classList.add('dragover'); });
  fdrop.addEventListener('dragover', e => { e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; fdrop.classList.add('dragover'); });
  fdrop.addEventListener('dragleave', e => { if (!fdrop.contains(e.relatedTarget)) fdrop.classList.remove('dragover'); });
  fdrop.addEventListener('drop', e => {
    e.preventDefault(); fdrop.classList.remove('dragover');
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) handleFile(f);
  });

  $('#phup', box).addEventListener('click', async () => {
    if (!dataUrl || busy) return;
    const btn = $('#phup', box); busy = true; btn.disabled = true; msg(phT('Uploading…', 'Nahrávám…'));
    try {
      const saveFocus = (focusTouched || focusVal.zoom > 1 || focusVal.x !== 50 || focusVal.y !== 50) ? focusVal : null;
      const isPrim = !!($('#phprimary', box) && $('#phprimary', box).checked);
      await phRpc('add_person_photo', {
        p_person_id: pid,
        p_data_url: dataUrl,
        p_caption: $('#phcap', box).value,
        p_photo_date: $('#phdate', box).value,
        p_focus: saveFocus,
        p_is_primary: isPrim
      }, 60000, 'Uploading');
      phLoad(pid);
    } catch (err) {
      msg(phT('Could not upload: ', 'Nepodařilo se nahrát: ') + (err && err.message ? err.message : phT('please try again.', 'zkuste to prosím znovu.')));
    } finally { busy = false; if (btn.isConnected && dataUrl) btn.disabled = false; }
  });

  if (initialFile) handleFile(initialFile);
}

// Global clipboard paste (Cmd+V / Ctrl+V) when profile is open and user is an editor/admin
document.addEventListener('paste', e => {
  if (!phCanEdit()) return;
  const prof = $('#profile');
  if (!prof || !prof.classList.contains('open') || !PH.pid) return;
  const host = $('#phsec');
  if (!host || !host.isConnected) return;
  const ae = document.activeElement;
  if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA') && ae.type !== 'file' && ae.type !== 'checkbox' && ae.type !== 'range') return;
  const items = e.clipboardData && e.clipboardData.items;
  if (!items) return;
  for (let i = 0; i < items.length; i++) {
    if (items[i].type && /^image\//i.test(items[i].type)) {
      const file = items[i].getAsFile();
      if (file) {
        e.preventDefault();
        phStartUploadWithFile(host, PH.pid, file);
        return;
      }
    }
  }
});

// Drop a photo anywhere on the open profile panel (editors only): treat it like a drop on #phdrop.
(function phProfileWideDrop() {
  const prof = document.getElementById('profile');
  if (!prof) return;
  const active = () => phCanEdit() && prof.classList.contains('open') && !!PH.pid && !!document.getElementById('phsec');
  const hasFiles = e => { const dt = e.dataTransfer; if (!dt) return false; const t = dt.types ? Array.from(dt.types) : []; return !t.length || t.includes('Files'); };
  const mark = on => { const d = document.getElementById('phdrop'); if (d) d.classList.toggle('dragover', on); };
  const inInnerZone = e => !!(e.target && e.target.closest && e.target.closest('#phdrop, #phformdrop'));
  prof.addEventListener('dragenter', e => { if (!active() || !hasFiles(e)) return; e.preventDefault(); mark(true); });
  prof.addEventListener('dragover', e => { if (!active() || !hasFiles(e)) return; e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; mark(true); });
  prof.addEventListener('dragleave', e => { if (!prof.contains(e.relatedTarget)) mark(false); });
  prof.addEventListener('drop', e => {
    if (!active()) return;
    if (!hasFiles(e)) return;
    e.preventDefault();
    mark(false);
    if (inInnerZone(e)) return; // the drop box itself already handles this drop
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    const host = document.getElementById('phsec');
    if (f && host) phStartUploadWithFile(host, PH.pid, f);
  });
})();

const PH_BADFORMAT = 'This browser cannot open that kind of photo. It may be a HEIC or TIFF picture. Open it in Preview or Photos, use File > Export to save a JPEG, or try Safari, then choose the exported file.';
function phDecode(file) {
  // Decode off the main thread where the browser allows it (keeps big photos from freezing the page); fall back to an <img>.
  const viaImg = () => new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => { URL.revokeObjectURL(url); resolve(im); };
    im.onerror = () => { URL.revokeObjectURL(url); reject(new Error(PH_BADFORMAT)); };
    im.src = url;
  });
  if (typeof createImageBitmap === 'function') return createImageBitmap(file).catch(viaImg);
  return viaImg();
}
async function phShrink(file) {
  if (file.size > PH_MAX_FILE) throw new Error('That file is very large (' + Math.round(file.size / 1048576) + ' MB). Please choose an ordinary photo under about 60 MB.');
  if (file.type && !/^image\//i.test(file.type)) throw new Error('That is not a photo file. Please choose a JPEG or PNG picture.');
  const src = await phDecode(file);
  const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
  if (!w || !h) throw new Error('That does not look like a photo.');
  let s = Math.min(1, PH_MAX / Math.max(w, h)), q = PH_Q;
  try {
    for (let k = 0; k < 6; k++) {
      const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0, c.width, c.height);
      const out = c.toDataURL('image/jpeg', q);
      if (out.length > 30 && out.length <= PH_LIMIT) return out;
      s *= 0.8; q = Math.max(0.6, q - 0.05);
      await new Promise(r => setTimeout(r, 0));
    }
  } finally { if (src.close) src.close(); }
  throw new Error('That photo is still too large after shrinking. Please try a smaller one.');
}

function phClose() { const lb = $('#phlb'); if (lb) lb.remove(); if (typeof ptReset === 'function') ptReset(); document.removeEventListener('keydown', phKey, true); }
function phKey(e) { if (e.key === 'Escape') { e.stopImmediatePropagation(); phClose(); } }
function phOpen(i) {
  const ph = PH.list[i]; if (!ph) return;
  phClose();
  const primaryIdx = PH.list.findIndex(x => x.is_primary);
  const isMain = primaryIdx >= 0 ? (i === primaryIdx) : (i === 0);
  const canEdit = phCanEdit();
  const lb = document.createElement('div'); lb.id = 'phlb'; lb.className = 'phlb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<button type="button" class="phlbx" aria-label="Close">&times;</button>' +
    '<div class="phlb-stage" id="phlb-stage"><img class="phlb-img" src="' + esc(ph.data_url) + '" alt="' + esc(ph.caption || 'Family photo') + '" draggable="false"><div class="phlb-tags" id="phlb-tags"></div><div class="phlb-draft" id="phlb-draft" hidden><i class="phlb-hd nw"></i><i class="phlb-hd ne"></i><i class="phlb-hd sw"></i><i class="phlb-hd se"></i></div></div>' +
    '<div id="phlb-framer" class="phlb-framer" hidden></div>' +
    '<div class="phcap">' +
      (ph.caption ? '<b>' + esc(ph.caption) + '</b>' : '') +
      (ph.photo_date ? '<div>' + esc(ph.photo_date) + '</div>' : '') +
      '<small>' + esc(phT('Added by ', 'Přidal(a) ')) + esc(ph.uploaded_by) + esc(phT(' on ', ' dne ')) + esc(phWhen(ph.uploaded_at)) + '</small>' +
      '<div class="phcap-actions">' +
        '<button type="button" class="btn" id="phtagstoggle" hidden></button>' +
        (canEdit ? '<button type="button" class="btn phtag-btn" id="phtagbtn">&#9635; ' + esc(phT('Tag a face', 'Označit obličej')) + '</button>' : '') +
        (canEdit ? '<button type="button" class="btn" id="phframebtn">🎯 ' + esc(phT('Frame face', 'Zaměřit obličej')) + '</button>' : '') +
        (canEdit && PH.list.length > 1 && !isMain ? '<button type="button" class="btn" id="phmainbtn">★ ' + esc(phT('Set as main portrait', 'Nastavit jako hlavní portrét')) + '</button>' : '') +
        (phCanDelete(ph) ? '<button type="button" class="btn" id="phdel">' + esc(phT('Delete this photo', 'Smazat tuto fotografii')) + '</button>' : '') +
      '</div>' +
    '</div>';
  document.body.appendChild(lb);
  document.addEventListener('keydown', phKey, true);
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.phlbx')) phClose(); });
  if (typeof ptAttach === 'function') ptAttach(lb, ph, i);

  const frameBtn = $('#phframebtn', lb);
  if (frameBtn) {
    frameBtn.addEventListener('click', () => {
      const box = $('#phlb-framer', lb);
      const mainImg = $('#phlb-stage', lb) || $('.phlb-img', lb);
      if (!box.hidden) { box.hidden = true; box.innerHTML = ''; mainImg.hidden = false; return; }
      mainImg.hidden = true;
      box.hidden = false;
      let curFocus = typeof normalizeFocus === 'function' ? normalizeFocus(ph.focus) : { x: 50, y: 50, zoom: 1 };
      box.innerHTML = '<div class="phlb-framer-inner"><div id="phlb-fc"></div>' +
        '<label class="phcheck"><input type="checkbox" id="phlb-prim"' + (isMain ? ' checked' : '') + '> <span>' + esc(phT('Use as main tree portrait', 'Použít jako hlavní portrét v rodokmenu')) + '</span></label>' +
        '<div class="actions"><button type="button" class="btn primary" id="phlb-save">' + esc(phT('Save framing', 'Uložit zaměření')) + '</button><button type="button" class="btn" id="phlb-cancel">' + esc(phT('Cancel', 'Zrušit')) + '</button></div>' +
        '<div class="asw" id="phlb-msg" role="status"></div></div>';
      phBuildFramer($('#phlb-fc', box), ph.data_url, curFocus, nf => { curFocus = nf; });
      $('#phlb-cancel', box).addEventListener('click', () => { box.hidden = true; box.innerHTML = ''; mainImg.hidden = false; });
      $('#phlb-save', box).addEventListener('click', async () => {
        const sb = $('#phlb-save', box), m = $('#phlb-msg', box);
        sb.disabled = true; m.textContent = phT('Saving…', 'Ukládám…');
        try {
          const isPrim = !!($('#phlb-prim', box) && $('#phlb-prim', box).checked);
          await phRpc('update_person_photo_focus', { p_photo_id: ph.id, p_focus: curFocus, p_is_primary: isPrim }, 30000, 'Saving framing');
          phClose();
          phLoad(PH.pid);
        } catch (err) {
          sb.disabled = false;
          m.textContent = phT('Could not save: ', 'Nepodařilo se uložit: ') + (err && err.message ? err.message : '');
        }
      });
    });
  }

  const mainBtn = $('#phmainbtn', lb);
  if (mainBtn) {
    mainBtn.addEventListener('click', async () => {
      mainBtn.disabled = true;
      try {
        await phRpc('update_person_photo_focus', { p_photo_id: ph.id, p_is_primary: true }, 30000, 'Updating portrait');
        phClose();
        phLoad(PH.pid);
      } catch (err) {
        mainBtn.disabled = false;
        alert(phT('Could not update: ', 'Nepodařilo se uložit: ') + err.message);
      }
    });
  }

  const del = $('#phdel', lb);
  if (del) del.addEventListener('click', async () => {
    if (!confirm(phT('Delete this photo for everyone? This cannot be undone.', 'Smazat tuto fotografii pro všechny? Tuto akci nelze vrátit zpět.'))) return;
    del.disabled = true;
    try { await phRpc('delete_person_photo', { p_photo_id: ph.id }, 30000, 'Deleting'); phClose(); phLoad(PH.pid); }
    catch (err) { del.disabled = false; alert(phT('Could not delete: ', 'Nepodařilo se smazat: ') + err.message); }
  });
}
