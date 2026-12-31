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
    Object.keys(AR_REL).map(k => '<button type="button" class="btn" data-ar="' + k + '" data-arpid="' + esc(pid) + '">' + AR_REL[k].plus + '</button>').join('') + '</div>' +
    '<div style="margin-top:6px"><button type="button" class="btn small" style="width:100%" data-connect-tree="' + esc(pid) + '">Link existing person…</button></div>';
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
    openReplaceParentsModal(pid);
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
    (rel === 'child' ? '<details class="arop" id="arop" style="margin:6px 0 10px;border:1px solid #e3cfa9;border-radius:8px;padding:8px 10px;background:#fffaf2"><summary style="cursor:pointer;font-weight:600">' + esc(p.gender === 'F' ? uxT('+ Add the child’s father too', '+ Přidat také otce dítěte') : uxT('+ Add the child’s mother too', '+ Přidat také matku dítěte')) + '</summary>' +
      '<p class="asw" style="margin:6px 0">' + esc(uxT('For a mother or father who is not in the tree yet. They do not need to be married to ' + firstName(p) + '.', 'Pro matku nebo otce, kteří ještě nejsou v rodokmenu. Nemusí být s ' + firstName(p) + ' sezdaní.')) + '</p>' +
      '<div class="fgrid">' + fieldRow(p.gender === 'F' ? 'Father: given name' : 'Mother: given name', 'opGiven', '', 'maxlength="60" autocapitalize="words"') +
      fieldRow('Surname', 'opSurname', '', 'maxlength="60" autocapitalize="words"') +
      (p.gender === 'F' ? '' : fieldRow('Born as (maiden name), if different', 'opMaiden', '', 'maxlength="60" autocapitalize="words"')) +
      fieldRow('Born: year or date', 'opBirth', '', 'maxlength="30" placeholder="e.g. 1985"') + '</div>' +
      '<label style="display:block;margin-top:6px"><input type="checkbox" name="opMarried"> ' + esc(uxT('They were married', 'Byli sezdaní')) + '</label></details>' : '') +
    '<div class="fld"><span>Who is this to ' + esc(firstName(p)) + '?</span><div class="arseg" role="radiogroup">' + seg + '</div></div><div class="warn" id="arwarn" style="display:none"></div>' +
    '<div class="fgrid">' + fieldRow('Given name *', 'given', '', 'required maxlength="60" autocapitalize="words"') +
    fieldRow('Surname', 'surname', '', 'maxlength="60" autocapitalize="words"') +
    '<span id="armaidwrap">' + fieldRow('Born as (maiden name), if different', 'maidenName', '', 'maxlength="60" autocapitalize="words"') + '</span><span></span>' +
    fieldRow('Born: year or date', 'birthDate', '', 'maxlength="30" placeholder="e.g. 1952 or 19.7.1974" inputmode="text"') +
    fieldRow('Born: place', 'birthPlace', '', 'maxlength="120"') + '</div>' +
    '<label class="chk"><input type="checkbox" name="living" checked> Still living</label>' +
    '<div class="fgrid" id="ardeath" style="display:none">' + fieldRow('Died: year or date', 'deathDate', '', 'maxlength="30" placeholder="leave empty if not known"') + fieldRow('Died: place', 'deathPlace', '', 'maxlength="120"') + '</div>' +
    '<div class="asw" style="margin:-2px 0 8px">Dates: ' + DATE_HINT + '. Only the given name is required.</div>' +
    '<label class="fld"><span>Notes (optional)</span><textarea name="notes" rows="8" maxlength="20000" style="resize:vertical;min-height:150px"></textarea></label>' +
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
      let summary = res.summary || 'Added to the tree';
      const opG = rel === 'child' && form.opGiven ? norm(form.opGiven.value) : '';
      const famFree = rel === 'child' && (fv === 'new' || !fv || (() => { const f = D.families.find(x => x.id === fv); return f && f.partners.length < 2; })());
      if (opG && famFree && res.id) {
        const op = { given: opG, gender: p.gender === 'F' ? 'M' : 'F' };
        if (norm(form.opSurname.value)) op.surname = norm(form.opSurname.value);
        if (form.opMaiden && norm(form.opMaiden.value)) op.maidenName = norm(form.opMaiden.value);
        if (norm(form.opBirth.value)) op.birthDate = norm(form.opBirth.value);
        if (!form.opMarried.checked) op.notes = (p.gender === 'F' ? 'Father' : 'Mother') + ' of ' + given + ' with ' + fullName(p) + '; not married to them.';
        try {
          const r2 = await ftRpc('add_relative', { p_person: op, p_link: { type: 'parent', to: res.id } });
          if (r2.person && !P.get(r2.person.id)) { D.people.push(r2.person); P.set(r2.person.id, r2.person); }
          Object.keys(r2.families || {}).forEach(k => { const f = r2.families[k], i = D.families.findIndex(x => x.id === k); if (i >= 0) D.families[i] = f; else D.families.push(f); });
          summary += ' \u2713 ' + (r2.summary || ('Added ' + opG + ' as the other parent'));
        } catch (e2) { summary += ' (but the other parent could not be added: ' + e2.message + ')'; }
      }
      try { sessionStorage.setItem('ft_artoast', JSON.stringify({ msg: '\u2713 ' + summary, pid: res.id })); } catch (_) {}
      afterChange(pid);
    } catch (err) { btn.disabled = false; btn.textContent = dupOk ? 'Add anyway' : 'Add to the tree'; showErr(box, err.message); }
  };
}


