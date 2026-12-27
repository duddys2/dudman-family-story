
/* ================= Face tags on family photos (lightbox) =================
   Tags live in family_tree.photo_tags, keyed by md5(data_url), so every copy of the same picture shares its tags.
   Box coordinates: x, y, w, h are percentages of the image; (x, y) is the TOP-LEFT corner of the box. */
const PT = { lb: null, ph: null, idx: -1, tags: [], hidden: false, tagging: false, draft: null, picked: null, seq: 0 };
function ptReset() { PT.seq++; PT.lb = null; PT.ph = null; PT.tags = []; PT.tagging = false; PT.draft = null; PT.picked = null; }
const ptClamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ptNorm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const ptYears = p => {
  const y = d => { const m = String(d || '').match(/\d{4}/); return m ? m[0] : ''; };
  const b = y(p.birth && p.birth.date), d = y(p.death && p.death.date);
  if (!b && !d) return '';
  return b + '–' + d;
};
const ptIsAdmin = () => EDIT.on && EDIT.role === 'admin';

// Keep name pills from covering each other: try below, above, then further below / above in small steps.
function ptLayoutPills(host) {
  const tags = [...host.querySelectorAll('.phlb-tag')];
  if (!tags.length) return;
  const hr = host.getBoundingClientRect();
  if (!hr.width) return;
  const placed = [];
  const hits = r => placed.some(q => !(r.right <= q.left + 1 || r.left >= q.right - 1 || r.bottom <= q.top + 1 || r.top >= q.bottom - 1));
  const order = tags.slice().sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
  order.forEach(tag => {
    const pill = tag.querySelector('.phlb-pill'); if (!pill) return;
    const cands = [[false, 0], [true, 0], [false, 1], [true, 1], [false, 2], [true, 2], [false, 3], [false, 4]];
    let chosen = null;
    for (const [above, step] of cands) {
      pill.classList.toggle('above', above);
      const off = 5 + step * (pill.offsetHeight + 3);
      pill.style.transform = 'translate(-50%,' + (above ? '-' : '') + off + 'px)';
      pill.style.marginTop = '';
      const r = pill.getBoundingClientRect();
      const inside = r.top >= hr.top - 2 && r.bottom <= hr.bottom + 2;
      if (!hits(r) && (inside || step > 1)) { chosen = r; break; }
    }
    if (!chosen) chosen = pill.getBoundingClientRect();
    placed.push(chosen);
  });
}

function ptAttach(lb, ph, i) {
  ptReset();
  PT.lb = lb; PT.ph = ph; PT.idx = i;
  const stage = $('#phlb-stage', lb);
  if (!stage) return;
  const toggle = $('#phtagstoggle', lb);
  if (toggle) toggle.addEventListener('click', () => { PT.hidden = !PT.hidden; ptRenderTags(); });
  const tagBtn = $('#phtagbtn', lb);
  if (tagBtn) tagBtn.addEventListener('click', () => ptSetTagging(!PT.tagging));
  ptBindStage(stage);
  const img = $('.phlb-img', lb);
  if (img) img.addEventListener('load', () => { const h = $('#phlb-tags', lb); if (h) ptLayoutPills(h); });
  if (!window.__ptResize) { window.__ptResize = true; window.addEventListener('resize', () => { const h = PT.lb && $('#phlb-tags', PT.lb); if (h) ptLayoutPills(h); }); }
  ptRenderTags();
  const my = PT.seq;
  phRpc('list_photo_tags', { p_photo_id: ph.id }, 30000, 'Loading face tags').then(list => {
    if (my !== PT.seq || PT.lb !== lb) return;
    PT.tags = Array.isArray(list) ? list : [];
    ptRenderTags();
  }).catch(() => { /* tags are optional; the photo still shows */ });
}

function ptReloadTags() {
  const lb = PT.lb, my = PT.seq;
  if (!lb || !PT.ph) return Promise.resolve();
  return phRpc('list_photo_tags', { p_photo_id: PT.ph.id }, 30000, 'Loading face tags').then(list => {
    if (my !== PT.seq) return;
    PT.tags = Array.isArray(list) ? list : [];
    ptRenderTags();
  });
}

