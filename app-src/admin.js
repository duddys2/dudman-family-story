/* ================= Admin tab: Keith only (family accounts) ================= */
(function () {
  const SITE = 'https://lillydog2468.github.io/dudman-family-story/';
  const isKeith = typeof EDIT !== 'undefined' && EDIT.on && String(EDIT.me || '').trim().toLowerCase() === 'keith dudman';
  if (!isKeith) return;
  const nav = $('#tabs'), main = $('main');
  if (!nav || !main || $('#tab-admin')) return;
  const nb = document.createElement('button');
  nb.dataset.tab = 'admin'; nb.className = 'admin-tab'; nb.textContent = 'Admin';
  nav.appendChild(nb);
  const sec = document.createElement('section');
  sec.id = 'tab-admin'; sec.className = 'tab';
  sec.innerHTML = '<div class="wrap" id="admin">' +
    '<h2>Admin: family accounts</h2>' +
    '<p class="lede">Only you can see this tab. Add a family member here and they get a one-time starter password. The first time they sign in with their name, they are asked to choose their own password.</p>' +
    '<div class="admcard"><h3>Add a family member</h3>' +
      '<form id="admnew" autocomplete="off">' +
        '<label class="fld">Full name (their login)<input type="text" id="admname" maxlength="60" placeholder="e.g. Clive Dudman" required></label>' +
        '<label class="fld">Email address (optional, for the invite email)<input type="email" id="admemail" placeholder="e.g. clive@example.com"></label>' +
        '<div class="actions"><button class="btn primary big" type="submit">Create account</button><span class="admmsg" id="admnewmsg"></span></div>' +
      '</form>' +
      '<div id="adminvite"></div>' +
    '</div>' +
    '<div class="admcard"><h3>Family accounts</h3>' +
      '<div id="admlist"><p class="lede">Loading\u2026</p></div>' +
      '<div id="admresetbox"></div>' +
    '</div>' +
  '</div>';
  main.appendChild(sec);

  function firstNameOf(n) { const f = String(n || '').trim().split(/[\s.]+/)[0] || ''; return f ? f[0].toUpperCase() + f.slice(1) : 'there'; }
  function inviteText(name, pw, reset) {
    return 'Hi ' + firstNameOf(name) + ',\n\n' +
      (reset
        ? "I've reset your password for our family tree website, The Dudman Family Story.\n\n"
        : "I've set up an account for you on our family tree website, The Dudman Family Story, so you can look at the tree and add what you know.\n\n") +
      'Please open: ' + SITE + '\n\n' +
      'Your login name: ' + name + '\n' +
      (reset ? 'Your new temporary password: ' : 'Your temporary password: ') + pw + '\n\n' +
      "The first time you sign in, you'll be asked to choose your own password.\n\n" +
      'With love,\nKeith';
  }
  function subjectFor(reset) { return reset ? 'Your new password for The Dudman Family Story' : "You're invited to The Dudman Family Story"; }
  function mailto(email, name, pw, reset) {
    return 'mailto:' + encodeURIComponent(email || '') + '?subject=' + encodeURIComponent(subjectFor(reset)) + '&body=' + encodeURIComponent(inviteText(name, pw, reset));
  }
  function inviteCard(name, pw, email, reset) {
    return '<div class="adminvite">' +
      '<h3>' + (reset ? 'New temporary password for ' : 'Account created for ') + esc(name) + '</h3>' +
      '<p><b>Login name:</b> <code>' + esc(name) + '</code><br><b>Temporary password:</b> <code class="admpw">' + esc(pw) + '</code></p>' +
      '<p class="admnote">They will be asked to pick their own password the first time they sign in. <b>This temporary password is only shown once</b>, so copy it or send the email now.</p>' +
      (reset ? '<label class="fld">Email address (optional, for the email)<input type="email" class="admrstemail" placeholder="e.g. name@example.com"></label>' : '') +
      '<div class="actions">' +
        '<a class="btn primary admmail" href="' + esc(mailto(email, name, pw, reset)) + '">Open email to send</a>' +
        '<button class="btn admcopy" type="button">Copy invite message</button>' +
        '<button class="btn admdone" type="button">Done</button>' +
      '</div>' +
      '<textarea class="admtext" readonly rows="12" aria-label="Invite message">' + esc(inviteText(name, pw, reset)) + '</textarea>' +
    '</div>';
  }
  function wireInvite(host, name, pw, reset, afterDone) {
    const em = $('.admrstemail', host);
    if (em) em.addEventListener('input', () => { $('.admmail', host).href = mailto(em.value.trim(), name, pw, reset); });
    host.onclick = async e => {
      if (e.target.closest('.admcopy')) {
        const b = e.target.closest('.admcopy'), text = $('.admtext', host).value;
        let ok = false;
        try { await navigator.clipboard.writeText(text); ok = true; } catch (_) {}
        if (!ok) { const ta = $('.admtext', host); ta.focus(); ta.select(); try { ok = document.execCommand('copy'); } catch (__) {} }
        b.textContent = ok ? 'Copied!' : 'Please copy the text below';
        setTimeout(() => { b.textContent = 'Copy invite message'; }, 2000);
        return;
      }
      if (e.target.closest('.admdone')) { host.innerHTML = ''; host.onclick = null; if (afterDone) afterDone(); }
    };
  }

  function pill(u) {
    return u.must_change
      ? '<span class="admpill wait">Waiting for first sign-in</span>'
      : '<span class="admpill active">Active</span>';
  }
  async function loadList() {
    const host = $('#admlist');
    try {
      const users = await ftRpc('keith_list_users', {}) || [];
      host.innerHTML = '<div class="admrows">' + users.map(u => {
        const keith = String(u.username).trim().toLowerCase() === 'keith dudman';
        return '<div class="admrow" data-id="' + u.id + '">' +
          '<div class="admwho"><b>' + esc(u.username) + '</b>' + (keith ? ' <span class="admnote">(you)</span>' : '') + '<br>' +
            '<span class="admnote">Last sign-in: ' + (u.last_login ? esc(whenStr(u.last_login, true)) : 'never') + '</span></div>' +
          pill(u) +
          (keith ? '' : '<button class="btn small admreset" type="button">Reset password</button><span class="admconfirm" hidden>Give ' + esc(u.username) + ' a new starter password? <button class="btn small danger admresetok" type="button">Yes, reset</button> <button class="btn small admresetno" type="button">Cancel</button></span>') +
        '</div>';
      }).join('') + '</div>';
    } catch (err) {
      host.innerHTML = '<p class="admmsg bad">Could not load the accounts: ' + esc(err.message) + '</p>';
    }
  }
  $('#admlist').addEventListener('click', async e => {
    const row = e.target.closest('.admrow'); if (!row) return;
    if (e.target.closest('.admreset')) { $('.admreset', row).hidden = true; $('.admconfirm', row).hidden = false; return; }
    if (e.target.closest('.admresetno')) { $('.admreset', row).hidden = false; $('.admconfirm', row).hidden = true; return; }
    const ok = e.target.closest('.admresetok'); if (!ok) return;
    ok.disabled = true;
    try {
      const r = await ftRpc('keith_reset_user_password', { p_user_id: +row.dataset.id });
      if (!r || !r.ok) { alert((r && r.error) || 'Could not reset the password.'); ok.disabled = false; $('.admconfirm', row).hidden = true; $('.admreset', row).hidden = false; return; }
      const box = $('#admresetbox');
      box.innerHTML = inviteCard(r.username, r.temp_password, '', true);
      wireInvite(box, r.username, r.temp_password, true);
      $('#adminvite').innerHTML = '';
      loadList();
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (err) { alert('Could not reset the password: ' + err.message); ok.disabled = false; }
  });
  $('#admnew').addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('#admname').value.trim(), email = $('#admemail').value.trim(), msg = $('#admnewmsg');
    msg.classList.remove('bad');
    if (!name) { msg.textContent = "Please type the person's name."; return; }
    const btn = $('#admnew button[type=submit]'); btn.disabled = true; msg.textContent = 'Creating\u2026';
    try {
      const r = await ftRpc('keith_create_user', { p_username: name });
      if (!r || !r.ok) { msg.textContent = (r && r.error) || 'Could not create the account.'; msg.classList.add('bad'); return; }
      msg.textContent = '';
      const box = $('#adminvite');
      box.innerHTML = inviteCard(r.username, r.temp_password, email, false);
      wireInvite(box, r.username, r.temp_password, false);
      $('#admresetbox').innerHTML = '';
      $('#admname').value = ''; $('#admemail').value = '';
      loadList();
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (err) { msg.textContent = 'Could not create the account: ' + err.message; msg.classList.add('bad'); }
    finally { btn.disabled = false; }
  });

  const origSwitch = switchTab;
  switchTab = function (name, keepProfile) {
    origSwitch(name, keepProfile);
    if (name === 'admin') loadList();
  };
})();