/* ================= Editing UX helpers: Marriage editor, Connect to tree, Remove/Replace parents ================= */
function uxT(en, cz) { return (typeof window.ftGetLang === 'function' && window.ftGetLang() === 'cz') ? cz : en; }

function openEditMarriage(fid, pid) {
  if (!EDIT.on || EDIT.role === 'viewer') return;
  const f = FM.get(fid); if (!f) return;
  const names = arNames(f.partners).join(' & ') || fid;
  const curDate = (f.marriage && f.marriage.date) || '';
  const curPlace = (f.marriage && f.marriage.place) || '';
  const box = openEditModal(
    '<div class="pr-manual"><h2>' + esc(uxT('Edit marriage', 'Upravit sňatek')) + ': ' + esc(names) + '</h2>' +
    '<p class="asw">' + esc(uxT('Save or update the marriage date and place for this couple. Leave blank to clear.', 'Zadejte nebo upravte datum a místo sňatku tohoto páru. Ponechte prázdné pro vymazání.')) + '</p>' +
    '<form id="mef" class="arform" autocomplete="off"><div class="fgrid">' +
      '<label class="fld"><span>' + esc(uxT('Marriage date', 'Datum sňatku')) + '</span><input type="text" name="mdate" value="' + esc(curDate) + '" maxlength="30" placeholder="' + esc(uxT('e.g. 5.9.2009', 'např. 5.9.2009')) + '"></label>' +
      '<label class="fld"><span>' + esc(uxT('Marriage place', 'Místo sňatku')) + '</span><input type="text" name="mplace" value="' + esc(curPlace) + '" maxlength="120" placeholder="' + esc(uxT('e.g. Kladno', 'např. Kladno')) + '"></label>' +
    '</div>' +
    '<div class="asw" style="margin:-2px 0 10px">' + esc(uxT('Dates: ' + DATE_HINT + '.', 'Data: den.měsíc.rok (5.9.2009), měsíc.rok nebo jen rok; při nejistotě přidejte ?.')) + '</div>' +
    '<div class="formerr"></div>' +
    '<div class="actions"><button type="submit" class="btn primary">' + esc(uxT('Save marriage', 'Uložit sňatek')) + '</button>' +
      '<button type="button" class="btn" data-x="cancel">' + esc(uxT('Cancel', 'Zrušit')) + '</button></div></form></div>'
  );
  $('[name=mdate]', box).focus();
  box.onclick = e => { if (e.target.closest('[data-x=cancel]')) closeEditModal(); };
  $('#mef', box).onsubmit = async e => {
    e.preventDefault();
    const btn = $('button[type=submit]', box);
    const dt = norm(val(box, 'mdate')) || '';
    const pl = norm(val(box, 'mplace')) || '';
    btn.disabled = true; btn.textContent = uxT('Saving…', 'Ukládám…');
    try {
      const res = await ftRpc('edit_family_marriage', { p_family_id: fid, p_date: dt, p_place: pl });
      if (res && res.family) {
        const idx = D.families.findIndex(x => x.id === fid);
        if (idx >= 0) D.families[idx] = res.family;
        FM.set(fid, res.family);
      }
      try { sessionStorage.setItem('ft_artoast', JSON.stringify({ msg: '✓ ' + uxT('Marriage details saved', 'Údaje o sňatku uloženy'), pid })); } catch (_) {}
      afterChange(pid);
    } catch (err) {
      btn.disabled = false; btn.textContent = uxT('Save marriage', 'Uložit sňatek');
      showErr(box, err.message);
    }
  };
}