function ptRenderTags() {
  const lb = PT.lb; if (!lb) return;
  const host = $('#phlb-tags', lb); if (!host) return;
  const toggle = $('#phtagstoggle', lb);
  if (toggle) {
    toggle.hidden = !PT.tags.length;
    toggle.textContent = PT.hidden ? phT('Show tags', 'Zobrazit štítky') : phT('Hide tags', 'Skrýt štítky');
    toggle.setAttribute('aria-pressed', PT.hidden ? 'true' : 'false');
  }
  host.hidden = PT.hidden;
  const canEdit = phCanEdit();
  host.innerHTML = PT.tags.map(t => {
    const x = +t.x, y = +t.y, w = +t.w, h = +t.h;
    const linked = t.person_id && P.has(t.person_id);
    const label = linked ? (displayShort(P.get(t.person_id)) || t.label) : t.label;
    const below = y + h < 88;
    const del = canEdit && t.can_delete;
    return '<div class="phlb-tag' + (linked ? ' linked' : '') + '" data-tag="' + t.id + '" style="left:' + x + '%;top:' + y + '%;width:' + w + '%;height:' + h + '%">' +
      '<span class="phlb-pill' + (below ? '' : ' above') + '">' +
        (linked
          ? '<button type="button" class="phlb-pillname" data-goto="' + esc(t.person_id) + '" title="' + esc(phT('Open profile', 'Otevřít profil')) + '">' + esc(label) + '</button>'
          : '<span class="phlb-pillname text" title="' + esc(phT('Not linked to the tree', 'Není propojeno s rodokmenem')) + '">' + esc(label) + '</span>') +
        (del ? '<button type="button" class="phlb-tagdel" data-deltag="' + t.id + '" aria-label="' + esc(phT('Remove this tag', 'Odebrat tento štítek')) + '" title="' + esc(phT('Remove this tag', 'Odebrat tento štítek')) + '">&times;</button>' : '') +
      '</span></div>';
  }).join('');
  ptLayoutPills(host);
  host.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    const pid = b.dataset.goto;
    phClose();
    if (typeof goTo === 'function') goTo(pid);
  }));
  host.querySelectorAll('[data-deltag]').forEach(b => b.addEventListener('click', async e => {
    e.stopPropagation();
    const id = +b.dataset.deltag;
    const t = PT.tags.find(x => +x.id === id);
    if (!confirm(phT('Remove the tag “' + (t ? t.label : '') + '” from this photo?', 'Odebrat štítek „' + (t ? t.label : '') + '“ z této fotografie?'))) return;
    b.disabled = true;
    try {
      await phRpc('delete_photo_tag', { p_tag_id: id }, 30000, 'Removing the tag');
      PT.tags = PT.tags.filter(x => +x.id !== id);
      ptRenderTags();
    } catch (err) {
      b.disabled = false;
      alert(phT('Could not remove the tag: ', 'Štítek se nepodařilo odebrat: ') + (err && err.message ? err.message : ''));
    }
  }));
}

window.addEventListener('ft-lang', () => { if (PT.lb) { ptRenderTags(); ptRefreshPanelText(); const tb = $('#phtagbtn', PT.lb); if (tb) tb.innerHTML = '&#9635; ' + esc(PT.tagging ? phT('Cancel tagging', 'Zrušit označování') : phT('Tag a face', 'Označit obličej')); } });

/* ---------- Tagging mode ---------- */
function ptSetTagging(on) {
  const lb = PT.lb; if (!lb || !phCanEdit()) return;
  PT.tagging = !!on;
  const stage = $('#phlb-stage', lb);
  stage.classList.toggle('tagging', PT.tagging);
  lb.classList.toggle('pt-tagging', PT.tagging);
  const tb = $('#phtagbtn', lb);
  if (tb) { tb.innerHTML = '&#9635; ' + esc(PT.tagging ? phT('Cancel tagging', 'Zrušit označování') : phT('Tag a face', 'Označit obličej')); tb.classList.toggle('primary', PT.tagging); }
  if (PT.tagging && PT.hidden) { PT.hidden = false; ptRenderTags(); }
  if (!PT.tagging) ptClearDraft();
  ptPanel();
}

function ptPanel() {
  const lb = PT.lb; if (!lb) return;
  let panel = $('#phlb-tagpanel', lb);
  if (!PT.tagging) { if (panel) panel.remove(); return; }
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'phlb-tagpanel'; panel.className = 'phlb-tagpanel';
    const cap = $('.phcap', lb);
    lb.insertBefore(panel, cap);
  }
  if (!PT.draft) {
    panel.innerHTML = '<div class="pt-hint">' + esc(phT('Click or drag a square around a face', 'Klikněte nebo táhněte rámeček kolem obličeje')) + '</div>';
    return;
  }
  ptRenderForm(panel);
}

