/* ================= New relatives from public records: shared review (Verify / Needs more info / Reject / Worth pursuing) + Suggested relatives ================= */
const RV = { leads: [], sugg: [], filter: 'review', lane: 'leads', loaded: false };
const RV_FILTERS = [
  ['review', 'To review', l => l.status === 'unverified'],
  ['pursue', 'Worth pursuing', l => l.worth_pursuing],
  ['needs', 'Needs more info', l => l.status === 'needs_more_info'],
  ['approved', 'Verified', l => l.status === 'approved'],
  ['rejected', 'Rejected', l => l.status === 'rejected'],
  ['all', 'All', () => true]
];
const RV_STATUS = { unverified: ['To review', 'rv-s-new'], approved: ['Verified \u2013 in the tree', 'rv-s-ok'], rejected: ['Rejected', 'rv-s-no'], needs_more_info: ['Needs more info', 'rv-s-wait'] };
const SG_STATUS = { suggested: ['Suggested', 'rv-s-new'], being_researched: ['Being researched', 'rv-s-wait'], found: ['Found', 'rv-s-ok'], not_found: ['Not found', 'rv-s-no'] };
const RV_FIELD = { given: 'Given name', middle: 'Middle name(s)', surname: 'Surname', maidenName: 'Maiden name (born as)', gender: 'Gender', birthDate: 'Born: date', birthPlace: 'Born: place', deathDate: 'Died: date', deathPlace: 'Died: place' };
const RV_CUR = { given: p => p.given, middle: p => p.middle, surname: p => p.surname, maidenName: p => p.maidenName, gender: p => p.gender, birthDate: p => p.birth && p.birth.date, birthPlace: p => p.birth && p.birth.place, deathDate: p => p.death && p.death.date, deathPlace: p => p.death && p.death.place };
const rvWho = (by, at) => `${esc(by || 'someone')}, ${esc(whenStr(at, true))}`;
const rvName = pid => { const p = P.get(pid); return p ? displayName(p) : 'someone no longer in the tree'; };
const rvGender = v => v === 'M' ? 'male' : v === 'F' ? 'female' : v;

function rvIntro() {
  return `<h2>New relatives from public records</h2>
  <p class="lede">Leads found in the free public indexes of births, marriages and deaths (FreeBMD) and the free census (FreeCEN), with the exact reference beside each one so you can look it up yourself. Everyone who is signed in sees the same list and who did what.</p>
  <div class="rv-banner"><b>Nothing here changes the main tree until someone clicks Verify.</b> You can always undo any change in the Edit history.</div>`;
}
function buildRecords() {
  const host = $('#records'); if (!host) return;
  if (!(typeof EDIT !== 'undefined' && EDIT.on)) {
    host.innerHTML = rvIntro() + '<div class="note">Please sign in to the family tree website to see and review these records.</div>';
    return;
  }
  host.innerHTML = rvIntro() + `
  <div class="rv-lanes" role="tablist">
    <button class="rv-lane on" data-lane="leads">Records found for us <span id="rvn-leads"></span></button>
    <button class="rv-lane" data-lane="sugg">Suggested relatives <span id="rvn-sugg"></span></button>
  </div>
  <div class="formerr" id="rverr"></div>
  <div id="rv-leads"><p class="asw">Loading\u2026</p></div>
  <div id="rv-sugg" hidden></div>
  <details class="rv-more"><summary>How to read the references, and where to look things up</summary>
    <p>A FreeBMD index entry gives the quarter of the year in which the event was <i>registered</i>, not the exact day. So \u201cMar quarter 1914\u201d means registered between January and March 1914 (for a birth late in 1913, the registration can fall in the next year). After that come the registration district, the volume and the page, for example \u201cSouthwark, vol 1d page 39\u201d. A census reference gives the piece, enumeration district (ED), folio, page and schedule numbers of the original census book.</p>
    <ul><li><a href="https://www.freebmd.org.uk/cgi/search.pl" target="_blank" rel="noopener">FreeBMD search</a>: births, marriages and deaths for England and Wales, 1837 onwards.</li>
    <li><a href="https://www.freecen.org.uk/search_queries/new" target="_blank" rel="noopener">FreeCEN search</a>: census records, 1841 to 1891.</li></ul>
  </details>`;
  host.onclick = rvClick;
  rvLoad();
}
async function rvLoad() {
  const err = $('#rverr');
  try {
    const [leads, sugg] = await Promise.all([ftRpc('list_leads', {}), ftRpc('list_suggested_relatives', {})]);
    RV.leads = leads || []; RV.sugg = sugg || []; RV.loaded = true;
    if (err) err.style.display = 'none';
    rvRender();
  } catch (e) { if (err) { err.textContent = 'Could not load the records: ' + e.message; err.style.display = 'block'; } }
}
function rvRender() {
  const todo = RV.leads.filter(l => l.status === 'unverified').length;
  const rc = $('#rcount'); if (rc) rc.textContent = todo || '';
  $('#rvn-leads').textContent = `(${todo} to review)`;
  $('#rvn-sugg').textContent = RV.sugg.length ? `(${RV.sugg.length})` : '';
  $$('.rv-lane').forEach(b => b.classList.toggle('on', b.dataset.lane === RV.lane));
  $('#rv-leads').hidden = RV.lane !== 'leads'; $('#rv-sugg').hidden = RV.lane !== 'sugg';
  rvRenderLeads(); rvRenderSugg();
}

