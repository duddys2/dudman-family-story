/* ================= Bilingual problem reports ================= */
const prCz = () => typeof window.ftGetLang === 'function' && window.ftGetLang() === 'cz';
const prT = (en, cz) => prCz() ? cz : en;
function prDate(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return '';
  return d.toLocaleString(prCz() ? 'cs-CZ' : 'en-GB', {
    timeZone: 'Europe/Prague', day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', timeZoneName: 'short'
  });
}
let openProblemReport = () => {};
(function () {
  if (!EDIT.on) return;
  const top = document.querySelector('header.top');
  if (!top) return;
  const headerBtn = document.createElement('button');
  headerBtn.type = 'button'; headerBtn.id = 'pr-open'; headerBtn.className = 'pr-manual pr-header';
  (top.querySelector('.ft-topright') || top).prepend(headerBtn);
  const modal = document.createElement('div');
  modal.id = 'pr-modal'; modal.className = 'modal pr-manual';
  modal.innerHTML = '<div class="box" role="dialog" aria-modal="true" aria-labelledby="pr-title">' +
    '<h2 id="pr-title"></h2>' +
    '<form id="pr-form">' +
      '<label id="pr-label" for="pr-details"></label>' +
      '<textarea id="pr-details" rows="8" maxlength="10000" required></textarea>' +
      '<p id="pr-context"></p>' +
      '<p id="pr-error" role="alert"></p>' +
      '<div class="actions"><button type="submit" class="btn primary" id="pr-send"></button><button type="button" class="btn" id="pr-cancel"></button></div>' +
    '</form>' +
    '<div id="pr-success" hidden><p id="pr-thanks" role="status"></p><div class="actions"><button type="button" class="btn primary" id="pr-done"></button></div></div>' +
    '<div class="fsh-report-links"><button type="button" class="plink" id="pr-see-reports" data-fsh-open="reports"></button>' +
    '<button type="button" class="plink" data-fsh-open="favourites"></button></div>' +
  '</div>';
  document.body.appendChild(modal);
  const form = $('#pr-form', modal), details = $('#pr-details', modal);
  let context = null, sending = false, sent = false, previousFocus = null, error = '';

  function render() {
    const title = prT('Report a problem', 'Nahlásit problém');
    headerBtn.textContent = title;
    $('#pr-title', modal).textContent = title;
    $('#pr-label', modal).textContent = prT(
      'Please describe the problem in full detail: what you clicked, which person, tab, map or page you were on, and what went wrong or looked incorrect.',
      'Popište prosím problém co nejpodrobněji: na co jste klikli, u které osoby, na které kartě, mapě nebo stránce jste byli a co se pokazilo nebo vypadalo nesprávně.');
    details.placeholder = prT('Describe the problem here…', 'Zde popište problém…');
    if (context) {
      const tabBtn = $$('#tabs button[data-tab]').find(b => b.dataset.tab === context.tab);
      const parts = [
        prT('Tab: ', 'Karta: ') + (tabBtn ? tabBtn.textContent.trim() : context.tab),
        prT('Language: ', 'Jazyk: ') + (prCz() ? 'CZ' : 'EN'),
        prT('User: ', 'Uživatel: ') + context.username
      ];
      if (context.pid) parts.push(prT('Person: ', 'Osoba: ') + context.name + ' (' + context.pid + ')');
      $('#pr-context', modal).textContent = prT(
        'All signed-in family members will be able to see your username and description, and whether the problem is resolved. Please do not include private contact details. These details are included automatically for Keith: ',
        'Všichni přihlášení členové rodiny uvidí vaše uživatelské jméno, popis problému a informaci o tom, zda je problém vyřešen. Neuvádějte prosím soukromé kontaktní údaje. Keithovi se automaticky připojí tyto údaje: ') + parts.join(' · ');
    }
    $('#pr-error', modal).textContent = error === 'empty'
      ? prT('Please describe the problem before sending.', 'Před odesláním prosím popište problém.')
      : error === 'send'
        ? prT('Your report could not be sent. Your text is still here; please try again.', 'Hlášení se nepodařilo odeslat. Váš text zůstal zachován; zkuste to prosím znovu.')
        : '';
    $('#pr-send', modal).textContent = sending ? prT('Sending…', 'Odesílání…') : prT('Send report', 'Odeslat hlášení');
    $('#pr-send', modal).disabled = sending;
    $('#pr-cancel', modal).disabled = sending;
    details.readOnly = sending;
    $('#pr-cancel', modal).textContent = prT('Cancel', 'Zrušit');
    $$('[data-fsh-open]', modal).forEach(b => {
      b.textContent = b.dataset.fshOpen === 'reports' ? prT('See reported problems', 'Nahlášené problémy') : '★ ' + prT('Family favourites', 'Oblíbené v rodině');
      b.disabled = sending;
    });
    $('#pr-thanks', modal).textContent = prT('Thank you — your report has been sent to Keith.', 'Děkujeme — vaše hlášení bylo odesláno Keithovi.');
    $('#pr-done', modal).textContent = prT('Close', 'Zavřít');
    form.hidden = sent;
    $('#pr-success', modal).hidden = !sent;
  }
  function close() {
    if (sending) return;
    modal.classList.remove('open');
    if (previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
  }
  openProblemReport = function () {
    previousFocus = document.activeElement;
    const active = $('.tab.active');
    const prof = $('#profile');
    const pid = prof && prof.classList.contains('open') ? (prof.dataset.pid || null) : null;
    const person = pid ? (P.get(pid) || (typeof SF_P !== 'undefined' ? SF_P.get(pid) : null)) : null;
    context = {
      tab: active ? active.id.replace(/^tab-/, '') : '',
      pid: pid,
      name: person ? fullName(person) : (pid ? (($('#ph h3') || {}).textContent || '') : ''),
      username: EDIT.me,
      timestamp: new Date().toISOString()
    };
    sent = false; error = '';
    render();
    modal.classList.add('open');
    details.focus({ preventScroll: true });
  };
  headerBtn.addEventListener('click', openProblemReport);
  $('#pr-cancel', modal).addEventListener('click', close);
  $('#pr-done', modal).addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  window.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') {
      const items = $$('button, textarea', modal).filter(el => !el.disabled && el.getClientRects().length);
      if (!items.length) { e.preventDefault(); }
      else {
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
      }
    }
    e.stopImmediatePropagation();
  }, true);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending || sent) return;
    const text = details.value.trim();
    if (!text) { error = 'empty'; render(); details.focus(); return; }
    sending = true; error = ''; render();
    try {
      const r = await ftRpc('submit_problem_report', {
        p_details: text,
        p_lang: prCz() ? 'CZ' : 'EN',
        p_tab: context.tab,
        p_profile_pid: context.pid,
        p_profile_name: context.pid ? context.name : null,
        p_viewport: window.innerWidth + 'x' + window.innerHeight,
        p_client_timestamp: new Date().toISOString()
      });
      if (!r || !r.ok) throw new Error('Submission failed');
      sent = true; details.value = '';
    } catch (_) { error = 'send'; }
    finally {
      sending = false; render();
      if (sent) $('#pr-done', modal).focus({ preventScroll: true });
    }
  });
  const mobile = window.matchMedia('(max-width:700px)');
  function placeButton() {
    const acct = top.querySelector('.ft-acct');
    const target = mobile.matches && acct ? acct : (top.querySelector('.ft-topright') || top);
    if (headerBtn.parentElement !== target) target.prepend(headerBtn);
  }
  const placementObserver = new MutationObserver(() => {
    if (top.querySelector('.ft-acct')) { placeButton(); placementObserver.disconnect(); }
  });
  placementObserver.observe(top, { childList: true, subtree: true });
  mobile.addEventListener('change', placeButton);
  placeButton();
  window.addEventListener('ft-lang', render);
  window.addEventListener('storage', () => setTimeout(render, 0));
  render();
})();
