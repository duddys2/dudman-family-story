/* ================= Unknown Photos tab ("Unknown Photos" / "Neznámé fotky") =================
   Mystery family photos in family_tree.unknown_photos. Face tags are shared with the rest of the app through
   photo_hash = md5(data_url); the face-tag RPCs address an unknown photo by the NEGATIVE id -unknown_photos.id.
   Anyone signed in can agree with a suggested name in one tap, suggest another name inline, or leave a clue. */
const UP = { list: [], filter: 'unknown', loaded: false, loading: null, openId: null, lb: null, draft: null, draftSide: 'en', busy: false, seq: 0 };
const UP_MAX = 1600, UP_Q = 0.84, UP_LIMIT = 1250000;
const upSignedIn = () => typeof EDIT !== 'undefined' && EDIT.on;
const upCanEdit = () => upSignedIn() && EDIT.role !== 'viewer';
const upIsAdmin = () => upSignedIn() && EDIT.role === 'admin';
const upMe = () => String((typeof EDIT !== 'undefined' && EDIT.me) || '').trim().toLowerCase();
const upFind = id => UP.list.find(p => +p.id === +id) || null;
const upAgreed = arr => (arr || []).some(n => String(n).trim().toLowerCase() === upMe());
const upFirst = n => String(n || '').split(' ')[0];
// FT-100: which side of the family a mystery photo belongs to ('en' English side, the default, or 'cz' Czech side).
const upSide = p => (p && p.side === 'cz') ? 'cz' : 'en';
const upSideName = side => side === 'cz' ? phT('Czech side', 'Česká strana') : phT('English side', 'Anglická strana');
const upFlagHtml = (p, cls) => { const s = upSide(p); return '<span class="up-side-flag ' + (cls || '') + '" data-side="' + s + '" role="img" aria-label="' + esc(upSideName(s)) + '" title="' + esc(upSideName(s)) + '"></span>'; };
function upSideToggleHtml(current, attr) {
  return '<div class="up-side-toggle" role="group" aria-label="' + esc(phT('Which side of the family?', 'Která strana rodiny?')) + '">' +
    ['en', 'cz'].map(s => '<button type="button" class="up-side-opt' + (s === current ? ' on' : '') + '" ' + attr + '="' + s + '" aria-pressed="' + (s === current ? 'true' : 'false') + '">' +
      '<span class="up-side-flag inline" data-side="' + s + '" aria-hidden="true"></span><span>' +
      (s === 'cz' ? 'Czech side / Česká strana' : 'English side / Anglická strana') + '</span></button>').join('') +
    '</div>';
}

/* ---------- Tab button + section ---------- */
function upBuildTab() {
  if (!upSignedIn()) return;
  const nav = $('#tabs'), main = $('main');
  if (!nav || !main || $('#tab-unknown')) return;
  const nb = document.createElement('button');
  nb.dataset.tab = 'unknown'; nb.className = 'up-tab';
  nb.innerHTML = 'Unknown Photos <span class="badge" id="upcount" hidden></span>';
  const anchor = nav.querySelector('button[data-tab="questions"]');
  if (anchor) nav.insertBefore(nb, anchor); else nav.appendChild(nb);
  const sec = document.createElement('section');
  sec.id = 'tab-unknown'; sec.className = 'tab';
  sec.innerHTML = '<div class="wrap up-wrap" id="unknown"></div>';
  main.appendChild(sec);
  upRenderShell();
  upLoad();
  const orig = switchTab;
  switchTab = function (name, keepProfile) {
    orig(name, keepProfile);
    if (name === 'unknown') upLoad();
  };
}
function upBadge() {
  const b = $('#upcount'); if (!b) return;
  const n = UP.list.filter(p => p.status !== 'identified').length;
  b.textContent = n ? String(n) : '';
  b.hidden = !n;
}