function openAddParentChoice(pid) {
  if (!EDIT.on || EDIT.role === 'viewer') return;
  const p = P.get(pid); if (!p) return;
  const box = openEditModal(
    '<div class="pr-manual"><h2>' + esc(uxT('Add a parent of', 'Přidat rodiče osoby')) + ' ' + esc(fullName(p)) + '</h2>' +
    '<p class="asw">' + esc(uxT('Is this parent already in the tree (for example in Unlinked relatives), or do you want to create a new person?', 'Je tento rodič už v rodokmenu (např. mezi nepropojenými příbuznými), nebo chcete vytvořit novou osobu?')) + '</p>' +
    '<div class="actions" style="flex-direction:column;align-items:stretch;gap:8px">' +
      '<button type="button" class="btn primary" data-x="new">' + esc(uxT('+ Create a new parent', '+ Vytvořit nového rodiče')) + '</button>' +
      '<button type="button" class="btn" data-x="existing">' + esc(uxT('Link an existing person from the tree…', 'Vybrat existující osobu z rodokmenu…')) + '</button>' +
      '<button type="button" class="btn" data-x="cancel">' + esc(uxT('Cancel', 'Zrušit')) + '</button>' +
    '</div></div>'
  );
  box.onclick = e => {
    const b = e.target.closest('[data-x]'); if (!b) return;
    if (b.dataset.x === 'new') arOpen(pid, 'parent');
    else if (b.dataset.x === 'existing') openConnectTree(pid, { presetRel: 'child' });
    else closeEditModal();
  };
}

function openUnlinkParents(pid) {
  if (!EDIT.on || EDIT.role === 'viewer') return;
  const p = P.get(pid); if (!p) return;
  const pf = parentFam[pid] ? FM.get(parentFam[pid]) : null;
  if (!pf) return closeEditModal();
  const parNames = arNames(pf.partners).join(' & ') || uxT('unnamed parent family', 'nepojmenovaná rodičovská rodina');
  const box = openEditModal(
    '<div class="pr-manual"><h2>' + esc(uxT('Remove or change parents of', 'Odebrat nebo změnit rodiče osoby')) + ' ' + esc(fullName(p)) + '</h2>' +
    '<div class="warn">' + esc(uxT('Currently linked parents: ', 'Aktuálně přiřazení rodiče: ')) + '<b>' + esc(parNames) + '</b></div>' +
    '<p>' + esc(uxT('Removing the parent link detaches ' + firstName(p) + ' from these parents without deleting the parents themselves. You can undo this anytime in Edit history.', 'Odebráním vazby se ' + firstName(p) + ' odpojí od těchto rodičů, aniž by se rodiče smazali. Kdykoli to lze vrátit zpět v Historii úprav.')) + '</p>' +
    '<div class="formerr"></div>' +
    '<div class="actions" style="flex-direction:column;align-items:stretch;gap:8px">' +
      '<button type="button" class="btn danger" data-x="unlink">' + esc(uxT('Remove current parent link', 'Odebrat stávající vazbu na rodiče')) + '</button>' +
      '<button type="button" class="btn primary" data-x="replace-existing">' + esc(uxT('Replace with an existing person in the tree…', 'Nahradit existující osobou v rodokmenu…')) + '</button>' +
      '<button type="button" class="btn" data-x="cancel">' + esc(uxT('Cancel', 'Zrušit')) + '</button>' +
    '</div></div>'
  );
  box.onclick = async e => {
    const b = e.target.closest('[data-x]'); if (!b) return;
    if (b.dataset.x === 'cancel') return closeEditModal();
    if (b.dataset.x === 'replace-existing') return openConnectTree(pid, { presetRel: 'child', replaceParents: true });
    if (b.dataset.x === 'unlink') {
      b.disabled = true; b.textContent = uxT('Removing…', 'Odebírám…');
      try {
        await ftRpc('unlink_parents', { p_person_id: pid });
        try { sessionStorage.setItem('ft_artoast', JSON.stringify({ msg: '✓ ' + uxT('Parent link removed', 'Vazba na rodiče odebrána'), pid })); } catch (_) {}
        afterChange(pid);
      } catch (err) {
        b.disabled = false; b.textContent = uxT('Remove current parent link', 'Odebrat stávající vazbu na rodiče');
        showErr(box, err.message);
      }
    }
  };
}