function ptRefreshPanelText() { if (PT.lb && PT.tagging) { const panel = $('#phlb-tagpanel', PT.lb); if (panel && !PT.draft) ptPanel(); else if (panel && PT.draft) { /* keep typed text */ } } }

function ptImgRect() {
  const img = $('.phlb-img', PT.lb);
  return img.getBoundingClientRect();
}
function ptPct(clientX, clientY) {
  const r = ptImgRect();
  return { x: ptClamp(((clientX - r.left) / (r.width || 1)) * 100, 0, 100), y: ptClamp(((clientY - r.top) / (r.height || 1)) * 100, 0, 100), r };
}

function ptShowDraft() {
  const d = $('#phlb-draft', PT.lb); if (!d) return;
  if (!PT.draft) { d.hidden = true; return; }
  d.hidden = false;
  d.style.left = PT.draft.x + '%'; d.style.top = PT.draft.y + '%';
  d.style.width = PT.draft.w + '%'; d.style.height = PT.draft.h + '%';
}
function ptClearDraft() { PT.draft = null; PT.picked = null; ptShowDraft(); ptPanel(); }

// Make a box square in pixels: use the larger pixel side, keep centre.
function ptSquarePx(box) {
  const r = ptImgRect();
  const pw = box.w / 100 * r.width, ph = box.h / 100 * r.height;
  const side = Math.max(pw, ph);
  const cx = (box.x + box.w / 2) / 100 * r.width, cy = (box.y + box.h / 2) / 100 * r.height;
  return ptFitPx(cx - side / 2, cy - side / 2, side, r);
}
function ptFitPx(left, top, side, r) {
  side = Math.min(side, r.width, r.height);
  left = ptClamp(left, 0, r.width - side); top = ptClamp(top, 0, r.height - side);
  return { x: left / r.width * 100, y: top / r.height * 100, w: side / r.width * 100, h: side / r.height * 100 };
}

function ptBindStage(stage) {
  let mode = null, start = null, orig = null, moved = false;
  stage.addEventListener('pointerdown', e => {
    if (!PT.tagging || !phCanEdit()) return;
    if (e.target.closest('.phlb-tagdel, .phlb-pillname')) return; // let tag buttons work while tagging
    if (e.button !== undefined && e.button !== 0) return;
    const hd = e.target.closest('.phlb-hd');
    const inDraft = e.target.closest('#phlb-draft');
    e.preventDefault();
    try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    const p = ptPct(e.clientX, e.clientY);
    moved = false;
    if (hd && PT.draft) { mode = 'resize-' + [...hd.classList].find(c => /^(nw|ne|sw|se)$/.test(c)); orig = Object.assign({}, PT.draft); start = p; return; }
    if (inDraft && PT.draft) { mode = 'move'; orig = Object.assign({}, PT.draft); start = p; return; }
    mode = 'draw'; start = p;
  });
  stage.addEventListener('pointermove', e => {
    if (!mode) return;
    const p = ptPct(e.clientX, e.clientY);
    const r = p.r;
    if (Math.abs(e.clientX - (start.cx ?? e.clientX)) > 0) {}
    if (mode === 'draw') {
      const dx = Math.abs(p.x - start.x) / 100 * r.width, dy = Math.abs(p.y - start.y) / 100 * r.height;
      if (Math.max(dx, dy) < 6 && !moved) return;
      moved = true;
      const side = Math.max(dx, dy);
      const sx = p.x >= start.x ? 1 : -1, sy = p.y >= start.y ? 1 : -1;
      const left = (sx > 0 ? start.x : start.x) / 100 * r.width - (sx > 0 ? 0 : side);
      const top = (sy > 0 ? start.y : start.y) / 100 * r.height - (sy > 0 ? 0 : side);
      PT.draft = ptFitPx(left, top, side, r);
      ptShowDraft();
    } else if (mode === 'move') {
      moved = true;
      const left = orig.x / 100 * r.width + (p.x - start.x) / 100 * r.width;
      const top = orig.y / 100 * r.height + (p.y - start.y) / 100 * r.height;
      PT.draft = ptFitPx(left, top, orig.w / 100 * r.width, r);
      ptShowDraft();
    } else if (mode && mode.startsWith('resize-')) {
      moved = true;
      const c = mode.slice(7);
      // opposite corner stays fixed
      const ox = (c.includes('w') ? orig.x + orig.w : orig.x) / 100 * r.width;
      const oy = (c.includes('n') ? orig.y + orig.h : orig.y) / 100 * r.height;
      const px = p.x / 100 * r.width, py = p.y / 100 * r.height;
      const side = Math.max(12, Math.abs(px - ox), Math.abs(py - oy));
      const left = px < ox ? ox - side : ox;
      const top = py < oy ? oy - side : oy;
      PT.draft = ptFitPx(left, top, side, r);
      ptShowDraft();
    }
  });
  const finish = e => {
    if (!mode) return;
    const m = mode; mode = null;
    const r = ptImgRect();
    if (m === 'draw' && !moved) {
      const side = Math.max(24, Math.min(r.width, r.height) * 0.16);
      PT.draft = ptFitPx(start.x / 100 * r.width - side / 2, start.y / 100 * r.height - side / 2, side, r);
      ptShowDraft();
    }
    if (PT.draft) {
      const panel = $('#phlb-tagpanel', PT.lb);
      if (!panel || !panel.querySelector('#pt-search')) { PT.picked = null; ptPanel(); }
      const inp = $('#pt-search', PT.lb); if (inp && m === 'draw') setTimeout(() => { try { inp.focus({ preventScroll: true }); } catch (_) { inp.focus(); } }, 30);
    }
  };
  stage.addEventListener('pointerup', finish);
  stage.addEventListener('pointercancel', () => { mode = null; });
}

