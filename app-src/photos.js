/* ================= Family photos on each person's card (hosted version only) =================
   Photos live in family_tree.person_photos (RPCs list/add/delete_person_photo). Shrunk in the browser before upload. */
const PH = { pid: null, list: [] };
const PH_MAX = 1200, PH_Q = 0.82, PH_LIMIT = 1200000;
const phTimeout = (p, ms, what) => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error(what + ' is taking too long. Please check your internet connection and try again.')), ms); p.then(v => { clearTimeout(t); res(v); }, e => { clearTimeout(t); rej(e); }); });
const phRpc = (fn, args, ms, what) => phTimeout(ftRpc(fn, args), ms || 30000, what || 'That');
// On a Mac the picker for the wildcard image type has to load the whole Photos library first, which can freeze the browser for a long time,
// so on a desktop Mac we ask for plain file extensions instead. Phones and other computers keep the normal photo picker.
const PH_MAC = /Mac/i.test(navigator.platform || '') && !(navigator.maxTouchPoints > 1);
const PH_ACCEPT = PH_MAC ? '.jpg,.jpeg,.png,.webp,.gif,.heic,.heif' : 'image/*';
const PH_MAX_FILE = 60 * 1024 * 1024;
const phCanDelete = ph => EDIT.on && EDIT.role !== 'viewer' && (String(ph.uploaded_by).toLowerCase() === String(EDIT.me).toLowerCase() || String(EDIT.me).trim().toLowerCase() === 'keith dudman');
const phWhen = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };

function phLoad(pid) {
  const host = $('#phsec');
  if (!host || !EDIT.on) return;
  PH.pid = pid;
  host.innerHTML = '<h4>Photos</h4><div class="asw">Loading photos\u2026</div>';
  phRpc('list_person_photos', { p_person_id: pid }, 30000, 'Loading photos').then(list => {
    if (PH.pid !== pid || $('#phsec') !== host) return;
    PH.list = list || [];
    phRender(host, pid);
  }).catch(e => { if (PH.pid === pid) host.innerHTML = '<h4>Photos</h4><div class="asw">Could not load photos: ' + esc(e.message) + '</div>'; });
}

function phRender(host, pid) {
  const th = PH.list.map((ph, i) => '<button type="button" class="phthumb" data-phi="' + i + '" aria-label="Open photo' + (ph.caption ? ': ' + esc(ph.caption) : '') + '">' +
    '<img src="' + esc(ph.data_url) + '" alt="' + esc(ph.caption || 'Family photo') + '" loading="lazy"></button>').join('');
  host.innerHTML = '<h4>Photos</h4>' +
    (PH.list.length ? '<div class="phgrid">' + th + '</div>' : '<div class="asw">' + (EDIT.role === 'viewer' ? '<span class="pr-manual">' + (window.ftGetLang && window.ftGetLang() === 'cz' ? 'Zatím žádné fotografie.' : 'No photos yet.') + '</span>' : 'No photos yet. Add the first one!') + '</div>') +
    (EDIT.role === 'viewer' ? '' : '<div class="actions"><button type="button" class="btn" id="phadd">\ud83d\udcf7 Add a photo</button></div>') + '<div id="phform"></div>';
  host.querySelectorAll('.phthumb').forEach(b => b.addEventListener('click', () => phOpen(+b.dataset.phi)));
  if ($('#phadd', host)) $('#phadd', host).addEventListener('click', () => phForm(host, pid));
}