function openReplaceParentsModal(pid) {
  if (!EDIT.on || EDIT.role === 'viewer') return;
  const p = P.get(pid); if (!p) return;
  const pf = parentFam[pid] ? FM.get(parentFam[pid]) : null;
  const parNames = pf ? arNames(pf.partners).join(' & ') : '';
  const box = openEditModal(
    '<div class="pr-manual"><h2>' + esc(fullName(p)) + ' ' + esc(uxT('already has parents linked', 'už má přiřazené rodiče')) + '</h2>' +
    '<div class="warn">' + esc(uxT('Current parents: ', 'Současní rodiče: ')) + '<b>' + esc(parNames) + '</b></div>' +
    '<p>' + esc(uxT('If these parents are wrong, you can replace or remove them below (the parent records themselves are kept in the tree).', 'Pokud tito rodiče nejsou správní, můžete je níže nahradit nebo odebrat (samotné záznamy rodičů v rodokmenu zůstanou).')) + '</p>' +
    '<div class="formerr"></div>' +
    '<div class="actions" style="flex-direction:column;align-items:stretch;gap:8px">' +
      '<button type="button" class="btn primary" data-x="unlink-and-add">' + esc(uxT('Replace existing parents (remove & add new parent)', 'Nahradit stávající rodiče (odebrat a přidat nového)')) + '</button>' +
      '<button type="button" class="btn" data-x="replace-existing">' + esc(uxT('Replace with an existing person in the tree…', 'Nahradit existující osobou v rodokmenu…')) + '</button>' +
      '<button type="button" class="btn danger" data-x="unlink-only">' + esc(uxT('Remove current parents only', 'Pouze odebrat stávající rodiče')) + '</button>' +
      '<button type="button" class="btn" data-x="cancel">' + esc(uxT('Cancel', 'Zrušit')) + '</button>' +
    '</div></div>'
  );
  box.onclick = async e => {
    const b = e.target.closest('[data-x]'); if (!b) return;
    if (b.dataset.x === 'cancel') return closeEditModal();
    if (b.dataset.x === 'replace-existing') return openConnectTree(pid, { presetRel: 'child', replaceParents: true });
    if (b.dataset.x === 'unlink-only' || b.dataset.x === 'unlink-and-add') {
      const addAfter = b.dataset.x === 'unlink-and-add';
      b.disabled = true; b.textContent = uxT('Removing…', 'Odebírám…');
      try {
        const res = await ftRpc('unlink_parents', { p_person_id: pid });
        if (addAfter) {
          if (res && res.family) {
            const idx = D.families.findIndex(x => x.id === res.family.id);
            if (idx >= 0) D.families[idx] = res.family;
            FM.set(res.family.id, res.family);
          }
          delete parentFam[pid];
          arOpen(pid, 'parent');
        } else {
          try { sessionStorage.setItem('ft_artoast', JSON.stringify({ msg: '✓ ' + uxT('Parent link removed', 'Vazba na rodiče odebrána'), pid })); } catch (_) {}
          afterChange(pid);
        }
      } catch (err) {
        b.disabled = false; showErr(box, err.message);
      }
    }
  };
}

