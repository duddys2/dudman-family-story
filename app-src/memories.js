/* ================= Memories & stories on each person's profile (hosted, signed-in family only) =================
   Stored in family_tree.person_memories through list/add/update/delete_person_memory.
   Czech <-> English translation runs server-side in the translate-memory Edge Function (no API key in the browser). */
const MEM = { seq0: 0, pid: null, list: [], seq: 0, editing: null, confirmDel: null, showOrig: new Set(), busy: false, draft: '' };
const memCz = () => typeof ftIsCz === 'function' && ftIsCz();
const memT = (en, cs) => memCz() ? cs : en;
const memCanWrite = () => typeof EDIT !== 'undefined' && EDIT.on && EDIT.role !== 'viewer';
const memIsAdmin = () => typeof EDIT !== 'undefined' && EDIT.on && EDIT.role === 'admin';
const MEM_PROMPT_EN = 'Remember them, or heard a story about them? Describe what they were like, a funny moment, or a favourite habit.';
const MEM_PROMPT_CS = 'Pamatujete si je, nebo jste o nich slyšeli nějaký příběh? Napište, jací byli, nějakou vtipnou historku nebo vzpomínku.';
const memPrompt = () => memCz() ? MEM_PROMPT_CS : MEM_PROMPT_EN;

function memDate(iso) {
  const d = new Date(iso);
  if (!iso || isNaN(d)) return '';
  return d.toLocaleDateString(memCz() ? 'cs-CZ' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Prague' });
}

async function memTranslate(text) {
  if (!window.FT) throw new Error('offline');
  const token = localStorage.getItem(FT.tokenKey);
  const ctl = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = ctl ? setTimeout(() => ctl.abort(), 45000) : null;
  try {
    const r = await fetch(FT.url + '/functions/v1/translate-memory', {
      method: 'POST', signal: ctl ? ctl.signal : undefined,
      headers: { apikey: FT.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_token: token, text })
    });
    let body = null; try { body = await r.json(); } catch (_) {}
    if (!r.ok || !body || !body.body_en || !body.body_cs) throw new Error((body && body.error) || ('HTTP ' + r.status));
    return body;
  } finally { if (timer) clearTimeout(timer); }
}

function memGuessLang(t) {
  if (/[ěščřžýáíéůúťďň]/i.test(t)) return 'cs';
  return memCz() ? 'cs' : 'en';
}

function memEnsureHost() {
  const pb = document.getElementById('pb');
  const prof = document.getElementById('profile');
  if (!pb || !prof || typeof EDIT === 'undefined' || !EDIT.on) return null;
  if (!prof.classList.contains('open') || pb.querySelector('.sf-hidden-profile')) return null;
  const pid = prof.dataset.pid;
  if (!pid || !P.get(pid)) return null;
  let host = document.getElementById('memsec');
  if (host && host.dataset.pid !== pid) { host.remove(); host = null; }
  if (host && !host.dataset.memInit) {
    // Placeholder rendered by openProfile: start a fresh load for this person.
    host.dataset.memInit = '1';
    host.classList.add('pr-manual');
    MEM.pid = pid; MEM.list = []; MEM.editing = null; MEM.confirmDel = null; MEM.draft = ''; MEM.loaded = false;
    memRender(host, true);
    memLoad(pid, host);
  }
  if (!host) {
    host = document.createElement('section');
    host.id = 'memsec'; host.className = 'memsec pr-manual'; host.dataset.pid = pid;
    const photos = document.getElementById('phsec');
    if (photos && photos.parentNode === pb) photos.insertAdjacentElement('afterend', host);
    else pb.appendChild(host);
    MEM.pid = pid; MEM.list = []; MEM.editing = null; MEM.confirmDel = null; MEM.draft = ''; MEM.loaded = false;
    memRender(host, true);
    memLoad(pid, host);
  }
  // Keep the memories card above the thumbs-up/down accuracy feedback widget.
  const fb = Array.from(pb.children).find(c => c.classList.contains('fb-widget') && c.dataset.fbType === 'profile');
  if (fb && (fb.compareDocumentPosition(host) & Node.DOCUMENT_POSITION_FOLLOWING)) pb.insertBefore(host, fb);
  return host;
}

function memLoad(pid, host) {
  const seq = ++MEM.seq;
  ftRpc('list_person_memories', { p_person_id: pid }).then(list => {
    if (seq !== MEM.seq || MEM.pid !== pid || !host.isConnected) return;
    MEM.list = Array.isArray(list) ? list : [];
    MEM.loaded = true;
    memRender(host);
  }).catch(e => {
    if (seq !== MEM.seq || !host.isConnected) return;
    MEM.loaded = 'error';
    MEM.error = e.message;
    memRender(host);
  });
}