/* ---------- lead cards ---------- */
function rvWhat(l, fields, note) {
  const pr = l.proposal || {}, a = l.anchor_person_id, anchor = P.get(a);
  if (l.lead_type === 'add_person') {
    const f = fields || pr.person || {};
    const nm = [f.given, f.middle, f.surname].filter(Boolean).join(' ') + (f.maidenName && f.maidenName !== f.surname ? ` (n\u00e9e ${f.maidenName})` : '');
    const rel = (pr.link || {}).type === 'spouse' ? 'the wife or partner' : (pr.link || {}).type === 'child' ? 'a child' : 'a parent';
    const fam = (pr.link || {}).family && FM.get(pr.link.family);
    const other = fam ? fam.partners.filter(x => x !== a).map(rvName) : [];
    return `Adds <b>${esc(nm)}</b> to the tree as ${rel} of <b>${esc(rvName(a))}</b>${other.length ? ' and ' + esc(other.join(' and ')) : ''}, with a note giving the source.`;
  }
  const f = fields || pr.fields || {};
  const ch = Object.keys(f).filter(k => RV_FIELD[k]).map(k => {
    const old = anchor ? RV_CUR[k](anchor) : null;
    if ((old || '') === (f[k] || '')) return '';
    return `<li>${esc(RV_FIELD[k])}: ${old ? esc(rvGender(old)) : '<i>empty</i>'} \u2192 <b>${f[k] ? esc(rvGender(f[k])) : '<i>empty</i>'}</b></li>`;
  }).filter(Boolean);
  if (l.lead_type === 'info_note' || !ch.length) return `Adds a note with the source to <b>${esc(rvName(a))}</b>\u2019s entry. Nothing else on the tree changes and nobody new is added.`;
  return `Updates <b>${esc(rvName(a))}</b>\u2019s existing entry (nobody new is added):<ul>${ch.join('')}</ul>and adds a note with the source${pr.resolves ? ', and clears the open question on this person' : ''}.`;
}
function rvVerb(l) { return l.lead_type === 'add_person' ? 'Verify & add to tree' : l.lead_type === 'update_person' ? 'Verify & update tree' : 'Verify & add note'; }
const RV_ACT = { verified: '\u2714 Verified and put into the tree by', rejected: '\u2716 Rejected by', needs_more_info: '\u23f3 Marked \u201cneeds more info\u201d by', reopened: '\u21ba Put back to review by', pursue: '\u2605 Flagged \u201cworth pursuing\u201d by', unpursue: '\u2606 Taken out of the research queue by', note: '\u270e Note from' };
function rvSummary(t) {
  const lines = String(t || '').split('\n'); let html = '', list = [];
  const flush = () => { if (list.length) { html += '<ul>' + list.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>'; list = []; } };
  lines.forEach(s => { if (/^\u2022\s*/.test(s)) list.push(s.replace(/^\u2022\s*/, '')); else { flush(); if (s.trim()) html += `<p>${esc(s)}</p>`; } });
  flush(); return html;
}
function rvCard(l, n) {
  const st = RV_STATUS[l.status] || RV_STATUS.unverified;
  const src = (l.sources || []).map(s => `<li>${esc(s.text)}${s.url ? `, <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.site || 'link')}</a>` : ''}</li>`).join('');
  const cmp = l.tree_says ? `<div class="nr-cmp"><div><span>Tree says</span>${esc(l.tree_says)}</div><div><span>Index says</span>${esc(l.index_says || '')}</div></div>` : '';
  let state = '';
  if (l.status === 'approved') {
    const pid = l.created_person_id || l.anchor_person_id;
    state = `<div class="rv-state ok">\u2714 Verified by <b>${rvWho(l.decided_by, l.decided_at)}</b> and put into the tree.${l.note ? ` \u201c${esc(l.note)}\u201d` : ''}`
      + (l.undone_all ? `<br><b>This change was later undone in the Edit history</b>, so it is no longer on the tree.` : l.undone_any ? `<br>Part of this change was later undone in the Edit history.` : '')
      + (!l.undone_all && P.get(pid) ? ` <button class="plink" data-pid="${esc(pid)}">See ${esc(firstName(P.get(pid)))} on the tree</button>` : '') + `</div>`;
  } else if (l.status === 'rejected') state = `<div class="rv-state no">\u2716 Rejected by <b>${rvWho(l.decided_by, l.decided_at)}</b>${l.note ? `: \u201c${esc(l.note)}\u201d` : ''}</div>`;
  else if (l.status === 'needs_more_info') state = `<div class="rv-state wait">\u23f3 <b>Needs more info</b> \u2013 ${rvWho(l.decided_by, l.decided_at)}${l.note ? `: \u201c${esc(l.note)}\u201d` : ''}</div>`;
  else if (l.note) state = `<div class="rv-state">\u270e ${esc(l.note)}</div>`;
  const pursue = l.worth_pursuing ? `<div class="rv-state pursue">\u2605 <b>Worth pursuing</b> \u2013 in the research queue for the family tree assistant. Flagged by ${rvWho(l.pursued_by, l.pursued_at)}${l.pursuing_note ? `: \u201c${esc(l.pursuing_note)}\u201d` : ''}</div>` : '';
  let btns = '';
  const open = l.status === 'unverified' || l.status === 'needs_more_info';
  if (open) btns += `<button class="btn primary big" data-rv="verify">\u2714 ${rvVerb(l)}</button>`;
  if (l.status === 'unverified') btns += `<button class="btn big" data-rv="needs">\u23f3 Needs more info</button>`;
  if (open) btns += `<button class="btn big danger" data-rv="reject">\u2716 Reject</button>`;
  if (l.status === 'needs_more_info') btns += `<button class="btn big" data-rv="reopen">\u21ba Back to \u201cTo review\u201d</button>`;
  if (l.status === 'rejected') btns += `<button class="btn big" data-rv="reopen">\u21ba Restore to \u201cTo review\u201d</button>`;
  if (l.status === 'approved' && l.undone_all) btns += `<button class="btn primary big" data-rv="verify">\u2714 Verify again</button><button class="btn big" data-rv="reopen">\u21ba Re-open for review</button>`;
  btns += `<button class="btn big rv-pur${l.worth_pursuing ? ' on' : ''}" data-rv="pursue">${l.worth_pursuing ? '\u2605 Worth pursuing (tap to remove)' : '\u2606 Worth pursuing'}</button>`;
  const acts = (l.activity || []).slice().reverse().map(a => `<li>${RV_ACT[a.what] || esc(a.what)} ${rvWho(a.by, a.at)}${a.note ? `: \u201c${esc(a.note)}\u201d` : ''}</li>`).join('');
  return `<div class="nr-item rv-card rv-${esc(l.status)}" id="lead-${esc(l.key)}" data-key="${esc(l.key)}">
    <h4><span class="num">${n}</span>${esc(l.title)} <span class="bd ${st[1]}">${st[0]}</span>${l.worth_pursuing ? ' <span class="bd rv-s-pur">\u2605 Worth pursuing</span>' : ''}</h4>
    ${rvSummary(l.summary)}${cmp}
    ${l.maybe ? `<p class="nr-maybe"><b>What this might mean:</b> ${esc(l.maybe)}</p>` : ''}
    <div class="cite"><b>Where this comes from:</b><ul>${src}</ul></div>
    ${open || (l.status === 'approved' && l.undone_all) ? `<div class="rv-what"><b>If you click Verify:</b> ${rvWhat(l)}</div>` : ''}
    ${state}${pursue}
    <div class="rv-btns">${btns}</div>
    ${acts ? `<details class="rv-log"><summary>Who did what (${(l.activity || []).length})</summary><ul>${acts}</ul></details>` : ''}
  </div>`;
}
function rvRenderLeads() {
  const host = $('#rv-leads'); if (!host) return;
  const f = RV_FILTERS.find(x => x[0] === RV.filter) || RV_FILTERS[0];
  const idx = new Map(RV.leads.map((l, i) => [l.key, i + 1]));
  const list = RV.leads.filter(f[2]);
  let lastSec = null;
  const cards = list.map(l => { const h = l.section !== lastSec ? `<h3 class="rv-h">${esc(l.section)}</h3>` : ''; lastSec = l.section; return h + rvCard(l, idx.get(l.key)); }).join('');
  host.innerHTML = `<div class="rv-filters">${RV_FILTERS.map(([k, t, fn]) => `<button class="rv-f${k === RV.filter ? ' on' : ''}" data-filter="${k}">${t} <b>${RV.leads.filter(fn).length}</b></button>`).join('')}</div>
    <p class="asw rv-help">${{ review: 'Records nobody has decided on yet. Read each one, then Verify it, ask for more info, or Reject it.', pursue: 'Records someone wants dug into further. The family tree assistant picks these up and looks for more records on that line.', needs: 'Records waiting for someone to check a certificate, a photo or a memory.', approved: 'Records that have been put into the tree. Each change can be undone in the Edit history.', rejected: 'Records that were turned down. Use Restore if one was rejected by mistake.', all: 'Every record, whatever its status.' }[RV.filter]}</p>
    ${cards || '<p class="rv-empty">Nothing here at the moment.</p>'}`;
}

