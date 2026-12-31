/* ================= In-app editing and shared notes (hosted version only) ================= */
const EDIT = { on: !!(window.FT && D.me), me: D.me || '', role: D.role || '' };
const firstOf = n => String(n || '').split(' ')[0];
function whenStr(iso, withTime) {
  const d = new Date(iso); if (isNaN(d)) return '';
  const o = { day: 'numeric', month: 'short' };
  if (d.getFullYear() !== new Date().getFullYear()) o.year = 'numeric';
  if (withTime) { o.hour = '2-digit'; o.minute = '2-digit'; }
  return d.toLocaleString('en-GB', o);
}
async function ftRpc(fn, args) {
  if (EDIT.on && EDIT.role === 'viewer' && !(fn.startsWith('get_') || fn.startsWith('list_') ||
      ['submit_problem_report','submit_item_feedback','add_unknown_photo_note','toggle_unknown_photo_vote','delete_unknown_photo_note','toggle_discovery_ack','set_fun_fact_read','mark_all_fun_facts_read','change_password','logout','log_site_event','session_info'].includes(fn))) {
    const e = new Error(typeof window.ftGetLang === 'function' && window.ftGetLang() === 'cz'
      ? 'Tento účet je pouze pro prohlížení.' : 'This account is view-only.');
    e.status = 403; throw e;
  }
  const token = localStorage.getItem(FT.tokenKey);
  const r = await fetch(`${FT.url}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { apikey: FT.key, 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ p_token: token }, args)) });
  let body = null; try { body = await r.json(); } catch (_) {}
  if (!r.ok) {
    const e = new Error(r.status === 401 ? 'Your login has expired. Please reload the page and log in again.' : ((body && body.message) || ('HTTP ' + r.status)));
    e.status = r.status; throw e;
  }
  return body;
}
const FIELD_LABELS = { given: 'Given name', middle: 'Middle name(s)', surname: 'Surname', maidenName: 'Maiden name', gender: 'Gender', 'birth.date': 'Birth date', 'birth.place': 'Birth place', 'death.date': 'Death date', 'death.place': 'Death place', notes: 'Notes', conflicts: 'Open question' };
function editedNote(p) {
  if (!EDIT.on) return '';
  const cs = Object.entries(p.corrections || {});
  if (!cs.length && !p.addedBy) return '';
  let last = null;
  cs.forEach(([f, c]) => { if (!last || c.at > last.at) last = c; });
  const fields = cs.map(([f]) => (FIELD_LABELS[f] || f).toLowerCase());
  const parts = [];
  if (last) parts.push(`\u270e Edited by ${esc(firstOf(last.by))}, ${esc(whenStr(last.at))}` + (fields.length ? ` <span class="asw">(${esc(fields.join(', '))})</span>` : ''));
  if (p.addedBy) parts.push(`\u2795 Added by ${esc(firstOf(p.addedBy.by))}, ${esc(whenStr(p.addedBy.at))}`);
  return `<div class="editednote">${parts.join(' &middot; ')}</div>`;
}

/* ---------- modal plumbing ---------- */
function editModal() {
  let m = $('#editmodal');
  if (!m) { m = document.createElement('div'); m.className = 'modal'; m.id = 'editmodal'; m.innerHTML = '<div class="box" id="editbox"></div>'; document.body.appendChild(m); }
  return m;
}
function openEditModal(html) { const m = editModal(); $('#editbox').innerHTML = html; m.classList.add('open'); $('#editbox').scrollTop = 0; return $('#editbox'); }
function closeEditModal() { const m = $('#editmodal'); if (m) m.classList.remove('open'); }
function afterChange(pid, tab) {
  try { if (pid) sessionStorage.setItem('ft_reopen', pid); if (tab) sessionStorage.setItem('ft_tab', tab); } catch (_) {}
  location.reload();
}
function showErr(box, msg) { const e = $('.formerr', box); if (e) { e.textContent = msg; e.style.display = 'block'; e.scrollIntoView({ block: 'nearest' }); } }
const val = (box, name) => { const el = box.querySelector(`[name="${name}"]`); return el ? el.value : ''; };
const norm = v => { v = (v == null ? '' : String(v)).replace(/\s+/g, ' ').trim(); return v || null; };

/* ---------- edit a person ---------- */
function fieldRow(label, name, value, extra) {
  return `<label class="fld"><span>${label}</span><input type="text" name="${name}" value="${esc(value || '')}" autocomplete="off" ${extra || ''}></label>`;
}
const DATE_HINT = 'Day.month.year (28.4.1910), month.year or just a year; add ? if unsure';
function personFields(p) {
  p = p || {};
  const b = p.birth || {}, d = p.death || {};
  return `<div class="fgrid">
    ${fieldRow('Given name *', 'given', p.given, 'required maxlength="60"')}
    ${fieldRow('Middle name(s)', 'middle', p.middle, 'maxlength="80"')}
    ${fieldRow('Surname', 'surname', p.surname, 'maxlength="60"')}
    ${fieldRow('Maiden name (born as)', 'maidenName', p.maidenName, 'maxlength="60"')}
    <label class="fld"><span>Gender</span><select name="gender"><option value="">Not recorded</option><option value="M"${p.gender === 'M' ? ' selected' : ''}>Male</option><option value="F"${p.gender === 'F' ? ' selected' : ''}>Female</option></select></label>
    <span></span>
    ${fieldRow('Born: date', 'birthDate', b.date, 'maxlength="30" placeholder="e.g. 19.7.1974"')}
    ${fieldRow('Born: place', 'birthPlace', b.place, 'maxlength="120"')}
    ${fieldRow('Died: date', 'deathDate', d.date, 'maxlength="30" placeholder="leave empty if alive"')}
    ${fieldRow('Died: place', 'deathPlace', d.place, 'maxlength="120"')}
  </div>
  <div class="asw" style="margin:-2px 0 8px">Dates: ${DATE_HINT}.</div>
  <label class="fld"><span>Notes</span><textarea name="notes" rows="10" maxlength="20000" style="resize:vertical;min-height:180px">${esc(p.notes || '')}</textarea></label>`;
}
const FORM_MAP = { given: p => p.given, middle: p => p.middle, surname: p => p.surname, maidenName: p => p.maidenName, gender: p => p.gender, birthDate: p => p.birth && p.birth.date, birthPlace: p => p.birth && p.birth.place, deathDate: p => p.death && p.death.date, deathPlace: p => p.death && p.death.place, notes: p => p.notes };
function openEdit(pid) {
  const p = P.get(pid); if (!p) return;
  const conf = p.conflicts && p.conflicts.length ? p.conflicts : null;
  const box = openEditModal(`<h2>Edit ${esc(fullName(p))}</h2>
  <p class="asw">Correct anything that was misread from the handwriting. Your change is saved for everyone, and the old value is kept in the History, where it can be restored with one click.</p>
  <form id="ef" autocomplete="off">${personFields(p)}
    ${conf ? `<div class="warn"><b>Open question on this person:</b><ul style="margin:4px 0 0;padding-left:18px">${conf.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div><label class="chk"><input type="checkbox" name="resolves"> This resolves the question (remove the open-question flag)</label>` : ''}
    <div class="formerr"></div>
    <div class="actions"><button type="submit" class="btn primary">Save changes</button><button type="button" class="btn" data-x="cancel">Cancel</button></div>
  </form>
  <h4 class="eh">Family links</h4>
  <p class="asw" style="margin:0 0 6px">Missing someone? Add them and link them to ${esc(firstName(p))}.</p>
  <div class="actions" style="margin-top:0"><button type="button" class="btn" data-x="add-parent">+ Parent</button><button type="button" class="btn" data-x="add-child">+ Child</button><button type="button" class="btn" data-x="add-partner">+ Partner</button></div>
  <h4 class="eh">Mistaken entry?</h4>
  <div class="actions" style="margin-top:0"><button type="button" class="btn danger" data-x="delete">Delete this person\u2026</button></div>`);
  $('[name=given]', box).focus();
  $('#ef').onsubmit = async e => {
    e.preventDefault();
    const ch = {};
    Object.keys(FORM_MAP).forEach(k => { const nv = norm(val(box, k)), ov = norm(FORM_MAP[k](p)); if (nv !== ov) ch[k] = nv === null ? '' : (k === 'notes' ? val(box, k) : nv); });
    const res = !!(box.querySelector('[name=resolves]') && box.querySelector('[name=resolves]').checked);
    if (!Object.keys(ch).length && !res) return showErr(box, 'Nothing has been changed.');
    if (ch.given !== undefined && !norm(ch.given)) return showErr(box, 'The given name cannot be empty.');
    const btn = $('button[type=submit]', box); btn.disabled = true; btn.textContent = 'Saving\u2026';
    try { await ftRpc('edit_person', { p_id: pid, p_changes: ch, p_resolves: res }); afterChange(pid); }
    catch (err) { btn.disabled = false; btn.textContent = 'Save changes'; showErr(box, err.message); }
  };
  box.onclick = e => {
    const b = e.target.closest('[data-x]'); if (!b) return;
    const x = b.dataset.x;
    if (x === 'cancel') closeEditModal();
    else if (x === 'delete') openDelete(pid);
    else openAdd(pid, x.replace('add-', ''));
  };
}

/* ---------- add a relative ---------- */
function openAdd(pid, rel) {
  const p = P.get(pid);
  const type = rel === 'partner' ? 'spouse' : rel;
  const title = { parent: 'Add a parent of', child: 'Add a child of', spouse: 'Add a partner of' }[type];
  let extra = '';
  if (type === 'parent') {
    const pf = parentFam[pid] ? FM.get(parentFam[pid]) : null;
    if (pf && pf.partners.length >= 2) { if (typeof openReplaceParentsModal === 'function') return openReplaceParentsModal(pid); return openEditModal(`<h2>${esc(fullName(p))} already has two parents</h2><p>Both parents are already in the tree. Open the parent you want to change and edit them instead.</p><div class="actions"><button class="btn" data-x="back">Back</button></div>`).onclick = e => { if (e.target.closest('[data-x]')) openEdit(pid); }; }
  }
  if (type === 'child') {
    const fams = (famsOf[pid] || []).map(fid => FM.get(fid));
    if (fams.length > 1) extra = `<label class="fld"><span>Child of ${esc(firstName(p))} and</span><select name="family">${fams.map(f => { const o = f.partners.filter(x => x !== pid).map(x => displayShort(P.get(x))).join(' & '); return `<option value="${f.id}">${esc(o || '(no partner recorded)')}</option>`; }).join('')}</select></label>`;
  }
  const box = openEditModal(`<h2>${title} ${esc(fullName(p))}</h2>
  <p class="asw">Fill in what you know; only the given name is required. They will be marked as added by you.</p>
  <form id="af" autocomplete="off">${extra}${personFields({ surname: type === 'child' && p.gender !== 'F' ? p.surname : '' })}
    <div class="formerr"></div>
    <div class="actions"><button type="submit" class="btn primary">Add to the tree</button><button type="button" class="btn" data-x="back">Back</button></div>
  </form>`);
  $('[name=given]', box).focus();
  box.onclick = e => { if (e.target.closest('[data-x=back]')) openEdit(pid); };
  $('#af').onsubmit = async e => {
    e.preventDefault();
    if (!norm(val(box, 'given'))) return showErr(box, 'The given name cannot be empty.');
    const per = {}; Object.keys(FORM_MAP).forEach(k => { const v = k === 'notes' ? val(box, k).trim() : (norm(val(box, k)) || ''); if (v) per[k] = v; });
    const link = { type, to: pid }; const fam = box.querySelector('[name=family]'); if (fam) link.family = fam.value;
    const btn = $('button[type=submit]', box); btn.disabled = true; btn.textContent = 'Adding\u2026';
    try { const r = await ftRpc('add_person', { p_person: per, p_link: link }); afterChange(r.id); }
    catch (err) { btn.disabled = false; btn.textContent = 'Add to the tree'; showErr(box, err.message); }
  };
}

/* ---------- delete (two steps) ---------- */
function openDelete(pid) {
  const p = P.get(pid);
  const protectedIds = D.protectedIds || [];
  if (protectedIds.includes(pid)) {
    const b = openEditModal(`<h2>${esc(fullName(p))} cannot be deleted</h2><p>This person anchors a branch of the tree, so deleting them would break the layout. Use <b>Edit</b> to correct their details instead.</p><div class="actions"><button class="btn" data-x="back">Back</button></div>`);
    b.onclick = e => { if (e.target.closest('[data-x]')) openEdit(pid); }; return;
  }
  const kids = childrenOf(pid), sp = spousesOf(pid), pars = parentsOf(pid);
  const bits = [];
  if (pars.length) bits.push(`their link to ${pars.map(x => esc(displayShort(P.get(x)))).join(' and ')}`);
  if (sp.length) bits.push(`their link${sp.length > 1 ? 's' : ''} to ${sp.map(x => esc(displayShort(P.get(x)))).join(' and ')}`);
  if (kids.length) bits.push(`their parent link on ${kids.length} child${kids.length > 1 ? 'ren' : ''} (${kids.map(x => esc(displayShort(P.get(x)))).join(', ')}), who stay${kids.length > 1 ? '' : 's'} in the tree`);
  const box = openEditModal(`<h2>Delete ${esc(fullName(p))}?</h2>
  <div class="warn">This removes <b>${esc(fullName(p))}</b> from the tree${bits.length ? ', together with ' + bits.join(', ') : ''}.</div>
  <p>Only do this for an entry that should never have been there. It is recorded in the Edit history, and you can bring the person back from there with Undo.</p>
  <label class="fld"><span>To confirm, type <b>${esc(firstName(p))}</b> below</span><input type="text" id="delconfirm" autocomplete="off" maxlength="80"></label>
  <div class="formerr"></div>
  <div class="actions"><button type="button" class="btn danger" data-x="confirm" disabled>Yes, delete ${esc(firstName(p))}</button><button type="button" class="btn primary" data-x="back">No, keep them</button></div>`);
  const dc = $('#delconfirm', box), want = String(firstName(p) || '').trim().toLowerCase();
  const okTyped = () => dc && dc.value.trim().toLowerCase() === want;
  if (dc) { dc.addEventListener('input', () => { $('[data-x=confirm]', box).disabled = !okTyped(); }); dc.focus(); }
  box.onclick = async e => {
    const b = e.target.closest('[data-x]'); if (!b) return;
    if (b.dataset.x === 'back') return openEdit(pid);
    if (b.dataset.x === 'confirm' && !okTyped()) return;
    b.disabled = true; b.textContent = 'Deleting\u2026';
    try { await ftRpc('delete_person', { p_id: pid, p_confirm: true }); afterChange(null, 'history'); }
    catch (err) { b.disabled = false; b.textContent = 'Yes, delete ' + firstName(p); showErr(box, err.message); }
  };
}

/* ---------- history ---------- */
function fmtVal(field, v) {
  if (v == null || v === '' || (Array.isArray(v) && !v.length)) return '<i>(empty)</i>';
  if (field === 'gender') return v === 'M' ? 'male' : v === 'F' ? 'female' : esc(v);
  if (Array.isArray(v)) return v.map(esc).join('; ');
  const txt = String(v).length > 160 ? String(v).slice(0, 157) + '\u2026' : String(v);
  if (field === 'notes' || field === 'conflicts') return '\u201c<span class="utext">' + esc(txt) + '</span>\u201d';
  return '\u201c' + esc(txt) + '\u201d';
}
function historyRow(h, showPerson) {
  if (h.kind === 'undo') return '';
  const who = `${esc(firstOf(h.username))}, ${esc(whenStr(h.ts, true))}`;
  let what;
  if (h.kind === 'field') {
    if (h.field === 'conflicts') what = `Marked the open question as resolved (flag cleared)`;
    else what = `<b>${esc(FIELD_LABELS[h.field] || h.field)}</b>: ${fmtVal(h.field, h.old)} \u2192 ${fmtVal(h.field, h.new)}`;
  } else what = `<span class="utext">${esc(h.summary || h.kind)}</span>`;
  const per = showPerson && h.person_id ? (P.get(h.person_id) ? `<button class="plink" data-pid="${esc(h.person_id)}">${esc(h.label || h.person_id)}</button>: ` : `${esc(h.label || h.person_id)}: `) : '';
  const act = h.undone_at ? `<span class="asw">Undone by ${esc(firstOf(h.undone_by))}, ${esc(whenStr(h.undone_at, true))}</span>` : `<button class="btn small" data-undo="${h.id}">\u21b6 Undo</button>`;
  return `<div class="hrow${h.undone_at ? ' undone' : ''}"><div class="hwhat">${per}${what}<div class="asw">${who}</div></div><div class="hact">${act}</div></div>`;
}
function renderHistory(host, rows, showPerson, pid, tab) {
  const list = rows.filter(r => r.kind !== 'undo');
  host.innerHTML = list.length ? list.map(r => historyRow(r, showPerson)).join('') : '<p class="asw">No changes have been made yet.</p>';
  host.onclick = async e => {
    const b = e.target.closest('[data-undo]'); if (!b) return;
    b.disabled = true; b.textContent = 'Undoing\u2026';
    try { const r = await ftRpc('undo_edit', { p_log_id: +b.dataset.undo }); afterChange(r.person_id || pid, tab); }
    catch (err) { b.disabled = false; b.textContent = '\u21b6 Undo'; let m = host.previousElementSibling; if (!m || !m.classList.contains('formerr')) { m = document.createElement('div'); m.className = 'formerr'; host.parentNode.insertBefore(m, host); } m.textContent = err.message; m.style.display = 'block'; }
  };
}
async function openHistory(pid) {
  const p = P.get(pid);
  const box = openEditModal(`<h2>History of ${esc(fullName(p))}</h2><p class="asw">Every change keeps the old value. Undo puts it back.</p><div class="formerr"></div><div id="hlist"><p class="asw">Loading\u2026</p></div><div class="actions"><button class="btn" data-x="close">Close</button></div>`);
  box.onclick = e => { if (e.target.closest('[data-x=close]')) closeEditModal(); };
  try { renderHistory($('#hlist', box), await ftRpc('get_history', { p_person: pid }), false, pid); }
  catch (err) { $('#hlist', box).innerHTML = ''; showErr(box, err.message); }
}
async function loadHistoryTab() {
  const host = $('#history'); if (!host) return;
  host.innerHTML = `<h2>Edit history</h2><p class="lede">Every correction, addition and deletion made by Keith or Alan, newest first. Nothing is ever lost: Undo restores the earlier value (if a later change depends on it, undo the newer one first).</p><div class="formerr"></div><div id="hall"><p class="asw">Loading\u2026</p></div>`;
  try { renderHistory($('#hall', host), await ftRpc('get_history', { p_limit: 300 }), true, null, 'history'); }
  catch (err) { $('#hall', host).innerHTML = ''; showErr(host, err.message); }
}

/* ---------- wiring ---------- */
if (EDIT.on) {
  document.addEventListener('click', e => {
    const ed = e.target.closest('[data-edit]'); if (ed) { openEdit(ed.dataset.edit); return; }
    const hi = e.target.closest('[data-hist]'); if (hi) { openHistory(hi.dataset.hist); return; }
    const dl = e.target.closest('[data-delp]'); if (dl) { openDelete(dl.dataset.delp); return; }
    const m = $('#editmodal'); if (m && e.target === m && !$('#ef') && !$('#af')) closeEditModal();
  });
} else {
  const tb = document.querySelector('#tabs [data-tab=history]'); if (tb) tb.remove();
}

/* ---------- Delete button at the bottom of every open person (editors only) ---------- */
(function () {
  if (!EDIT.on || EDIT.role === 'viewer') return;
  const pb = document.getElementById('pb'); if (!pb) return;
  let busy = false;
  const place = () => {
    if (busy) return; busy = true;
    try {
      const pid = (document.querySelector('#pb [data-edit]') || document.querySelector('#ph [data-edit]') || {}).dataset;
      const id = pid && pid.edit; let f = document.getElementById('pdelfoot');
      if (!id) { if (f) f.remove(); return; }
      if (!f) { f = document.createElement('div'); f.id = 'pdelfoot'; f.style.cssText = 'margin:22px 0 8px;padding-top:12px;border-top:1px dashed #d9c3a0'; }
      f.innerHTML = '<button type="button" class="btn danger small" data-delp="' + esc(id) + '">' + esc(uxT('Delete this person\u2026', 'Smazat tuto osobu\u2026')) + '</button>' +
        '<div class="asw" style="margin-top:4px;font-size:12px">' + esc(uxT('Only for mistaken entries. You will be asked to confirm, and it can be undone from Edit history.', 'Jen pro omylem zadané osoby. Budete požádáni o potvrzení a lze to vrátit v Historii úprav.')) + '</div>';
      if (pb.lastElementChild !== f) pb.appendChild(f);
    } finally { busy = false; }
  };
  new MutationObserver(() => { const f = document.getElementById('pdelfoot'); if (!f || pb.lastElementChild !== f || f.querySelector('[data-delp]').dataset.delp !== ((document.querySelector('#pb [data-edit]') || {}).dataset || {}).edit) place(); }).observe(pb, { childList: true });
  place();
})();
