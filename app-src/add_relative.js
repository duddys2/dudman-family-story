/* ================= Quick "add a relative" buttons: + Parent, + Spouse, + Sibling, + Child (hosted, signed-in version only) =================
   Lives in its own file. It hooks the person drawer by wrapping openProfile (profile.js is not edited) and saves through the
   add_relative RPC (sql/011_add_relative.sql): one atomic change that creates the person and creates/updates the linked family,
   logged in the edit history (so it shows in What's New and can be undone). */
const AR_REL = {
  parent:  { plus: '+ Parent',  title: 'Add a parent of',   roles: [['F', 'Mother'], ['M', 'Father'], ['U', 'Not sure']] },
  spouse:  { plus: '+ Spouse',  title: 'Add a spouse of',   roles: [['F', 'Wife'], ['M', 'Husband'], ['U', 'Partner']] },
  sibling: { plus: '+ Sibling', title: 'Add a sibling of',  roles: [['F', 'Sister'], ['M', 'Brother'], ['U', 'Not sure']] },
  child:   { plus: '+ Child',   title: 'Add a child of',    roles: [['F', 'Daughter'], ['M', 'Son'], ['U', 'Not sure']] }
};
(function arStyles() {
  const st = document.createElement('style');
  st.textContent = '.arbar{margin:10px 0 4px;padding:8px 10px;background:#f6ecd6;border:1px solid #e3cf9f;border-radius:12px}' +
    '.arbar small{display:block;color:var(--muted);font-weight:600;margin-bottom:6px}' +
    '.arbar .arbtns{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}' +
    '.arbar .btn{padding:9px 4px;text-align:center;min-height:42px;white-space:nowrap}' +
    '.arseg{display:flex;gap:6px;margin:4px 0 10px}.arseg label{flex:1;margin:0}' +
    '.arseg input{position:absolute;opacity:0;pointer-events:none}' +
    '.arseg span{display:block;text-align:center;padding:11px 6px;min-height:44px;box-sizing:border-box;border:2px solid #c9a46b;background:#fff;border-radius:10px;font-weight:700;font-size:15px;cursor:pointer;margin:0;color:var(--ink)}' +
    '.arseg input:checked+span{background:var(--accent);border-color:#8d3d20;color:#fff}' +
    '.arseg input:focus-visible+span{outline:3px solid #1f7a8c}' +
    '.arform .fld input[type=text],.arform .fld select,.arform .fld textarea{font-size:16px;padding:9px 10px;border:1px solid #c9a46b;border-radius:8px;background:#fff}' +
    '.arnote{background:#eef5f3;border-left:4px solid #2f6b66;padding:7px 10px;border-radius:0 8px 8px 0;font-size:14px;margin:6px 0 10px}' +
    '#artoast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);background:var(--ink);color:#fff;padding:12px 16px;border-radius:12px;font-size:15px;opacity:0;pointer-events:none;transition:all .25s;z-index:130;max-width:92vw;text-align:center}' +
    '#artoast.show{opacity:1;transform:translateX(-50%) translateY(0);pointer-events:auto}' +
    '#artoast button{margin-left:10px;border:0;background:#f2d9a8;color:var(--ink);border-radius:8px;padding:5px 10px;font-weight:700}' +
    '@media (max-width:420px){.arbar .arbtns{grid-template-columns:1fr 1fr}}';
  document.head.appendChild(st);
})();