/* ---------- suggested relatives lane ---------- */
function rvRenderSugg() {
  const host = $('#rv-sugg'); if (!host) return;
  const items = RV.sugg.map(s => {
    const st = SG_STATUS[s.status] || SG_STATUS.suggested;
    return `<div class="nr-item rv-card rv-sg">
      <h4>${esc(s.name)} <span class="bd ${st[1]}">${st[0]}</span></h4>
      ${s.rough_dates ? `<p><b>Dates:</b> ${esc(s.rough_dates)}</p>` : ''}
      ${s.connection ? `<p><b>How they might connect:</b> ${esc(s.connection)}</p>` : ''}
      ${s.notes ? `<p><b>Notes:</b> ${esc(s.notes)}</p>` : ''}
      ${s.research_notes ? `<div class="rv-state">\ud83d\udd0e <b>What the research found:</b> ${esc(s.research_notes)}</div>` : ''}
      ${s.status === 'found' && s.linked_lead_key ? `<div class="rv-btns"><button class="btn primary big" data-golead="${esc(s.linked_lead_key)}">See the record that was found</button></div>` : ''}
      <div class="asw">Suggested by ${rvWho(s.suggested_by, s.suggested_at)}${s.status === 'suggested' && s.suggested_by === EDIT.me ? ` \u00b7 <button class="plink" data-withdraw="${s.id}">Take back my suggestion</button>` : ''}</div>
    </div>`;
  }).join('');
  host.innerHTML = `<div class="rv-form panel">
    <h3>Is someone missing from the tree?</h3>
    <p>Tell us what you know, even if it is only a name. The family tree assistant will search the public records and add anything it finds to the list of records to review.</p>
    <form id="sgform" autocomplete="off">
      <label class="fld"><span>Their name *</span><input name="name" maxlength="120" required placeholder="e.g. Auntie Vi, or Violet Watson"></label>
      <label class="fld"><span>Rough dates (if you know)</span><input name="dates" maxlength="120" placeholder="e.g. born around 1950"></label>
      <label class="fld"><span>How they might be related</span><input name="conn" maxlength="200" placeholder="e.g. sister of Cyril, or a cousin on the Watson side"></label>
      <label class="fld"><span>Anything else you remember</span><textarea name="notes" rows="3" maxlength="2000" placeholder="Where they lived, who they married, a story\u2026"></textarea></label>
      <div class="formerr"></div>
      <div class="rv-btns"><button type="submit" class="btn primary big">Suggest for research</button></div>
    </form>
  </div>
  <h3 class="rv-h">Suggestions so far</h3>
  ${items || '<p class="rv-empty">No suggestions yet. Be the first!</p>'}`;
  $('#sgform').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, b = $('button[type=submit]', f), nm = val(f, 'name').trim();
    if (!nm) return showErr(f, 'Please type the person\u2019s name.');
    b.disabled = true; b.textContent = 'Sending\u2026';
    try { await ftRpc('add_suggested_relative', { p_name: nm, p_rough_dates: val(f, 'dates'), p_connection: val(f, 'conn'), p_notes: val(f, 'notes') }); await rvLoad(); rvToast('Thank you! Your suggestion has been added to the research list.'); }
    catch (err) { b.disabled = false; b.textContent = 'Suggest for research'; showErr(f, err.message); }
  };
}
function rvToast(msg) {
  let t = $('#rvtoast'); if (!t) { t = document.createElement('div'); t.id = 'rvtoast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show'); clearTimeout(rvToast.t); rvToast.t = setTimeout(() => t.classList.remove('show'), 4000);
}

