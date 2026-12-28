/* ================= Shared family view: problem reports and Family favourites (read-only) ================= */
let openFamilyShared = () => {};
(function () {
  if (typeof EDIT === 'undefined' || !EDIT.on) return;
  const t = (en, cz) => prT(en, cz);
  const modal = document.createElement('div');
  modal.id = 'fsh-modal'; modal.className = 'modal pr-manual';
  modal.innerHTML = '<div class="box" role="dialog" aria-modal="true" aria-labelledby="fsh-title">' +
    '<div class="fsh-head"><h2 id="fsh-title"></h2><div class="fsh-tools">' +
    '<button type="button" class="btn small" data-fsh-refresh></button>' +
    '<button type="button" class="btn small" data-fsh-close></button></div></div>' +
    '<div class="fsh-switch" role="tablist"><button type="button" role="tab" data-fsh-view="reports"></button>' +
    '<button type="button" role="tab" data-fsh-view="favourites"></button></div>' +
    '<div id="fsh-body" role="tabpanel" aria-live="polite"></div></div>';
  document.body.appendChild(modal);
  const body = $('#fsh-body', modal), box = $('.box', modal);
  let view = 'reports', previousFocus = null, fromReport = false;
  const state = {
    reports: { data: null, loading: false, error: false, seq: 0 },
    favourites: { data: null, loading: false, error: false, seq: 0 }
  };
  let resolvedOpen = false, expanded = new Set();

  // Small entry points beside the About link and inside the report dialog.
  const strip = document.createElement('span');
  strip.id = 'fsh-links'; strip.className = 'pr-manual';
  strip.innerHTML = '<button type="button" class="plink" data-fsh-open="reports"></button>' +
    '<button type="button" class="plink" data-fsh-open="favourites"></button>';
  const privacy = $('#privacy');
  if (privacy) privacy.appendChild(strip);

  function date(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleString(prCz() ? 'cs-CZ' : 'en-GB', {
      timeZone: 'Europe/Prague', day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short'
    });
  }
  const person = id => P.get(id) || (typeof SF_P !== 'undefined' && SF_P.get(id)) || null;
  function storyCard(id) {
    if (id === 'jemniky-history') {
      const c = $('#jemniky-history-map');
      if (c) return c;
    }
    const facts = $('#facts');
    if (!facts) return null;
    return $$('.fact, article.st-card', facts).find(c => (c.matches('article.st-card') ? c.id : c.dataset.fbFact) === id) || null;
  }
  function tabLabel(id) {
    if (id === 'unknown') return t('Unknown Photos', 'Neznámé fotografie');
    if (id === 'discoveries') return t('New Discoveries', 'Nové objevy');
    const label = window.fbTabLabel ? window.fbTabLabel(id) : id;
    if (label !== id) return label;
    const b = $$('#tabs button[data-tab]').find(x => x.dataset.tab === id);
    return b ? b.textContent.trim() : id;
  }
  function label(type, id, fallback) {
    if (type === 'profile') { const p = person(id); return p ? fullName(p) : (fallback || id); }
    if (type === 'tab') return tabLabel(id);
    if (type === 'map') return id === 'england' ? t('English Maps', 'Anglické mapy') : t('Jemníky Map', 'Mapa Jemníků');
    if (type === 'story') {
      const c = storyCard(id);
      const h = c && ($('.st-title', c) || $('h3', c));
      if (h) {
        if (h.dataset.en) return (prCz() && (h.dataset.cz || h.dataset.cs)) || h.dataset.en;
        const part = $(prCz() ? '.ft-cz-only' : '.ft-en-only', h);
        if (part) return part.textContent.trim();
        return h.textContent.trim();
      }
    }
    return fallback || id;
  }
  function available(type, id) {
    if (type === 'profile') return !!person(id);
    if (type === 'tab') {
      if (id === 'admin') return EDIT.me === 'Keith Dudman';
      if (id === 'alanq') return typeof goAlanQuestions === 'function';
      return !!document.getElementById('tab-' + id);
    }
    return type === 'story' || type === 'map';
  }
  function avatar(type, id, text) {
    if (type === 'profile') {
      const p = person(id);
      const initials = p ? [p.given, p.surname].filter(Boolean).map(s => Array.from(String(s).trim())[0] || '').join('').toUpperCase() : '?';
      return '<span class="fsh-av fsh-person" data-fsh-portrait="' + esc(id) + '" aria-hidden="true"><span>' + esc(initials) + '</span></span>';
    }
    const icons = {
      tree:'🌳', surnames:'🔤', timeline:'🕰️', jemniky:'🗺️', england:'🗺️', relate:'🔗', facts:'💡',
      scans:'📜', records:'🗂️', questions:'❓', alanq:'❓', history:'📝', whatsnew:'✨',
      unknown:'📷', discoveries:'🔎', admin:'⚙️'
    };
    const icon = type === 'story' ? '📖' : type === 'map' ? '🗺️' : (icons[id] || '📄');
    return '<span class="fsh-av fsh-icon fsh-' + esc(type) + '" aria-hidden="true">' + icon + '</span>';
  }
  function fillPortraits() {
    $$('[data-fsh-portrait]', modal).forEach(el => {
      const pid = el.dataset.fshPortrait;
      try {
        const port = typeof getPersonPortrait === 'function' ? getPersonPortrait(pid) : null;
        if (!port || !port.src || (typeof PAV_FAILED !== 'undefined' && PAV_FAILED.has(port.src))) return;
        const img = document.createElement('img');
        img.alt = ''; img.draggable = false; img.decoding = 'async';
        const f = typeof normalizeFocus === 'function' ? normalizeFocus(port.focus) : { x: 50, y: 50 };
        img.style.objectPosition = f.x + '% ' + f.y + '%';
        img.onerror = () => img.remove();
        img.src = port.src;
        el.appendChild(img);
      } catch (_) {}
    });
  }

  function reportHtml(r) {
    const resolved = r.status === 'resolved';
    return '<article class="fsh-report' + (resolved ? ' resolved' : '') + '" data-fsh-report="' + esc(r.id) + '">' +
      '<div class="fsh-report-head"><b>#' + esc(r.id) + '</b>' +
      '<span class="fsh-meta"><time datetime="' + esc(r.created_at) + '">' + esc(date(r.created_at)) + '</time> · ' +
      esc(t('Reported by ', 'Nahlásil(a) ')) + '<b>' + esc(r.username) + '</b></span>' +
      '<span class="fsh-badge ' + (resolved ? 'resolved' : 'open') + '">' +
      esc(resolved ? t('Resolved', 'Vyřešené') : t('Open', 'Otevřené')) + '</span></div>' +
      '<div class="fsh-text">' + esc(r.details) + '</div></article>';
  }
  function reportsHtml(reports) {
    const open = reports.filter(r => r.status !== 'resolved');
    const resolved = reports.filter(r => r.status === 'resolved');
    let h = '<p class="fsh-intro">' + esc(t('Problems reported by the family and whether they have been resolved. Times are Czech time.',
      'Problémy nahlášené rodinou a informace o tom, zda jsou vyřešené. Časy jsou uvedeny v českém čase.')) + '</p>';
    if (!reports.length) h += '<p>' + esc(t('No problem reports yet.', 'Zatím žádná hlášení problémů.')) + '</p>';
    else {
      h += '<div class="fsh-open-list">' + (open.length ? open.map(reportHtml).join('') :
        '<p class="fsh-empty">' + esc(t('No open problem reports.', 'Žádná otevřená hlášení problémů.')) + '</p>') + '</div>';
      if (resolved.length) h += '<details class="fsh-resolved"' + (resolvedOpen ? ' open' : '') + '><summary>' +
        esc(t('Resolved reports', 'Vyřešená hlášení')) + ' (' + resolved.length + ')</summary>' + resolved.map(reportHtml).join('') + '</details>';
    }
    h += '<div class="fsh-footer"><button type="button" class="btn small" data-fsh-new>' +
      esc(fromReport ? t('Back to writing a report', 'Zpět k psaní hlášení') : t('Report a problem', 'Nahlásit problém')) + '</button></div>';
    return h;
  }

  function ranked(key, title, rows, type, field) {
    const list = (rows || []).filter(r => available(type, String(r.id)));
    let h = '<section class="fsh-section fsh-' + esc(key) + '" data-fsh-list="' + esc(key) + '"><h3>' + esc(title) + '</h3>';
    if (!list.length) {
      return h + '<p class="fsh-empty">' + esc(field === 'likes'
        ? t('No likes yet.', 'Zatím žádná hodnocení.')
        : t('No data yet.', 'Zatím žádná data.')) + '</p></section>';
    }
    const max = Math.max(1, ...list.map(r => Number(r[field]) || 0));
    const all = expanded.has(key);
    const shown = all ? list : list.slice(0, 5);
    h += '<ol class="fsh-rank">' + shown.map((r, i) => {
      const id = String(r.id), n = Number(r[field]) || 0;
      const name = label(type, id, r.label);
      const count = field === 'likes'
        ? '👍 ' + n + (prCz() ? '' : ' ' + (n === 1 ? 'like' : 'likes'))
        : n + ' ' + t(n === 1 ? 'view' : 'views', 'zobrazení');
      return '<li><button type="button" class="fsh-item" data-fsh-type="' + esc(type) + '" data-fsh-id="' + esc(id) + '">' +
        '<span class="fsh-pos" aria-hidden="true">' + (i + 1) + '</span>' + avatar(type, id, name) +
        '<span class="fsh-item-main"><span class="fsh-line"><span class="fsh-name">' + esc(name) + '</span>' +
        '<span class="fsh-count">' + esc(count) + '</span></span>' +
        '<span class="fsh-bar" aria-hidden="true"><span style="width:' + Math.max(2, Math.round(n / max * 100)) + '%"></span></span>' +
        '</span></button></li>';
    }).join('') + '</ol>';
    if (list.length > 5) h += '<button type="button" class="plink fsh-more" data-fsh-more="' + esc(key) + '" aria-expanded="' + all + '">' +
      esc(all ? t('Show fewer', 'Zobrazit méně') : t('Show all (' + list.length + ')', 'Zobrazit vše (' + list.length + ')')) + '</button>';
    return h + '</section>';
  }

  function favouritesHtml(d) {
    let h = '<div class="fsh-grid">' +
      ranked('profiles', t('Most-viewed profiles', 'Nejčastěji zobrazené profily'), d.profiles, 'profile', 'views') +
      ranked('tabs', t('Most-viewed tabs', 'Nejčastěji zobrazené karty'), d.tabs, 'tab', 'views') +
      ranked('stories', t('Top-rated stories', 'Nejlépe hodnocené příběhy'), d.top_stories, 'story', 'likes') +
      ranked('rated-profiles', t('Top-rated profiles', 'Nejlépe hodnocené profily'), d.top_profiles, 'profile', 'likes') +
      '</div>';

    const feedback = d.recent_feedback || [];
    const names = { agree: t('✓ Agree', '✓ Souhlasím'), disagree: t('✗ Disagree', '✗ Nesouhlasím'), comment: t('💬 Comment', '💬 Komentář') };
    const fbAll = expanded.has('feedback');
    h += '<section class="fsh-section fsh-wide" id="fsh-feedback"><h3>' +
      esc(t('Recent agreements, disagreements and comments', 'Nedávné souhlasy, nesouhlasy a komentáře')) + '</h3>';
    h += feedback.length ? '<ul class="fsh-feedback">' + (fbAll ? feedback : feedback.slice(0, 10)).map(f => {
      const type = String(f.item_type || ''), id = String(f.item_id || '');
      const name = esc(label(type, id, f.item_label));
      const item = available(type, id)
        ? '<button type="button" class="plink" data-fsh-type="' + esc(type) + '" data-fsh-id="' + esc(id) + '">' + name + '</button>'
        : '<span>' + name + '</span>';
      return '<li><div class="fsh-fb-head"><b>' + esc(f.username) + '</b>' +
        '<span class="fsh-kind ' + esc(f.reaction) + '">' + esc(names[f.reaction] || f.reaction) + '</span>' + item +
        '<time datetime="' + esc(f.updated_at) + '">' + esc(date(f.updated_at)) + '</time></div>' +
        (f.comment_text ? '<div class="fsh-text">' + esc(f.comment_text) + '</div>' : '') + '</li>';
    }).join('') + '</ul>' : '<p class="fsh-empty">' + esc(t('No data yet.', 'Zatím žádná data.')) + '</p>';
    if (feedback.length > 10) h += '<button type="button" class="plink fsh-more" data-fsh-more="feedback" aria-expanded="' + fbAll + '">' +
      esc(fbAll ? t('Show fewer', 'Zobrazit méně') : t('Show all (' + feedback.length + ')', 'Zobrazit vše (' + feedback.length + ')')) + '</button>';
    h += '</section>';

    const activity = d.recent_activity || [];
    const now = d.generated_at ? new Date(d.generated_at).getTime() : Date.now();
    h += '<section class="fsh-section fsh-wide" id="fsh-activity"><h3>' + esc(t('Recently on the site', 'Nedávno na webu')) + '</h3>' +
      '<p class="fsh-intro">' + esc(t('Last activity of each family account, in Czech time.', 'Poslední aktivita každého rodinného účtu v českém čase.')) + '</p>';
    h += activity.length ? '<ul class="fsh-activity">' + activity.map(a => {
      const online = !!a.last_active && (now - new Date(a.last_active).getTime()) <= 10 * 60 * 1000;
      return '<li><div><b>' + esc(a.username) + '</b>' +
        (online ? '<span class="fsh-online"><i aria-hidden="true"></i>' + esc(t('online now', 'nyní online')) + '</span>' : '') + '</div>' +
        (a.last_active ? '<time datetime="' + esc(a.last_active) + '">' + esc(date(a.last_active)) + '</time>' :
          '<span class="fsh-never">' + esc(t('No activity yet', 'Zatím žádná aktivita')) + '</span>') + '</li>';
    }).join('') + '</ul>' : '<p class="fsh-empty">' + esc(t('No data yet.', 'Zatím žádná data.')) + '</p>';
    return h + '</section>';
  }

  function labels() {
    const reports = t('Reported problems', 'Nahlášené problémy');
    const fav = t('Family favourites', 'Oblíbené v rodině');
    $('#fsh-title', modal).textContent = view === 'reports' ? reports : fav;
    const rb = $('[data-fsh-view="reports"]', modal), fb = $('[data-fsh-view="favourites"]', modal);
    rb.textContent = reports; fb.textContent = fav;
    [rb, fb].forEach(b => { const on = b.dataset.fshView === view; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    const refresh = $('[data-fsh-refresh]', modal);
    refresh.textContent = t('Refresh', 'Obnovit');
    refresh.disabled = state[view].loading;
    $('[data-fsh-close]', modal).textContent = t('Close', 'Zavřít');
    $('[data-fsh-open="reports"]', strip).textContent = reports;
    $('[data-fsh-open="favourites"]', strip).textContent = '★ ' + fav;
    $$('#pr-modal [data-fsh-open]').forEach(b => {
      b.textContent = b.dataset.fshOpen === 'reports' ? t('See reported problems', 'Nahlášené problémy') : '★ ' + fav;
    });
    modal.lang = prCz() ? 'cs' : 'en';
  }
  function render() {
    labels();
    const s = state[view];
    const scroll = box.scrollTop;
    let h = '';
    if (s.error) h += '<p class="fsh-error" role="alert">' + esc(view === 'reports'
      ? t('Could not load the problem reports. Please try again.', 'Hlášení problémů se nepodařilo načíst. Zkuste to prosím znovu.')
      : t('Could not load Family favourites. Please try again.', 'Oblíbené v rodině se nepodařilo načíst. Zkuste to prosím znovu.')) + '</p>';
    if (s.data) h += view === 'reports' ? reportsHtml(s.data) : favouritesHtml(s.data);
    else if (!s.error) h += '<p>' + esc(t('Loading…', 'Načítání…')) + '</p>';
    body.innerHTML = h;
    fillPortraits();
    box.scrollTop = scroll;
  }
  async function load() {
    const which = view, s = state[which];
    const seq = ++s.seq;
    s.loading = true;
    labels();
    try {
      const r = await ftRpc(which === 'reports' ? 'list_problem_reports_public' : 'list_family_favourites', {});
      if (which === 'reports' ? !Array.isArray(r) : !(r && r.ok)) throw new Error('Invalid response');
      if (seq !== s.seq) return;
      s.data = r; s.error = false;
    } catch (_) {
      if (seq !== s.seq) return;
      s.error = true;
    } finally {
      if (seq === s.seq) {
        s.loading = false;
        if (modal.classList.contains('open') && view === which) {
          const active = document.activeElement;
          const hadFocus = body.contains(active);
          render();
          if (hadFocus) $('[data-fsh-close]', modal).focus({ preventScroll: true });
        } else labels();
      }
    }
  }
  function hide() { modal.classList.remove('open'); }
  function close(restore) {
    hide();
    if (restore !== false) {
      const report = $('#pr-modal');
      if (fromReport && report) {
        report.classList.add('open');
        const back = $('#pr-see-reports', report);
        if (back && back.getClientRects().length) back.focus({ preventScroll: true });
      } else if (previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    }
    fromReport = false;
  }
  openFamilyShared = function (which, opts) {
    opts = opts || {};
    if (!modal.classList.contains('open')) {
      previousFocus = document.activeElement;
      fromReport = !!opts.fromReport;
    }
    view = which === 'favourites' ? 'favourites' : 'reports';
    resolvedOpen = false;
    state[view].data = null; state[view].error = false;
    modal.classList.add('open');
    render();
    box.scrollTop = 0;
    $('[data-fsh-close]', modal).focus({ preventScroll: true });
    load();
  };

  function navigate(type, id) {
    if (!available(type, id)) return;
    close(false);
    if (type === 'profile') {
      closeProfile();
      if ((!P.has(id) || (!sfAll() && !sfMatches(id))) && SF_P.has(id)) sfSet(true, true, { pid: id });
      switchTab('tree', true);
      openProfile(id);
    } else if (type === 'tab') {
      if (id === 'alanq') goAlanQuestions();
      else switchTab(id);
      window.scrollTo({ top: 0 });
    } else if (type === 'story') {
      if (id === 'jemniky-history') {
        closeProfile(); switchTab('jemniky');
        setTimeout(() => reveal($('#jemniky-history-map')), 150);
      } else {
        closeProfile();
        if (!sfAll() && !storyCard(id)) sfSet(true, true);
        const card = storyCard(id);
        if (card && card.matches('article.st-card') && card.id && typeof stGoStory === 'function') {
          for (let p = card.parentElement; p; p = p.parentElement) if (p.tagName === 'DETAILS') p.open = true;
          stGoStory(card.id);
        } else {
          switchTab('facts');
          setTimeout(() => reveal(storyCard(id) || $('#facts')), 150);
        }
      }
    } else if (type === 'map') {
      fbOpenItem(type, id);
    }
  }
  function reveal(el) {
    if (!el) return;
    for (let p = el; p; p = p.parentElement) {
      if (p.tagName === 'DETAILS') p.open = true;
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.add('st-flash');
    setTimeout(() => el.classList.remove('st-flash'), 2200);
  }

  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-fsh-open]');
    if (!b) return;
    const report = $('#pr-modal');
    const inReport = !!(report && report.contains(b));
    if (inReport) {
      if ($('#pr-cancel', report).disabled) return;
      report.classList.remove('open');
    }
    openFamilyShared(b.dataset.fshOpen, { fromReport: inReport });
  });
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('[data-fsh-close]')) { close(); return; }
    if (e.target.closest('[data-fsh-refresh]')) { load(); return; }
    const sw = e.target.closest('[data-fsh-view]');
    if (sw) {
      if (sw.dataset.fshView !== view) {
        view = sw.dataset.fshView;
        state[view].data = null; state[view].error = false;
        render(); box.scrollTop = 0; load();
      }
      return;
    }
    const more = e.target.closest('[data-fsh-more]');
    if (more) {
      const k = more.dataset.fshMore;
      if (expanded.has(k)) expanded.delete(k); else expanded.add(k);
      render();
      const again = $$('[data-fsh-more]', modal).find(x => x.dataset.fshMore === k);
      if (again) again.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('[data-fsh-new]')) {
      if (fromReport) close();
      else { close(false); openProblemReport(); }
      return;
    }
    const item = e.target.closest('[data-fsh-type]');
    if (item) { e.stopPropagation(); navigate(item.dataset.fshType, item.dataset.fshId); }
  });
  modal.addEventListener('toggle', e => {
    if (e.target.matches && e.target.matches('.fsh-resolved')) resolvedOpen = e.target.open;
  }, true);
  window.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') {
      const items = $$('button, summary, a[href], [tabindex="0"]', modal).filter(el => !el.disabled && el.getClientRects().length);
      if (!items.length) e.preventDefault();
      else {
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
      }
    }
    e.stopImmediatePropagation();
  }, true);
  window.addEventListener('ft-lang', () => { if (modal.classList.contains('open')) render(); else labels(); });
  window.addEventListener('storage', () => setTimeout(() => { if (modal.classList.contains('open')) render(); else labels(); }, 0));
  labels();
})();