function memItemHtml(m) {
  const cz = memCz();
  const origLang = m.lang_original === 'cs' ? 'cs' : 'en';
  const viewLang = cz ? 'cs' : 'en';
  const translatedText = viewLang === 'cs' ? (m.body_cs || m.body_original) : (m.body_en || m.body_original);
  const isTranslated = origLang !== viewLang && translatedText !== m.body_original && !!m.translated;
  const showOrig = MEM.showOrig.has(m.id);
  const text = isTranslated && showOrig ? m.body_original : translatedText;
  const missing = !m.translated; // the other language is not available yet
  const canEdit = memCanWrite() && !!m.can_edit;
  const canDelete = memCanWrite() && !!m.can_delete;
  const edited = m.updated_at && m.created_at && (new Date(m.updated_at) - new Date(m.created_at) > 60000);
  let h = '<article class="memitem" data-memid="' + m.id + '">';
  h += '<div class="memmeta"><span class="memauthor">' + esc(m.author_name || '') + '</span><span class="memdot">·</span><time>' + esc(memDate(m.created_at)) + '</time>' +
    (edited ? '<span class="memdot">·</span><span class="memedited">' + esc(memT('edited', 'upraveno')) + '</span>' : '') + '</div>';
  if (MEM.editing === m.id) {
    h += '<div class="memedit"><textarea class="memta" maxlength="6000" rows="5">' + esc(m.body_original) + '</textarea>' +
      '<div class="memhint">' + esc(memT('You are editing your original wording; the other language is translated again when you save.', 'Upravujete původní znění; druhý jazyk se při uložení znovu přeloží.')) + '</div>' +
      '<div class="actions"><button type="button" class="btn primary small" data-memsave="' + m.id + '">' + esc(memT('Save changes', 'Uložit změny')) + '</button>' +
      '<button type="button" class="btn small" data-memcancel="' + m.id + '">' + esc(memT('Cancel', 'Zrušit')) + '</button></div><div class="memmsg" role="status"></div></div>';
  } else {
    h += '<div class="memtext" lang="' + (isTranslated && showOrig ? origLang : (isTranslated ? viewLang : origLang)) + '">' + esc(text).replace(/\n/g, '<br>') + '</div>';
    if (isTranslated) {
      const from = origLang === 'cs' ? memT('Translated from Czech', 'Přeloženo z češtiny') : memT('Translated from English', 'Přeloženo z angličtiny');
      h += '<div class="memtrans">' + esc(from) + ' · <button type="button" class="memlink" data-memorig="' + m.id + '">' +
        esc(showOrig ? memT('Show translation', 'Zobrazit překlad') : memT('Show original', 'Zobrazit originál')) + '</button></div>';
    } else if (missing && canEdit) {
      h += '<div class="memtrans">' + esc(memT('Not translated yet', 'Zatím nepřeloženo')) + ' · <button type="button" class="memlink" data-memretry="' + m.id + '">' +
        esc(memT('Retry translation', 'Zkusit překlad znovu')) + '</button></div>';
    } else if (missing) {
      h += '<div class="memtrans">' + esc(origLang === 'cs' ? memT('Written in Czech', 'Napsáno česky') : memT('Written in English', 'Napsáno anglicky')) + '</div>';
    }
    if (canEdit || canDelete) {
      h += '<div class="memctl">';
      if (canEdit) h += '<button type="button" class="memlink" data-memedit="' + m.id + '">' + esc(memT('Edit', 'Upravit')) + '</button>';
      if (canDelete) h += '<button type="button" class="memlink memdel" data-memdel="' + m.id + '">' + esc(memT('Delete', 'Smazat')) + '</button>';
      h += '</div>';
    }
    if (MEM.confirmDel === m.id) {
      h += '<div class="memconfirm" role="alertdialog">' + esc(memT('Delete this memory? This cannot be undone.', 'Smazat tuto vzpomínku? Tuto akci nelze vrátit.')) +
        ' <button type="button" class="btn small memdelbtn" data-memdelok="' + m.id + '">' + esc(memT('Yes, delete', 'Ano, smazat')) + '</button>' +
        ' <button type="button" class="btn small" data-memdelno="' + m.id + '">' + esc(memT('Keep it', 'Ponechat')) + '</button></div>';
    }
  }
  h += '</article>';
  return h;
}