/* ---------- Name popover (inline, below the photo) ---------- */
function ptPortraitThumb(pid) {
  const port = typeof getPersonPortrait === 'function' ? getPersonPortrait(pid) : null;
  if (!port || !port.src) return '<span class="pt-av pt-av-empty" aria-hidden="true"></span>';
  const f = typeof normalizeFocus === 'function' ? normalizeFocus(port.focus) : { x: 50, y: 50 };
  return '<span class="pt-av" aria-hidden="true"><img src="' + esc(port.src) + '" alt="" style="object-position:' + f.x.toFixed(1) + '% ' + f.y.toFixed(1) + '%"></span>';
}

function ptRenderForm(panel) {
  const picked = PT.picked;
  panel.innerHTML =
    '<div class="pt-form">' +
      '<div class="pt-title">' + esc(phT('Who is this?', 'Kdo to je?')) + '</div>' +
      (picked
        ? '<div class="pt-picked">' + ptPortraitThumb(picked.id) + '<span class="pt-picked-name">' + esc(displayShort(picked)) + '</span>' +
          '<button type="button" class="pt-unpick" aria-label="' + esc(phT('Choose someone else', 'Vybrat někoho jiného')) + '">&times;</button></div>' +
          '<label class="phcheck"><input type="checkbox" id="pt-link" checked> <span>' + esc(phT('Add photo to their profile', 'Přidat fotku na jejich profil')) + '</span></label>' +
          '<label class="phcheck"><input type="checkbox" id="pt-primary"> <span>' + esc(phT('Use as their main portrait', 'Použít jako jejich hlavní portrét')) + '</span></label>'
        : '<input type="search" id="pt-search" autocomplete="off" placeholder="' + esc(phT('Search the tree, or type any name or clue', 'Hledejte v rodokmenu, nebo napište jakékoli jméno či vodítko')) + '">' +
          '<div class="pt-results" id="pt-results" role="listbox"></div>' +
          '<button type="button" class="btn pt-freetext" id="pt-free" hidden></button>') +
      '<div class="actions"><button type="button" class="btn primary" id="pt-save"' + (picked ? '' : ' disabled') + '>' + esc(phT('Save tag', 'Uložit štítek')) + '</button>' +
      '<button type="button" class="btn" id="pt-cancel">' + esc(phT('Cancel', 'Zrušit')) + '</button></div>' +
      '<div class="asw pt-msg" id="pt-msg" role="status"></div>' +
    '</div>';

  $('#pt-cancel', panel).addEventListener('click', () => ptClearDraft());

  if (picked) {
    const prim = $('#pt-primary', panel);
    const hasPortrait = typeof TREE_PORTRAITS !== 'undefined' && !!TREE_PORTRAITS[picked.id];
    prim.checked = !hasPortrait;
    const link = $('#pt-link', panel);
    link.addEventListener('change', () => { prim.disabled = !link.checked; if (!link.checked) prim.checked = false; });
    $('.pt-unpick', panel).addEventListener('click', () => { PT.picked = null; ptRenderForm(panel); const s = $('#pt-search', panel); if (s) s.focus(); });
  } else {
    const inp = $('#pt-search', panel), res = $('#pt-results', panel), free = $('#pt-free', panel), save = $('#pt-save', panel);
    const update = () => {
      const q = ptNorm(inp.value.trim());
      const words = q.split(/\s+/).filter(Boolean);
      let list = [];
      if (words.length) {
        list = D.people.filter(p => { const n = ptNorm(fullName(p) + ' ' + (p.maidenName || '') + ' ' + (p.marriedName || '')); return words.every(w => n.includes(w)); }).slice(0, 8);
      }
      res.innerHTML = list.map(p => '<button type="button" class="pt-res" role="option" data-pid="' + esc(p.id) + '">' + ptPortraitThumb(p.id) +
        '<span class="pt-res-name">' + esc(fullName(p)) + (p.maidenName && p.maidenName !== p.surname ? ' <small>' + esc(phT('née ', 'roz. ') + p.maidenName) + '</small>' : '') + '</span>' +
        '<span class="pt-res-years">' + esc(ptYears(p)) + '</span></button>').join('');
      res.querySelectorAll('.pt-res').forEach(b => b.addEventListener('click', () => { PT.picked = P.get(b.dataset.pid); ptRenderForm(panel); }));
      const typed = inp.value.trim();
      free.hidden = !typed;
      free.textContent = phT('Save “' + typed + '” as a name only (not linked)', 'Uložit „' + typed + '“ jen jako jméno (bez propojení)');
      save.disabled = !typed;
    };
    inp.addEventListener('input', update);
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); const first = res.querySelector('.pt-res'); if (first && inp.value.trim()) first.click(); else if (inp.value.trim()) ptSave(null, inp.value.trim()); }
      if (e.key === 'Escape') { e.stopPropagation(); ptClearDraft(); }
    });
    free.addEventListener('click', () => ptSave(null, inp.value.trim()));
    save.addEventListener('click', () => { if (inp.value.trim()) ptSave(null, inp.value.trim()); });
    update();
  }
  const saveBtn = $('#pt-save', panel);
  if (picked) saveBtn.addEventListener('click', () => ptSave(picked.id, displayShort(picked)));
}

