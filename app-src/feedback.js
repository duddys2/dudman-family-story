/* ================= Bilingual ratings, profile feedback and usage tracking ================= */
const FB = { rows: new Map(), loaded: false, loading: null, version: 0, busy: new Set(), drafts: new Map(), errors: new Map(), expanded: new Set() };
const fbCz = () => typeof window.ftGetLang === 'function' && window.ftGetLang() === 'cz';
const fbKey = (type, id) => type + ':' + id;
function fbDate(iso) {
  const d = new Date(iso);
  if (!iso || isNaN(d)) return '—';
  return d.toLocaleString(fbCz() ? 'cs-CZ' : 'en-GB', { timeZone: 'Europe/Prague', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' });
}
function fbSlug(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 150) || 'item';
}
function fbOpenItem(type, id) {
  closeProfile();
  if (type === 'profile') {
    if (!P.has(id) && typeof SF_P !== 'undefined' && SF_P.has(id)) sfSet(true, true, { pid: id });
    else if (!sfAll() && typeof SF_P !== 'undefined' && SF_P.has(id) && !sfMatches(id)) sfSet(true, true, { pid: id });
    switchTab('tree', true);
    openProfile(id);
    setTimeout(() => { const el = $('#pb .fb-widget'); if (el) el.scrollIntoView({ block: 'nearest' }); }, 100);
  } else if (type === 'map') {
    switchTab(id === 'england' ? 'england' : 'jemniky');
    window.scrollTo({ top: 0 });
    setTimeout(() => { const el = $(id === 'england' ? '#england .fb-widget' : '#jemniky .fb-widget'); if (el) el.scrollIntoView({ block: 'center' }); }, 150);
  } else if (type === 'story') {
    if (!sfAll()) sfSet(true, true);
    switchTab('facts');
    setTimeout(() => {
      fbScan();
      const w = $$('#facts .fb-widget').find(x => x.dataset.fbId === id);
      const el = w ? w.parentElement : $('#facts');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.add('st-flash');
        setTimeout(() => el.classList.remove('st-flash'), 2200);
      }
    }, 120);
  }
}
let fbScan = () => {};
(function () {
  if (typeof EDIT === 'undefined' || !EDIT.on) return;
  const lang = () => fbCz() ? 'CZ' : 'EN';
  const prof = $('#profile'), pb = $('#pb');
  let scheduled = false, lastLoad = 0;

  function log(type, id, label) {
    try {
      const token = localStorage.getItem(FT.tokenKey);
      if (!token) return;
      const payload = JSON.stringify({ p_token: token, p_event_type: type, p_target_id: String(id).slice(0, 200), p_target_label: String(label || '').slice(0, 300), p_lang: lang() });
      setTimeout(() => {
        try {
          fetch(FT.url + '/rest/v1/rpc/log_site_event', {
            method: 'POST', keepalive: true,
            headers: { apikey: FT.key, 'Content-Type': 'application/json' },
            body: payload
          }).catch(() => {});
        } catch (_) {}
      }, 0);
    } catch (_) {}
  }

  function setRows(rows) {
    FB.rows = new Map();
    rows.forEach(r => {
      const k = fbKey(r.item_type, r.item_id);
      if (!FB.rows.has(k)) FB.rows.set(k, []);
      FB.rows.get(k).push(r);
    });
    FB.loaded = true;
  }
  async function load() {
    if (FB.loading) return FB.loading;
    const version = FB.version;
    lastLoad = Date.now();
    FB.loading = (async () => {
      try {
        const rows = await ftRpc('list_item_feedback', {});
        if (!Array.isArray(rows)) throw new Error('Invalid feedback response');
        if (version === FB.version && !FB.busy.size) {
          const changed = !FB.loaded || JSON.stringify(Array.from(FB.rows.values()).flat()) !== JSON.stringify(rows);
          // Compare by content below as grouping can change the flattened order.
          const before = Array.from(FB.rows.values()).flat().map(r => [r.id, r.reaction, r.updated_at, r.comment_text]).sort();
          const after = rows.map(r => [r.id, r.reaction, r.updated_at, r.comment_text]).sort();
          const first = !FB.loaded;
          setRows(rows);
          if (first || (changed && JSON.stringify(before) !== JSON.stringify(after))) renderAll();
        }
      } catch (_) {
        if (!FB.loaded) {
          FB.loadError = true;
          renderAll();
        }
      } finally {
        FB.loading = null;
        if (FB.loaded) FB.loadError = false;
      }
    })();
    return FB.loading;
  }

  function localCz(w) {
    const card = w.parentElement;
    if (w.dataset.fbType === 'story' && card) {
      if (card.dataset.lang === 'cs' || card.dataset.lang === 'cz') return true;
      if (card.dataset.lang === 'en') return false;
    }
    if (w.dataset.fbType === 'map') {
      const host = w.closest('#jemniky,#england');
      if (host && host.lang) return host.lang === 'cs';
    }
    return fbCz();
  }

  function reactionName(r, t) {
    return ({
      like: t('👍 Enjoyed this', '👍 Líbilo se mi'),
      agree: t('✓ Agree', '✓ Souhlasím'),
      disagree: t('✗ Disagree', '✗ Nesouhlasím'),
      comment: t('💬 Comment', '💬 Komentář')
    })[r] || r;
  }

  function render(w, force) {
    if (!w || !w.isConnected) return;
    const type = w.dataset.fbType, id = w.dataset.fbId, k = fbKey(type, id);
    const cz = localCz(w), t = (en, cs) => cz ? cs : en;
    const rows = FB.rows.get(k) || [];
    const busy = FB.busy.has(k);
    const draft = FB.drafts.get(k);
    const signature = JSON.stringify([cz, rows, busy, FB.loaded, !!FB.loadError, !!draft, FB.errors.get(k) || '', FB.expanded.has(k)]);
    if (!force && w._fbSig === signature) return;
    w._fbSig = signature;
    const active = document.activeElement;
    const focused = active && w.contains(active) ? (active.matches('textarea') ? 'textarea' : active.dataset.fbAction || '') : '';
    const selStart = focused === 'textarea' ? active.selectionStart : 0;
    const selEnd = focused === 'textarea' ? active.selectionEnd : 0;
    const count = r => rows.filter(x => x.reaction === r).length;
    const mine = r => rows.some(x => x.reaction === r && x.username === EDIT.me);
    const disabled = busy || !FB.loaded ? ' disabled' : '';
    const button = (r, label) => '<button type="button" class="fb-btn fb-' + r + (mine(r) ? ' on' : '') + '" data-fb-action="' + r + '"' +
      (r === 'comment' ? ' aria-expanded="' + (!!draft) + '"' : ' aria-pressed="' + mine(r) + '"') + disabled + '>' +
      '<span>' + esc(label) + '</span><span class="fb-count">' + (FB.loaded ? count(r) : '–') + '</span></button>';
    const likes = rows.filter(x => x.reaction === 'like');
    let h = '<div class="fb-row"><span class="fb-question">' + esc(type === 'map' ? t('Did you enjoy this map?', 'Líbila se vám tato mapa?') : t('Did you enjoy reading this?', 'Líbilo se vám čtení?')) + '</span>' +
      '<span title="' + esc(likes.map(x => x.username).join(', ')) + '">' + button('like', reactionName('like', t)) + '</span></div>';
    if (type === 'profile') {
      h += '<div class="fb-row fb-opinions">' + button('agree', reactionName('agree', t)) + button('disagree', reactionName('disagree', t)) + button('comment', reactionName('comment', t)) + '</div>';
      if (draft) {
        h += '<form class="fb-form"><label>' + esc(draft.disagree ? t('What do you think is wrong? You can also leave a family memory.', 'Co je podle vás nesprávně? Můžete také přidat rodinnou vzpomínku.') : t('Add a short family note or memory', 'Přidejte krátkou rodinnou poznámku nebo vzpomínku')) +
          '<textarea rows="3" maxlength="2000" required placeholder="' + esc(t('Visible to signed-in family members…', 'Uvidí ji přihlášení členové rodiny…')) + '"' + (busy ? ' readonly' : '') + '>' + esc(draft.text) + '</textarea></label>' +
          '<div class="fb-row"><button type="submit" class="btn small primary"' + (busy ? ' disabled' : '') + '>' + esc(busy ? t('Saving…', 'Ukládání…') : t('Save comment', 'Uložit komentář')) + '</button>' +
          '<button type="button" class="btn small" data-fb-action="cancel"' + (busy ? ' disabled' : '') + '>' + esc(t('Cancel', 'Zrušit')) + '</button></div></form>';
      }
      const entries = rows.filter(x => x.reaction !== 'like').slice().sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at)) || Number(b.id) - Number(a.id));
      const expanded = FB.expanded.has(k);
      const shown = expanded ? entries : entries.slice(0, 5);
      if (entries.length) {
        h += '<ul class="fb-list">' + shown.map(x => '<li><div class="fb-meta"><b>' + esc(x.username) + '</b><span class="fb-kind fb-kind-' + esc(x.reaction) + '">' + esc(reactionName(x.reaction, t)) + '</span><time datetime="' + esc(x.updated_at) + '">' + esc(fbDate(x.updated_at)) + '</time></div>' +
          (x.comment_text ? '<div class="fb-comment">' + esc(x.comment_text) + '</div>' : '') + '</li>').join('') + '</ul>';
        if (entries.length > 5) h += '<button type="button" class="fb-link" data-fb-action="more">' + esc(expanded ? t('Show fewer', 'Zobrazit méně') : t('Show all (' + entries.length + ')', 'Zobrazit vše (' + entries.length + ')')) + '</button>';
      }
    }
    const err = FB.errors.get(k);
    if (err) h += '<p class="fb-error" role="alert">' + esc(err === 'empty' ? t('Please write a comment first.', 'Nejprve prosím napište komentář.') : t('Could not save your feedback. Please try again.', 'Zpětnou vazbu se nepodařilo uložit. Zkuste to prosím znovu.')) + '</p>';
    else if (FB.loadError && !FB.loaded) h += '<p class="fb-error">' + esc(t('Could not load ratings.', 'Hodnocení se nepodařilo načíst.')) + ' <button type="button" class="fb-link" data-fb-action="retry">' + esc(t('Retry', 'Zkusit znovu')) + '</button></p>';
    w.lang = cz ? 'cs' : 'en';
    w.innerHTML = h;
    if (focused === 'textarea') {
      const ta = $('textarea', w);
      if (ta) { ta.focus({ preventScroll: true }); try { ta.setSelectionRange(selStart, selEnd); } catch (_) {} }
    } else if (focused) {
      const b = Array.from(w.querySelectorAll('[data-fb-action]')).find(x => x.dataset.fbAction === focused);
      if (b && !b.disabled) b.focus({ preventScroll: true });
    }
  }
  function renderKey(k) { $$('.fb-widget').filter(w => fbKey(w.dataset.fbType, w.dataset.fbId) === k).forEach(w => render(w)); }
  function renderAll() { $$('.fb-widget').forEach(w => render(w)); }

  function mount(parent, type, id, label, after) {
    const existing = Array.from(parent.children).find(c => c.classList.contains('fb-widget') && c.dataset.fbType === type && c.dataset.fbId === String(id));
    if (existing) return existing;
    const w = document.createElement('div');
    w.className = 'fb-widget pr-manual fb-' + type + '-widget';
    w.dataset.fbType = type; w.dataset.fbId = String(id); w.dataset.fbLabel = String(label || id).slice(0, 300);
    if (after) after.insertAdjacentElement('afterend', w); else parent.appendChild(w);
    render(w, true);
    return w;
  }

  fbScan = function () {
    if (!prof || !pb) return;
    if (prof.classList.contains('open') && !pb.querySelector('.sf-hidden-profile')) {
      const pid = prof.dataset.pid;
      const p = pid && P.get(pid);
      if (p && pb.firstElementChild) {
        $$('.fb-widget', pb).forEach(w => { if (w.dataset.fbId !== pid) w.remove(); });
        const photos = $('#phsec', pb);
        mount(pb, 'profile', pid, fullName(p), photos);
      }
    }
    const facts = $('#facts');
    if (facts) {
      $$('.fact, article.st-card', facts).forEach(card => {
        let id = '', label = '';
        if (card.matches('article.st-card')) {
          id = card.id;
          const h = $('.st-title', card);
          label = h ? (h.dataset.en || h.textContent) : id;
        } else if (card.dataset.fbFact) {
          id = card.dataset.fbFact;
          label = card.dataset.fbTitle || id;
        }
        if (id) mount(card, 'story', id, label);
      });
    }
    const jem = $('#jemniky'), eng = $('#england');
    [[jem, 'jemniky', 'Jemníky Map'], [eng, 'england', 'English Maps']].forEach(([host, id, label]) => {
      if (!host) return;
      const head = Array.from(host.children).find(c => c.classList.contains('jem-head'));
      if (head) mount(host, 'map', id, label, head);
    });
    if (jem) {
      const card = $('#jemniky-history-map', jem);
      if (card) {
        const h = $('.st-title', card);
        mount(card, 'story', 'jemniky-history', h ? (h.dataset.en || h.textContent) : 'Jemníky');
      }
    }
  };

  async function submit(w, reaction, active, comment) {
    const type = w.dataset.fbType, id = w.dataset.fbId, k = fbKey(type, id);
    if (FB.busy.has(k)) return;
    FB.busy.add(k); FB.version++; FB.errors.delete(k);
    renderKey(k);
    try {
      const r = await ftRpc('submit_item_feedback', {
        p_item_type: type, p_item_id: id, p_item_label: w.dataset.fbLabel,
        p_reaction: reaction, p_comment_text: comment || null,
        p_active: reaction === 'comment' ? null : active
      });
      if (!r || !r.ok || !Array.isArray(r.items)) throw new Error('Submission failed');
      FB.rows.set(k, r.items);
      if (reaction === 'comment') FB.drafts.delete(k);
    } catch (_) {
      FB.errors.set(k, 'save');
    } finally {
      FB.busy.delete(k); FB.version++;
      renderKey(k);
    }
  }

  document.addEventListener('click', e => {
    const w = e.target.closest && e.target.closest('.fb-widget');
    if (!w) return;
    e.stopPropagation();
    const b = e.target.closest('[data-fb-action]');
    if (!b || b.disabled) return;
    const k = fbKey(w.dataset.fbType, w.dataset.fbId), action = b.dataset.fbAction;
    if (action === 'retry') { load(); return; }
    if (action === 'more') {
      if (FB.expanded.has(k)) FB.expanded.delete(k); else FB.expanded.add(k);
      renderKey(k); return;
    }
    if (action === 'cancel') { FB.drafts.delete(k); FB.errors.delete(k); renderKey(k); return; }
    if (action === 'comment') {
      if (FB.drafts.has(k)) FB.drafts.delete(k);
      else FB.drafts.set(k, { text: '', disagree: (FB.rows.get(k) || []).some(r => r.username === EDIT.me && r.reaction === 'disagree') });
      renderKey(k);
      const ta = $('textarea', w); if (ta) ta.focus({ preventScroll: true });
      return;
    }
    if (['like', 'agree', 'disagree'].includes(action)) {
      const mine = (FB.rows.get(k) || []).some(r => r.username === EDIT.me && r.reaction === action);
      submit(w, action, !mine, null);
    }
  });
  document.addEventListener('input', e => {
    const w = e.target.closest && e.target.closest('.fb-widget');
    if (!w || !e.target.matches('textarea')) return;
    const d = FB.drafts.get(fbKey(w.dataset.fbType, w.dataset.fbId));
    if (d) d.text = e.target.value;
  });
  document.addEventListener('submit', e => {
    const w = e.target.closest && e.target.closest('.fb-widget');
    if (!w) return;
    e.preventDefault(); e.stopPropagation();
    const k = fbKey(w.dataset.fbType, w.dataset.fbId), d = FB.drafts.get(k);
    const text = d ? d.text.trim() : '';
    if (!text) { FB.errors.set(k, 'empty'); renderKey(k); return; }
    submit(w, 'comment', null, text);
  });

  const tabLabels = {
    tree: ['Family tree', 'Rodokmen'], surnames: ['Surnames', 'Příjmení'], timeline: ['Timeline', 'Časová osa'],
    jemniky: ['Jemníky Map', 'Mapa Jemníků'], england: ['English Maps', 'Anglické mapy'],
    relate: ['How are we related?', 'Jak jsme příbuzní?'], facts: ['Fun facts', 'Zajímavosti'],
    scans: ['Original tree information', 'Původní údaje o rodokmenu'], records: ['New relatives from public records', 'Noví příbuzní z veřejných záznamů'],
    questions: ['Open questions', 'Otevřené otázky'], alanq: ['Questions for Alan', 'Otázky pro Alana'],
    history: ['Edit history', 'Historie úprav'], whatsnew: ["What's New", 'Co je nového'], admin: ['Admin', 'Správa']
  };
  window.fbTabLabel = id => tabLabels[id] ? tabLabels[id][fbCz() ? 1 : 0] : id;
  function currentTab() {
    const a = $('.tab.active');
    if (!a) return '';
    const id = a.id.replace(/^tab-/, '');
    if (id === 'questions' && $('#tabs button[data-alanq]') && $('#tabs button[data-alanq]').classList.contains('on')) return 'alanq';
    return id;
  }
  let lastTab = '', lastProfile = '';
  function track() {
    const tab = currentTab();
    if (tab && tab !== lastTab) {
      lastTab = tab;
      log('tab_view', tab, tabLabels[tab] ? tabLabels[tab][0] : tab);
      if (Date.now() - lastLoad > 5000) load();
    }
    const pid = prof && prof.classList.contains('open') ? (prof.dataset.pid || '') : '';
    if (pid !== lastProfile) {
      lastProfile = pid;
      if (pid) {
        const p = P.get(pid) || (typeof SF_P !== 'undefined' && SF_P.get(pid));
        log('profile_view', pid, p ? fullName(p) : pid);
        if (Date.now() - lastLoad > 3000) load();
      }
    }
  }
  let started = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(() => {
      scheduled = false;
      try {
        fbScan();
        renderAll();
        if (started) track();
      } catch (_) {}
    }, 0);
  }
  const observer = new MutationObserver(muts => {
    for (const m of muts) {
      const target = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (target && target.closest('.fb-widget,#fb-admin')) continue;
      if (m.type === 'attributes') {
        if (m.attributeName === 'data-lang' || m.attributeName === 'lang' || target.classList.contains('tab') || target === prof || target.closest('#tabs')) { schedule(); return; }
        continue;
      }
      if (target && (target === pb || target.closest('#facts,#jemniky,#england'))) { schedule(); return; }
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'data-pid', 'data-lang', 'lang'] });

  // Record closing and reopening the same profile even if both happen before the observer runs.
  const origOpen = openProfile;
  openProfile = function (pid, opts) {
    const wasOpen = prof.classList.contains('open');
    const result = origOpen.apply(this, arguments);
    try {
      if (started && prof.classList.contains('open') && (!wasOpen || lastProfile !== prof.dataset.pid)) {
        track();
      }
      fbScan();
    } catch (_) {}
    return result;
  };
  const origClose = closeProfile;
  closeProfile = function () {
    const result = origClose.apply(this, arguments);
    lastProfile = '';
    return result;
  };

  window.addEventListener('ft-lang', () => setTimeout(() => { fbScan(); renderAll(); }, 0));
  window.addEventListener('focus', () => { if (Date.now() - lastLoad > 5000) load(); });
  setInterval(() => { if (!document.hidden) load(); }, 30000);

  setTimeout(() => {
    fbScan();
    load();
    started = true;
    log('page_view', 'home', 'The Dudman Family Story');
    track();
  }, 100);
})();