function memRender(host, loading) {
  if (!host) return;
  const active = document.activeElement;
  const keepFocus = active && host.contains(active) && active.classList.contains('memta') ? { id: active.id, start: active.selectionStart, end: active.selectionEnd, val: active.value } : null;
  let h = '<div class="memhead"><h4 class="memtitle"><span aria-hidden="true">💬</span> ' + esc(memT('Memories & stories', 'Vzpomínky a příběhy')) + '</h4>' +
    '<div class="memsub">' + esc(memT('Shared only with signed-in family · written in Czech or English, shown in both', 'Sdíleno jen s přihlášenou rodinou · napsáno česky nebo anglicky, zobrazeno v obou jazycích')) + '</div></div>';
  if (loading || MEM.loaded === false) {
    h += '<div class="asw memloading">' + esc(memT('Loading memories…', 'Načítám vzpomínky…')) + '</div>';
  } else if (MEM.loaded === 'error') {
    h += '<div class="asw">' + esc(memT('Could not load memories: ', 'Vzpomínky se nepodařilo načíst: ') + (MEM.error || '')) + '</div>';
  } else {
    if (MEM.list.length) h += '<div class="memlist">' + MEM.list.map(memItemHtml).join('') + '</div>';
    else h += '<div class="memempty">' + esc(memPrompt()) + '</div>';
    if (memCanWrite()) {
      h += '<div class="memcomposer">' +
        (MEM.list.length ? '<div class="memprompt">' + esc(memPrompt()) + '</div>' : '') +
        '<textarea class="memta" id="memnew" maxlength="6000" rows="3" placeholder="' + esc(memT('Write a memory or story…', 'Napište vzpomínku nebo příběh…')) + '">' + esc(MEM.draft || '') + '</textarea>' +
        '<div class="actions"><button type="button" class="btn primary small" id="memadd">' + esc(memT('Share memory', 'Sdílet vzpomínku')) + '</button></div>' +
        '<div class="memmsg" id="memmsg" role="status"></div></div>';
    } else if (EDIT.role === 'viewer') {
      h += '<div class="memviewer asw">' + esc(memT('You are viewing only, so you can read memories but not add them.', 'Máte přístup pouze pro prohlížení, takže vzpomínky můžete číst, ale ne přidávat.')) + '</div>';
    }
  }
  host.innerHTML = h;
  if (keepFocus) {
    const el = document.getElementById(keepFocus.id);
    if (el) { el.value = keepFocus.val; el.focus(); try { el.setSelectionRange(keepFocus.start, keepFocus.end); } catch (_) {} }
  }
}

function memMsg(host, text, scope) {
  const el = scope ? scope.querySelector('.memmsg') : document.getElementById('memmsg');
  if (el) el.textContent = text || '';
}

async function memTranslateOrFallback(text) {
  try {
    const t = await memTranslate(text);
    return { lang: t.lang_original === 'cs' ? 'cs' : 'en', en: t.body_en, cs: t.body_cs, ok: true };
  } catch (_) {
    const lang = memGuessLang(text);
    return { lang, en: lang === 'en' ? text : '', cs: lang === 'cs' ? text : '', ok: false };
  }
}

async function memAdd(host) {
  if (!memCanWrite() || MEM.busy) return;
  const ta = document.getElementById('memnew');
  const text = ta ? ta.value.trim() : '';
  if (!text) { memMsg(host, memT('Please write a memory first.', 'Nejprve prosím napište vzpomínku.')); return; }
  const pid = MEM.pid;
  MEM.busy = true;
  const btn = document.getElementById('memadd'); if (btn) btn.disabled = true;
  memMsg(host, memT('Translating and saving…', 'Překládám a ukládám…'));
  const t = await memTranslateOrFallback(text);
  try {
    await ftRpc('add_person_memory', { p_person_id: pid, p_body: text, p_lang: t.lang, p_body_en: t.en, p_body_cs: t.cs });
    MEM.draft = '';
    MEM.busy = false;
    if (MEM.pid === pid) {
      const list = await ftRpc('list_person_memories', { p_person_id: pid });
      MEM.list = Array.isArray(list) ? list : [];
      memRender(host);
      memMsg(host, t.ok ? memT('Thank you! Your memory is saved.', 'Děkujeme! Vaše vzpomínka je uložena.')
        : memT('Saved. The translation did not work just now; use “Retry translation”.', 'Uloženo. Překlad se teď nezdařil; použijte „Zkusit překlad znovu“.'));
    }
  } catch (e) {
    MEM.busy = false;
    MEM.draft = text;
    if (btn) btn.disabled = false;
    memMsg(host, memT('Could not save: ', 'Nepodařilo se uložit: ') + e.message);
  }
}