function openConnectTree(pid, opts) {
  if (!EDIT.on || EDIT.role === 'viewer') return;
  opts = opts || {};
  const p = P.get(pid); if (!p) return;
  let rel = opts.presetRel || 'parent';
  let picked = null;
  let replaceParents = !!opts.replaceParents;
  const who = esc(fullName(p));
  const box = openEditModal(
    '<div class="pr-manual"><h2>' + esc(uxT('Connect to tree', 'Zařadit do stromu')) + ': ' + who + '</h2>' +
    '<p class="asw">' + esc(uxT('Pick an existing person on the tree and choose how ' + firstName(p) + ' is related to them.', 'Vyberte existující osobu v rodokmenu a zvolte, jaký je vztah osoby ' + firstName(p) + ' k ní.')) + '</p>' +
    '<form id="ctf" class="arform" autocomplete="off">' +
      '<label class="fld"><span>' + esc(firstName(p)) + ' ' + esc(uxT('is…', 'je…')) + '</span></label>' +
      '<div class="arseg">' +
        '<label><input type="radio" name="ctrel" value="parent"' + (rel === 'parent' ? ' checked' : '') + '><span>' + esc(uxT('Parent of…', 'Rodič osoby…')) + '</span></label>' +
        '<label><input type="radio" name="ctrel" value="child"' + (rel === 'child' ? ' checked' : '') + '><span>' + esc(uxT('Child of…', 'Dítě osoby…')) + '</span></label>' +
        '<label><input type="radio" name="ctrel" value="spouse"' + (rel === 'spouse' ? ' checked' : '') + '><span>' + esc(uxT('Spouse of…', 'Manžel/ka…')) + '</span></label>' +
      '</div>' +
      '<label class="fld"><span>' + esc(uxT('Search for person in the tree', 'Vyhledat osobu v rodokmenu')) + '</span>' +
        '<input type="text" name="ctq" placeholder="' + esc(uxT('Type a name…', 'Napište jméno…')) + '"></label>' +
      '<div id="ctpicked"></div>' +
      '<div class="ct-list" id="ctlist"></div>' +
      '<div id="ctreplace"></div>' +
      '<div class="formerr"></div>' +
      '<div class="actions"><button type="submit" class="btn primary" disabled>' + esc(uxT('Connect', 'Propojit')) + '</button>' +
        '<button type="button" class="btn" data-x="cancel">' + esc(uxT('Cancel', 'Zrušit')) + '</button></div>' +
    '</form></div>'
  );
  const qEl = $('[name=ctq]', box), listEl = $('#ctlist', box), pickEl = $('#ctpicked', box), repEl = $('#ctreplace', box), subBtn = $('button[type=submit]', box);
  const peopleIdx = D.people.filter(x => x.id !== pid).map(x => ({
    p: x,
    hay: (fullName(x) + ' ' + (x.maidenName || '') + ' ' + (x.alternateNames || []).join(' ') + ' ' + lifeYears(x)).toLowerCase()
  }));

  function updateReplaceBox() {
    let needReplace = false, msg = '';
    if (rel === 'child' && parentFam[pid]) {
      const pf = FM.get(parentFam[pid]);
      if (pf && pf.partners.length) {
        needReplace = true;
        msg = uxT(firstName(p) + ' currently has parents (' + arNames(pf.partners).join(' & ') + ').', firstName(p) + ' má nyní přiřazené rodiče (' + arNames(pf.partners).join(' & ') + ').');
      }
    } else if (rel === 'parent' && picked && parentFam[picked]) {
      const pf = FM.get(parentFam[picked]);
      if (pf && pf.partners.length >= 2) {
        needReplace = true;
        msg = uxT(displayShort(P.get(picked)) + ' already has two parents (' + arNames(pf.partners).join(' & ') + ').', displayShort(P.get(picked)) + ' už má dva rodiče (' + arNames(pf.partners).join(' & ') + ').');
      }
    }
    if (needReplace) {
      repEl.innerHTML = '<div class="warn">' + esc(msg) + '<label class="chk" style="margin-top:6px"><input type="checkbox" name="ctrep"' + (replaceParents ? ' checked' : '') + '> ' +
        esc(uxT('Replace existing parents with this new link', 'Nahradit stávající rodiče tímto novým propojením')) + '</label></div>';
    } else {
      repEl.innerHTML = '';
    }
  }

  function renderList() {
    const ws = qEl.value.toLowerCase().trim().split(/s+/).filter(Boolean);
    const hits = (ws.length ? peopleIdx.filter(i => ws.every(w => i.hay.includes(w))) : peopleIdx).slice(0, 40);
    listEl.innerHTML = hits.length
      ? hits.map(i => '<button type="button" class="ct-opt' + (picked === i.p.id ? ' on' : '') + '" data-ctpid="' + esc(i.p.id) + '"><span>' + esc(fullName(i.p)) + '</span><small>' + esc(lifeYears(i.p)) + '</small></button>').join('')
      : '<div style="padding:10px;color:var(--muted)">' + esc(uxT('No matching people found.', 'Žádná odpovídající osoba nenalezena.')) + '</div>';
  }

  function updatePicked() {
    if (picked && P.get(picked)) {
      pickEl.innerHTML = '<div class="ct-picked">✓ ' + esc(fullName(P.get(picked))) + ' <small>(' + esc(lifeYears(P.get(picked)) || picked) + ')</small></div>';
      subBtn.disabled = false;
    } else {
      pickEl.innerHTML = '';
      subBtn.disabled = true;
    }
    updateReplaceBox();
  }

  qEl.addEventListener('input', renderList);
  box.addEventListener('change', e => {
    if (e.target.name === 'ctrel') { rel = e.target.value; updateReplaceBox(); }
    if (e.target.name === 'ctrep') { replaceParents = e.target.checked; }
  });
  listEl.addEventListener('click', e => {
    const b = e.target.closest('[data-ctpid]'); if (!b) return;
    picked = b.dataset.ctpid;
    renderList();
    updatePicked();
  });
  box.onclick = e => { if (e.target.closest('[data-x=cancel]')) closeEditModal(); };
  $('#ctf', box).onsubmit = async e => {
    e.preventDefault();
    if (!picked) return showErr(box, uxT('Please select a person from the list.', 'Vyberte prosím osobu ze seznamu.'));
    const repChk = box.querySelector('[name=ctrep]');
    const doReplace = repChk ? repChk.checked : replaceParents;
    subBtn.disabled = true; subBtn.textContent = uxT('Connecting…', 'Propojuji…');
    try {
      await ftRpc('link_existing_relative', {
        p_person_id: pid,
        p_target_id: picked,
        p_rel: rel,
        p_family_id: null,
        p_replace_parents: doReplace
      });
      try { sessionStorage.setItem('ft_artoast', JSON.stringify({ msg: '✓ ' + uxT('Connected to the tree', 'Propojeno v rodokmenu'), pid })); } catch (_) {}
      afterChange(pid);
    } catch (err) {
      subBtn.disabled = false; subBtn.textContent = uxT('Connect', 'Propojit');
      showErr(box, err.message);
    }
  };
  renderList();
  updatePicked();
  qEl.focus();
}

if (EDIT.on && EDIT.role !== 'viewer') {
  document.addEventListener('click', e => {
    const em = e.target.closest('[data-edit-marriage]'); if (em) { openEditMarriage(em.dataset.editMarriage, em.dataset.mpid); return; }
    const ct = e.target.closest('[data-connect-tree]'); if (ct) { openConnectTree(ct.dataset.connectTree); return; }
    const ap = e.target.closest('[data-add-parent-choice]'); if (ap) { openAddParentChoice(ap.dataset.addParentChoice); return; }
    const up = e.target.closest('[data-unlink-parents]'); if (up) { openUnlinkParents(up.dataset.unlinkParents); return; }
  });
}