function phForm(host, pid) {
  if (EDIT.role === 'viewer') return;
  const box = $('#phform', host);
  if (box.firstChild) { box.innerHTML = ''; return; }
  box.innerHTML = '<div class="phform"><label>Choose a photo<input type="file" id="phfile" accept="' + PH_ACCEPT + '"></label>' +
    '<div id="phprev" class="phprev" hidden></div>' +
    '<label>Caption (optional)<input type="text" id="phcap" maxlength="200" placeholder="Who is in it, where, what was happening"></label>' +
    '<label>Rough date (optional)<input type="text" id="phdate" maxlength="60" placeholder="e.g. summer 1962, or c. 1988"></label>' +
    '<div class="actions"><button type="button" class="btn primary" id="phup" disabled>Upload photo</button><button type="button" class="btn" id="phcancel">Cancel</button></div>' +
    '<div class="asw" id="phmsg" role="status"></div></div>';
  let dataUrl = null, ticket = 0, busy = false;
  const msg = t => { const m = $('#phmsg', box); if (m) m.textContent = t || ''; };
  $('#phcancel', box).addEventListener('click', () => { ticket++; box.innerHTML = ''; });
  $('#phfile', box).addEventListener('change', async e => {
    const f = e.target.files && e.target.files[0], my = ++ticket;
    dataUrl = null; $('#phup', box).disabled = true; $('#phprev', box).hidden = true;
    if (!f) return;
    msg('Preparing photo\u2026');
    try {
      const out = await phTimeout(phShrink(f), 30000, 'Preparing the photo');
      if (my !== ticket) return;
      dataUrl = out;
      const pv = $('#phprev', box); pv.hidden = false; pv.innerHTML = '<img src="' + out + '" alt="Preview">';
      msg('Ready to upload (' + Math.round(out.length * 0.75 / 1024) + ' KB after shrinking).');
    } catch (err) {
      if (my !== ticket) return;
      msg(err && err.message ? err.message : 'That photo could not be prepared. Please try a different one.');
    } finally {
      if (my === ticket && dataUrl && !busy) { const b = $('#phup', box); if (b) b.disabled = false; }
    }
  });
  $('#phup', box).addEventListener('click', async () => {
    if (!dataUrl || busy) return;
    const btn = $('#phup', box); busy = true; btn.disabled = true; msg('Uploading\u2026');
    try {
      await phRpc('add_person_photo', { p_person_id: pid, p_data_url: dataUrl, p_caption: $('#phcap', box).value, p_photo_date: $('#phdate', box).value }, 60000, 'Uploading');
      phLoad(pid);
    } catch (err) {
      msg('Could not upload: ' + (err && err.message ? err.message : 'please try again.'));
    } finally { busy = false; if (btn.isConnected && dataUrl) btn.disabled = false; }
  });
}

const PH_BADFORMAT = 'This browser cannot open that kind of photo. It may be a HEIC or TIFF picture. Open it in Preview or Photos, use File > Export to save a JPEG, or try Safari, then choose the exported file. Then choose the exported file.';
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

function phClose() { const lb = $('#phlb'); if (lb) lb.remove(); document.removeEventListener('keydown', phKey, true); }
function phKey(e) { if (e.key === 'Escape') { e.stopImmediatePropagation(); phClose(); } }
function phOpen(i) {
  const ph = PH.list[i]; if (!ph) return;
  phClose();
  const lb = document.createElement('div'); lb.id = 'phlb'; lb.className = 'phlb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<button type="button" class="phlbx" aria-label="Close">&times;</button><img src="' + esc(ph.data_url) + '" alt="' + esc(ph.caption || 'Family photo') + '">' +
    '<div class="phcap">' + (ph.caption ? '<b>' + esc(ph.caption) + '</b>' : '') + (ph.photo_date ? '<div>' + esc(ph.photo_date) + '</div>' : '') +
    '<small>Added by ' + esc(ph.uploaded_by) + ' on ' + esc(phWhen(ph.uploaded_at)) + '</small>' +
    (phCanDelete(ph) ? '<div><button type="button" class="btn" id="phdel">Delete this photo</button></div>' : '') + '</div>';
  document.body.appendChild(lb);
  document.addEventListener('keydown', phKey, true);
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.phlbx')) phClose(); });
  const del = $('#phdel', lb);
  if (del) del.addEventListener('click', async () => {
    if (!confirm('Delete this photo for everyone? This cannot be undone.')) return;
    del.disabled = true;
    try { await phRpc('delete_person_photo', { p_photo_id: ph.id }, 30000, 'Deleting'); phClose(); phLoad(PH.pid); }
    catch (err) { del.disabled = false; alert('Could not delete: ' + err.message); }
  });
}