function upLoad() {
  if (!upSignedIn()) return Promise.resolve();
  if (UP.loading) return UP.loading;
  UP.loading = phRpc('list_unknown_photos', {}, 45000, 'Loading unknown photos').then(list => {
    UP.list = Array.isArray(list) ? list : [];
    UP.loaded = true;
    upBadge();
    upRenderGrid();
    if (UP.openId && UP.lb) upRenderPanel();
  }).catch(err => {
    const g = $('#up-grid');
    if (g && !UP.loaded) g.innerHTML = '<div class="up-empty"><div class="up-empty-ico" aria-hidden="true">&#128247;</div><p>' +
      esc('The unknown photos could not be loaded just now. Please try again in a moment.') + '</p><small>' + esc(err && err.message ? err.message : '') + '</small></div>';
  }).finally(() => { UP.loading = null; });
  return UP.loading;
}

/* ---------- Page ---------- */
function upRenderShell() {
  const host = $('#unknown'); if (!host) return;
  host.innerHTML =
    '<div class="up-hero">' +
      '<h2>Unknown Photos</h2>' +
      '<p class="up-intro">Here are family photos where nobody is sure yet who is in them. Do you recognise anyone? Open a photo, look at the names people have suggested, and tap <b>&#10003; Yes, that&rsquo;s right</b> if you agree, or <b>&#9998; Suggest another name</b> if you think it is someone else. You can also leave a clue below the photo, such as where it was taken or who owned the album.</p>' +
      (upCanEdit() ? '<p class="up-intro-small">Family editors can add a mystery photo with the box below, and draw a box around any face to name the person, which links them straight to the tree.</p>' : '') +
    '</div>' +
    (upCanEdit() ? upUploadHtml() : '') +
    '<div class="up-filters" role="tablist" aria-label="Show photos">' +
      '<button type="button" class="up-pill" data-upfilter="unknown">Needs ID <span class="up-pill-n" data-upn="unknown"></span></button>' +
      '<button type="button" class="up-pill" data-upfilter="identified">Identified <span class="up-pill-n" data-upn="identified"></span></button>' +
      '<button type="button" class="up-pill" data-upfilter="all">All <span class="up-pill-n" data-upn="all"></span></button>' +
    '</div>' +
    '<div class="up-grid" id="up-grid"><div class="up-loading">Loading&hellip;</div></div>';
  host.querySelectorAll('[data-upfilter]').forEach(b => b.addEventListener('click', () => { UP.filter = b.dataset.upfilter; upRenderGrid(); }));
  if (upCanEdit()) upBindUpload(host);
  if (UP.loaded) upRenderGrid();
}

function upUploadHtml() {
  return '<div class="up-upload" id="up-upload">' +
    '<div class="up-drop" id="up-drop" tabindex="0" role="button" aria-label="Add a mystery photo: drop it here or choose a file">' +
      '<div class="up-drop-ico" aria-hidden="true">&#128247;</div>' +
      '<div class="up-drop-title">Add a mystery photo</div>' +
      '<div class="up-drop-sub">Drop a photo here, or tap to choose one</div>' +
      '<input type="file" id="up-file" accept="' + PH_ACCEPT + '" hidden>' +
    '</div>' +
    '<div class="up-upload-form" id="up-upload-form" hidden>' +
      '<img class="up-upload-prev" id="up-prev" alt="">' +
      '<div class="up-upload-fields">' +
        '<label>Caption <span class="up-opt">(optional)</span><input type="text" id="up-caption" maxlength="200" placeholder="For example: Four children by a gate"></label>' +
        '<label>Clue <span class="up-opt">(optional)</span><input type="text" id="up-hint" maxlength="1000" placeholder="Where it came from, or anything that might help"></label>' +
        '<label>Date <span class="up-opt">(optional)</span><input type="text" id="up-date" maxlength="60" placeholder="For example: about 1955"></label>' +
        '<div class="up-side-pick"><span class="up-side-lbl">' + esc(phT('Which side of the family?', 'Která strana rodiny?')) + '</span>' + upSideToggleHtml(UP.draftSide || 'en', 'data-upside') + '</div>' +
        '<div class="actions"><button type="button" class="btn primary" id="up-save">Add to Unknown Photos</button>' +
        '<button type="button" class="btn" id="up-cancel">Cancel</button></div>' +
        '<div class="asw" id="up-upload-msg" role="status"></div>' +
      '</div>' +
    '</div>' +
  '</div>';
}