async function memSaveEdit(host, id) {
  if (!memCanWrite() || MEM.busy) return;
  const item = host.querySelector('.memitem[data-memid="' + id + '"]');
  const ta = item && item.querySelector('.memta');
  const text = ta ? ta.value.trim() : '';
  if (!text) { memMsg(host, memT('Please write a memory first.', 'Nejprve prosím napište vzpomínku.'), item); return; }
  MEM.busy = true;
  memMsg(host, memT('Translating and saving…', 'Překládám a ukládám…'), item);
  const t = await memTranslateOrFallback(text);
  try {
    await ftRpc('update_person_memory', { p_id: id, p_body: text, p_lang: t.lang, p_body_en: t.en, p_body_cs: t.cs });
    MEM.busy = false; MEM.editing = null;
    const list = await ftRpc('list_person_memories', { p_person_id: MEM.pid });
    MEM.list = Array.isArray(list) ? list : [];
    memRender(host);
  } catch (e) {
    MEM.busy = false;
    memMsg(host, memT('Could not save: ', 'Nepodařilo se uložit: ') + e.message, item);
  }
}

async function memRetry(host, id) {
  const m = MEM.list.find(x => x.id === id);
  if (!m || !memCanWrite() || MEM.busy) return;
  MEM.busy = true;
  const link = host.querySelector('[data-memretry="' + id + '"]'); if (link) link.disabled = true;
  try {
    const t = await memTranslate(m.body_original);
    await ftRpc('update_person_memory', { p_id: id, p_body: m.body_original, p_lang: t.lang_original === 'cs' ? 'cs' : 'en', p_body_en: t.body_en, p_body_cs: t.body_cs });
    const list = await ftRpc('list_person_memories', { p_person_id: MEM.pid });
    MEM.list = Array.isArray(list) ? list : [];
    MEM.busy = false;
    memRender(host);
  } catch (e) {
    MEM.busy = false;
    if (link) { link.disabled = false; link.textContent = memT('Retry translation (failed, try again)', 'Zkusit překlad znovu (nezdařilo se)'); }
  }
}

async function memDelete(host, id) {
  if (!memCanWrite()) return;
  try {
    await ftRpc('delete_person_memory', { p_id: id });
    MEM.confirmDel = null;
    MEM.list = MEM.list.filter(x => x.id !== id);
    memRender(host);
  } catch (e) {
    MEM.confirmDel = null;
    memRender(host);
    memMsg(host, memT('Could not delete: ', 'Nepodařilo se smazat: ') + e.message);
  }
}

(function () {
  if (typeof EDIT === 'undefined' || !EDIT.on) return;
  const pb = document.getElementById('pb');
  if (!pb) return;
  document.addEventListener('click', e => {
    const host = document.getElementById('memsec');
    if (!host || !host.contains(e.target)) return;
    const b = e.target.closest('button'); if (!b) return;
    const num = k => +b.dataset[k];
    if (b.id === 'memadd') { memAdd(host); return; }
    if (b.dataset.memorig) { const id = num('memorig'); if (MEM.showOrig.has(id)) MEM.showOrig.delete(id); else MEM.showOrig.add(id); memRender(host); return; }
    if (b.dataset.memedit) { MEM.editing = num('memedit'); MEM.confirmDel = null; memRender(host); const ta = host.querySelector('.memedit .memta'); if (ta) ta.focus(); return; }
    if (b.dataset.memcancel) { MEM.editing = null; memRender(host); return; }
    if (b.dataset.memsave) { memSaveEdit(host, num('memsave')); return; }
    if (b.dataset.memdel) { MEM.confirmDel = num('memdel'); memRender(host); return; }
    if (b.dataset.memdelno) { MEM.confirmDel = null; memRender(host); return; }
    if (b.dataset.memdelok) { memDelete(host, num('memdelok')); return; }
    if (b.dataset.memretry) { memRetry(host, num('memretry')); return; }
  });
  document.addEventListener('input', e => {
    if (e.target && e.target.id === 'memnew') MEM.draft = e.target.value;
  });
  let scheduled = false;
  const schedule = () => { if (scheduled) return; scheduled = true; setTimeout(() => { scheduled = false; try { memEnsureHost(); } catch (_) {} }, 0); };
  new MutationObserver(schedule).observe(pb, { childList: true });
  const prof = document.getElementById('profile');
  if (prof) new MutationObserver(schedule).observe(prof, { attributes: true, attributeFilter: ['class', 'data-pid'] });
  window.addEventListener('ft-lang', () => {
    const host = document.getElementById('memsec');
    if (!host) return;
    const ta = document.getElementById('memnew'); if (ta) MEM.draft = ta.value;
    memRender(host, MEM.loaded === false);
  });
  schedule();
})();