function arToast(msg, pid) {
  let t = $('#artoast');
  if (!t) { t = document.createElement('div'); t.id = 'artoast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.innerHTML = esc(msg) + (pid && P.get(pid) ? ' <button type="button" data-arview="' + esc(pid) + '">View</button>' : '');
  requestAnimationFrame(() => t.classList.add('show'));
  clearTimeout(arToast.timer); arToast.timer = setTimeout(() => t.classList.remove('show'), 9000);
}
document.addEventListener('click', e => {
  const v = e.target.closest('[data-arview]'); if (v) { const t = $('#artoast'); if (t) t.classList.remove('show'); goPerson(v.dataset.arview); }
});

const arNames = ids => ids.map(x => P.get(x)).filter(Boolean).map(displayShort);
const arLow = s => String(s || '').trim().toLowerCase();
function arBirthSurname(p) {
  const pf = parentFam[p.id] ? FM.get(parentFam[p.id]) : null;
  const dad = pf && pf.partners.map(x => P.get(x)).find(x => x && x.gender === 'M' && x.surname);
  return (dad && dad.surname) || p.maidenName || p.surname || '';
}

/* ---------- the four buttons in the person drawer ---------- */
function arInject(pid) {
  if (!EDIT.on || EDIT.role === 'viewer' || !P.get(pid)) return;
  const pb = $('#pb'); if (!pb || $('.arbar', pb)) return;
  const h4 = $$('h4', pb).find(h => h.textContent.trim() === 'Family'); if (!h4) return;
  let last = h4;
  while (last.nextElementSibling && last.nextElementSibling.matches('.rel,.rec')) last = last.nextElementSibling;
  const bar = document.createElement('div'); bar.className = 'arbar';
  const name = firstName(P.get(pid));
  bar.innerHTML = '<small>Add a relative of ' + esc(name) + ':</small><div class="arbtns">' +
    Object.keys(AR_REL).map(k => '<button type="button" class="btn" data-ar="' + k + '" data-arpid="' + esc(pid) + '">' + AR_REL[k].plus + '</button>').join('') + '</div>';
  last.insertAdjacentElement('afterend', bar);
}
if (EDIT.on) {
  const arOrigOpenProfile = openProfile;
  openProfile = function () { const r = arOrigOpenProfile.apply(this, arguments); try { arInject(arguments[0]); } catch (e) { console.warn('add-relative buttons:', e); } return r; };
  // the older "+ Parent / + Child / + Partner" buttons in the Edit window now open the same friendlier form
  openAdd = function (pid, rel) { arOpen(pid, rel === 'partner' ? 'spouse' : rel); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-ar]'); if (b) arOpen(b.dataset.arpid, b.dataset.ar); });
  try { // confirmation toast after the page reloads with the saved change
    const raw = sessionStorage.getItem('ft_artoast');
    if (raw) { sessionStorage.removeItem('ft_artoast'); const t = JSON.parse(raw); setTimeout(() => arToast(t.msg, t.pid), 700); }
  } catch (_) {}
}

/* ---------- the form ---------- */
function arOpen(pid, rel) {
  const p = P.get(pid), cfg = AR_REL[rel]; if (!p || !cfg) return;
  const pf = parentFam[pid] ? FM.get(parentFam[pid]) : null;
  const fams = (famsOf[pid] || []).map(f => FM.get(f));
  const who = esc(fullName(p));
  const back = '<div class="actions"><button type="button" class="btn" data-x="close">Close</button></div>';
  if (rel === 'parent' && pf && pf.partners.length >= 2) {
    const box = openEditModal('<h2>' + who + ' already has two parents</h2><p>Both parents are in the tree: ' + esc(arNames(pf.partners).join(' and ')) + '. To change one of them, open that person and use Edit.</p>' + back);
    box.onclick = e => { if (e.target.closest('[data-x]')) closeEditModal(); };
    return;
  }
  // family choice + explanatory note
  let note = '', choice = '';
  if (rel === 'parent') {
    if (pf && pf.partners.length === 1) note = esc(arNames(pf.partners)[0]) + ' is already recorded as a parent. The new person will be added as the other parent in that family.';
    else if (pf) note = 'The new person will become the first recorded parent of this family (' + esc(arNames(pf.children).join(', ')) + ').';
    else note = esc(firstName(p)) + ' has no parents in the tree yet. A new family will be created with the new parent and ' + esc(firstName(p)) + ' as their child.';
  } else if (rel === 'sibling') {
    if (pf) note = 'Will be added as a brother or sister alongside ' + esc(arNames(pf.children.filter(x => x !== pid)).join(', ') || firstName(p)) + ', children of ' + (pf.partners.length ? esc(arNames(pf.partners).join(' and ')) : 'a family with no parents recorded yet') + '.';
    else note = esc(firstName(p)) + ' has no parents in the tree yet, so a new family is created to hold ' + esc(firstName(p)) + ' and the new sibling. Add their parents afterwards with <b>+ Parent</b> and they will be linked to both.';
  } else if (rel === 'spouse') {
    const empty = fams.filter(f => f.partners.length === 1);
    if (empty.length) {
      choice = '<label class="fld"><span>Which family?</span><select name="family">' +
        empty.map(f => '<option value="' + f.id + '">Fill the empty partner slot' + (f.children.length ? ' (family with ' + esc(arNames(f.children).join(', ')) + ')' : ' (no children recorded)') + '</option>').join('') +
        '<option value="new">Start a new marriage / family</option></select></label>';
    } else if (fams.length) note = esc(firstName(p)) + ' is already married to ' + esc(arNames(fams.flatMap(f => f.partners.filter(x => x !== pid))).join(' and ')) + '. This will add another marriage (a new family).';
    else note = 'A new family will be created for ' + esc(firstName(p)) + ' and the new spouse. Children can be added to it afterwards.';
  } else if (rel === 'child') {
    if (fams.length) {
      choice = '<label class="fld"><span>Child of ' + esc(firstName(p)) + ' and&hellip;</span><select name="family">' +
        fams.map(f => { const o = f.partners.filter(x => x !== pid); return '<option value="' + f.id + '">' + (o.length ? esc(arNames(o).join(' & ')) : 'no other parent recorded') + (f.children.length ? ' (children: ' + esc(arNames(f.children).join(', ')) + ')' : '') + '</option>'; }).join('') +
        '<option value="new">A new family (other parent not in the tree yet)</option></select></label>';
    } else note = 'A new family will be created with ' + esc(firstName(p)) + ' as the parent and the new person as their child.';
  }
  const defRole = rel === 'parent' ? (pf && pf.partners.length === 1 && P.get(pf.partners[0]).gender === 'F' ? 'M' : 'F')
    : rel === 'spouse' ? (p.gender === 'M' ? 'F' : p.gender === 'F' ? 'M' : 'U') : 'U';
  const seg = cfg.roles.map(([v, l]) => '<label><input type="radio" name="role" value="' + v + '"' + (v === defRole ? ' checked' : '') + '><span>' + l + '</span></label>').join('');
  const box = openEditModal('<h2>' + cfg.title + ' ' + who + '</h2>' +
    (note ? '<div class="arnote">' + note + '</div>' : '') +
    '<form id="af" class="arform" autocomplete="off">' + choice +
    '<div class="fld"><span>Who is this to ' + esc(firstName(p)) + '?</span><div class="arseg" role="radiogroup">' + seg + '</div></div><div class="warn" id="arwarn" style="display:none"></div>' +
    '<div class="fgrid">' + fieldRow('Given name *', 'given', '', 'required maxlength="60" autocapitalize="words"') +
    fieldRow('Surname', 'surname', '', 'maxlength="60" autocapitalize="words"') +
    '<span id="armaidwrap">' + fieldRow('Born as (maiden name), if different', 'maidenName', '', 'maxlength="60" autocapitalize="words"') + '</span><span></span>' +
    fieldRow('Born: year or date', 'birthDate', '', 'maxlength="30" placeholder="e.g. 1952 or 19.7.1974" inputmode="text"') +
    fieldRow('Born: place', 'birthPlace', '', 'maxlength="120"') + '</div>' +
    '<label class="chk"><input type="checkbox" name="living" checked> Still living</label>' +
    '<div class="fgrid" id="ardeath" style="display:none">' + fieldRow('Died: year or date', 'deathDate', '', 'maxlength="30" placeholder="leave empty if not known"') + fieldRow('Died: place', 'deathPlace', '', 'maxlength="120"') + '</div>' +
    '<div class="asw" style="margin:-2px 0 8px">Dates: ' + DATE_HINT + '. Only the given name is required.</div>' +
    '<label class="fld"><span>Notes (optional)</span><textarea name="notes" rows="3" maxlength="4000"></textarea></label>' +
    '<div class="formerr"></div>' +
    '<div class="actions"><button type="submit" class="btn primary big">Add to the tree</button><button type="button" class="btn big" data-x="close">Cancel</button></div></form>');
  const form = $('#af', box), dirty = {};
  const role = () => (form.querySelector('[name=role]:checked') || {}).value || 'U';
  const famVal = () => { const s = form.querySelector('[name=family]'); return s ? s.value : null; };
  function defSurname() {
    const r = role();
    if (rel === 'parent' || rel === 'sibling') return arBirthSurname(p);
    if (rel === 'spouse') return (p.gender === 'M' && r === 'F') || (p.gender === 'F' && r === 'M') ? (p.surname || '') : '';
    // child: the father's surname
    if (p.gender === 'M' || !p.gender) return p.surname || '';
    const fv = famVal(), f = fv && fv !== 'new' ? FM.get(fv) : null;
    const dad = f && f.partners.map(x => P.get(x)).find(x => x && x.gender === 'M');
    return (dad && dad.surname) || '';
  }
  function refresh() {
    const r = role();
    if (!dirty.surname) form.surname.value = defSurname();
    $('#armaidwrap', form).style.display = r === 'F' ? '' : 'none';
    const w = $('#arwarn', form); let msg = '';
    if (rel === 'parent' && pf && pf.partners.length === 1 && r !== 'U' && P.get(pf.partners[0]).gender === r)
      msg = esc(arNames(pf.partners)[0]) + ' is already recorded as the ' + (r === 'F' ? 'mother' : 'father') + '. Only two parents fit in a family, so please check this is the right choice.';
    w.style.display = msg ? 'block' : 'none'; w.innerHTML = msg;
  }
  form.surname.addEventListener('input', () => { dirty.surname = true; });
  form.addEventListener('change', e => {
    if (e.target.name === 'living') { $('#ardeath', form).style.display = form.living.checked ? 'none' : 'grid'; dirty.living = true; }
    if (e.target.name === 'role' || e.target.name === 'family') refresh();
  });
  form.birthDate.addEventListener('input', () => { // an old birth year probably means they have died
    if (dirty.living) return;
    const m = /(\d{4})\s*\??\s*$/.exec(form.birthDate.value);
    const old = m && (new Date().getFullYear() - +m[1]) > 105;
    if (old !== !form.living.checked) { form.living.checked = !old; $('#ardeath', form).style.display = old ? 'grid' : 'none'; }
  });
  refresh();
  box.onclick = e => { if (e.target.closest('[data-x=close]')) closeEditModal(); };
  form.given.focus();
  let dupOk = false;
  form.onsubmit = async e => {
    e.preventDefault();
    const given = norm(form.given.value);
    if (!given) return showErr(box, 'Please enter a given name.');
    const surname = norm(form.surname.value) || '';
    const dupe = D.people.find(x => arLow(x.given) === arLow(given) && arLow(x.surname) === arLow(surname));
    const btn = $('button[type=submit]', box);
    if (dupe && !dupOk) { dupOk = true; btn.textContent = 'Add anyway'; return showErr(box, 'There is already a ' + displayShort(dupe) + (lifeYears(dupe) ? ' (' + lifeYears(dupe) + ')' : '') + ' in the tree. If this is the same person, close this window and link to them instead; otherwise press "Add anyway".'); }
    const r = role(), per = { given };
    if (surname) per.surname = surname;
    if (r === 'F' && norm(form.maidenName.value)) per.maidenName = norm(form.maidenName.value);
    if (r !== 'U') per.gender = r;
    if (norm(form.birthDate.value)) per.birthDate = norm(form.birthDate.value);
    if (norm(form.birthPlace.value)) per.birthPlace = norm(form.birthPlace.value);
    let notes = form.notes.value.trim();
    if (!form.living.checked) {
      if (norm(form.deathDate.value)) per.deathDate = norm(form.deathDate.value);
      if (norm(form.deathPlace.value)) per.deathPlace = norm(form.deathPlace.value);
      if (!per.deathDate && !per.deathPlace) notes = (notes ? notes + '\n' : '') + 'Deceased (date not known).';
    }
    if (notes) per.notes = notes;
    const link = { type: rel, to: pid }, fv = famVal();
    if (fv === 'new') link.new_family = true; else if (fv) link.family = fv;
    btn.disabled = true; btn.textContent = 'Adding\u2026';
    try {
      const res = await ftRpc('add_relative', { p_person: per, p_link: link });
      // keep the in-memory data in step with the saved records, then reload so the tree is redrawn with the new card
      if (res.person && !P.get(res.person.id)) { D.people.push(res.person); P.set(res.person.id, res.person); }
      Object.keys(res.families || {}).forEach(k => { const f = res.families[k], i = D.families.findIndex(x => x.id === k); if (i >= 0) D.families[i] = f; else D.families.push(f); });
      try { sessionStorage.setItem('ft_artoast', JSON.stringify({ msg: '\u2713 ' + (res.summary || 'Added to the tree'), pid: res.id })); } catch (_) {}
      afterChange(pid);
    } catch (err) { btn.disabled = false; btn.textContent = dupOk ? 'Add anyway' : 'Add to the tree'; showErr(box, err.message); }
  };
}