async function upShrink(file) {
  if (file.size > PH_MAX_FILE) throw new Error('That file is very large (' + Math.round(file.size / 1048576) + ' MB). Please choose an ordinary photo under about 60 MB.');
  if (file.type && !/^image\//i.test(file.type)) throw new Error('That is not a photo file. Please choose a JPEG or PNG picture.');
  const src = await phDecode(file);
  const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
  if (!w || !h) throw new Error('That does not look like a photo.');
  let s = Math.min(1, UP_MAX / Math.max(w, h)), q = UP_Q;
  try {
    for (let k = 0; k < 7; k++) {
      const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0, c.width, c.height);
      const out = c.toDataURL('image/jpeg', q);
      if (out.length > 30 && out.length <= UP_LIMIT) return out;
      if (q > 0.62) q -= 0.07; else s *= 0.82;
      await new Promise(r => setTimeout(r, 0));
    }
  } finally { if (src.close) src.close(); }
  throw new Error('That photo is still too large after shrinking. Please try a smaller one.');
}

function upBindUpload(host) {
  const drop = $('#up-drop', host), file = $('#up-file', host);
  if (!drop || !file) return;
  const pick = () => { file.value = ''; file.click(); };
  drop.addEventListener('click', pick);
  drop.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  file.addEventListener('change', () => { const f = file.files && file.files[0]; if (f) upPrepare(f); });
  const setOver = on => drop.classList.toggle('dragover', on);
  drop.addEventListener('dragenter', e => { e.preventDefault(); setOver(true); });
  drop.addEventListener('dragover', e => { e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; setOver(true); });
  drop.addEventListener('dragleave', e => { if (!drop.contains(e.relatedTarget)) setOver(false); });
  drop.addEventListener('drop', e => {
    e.preventDefault(); setOver(false);
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) upPrepare(f);
  });
  $('#up-cancel', host).addEventListener('click', () => upResetUpload());
  $('#up-save', host).addEventListener('click', () => upSaveUpload());
  host.querySelectorAll('[data-upside]').forEach(b => b.addEventListener('click', () => {
    UP.draftSide = b.dataset.upside === 'cz' ? 'cz' : 'en';
    host.querySelectorAll('[data-upside]').forEach(x => { const on = x.dataset.upside === UP.draftSide; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }));
}

async function upPrepare(file) {
  const msg = $('#up-upload-msg');
  const form = $('#up-upload-form');
  try {
    UP.draft = null;
    if (form) form.hidden = false;
    if (msg) msg.textContent = 'Preparing the photo…';
    const url = await upShrink(file);
    UP.draft = url;
    const prev = $('#up-prev'); if (prev) prev.src = url;
    if (msg) msg.textContent = '';
    const c = $('#up-caption'); if (c) c.focus();
  } catch (err) {
    if (msg) msg.textContent = err && err.message ? err.message : 'Could not read that photo.';
  }
}
function upResetUpload() {
  UP.draft = null;
  const form = $('#up-upload-form'); if (form) form.hidden = true;
  UP.draftSide = 'en';
  document.querySelectorAll('#up-upload [data-upside]').forEach(x => { const on = x.dataset.upside === 'en'; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  ['#up-caption', '#up-hint', '#up-date'].forEach(s => { const el = $(s); if (el) el.value = ''; });
  const msg = $('#up-upload-msg'); if (msg) msg.textContent = '';
}
async function upSaveUpload() {
  const msg = $('#up-upload-msg'), btn = $('#up-save');
  if (!UP.draft) { if (msg) msg.textContent = 'Please choose a photo first.'; return; }
  btn.disabled = true; if (msg) msg.textContent = 'Saving…';
  try {
    const out = await phRpc('add_unknown_photo', {
      p_data_url: UP.draft,
      p_caption: ($('#up-caption') || {}).value || '',
      p_hint: ($('#up-hint') || {}).value || '',
      p_photo_date: ($('#up-date') || {}).value || '',
      p_side: UP.draftSide === 'cz' ? 'cz' : 'en'
    }, 60000, 'Saving the photo');
    upResetUpload();
    UP.filter = 'unknown';
    await upLoad();
    if (out && out.id) upOpen(+out.id);
  } catch (err) {
    if (msg) msg.textContent = 'Could not save: ' + (err && err.message ? err.message : '');
  } finally { btn.disabled = false; }
}

function upRenderGrid() {
  const g = $('#up-grid'); if (!g) return;
  const counts = { unknown: 0, identified: 0, all: UP.list.length };
  UP.list.forEach(p => { if (p.status === 'identified') counts.identified++; else counts.unknown++; });
  document.querySelectorAll('[data-upn]').forEach(s => { s.textContent = String(counts[s.dataset.upn] || 0); });
  document.querySelectorAll('[data-upfilter]').forEach(b => {
    const on = b.dataset.upfilter === UP.filter;
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  if (!UP.loaded) return;
  const list = UP.list.filter(p => UP.filter === 'all' || (UP.filter === 'identified' ? p.status === 'identified' : p.status !== 'identified'));
  if (!list.length) {
    const none = !UP.list.length;
    g.innerHTML = '<div class="up-empty">' +
      '<div class="up-empty-ico" aria-hidden="true">' + (none ? '&#128444;&#65039;' : '&#10003;') + '</div>' +
      '<h3>' + esc(none ? 'No mystery photos yet' : (UP.filter === 'identified' ? 'No photos identified yet' : 'Every mystery photo has been identified')) + '</h3>' +
      '<p>' + esc(none
        ? (upCanEdit() ? 'When you find an old photo and wonder who is in it, add it here. Family members can then help put names to the faces.' : 'When a mystery photo is added, it will appear here, and you can help put names to the faces.')
        : (UP.filter === 'identified' ? 'Photos marked as identified will be kept here, with the names everyone agreed on.' : 'Thank you, everyone! Look under “Identified” or “All” to see the photos that have been solved.')) + '</p>' +
    '</div>';
    return;
  }
  g.innerHTML = list.map(p => {
    const tags = (p.tags || []).length, notes = (p.notes || []).length;
    const ident = p.status === 'identified';
    return '<button type="button" class="up-card' + (ident ? ' identified' : '') + '" data-upid="' + p.id + '">' +
      '<span class="up-thumb"><img src="' + esc(p.data_url) + '" alt="' + esc(p.caption || 'Unknown family photo') + '" loading="lazy">' +
        '<span class="up-status ' + (ident ? 'ok' : 'todo') + '">' + (ident ? '&#10003; Identified' : '? Needs ID') + '</span>' + upFlagHtml(p) + '</span>' +
      '<span class="up-card-body">' +
        '<span class="up-card-title">' + esc(p.caption || 'Who is in this photo?') + '</span>' +
        (p.hint ? '<span class="up-card-hint">' + esc(p.hint) + '</span>' : '') +
        (p.photo_date ? '<span class="up-card-date">' + esc(p.photo_date) + '</span>' : '') +
        '<span class="up-card-meta">' +
          '<span class="up-chip">&#9635; <span>' + tags + ' ' + (tags === 1 ? 'face named' : 'faces named') + '</span></span>' +
          '<span class="up-chip">&#128172; <span>' + notes + ' ' + (notes === 1 ? 'note' : 'notes') + '</span></span>' +
        '</span>' +
      '</span></button>';
  }).join('');
  g.querySelectorAll('[data-upid]').forEach(b => b.addEventListener('click', () => upOpen(+b.dataset.upid)));
}

/* ---------- Lightbox (reuses the face-tagging lightbox from phototags.js) ---------- */
function upClose() {
  UP.openId = null; UP.lb = null; UP.seq++;
  phClose();
}
function upOpen(id) {
  const p = upFind(id); if (!p) return;
  phClose();
  UP.openId = +id; UP.seq++;
  const canEdit = upCanEdit();
  const lb = document.createElement('div'); lb.id = 'phlb'; lb.className = 'phlb up-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<button type="button" class="phlbx" aria-label="Close">&times;</button>' +
    '<div class="phlb-stage" id="phlb-stage"><img class="phlb-img" src="' + esc(p.data_url) + '" alt="' + esc(p.caption || 'Unknown family photo') + '" draggable="false"><div class="phlb-tags" id="phlb-tags"></div>' + upFlagHtml(p, 'up-lb-flag') + '<div class="phlb-draft" id="phlb-draft" hidden><i class="phlb-hd nw"></i><i class="phlb-hd ne"></i><i class="phlb-hd sw"></i><i class="phlb-hd se"></i></div></div>' +
    '<div class="phcap">' +
      '<div class="phcap-actions">' +
        '<button type="button" class="btn" id="phtagstoggle" hidden></button>' +
        (canEdit ? '<button type="button" class="btn phtag-btn" id="phtagbtn">&#9635; ' + esc('Tag a face') + '</button>' : '') +
      '</div>' +
    '</div>' +
    '<div class="up-panel" id="up-panel"></div>';
  document.body.appendChild(lb);
  UP.lb = lb;
  document.addEventListener('keydown', phKey, true);
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.phlbx')) upClose(); });
  // Negative id tells the server this is an unknown photo.
  if (typeof ptAttach === 'function') ptAttach(lb, { id: -(+p.id), data_url: p.data_url, caption: p.caption, unknown: true }, -1);
  const tagsHost = $('#phlb-tags', lb);
  if (tagsHost && window.MutationObserver) {
    const mo = new MutationObserver(() => { if (UP.lb === lb) upSyncTagsFromPT(); });
    mo.observe(tagsHost, { childList: true });
  }
  upRenderPanel();
}

// Keep the names list under the photo in step with the face tags drawn on it.
function upSyncTagsFromPT() {
  const p = upFind(UP.openId);
  if (!p || typeof PT === 'undefined' || PT.lb !== UP.lb) return;
  const old = new Map((p.tags || []).map(t => [+t.id, t]));
  const next = (PT.tags || []).map(t => Object.assign({}, t, { agreed_by: (old.get(+t.id) || {}).agreed_by || [] }));
  const sig = a => a.map(t => t.id + ':' + t.label + ':' + (t.person_id || '')).join('|');
  if (sig(next) === sig(p.tags || [])) return;
  p.tags = next;
  upRenderPanel();
  upRenderGrid();
}

function upVoteHtml(kind, id, agreed) {
  const list = agreed || [];
  const mine = upAgreed(list);
  const names = list.map(upFirst);
  return '<div class="up-votes">' +
    '<button type="button" class="up-yes' + (mine ? ' on' : '') + '" data-upvote="' + kind + ':' + id + '" aria-pressed="' + (mine ? 'true' : 'false') + '">' +
      (mine ? '&#10003; You agree' : '&#10003; Yes, that&rsquo;s right') + '</button>' +
    (list.length ? '<span class="up-agree-badge" title="' + esc(list.join(', ')) + '">&#128077; ' + list.length + ' &middot; ' + esc(names.slice(0, 4).join(', ')) + (names.length > 4 ? ' +' + (names.length - 4) : '') + '</span>' : '') +
    '<button type="button" class="up-suggest" data-upsuggest="' + kind + ':' + id + '">&#9998; Suggest another name</button>' +
  '</div>' +
  '<div class="up-inline" data-upinline="' + kind + ':' + id + '" hidden></div>';
}

function upPersonName(pid, fallback) {
  return pid && P.has(pid) ? (displayShort(P.get(pid)) || fallback) : fallback;
}

function upSuggests(about) {
  const m = /^instead of “(.+)”$/.exec(about || '');
  const a = m ? phT(about, 'místo „' + m[1] + '“') : (about || '');
  return phT('Suggests', 'Navrhuje') + (a ? ' ' + a : '');
}
function upRenderPanel() {
  const panel = UP.lb && $('#up-panel', UP.lb); if (!panel) return;
  const p = upFind(UP.openId); if (!panel || !p) return;
  const keep = {};
  panel.querySelectorAll('.up-inline').forEach(d => { if (!d.hidden) { const i = d.querySelector('input'); keep[d.dataset.upinline] = i ? i.value : ''; } });
  const noteDraft = ($('#up-note-text', panel) || {}).value || '';
  const ident = p.status === 'identified';
  const tags = p.tags || [], notes = p.notes || [];
  const tagLabel = t => upPersonName(t.person_id, t.label);
  const aboutText = n => {
    if (n.about_tag_id) { const t = tags.find(x => +x.id === +n.about_tag_id); if (t) return 'instead of “' + tagLabel(t) + '”'; }
    if (n.about_note_id) { const o = notes.find(x => +x.id === +n.about_note_id); if (o) return 'instead of “' + o.body + '”'; }
    return '';
  };
  panel.innerHTML =
    '<div class="up-p-head">' +
      '<div class="up-p-title">' + esc(p.caption || 'Who is in this photo?') + '</div>' +
      '<span class="up-status ' + (ident ? 'ok' : 'todo') + '">' + (ident ? '&#10003; Identified' : '? Needs ID') + '</span>' +
    '</div>' +
    (p.photo_date ? '<div class="up-p-date">' + esc(p.photo_date) + '</div>' : '') +
    (p.hint ? '<div class="up-p-hint"><b>' + esc(phT('Clue:', 'Vodítko:')) + '</b> ' + esc(p.hint) + '</div>' : '') +
    (upIsAdmin()
      ? '<div class="up-side-admin"><span class="up-side-lbl">' + esc(phT('Side of the family (only you can change this):', 'Strana rodiny (změnit to můžete jen vy):')) + '</span>' + upSideToggleHtml(upSide(p), 'data-upsetside') + '</div>'
      : '<div class="up-side-show"><span class="up-side-flag inline" data-side="' + upSide(p) + '" aria-hidden="true"></span><span>' + esc(upSideName(upSide(p))) + '</span></div>') +
    '<div class="up-p-by"><small>' + esc(phT('Added by ', 'Přidal(a) ')) + esc(p.uploaded_by) + esc(phT(' on ', ' dne ')) + esc(phWhen(p.uploaded_at)) + '</small></div>' +
    '<h3 class="up-h">Do you recognise anyone?</h3>' +
    (tags.length
      ? '<div class="up-names">' + tags.map(t => {
          const linked = t.person_id && P.has(t.person_id);
          return '<div class="up-name">' +
            '<div class="up-name-row"><span class="up-name-kind">Face</span>' +
              (linked ? '<button type="button" class="up-name-label link" data-upgoto="' + esc(t.person_id) + '" title="Open profile">' + esc(tagLabel(t)) + '</button>'
                      : '<span class="up-name-label">' + esc(t.label) + '</span>') +
            '</div>' + upVoteHtml('tag', t.id, t.agreed_by) + '</div>';
        }).join('') + '</div>'
      : '<p class="up-muted">' + esc(upCanEdit() ? 'No faces have been named yet. Press “Tag a face”, then draw a box around a face.' : 'No faces have been named yet. If you recognise someone, write it below.') + '</p>') +
    '<div class="up-notes">' + (notes.length ? notes.map(n => {
      const sug = n.kind === 'suggestion';
      const linked = n.person_id && P.has(n.person_id);
      const about = sug ? aboutText(n) : '';
      return '<div class="up-note' + (sug ? ' suggestion' : '') + '">' +
        '<div class="up-note-head"><b>' + esc(n.author_name) + '</b> <small>' + esc(phWhen(n.created_at)) + '</small>' +
          (sug ? ' <span class="up-sug-tag">' + esc(upSuggests(about)) + '</span>' : '') +
          (n.can_delete ? ' <button type="button" class="up-notedel" data-updelnote="' + n.id + '" aria-label="Delete this note" title="Delete this note">&times;</button>' : '') +
        '</div>' +
        '<div class="up-note-body">' + (linked ? '<button type="button" class="up-name-label link" data-upgoto="' + esc(n.person_id) + '" title="Open profile">' + esc(upPersonName(n.person_id, n.body)) + '</button>' : esc(n.body)) + '</div>' +
        (sug ? upVoteHtml('note', n.id, n.agreed_by) : '') +
      '</div>';
    }).join('') : '<p class="up-muted">No clues yet. Be the first to say who you think this is!</p>') + '</div>' +
    '<div class="up-note-form">' +
      '<input type="text" id="up-note-text" maxlength="1000" placeholder="Leave a clue, for example: this is at Granny’s house in Barnet" aria-label="Leave a clue">' +
      '<button type="button" class="btn primary" id="up-note-send">Send</button>' +
    '</div>' +
    '<div class="asw up-msg" id="up-msg" role="status"></div>' +
    '<div class="up-p-actions">' +
      (upCanEdit() ? '<button type="button" class="btn up-big' + (ident ? '' : ' primary') + '" id="up-status">' + (ident ? '? Mark as Needs ID' : '&#10003; Mark as Identified') + '</button>' : '') +
      (p.can_delete && upCanEdit() ? '<button type="button" class="btn up-big" id="up-delete">Delete this photo</button>' : '') +
    '</div>';
  const nt = $('#up-note-text', panel); if (nt && noteDraft) nt.value = noteDraft;
  upBindPanel(panel);
  Object.keys(keep).forEach(k => { const b = panel.querySelector('[data-upsuggest="' + k + '"]'); if (b) upOpenSuggest(b, keep[k]); });
}

function upMsg(text) { const m = UP.lb && $('#up-msg', UP.lb); if (m) m.textContent = text || ''; }

function upBindPanel(panel) {
  panel.querySelectorAll('[data-upsetside]').forEach(b => b.addEventListener('click', async () => {
    const p = upFind(UP.openId); if (!p || !upIsAdmin()) return;
    const side = b.dataset.upsetside === 'cz' ? 'cz' : 'en';
    if (upSide(p) === side) return;
    panel.querySelectorAll('[data-upsetside]').forEach(x => { x.disabled = true; });
    try {
      await phRpc('set_unknown_photo_side', { p_unknown_photo_id: p.id, p_side: side }, 30000, 'Saving');
      p.side = side;
      const f = UP.lb && $('.up-lb-flag', UP.lb);
      if (f) { f.dataset.side = side; f.setAttribute('aria-label', upSideName(side)); f.title = upSideName(side); }
      upRenderGrid();
      upRenderPanel();
    } catch (err) {
      panel.querySelectorAll('[data-upsetside]').forEach(x => { x.disabled = false; });
      upMsg('Could not save: ' + (err && err.message ? err.message : ''));
    }
  }));
  panel.querySelectorAll('[data-upgoto]').forEach(b => b.addEventListener('click', () => { const pid = b.dataset.upgoto; upClose(); if (typeof goTo === 'function') goTo(pid); }));
  panel.querySelectorAll('[data-upvote]').forEach(b => b.addEventListener('click', () => upVote(b)));
  panel.querySelectorAll('[data-upsuggest]').forEach(b => b.addEventListener('click', () => {
    const box = panel.querySelector('[data-upinline="' + b.dataset.upsuggest + '"]');
    if (box && !box.hidden) { box.hidden = true; box.innerHTML = ''; return; }
    upOpenSuggest(b, '');
  }));
  panel.querySelectorAll('[data-updelnote]').forEach(b => b.addEventListener('click', async () => {
    if (!confirm('Delete this note for everyone?')) return;
    b.disabled = true;
    try { await phRpc('delete_unknown_photo_note', { p_note_id: +b.dataset.updelnote }, 30000, 'Deleting'); await upLoad(); }
    catch (err) { b.disabled = false; upMsg('Could not delete: ' + (err && err.message ? err.message : '')); }
  }));
  const send = $('#up-note-send', panel), inp = $('#up-note-text', panel);
  const post = async () => {
    const body = (inp.value || '').trim(); if (!body) { inp.focus(); return; }
    send.disabled = true;
    try {
      await phRpc('add_unknown_photo_note', { p_unknown_photo_id: UP.openId, p_body: body, p_kind: 'note' }, 30000, 'Saving');
      inp.value = '';
      await upLoad();
    } catch (err) { upMsg('Could not save: ' + (err && err.message ? err.message : '')); }
    finally { send.disabled = false; }
  };
  if (send) send.addEventListener('click', post);
  if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); post(); } if (e.key === 'Escape') e.stopPropagation(); });
  const st = $('#up-status', panel);
  if (st) st.addEventListener('click', async () => {
    const p = upFind(UP.openId); if (!p) return;
    st.disabled = true;
    try { await phRpc('set_unknown_photo_status', { p_unknown_photo_id: p.id, p_status: p.status === 'identified' ? 'unknown' : 'identified' }, 30000, 'Saving'); await upLoad(); }
    catch (err) { st.disabled = false; upMsg('Could not save: ' + (err && err.message ? err.message : '')); }
  });
  const del = $('#up-delete', panel);
  if (del) del.addEventListener('click', async () => {
    if (!confirm('Delete this photo for everyone, with its notes? This cannot be undone.')) return;
    del.disabled = true;
    try { await phRpc('delete_unknown_photo', { p_unknown_photo_id: UP.openId }, 30000, 'Deleting'); upClose(); await upLoad(); }
    catch (err) { del.disabled = false; upMsg('Could not delete: ' + (err && err.message ? err.message : '')); }
  });
}

async function upVote(btn) {
  const [kind, id] = btn.dataset.upvote.split(':');
  btn.disabled = true;
  try {
    const out = await phRpc('toggle_unknown_photo_vote', { p_unknown_photo_id: UP.openId, p_target_kind: kind, p_target_id: +id }, 30000, 'Saving');
    const p = upFind(UP.openId);
    if (p && out) {
      const arr = kind === 'tag' ? p.tags : p.notes;
      const t = (arr || []).find(x => +x.id === +id);
      if (t) t.agreed_by = out.agreed_by || [];
    }
    upRenderPanel();
  } catch (err) { btn.disabled = false; upMsg('Could not save: ' + (err && err.message ? err.message : '')); }
}

function upOpenSuggest(btn, value) {
  const panel = UP.lb && $('#up-panel', UP.lb); if (!panel) return;
  const key = btn.dataset.upsuggest;
  const box = panel.querySelector('[data-upinline="' + key + '"]'); if (!box) return;
  panel.querySelectorAll('.up-inline').forEach(d => { if (d !== box) { d.hidden = true; d.innerHTML = ''; } });
  box.hidden = false;
  box.innerHTML = '<div class="up-inline-row">' +
      '<input type="text" class="up-inline-input" maxlength="120" autocomplete="off" placeholder="Type the name you think is right" aria-label="Suggest another name">' +
      '<button type="button" class="btn primary up-inline-save">Save</button>' +
    '</div><div class="up-inline-results" role="listbox"></div>';
  const inp = box.querySelector('input'), res = box.querySelector('.up-inline-results'), save = box.querySelector('.up-inline-save');
  let picked = null;
  inp.value = value || '';
  const update = () => {
    picked = null;
    const q = ptNorm(inp.value.trim());
    const words = q.split(/\s+/).filter(Boolean);
    let list = [];
    if (words.length && typeof D !== 'undefined') list = D.people.filter(p => { const n = ptNorm(fullName(p) + ' ' + (p.maidenName || '') + ' ' + (p.marriedName || '')); return words.every(w => n.includes(w)); }).slice(0, 5);
    res.innerHTML = list.map(p => '<button type="button" class="up-inline-res" role="option" data-pid="' + esc(p.id) + '">' + esc(fullName(p)) + ' <span class="up-res-years">' + esc(ptYears(p)) + '</span></button>').join('');
    res.querySelectorAll('[data-pid]').forEach(b => b.addEventListener('click', () => { picked = b.dataset.pid; inp.value = fullName(P.get(picked)); res.innerHTML = ''; submit(true); }));
  };
  const submit = async keepPick => {
    const body = inp.value.trim(); if (!body) { inp.focus(); return; }
    const [kind, id] = key.split(':');
    save.disabled = true;
    try {
      await phRpc('add_unknown_photo_note', {
        p_unknown_photo_id: UP.openId, p_body: body, p_kind: 'suggestion',
        p_about_tag_id: kind === 'tag' ? +id : null,
        p_about_note_id: kind === 'note' ? +id : null,
        p_person_id: keepPick && picked ? picked : null
      }, 30000, 'Saving');
      box.hidden = true; box.innerHTML = '';
      await upLoad();
    } catch (err) { save.disabled = false; upMsg('Could not save: ' + (err && err.message ? err.message : '')); }
  };
  inp.addEventListener('input', update);
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); submit(false); }
    if (e.key === 'Escape') { e.stopPropagation(); box.hidden = true; box.innerHTML = ''; }
  });
  save.addEventListener('click', () => submit(false));
  update();
  setTimeout(() => { try { inp.focus({ preventScroll: true }); } catch (_) { inp.focus(); } }, 30);
}

window.addEventListener('ft-lang', () => {
  // These few panel phrases share a text node with names or dates, so redraw them in the new language.
  if (UP.lb && UP.openId) upRenderPanel();
});

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', upBuildTab); else upBuildTab();