async function ptSave(personId, label) {
  const lb = PT.lb, panel = $('#phlb-tagpanel', lb);
  if (!PT.draft || !panel) return;
  const msg = $('#pt-msg', panel);
  const link = $('#pt-link', panel), prim = $('#pt-primary', panel);
  const args = {
    p_photo_id: PT.ph.id,
    p_person_id: personId || null,
    p_label: label || '',
    p_x: Math.round(PT.draft.x * 100) / 100, p_y: Math.round(PT.draft.y * 100) / 100,
    p_w: Math.round(PT.draft.w * 100) / 100, p_h: Math.round(PT.draft.h * 100) / 100,
    p_link_to_person: personId ? !(link && !link.checked) : false,
    p_set_primary: personId && prim && !prim.disabled ? !!prim.checked : false
  };
  panel.querySelectorAll('button').forEach(b => { b.disabled = true; });
  if (msg) msg.textContent = phT('Saving…', 'Ukládám…');
  const my = PT.seq;
  try {
    const out = await phRpc('add_photo_tag', args, 45000, 'Saving the tag');
    if (my !== PT.seq) return;
    if (out && out.tag) PT.tags.push(out.tag);
    ptClearDraft();
    ptRenderTags();
    if (out && out.linked) {
      if (typeof phLoadTreePortraits === 'function') phLoadTreePortraits();
      if (out.linked_person_id && out.linked_person_id === PH.pid) phLoad(PH.pid);
      else if (typeof refreshAllPortraits === 'function') refreshAllPortraits();
    }
    const p2 = $('#phlb-tagpanel', PT.lb);
    if (p2 && out && out.linked) {
      const note = document.createElement('div'); note.className = 'pt-linked-note';
      note.textContent = phT('Saved, and the photo was added to their profile.', 'Uloženo a fotka byla přidána na jejich profil.');
      p2.appendChild(note);
      setTimeout(() => note.remove(), 4000);
    }
  } catch (err) {
    panel.querySelectorAll('button').forEach(b => { b.disabled = false; });
    if (msg) msg.textContent = phT('Could not save: ', 'Nepodařilo se uložit: ') + (err && err.message ? err.message : '');
  }
}