/* ---------- actions ---------- */
function rvClick(e) {
  const lane = e.target.closest('[data-lane]'); if (lane) { RV.lane = lane.dataset.lane; rvRender(); return; }
  const f = e.target.closest('[data-filter]'); if (f) { RV.filter = f.dataset.filter; rvRenderLeads(); return; }
  const gl = e.target.closest('[data-golead]'); if (gl) { RV.lane = 'leads'; RV.filter = 'all'; rvRender(); const c = $('#lead-' + gl.dataset.golead); if (c) { c.scrollIntoView({ behavior: 'smooth', block: 'start' }); c.classList.add('rv-flash'); } return; }
  const wd = e.target.closest('[data-withdraw]'); if (wd) { rvWithdraw(+wd.dataset.withdraw); return; }
  const b = e.target.closest('[data-rv]'); if (!b) return;
  const l = RV.leads.find(x => x.key === b.closest('[data-key]').dataset.key); if (!l) return;
  ({ verify: rvVerify, reject: rvReject, needs: rvNeeds, reopen: rvReopen, pursue: rvPursue })[b.dataset.rv](l, b);
}
function rvModalErr(box, err) { showErr(box, err.message || String(err)); }
async function rvDo(box, btn, fn, okMsg) {
  const t = btn.textContent; btn.disabled = true; btn.textContent = 'Saving\u2026';
  try { await fn(); closeEditModal(); await rvLoad(); if (okMsg) rvToast(okMsg); }
  catch (err) { btn.disabled = false; btn.textContent = t; rvModalErr(box, err); }
}
function rvVerify(l) {
  const pr = l.proposal || {}, flds = Object.assign({}, l.lead_type === 'add_person' ? pr.person : pr.fields);
  const keys = Object.keys(flds).filter(k => RV_FIELD[k]);
  const inputs = keys.map(k => k === 'gender'
    ? `<label class="fld"><span>${RV_FIELD[k]}</span><select name="f_${k}"><option value="">Not recorded</option><option value="M"${flds[k] === 'M' ? ' selected' : ''}>Male</option><option value="F"${flds[k] === 'F' ? ' selected' : ''}>Female</option></select></label>`
    : `<label class="fld"><span>${RV_FIELD[k]}</span><input name="f_${k}" value="${esc(flds[k] || '')}" maxlength="120"></label>`).join('');
  const box = openEditModal(`<h2>Verify: ${esc(l.title)}</h2>
    <div class="rv-what big"><b>This will:</b> ${rvWhat(l)}</div>
    <p>It will be recorded as verified by <b>${esc(EDIT.me)}</b>, and everyone will see that. You can undo it at any time in the <b>Edit history</b>.</p>
    <details class="rv-tweak"><summary>Change something first (optional)</summary>
      ${keys.length ? `<div class="fgrid">${inputs}</div><div class="asw">Dates: ${DATE_HINT}.</div>` : ''}
      <label class="fld"><span>Note added to the entry (the source is added automatically)</span><textarea name="note" rows="4" maxlength="1500">${esc(pr.note || '')}</textarea></label>
    </details>
    <label class="fld"><span>Your comment (optional, shown on this record)</span><input name="comment" maxlength="500" placeholder="e.g. Matches what Mum remembers"></label>
    <div class="formerr"></div>
    <div class="actions"><button class="btn primary big" data-x="go">\u2714 Yes, ${rvVerb(l).replace('Verify', 'verify')}</button><button class="btn big" data-x="cancel">Cancel</button></div>`);
  box.onclick = async e => {
    const b = e.target.closest('[data-x]'); if (!b) return;
    if (b.dataset.x === 'cancel') return closeEditModal();
    if (b.dataset.x === 'list') { closeEditModal(); return; }
    if (b.dataset.x === 'see') return afterChange(b.dataset.pid);
    if (b.dataset.x === 'reload') return afterChange(null, 'records');
    if (b.dataset.x !== 'go') return;
    const tw = { comment: val(box, 'comment'), note: val(box, 'note') };
    if (keys.length) { tw.fields = {}; keys.forEach(k => { const v = norm(val(box, 'f_' + k)); if (v) tw.fields[k] = v; else if (l.lead_type !== 'add_person') tw.fields[k] = ''; }); }
    if (l.lead_type === 'add_person' && !(tw.fields && tw.fields.given)) return showErr(box, 'The given name cannot be empty.');
    b.disabled = true; b.textContent = 'Saving\u2026';
    try {
      const r = await ftRpc('verify_lead', { p_key: l.key, p_tweak: tw });
      box.innerHTML = `<h2>\u2714 Done \u2013 thank you!</h2><p>${l.lead_type === 'add_person' ? 'The new person is now in the tree.' : 'The tree has been updated.'} It is recorded as verified by <b>${esc(EDIT.me)}</b>. If it was a mistake, use <b>Undo</b> in the Edit history.</p>
        <div class="actions"><button class="btn primary big" data-x="see" data-pid="${esc(r.person_id)}">See them on the tree</button><button class="btn big" data-x="reload">Back to the records</button></div>`;
    } catch (err) { b.disabled = false; b.textContent = '\u2714 Yes, ' + rvVerb(l).replace('Verify', 'verify'); rvModalErr(box, err); }
  };
}
function rvReasonModal(title, intro, label, placeholder, okText, okClass, fn, okMsg) {
  const box = openEditModal(`<h2>${title}</h2><p>${intro}</p>
    <label class="fld"><span>${label}</span><textarea name="note" rows="3" maxlength="500" placeholder="${esc(placeholder)}"></textarea></label>
    <div class="formerr"></div>
    <div class="actions"><button class="btn big ${okClass}" data-x="go">${okText}</button><button class="btn big" data-x="cancel">Cancel</button></div>`);
  $('[name=note]', box).focus();
  box.onclick = e => { const b = e.target.closest('[data-x]'); if (!b) return; if (b.dataset.x === 'cancel') return closeEditModal(); rvDo(box, b, () => fn(val(box, 'note')), okMsg); };
}
function rvReject(l) {
  rvReasonModal(`Reject: ${esc(l.title)}?`, 'It moves to the <b>Rejected</b> list. Nothing on the tree changes, and you can restore it later if this was a mistake.',
    'Why? (optional)', 'e.g. Wrong family, these are different people', '\u2716 Yes, reject it', 'danger',
    n => ftRpc('set_lead_status', { p_key: l.key, p_status: 'rejected', p_note: n }), 'Rejected. You can find it under \u201cRejected\u201d.');
}
function rvNeeds(l) {
  rvReasonModal(`Needs more info: ${esc(l.title)}`, 'Use this when you want to check something before deciding. Nothing on the tree changes.',
    'What needs checking? (optional)', 'e.g. I\u2019ll check Mum\u2019s box of certificates', '\u23f3 Mark as needs more info', 'primary',
    n => ftRpc('set_lead_status', { p_key: l.key, p_status: 'needs_more_info', p_note: n }), 'Marked as needing more info.');
}
async function rvReopen(l, btn) {
  const t = btn.textContent; btn.disabled = true; btn.textContent = 'Saving\u2026';
  try { await ftRpc('set_lead_status', { p_key: l.key, p_status: 'unverified', p_note: null }); await rvLoad(); rvToast('Back in \u201cTo review\u201d.'); }
  catch (err) { btn.disabled = false; btn.textContent = t; const e = $('#rverr'); e.textContent = err.message; e.style.display = 'block'; e.scrollIntoView({ block: 'nearest' }); }
}
async function rvPursue(l, btn) {
  if (l.worth_pursuing) {
    const t = btn.textContent; btn.disabled = true; btn.textContent = 'Saving\u2026';
    try { await ftRpc('toggle_lead_pursuing', { p_key: l.key, p_on: false, p_note: null }); await rvLoad(); rvToast('Taken out of the research queue.'); }
    catch (err) { btn.disabled = false; btn.textContent = t; const e = $('#rverr'); e.textContent = err.message; e.style.display = 'block'; }
    return;
  }
  rvReasonModal(`Worth pursuing: ${esc(l.title)}`, 'This puts the record in the <b>research queue</b>. The family tree assistant will dig deeper and look for more records on this line, and add anything it finds here for you to review.',
    'What should we look for? (optional)', 'e.g. Find out who Eliza married', '\u2605 Yes, add to research queue', 'primary',
    n => ftRpc('toggle_lead_pursuing', { p_key: l.key, p_on: true, p_note: n }), 'Added to the research queue.');
}
async function rvWithdraw(id) {
  if (!confirm('Take back this suggestion?')) return;
  try { await ftRpc('withdraw_suggested_relative', { p_id: id }); await rvLoad(); rvToast('Suggestion taken back.'); }
  catch (err) { const e = $('#rverr'); e.textContent = err.message; e.style.display = 'block'; }
}
