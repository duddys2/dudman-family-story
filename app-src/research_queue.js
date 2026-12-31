/* ================= Research queue =================
   Jobs waiting to be done on the family tree, for Keith's bot and Alan's bot.
   To add or close a job, edit RQ_JOBS (newest first) and rebuild. */
const RQ_JOBS = [
  { id: 'RQ-1', status: 'open', pids: ['P219'],
    t: ['Find who Dorota Dandová married (1760s)', 'Zjistit, koho si vzala Dorota Dandová (60. léta 18. st.)'],
    d: ['Dorota Landová, born 1 Jan 1741 in Jemníky (daughter of Josef Landa and Anna Šímová), later used the surname Dandová, but no husband is recorded. Search the Pchery parish marriage registers for about 1756–1775 (SOA Praha, eBadatelna) for her marriage to a Danda.',
        'Dorota Landová, narozená 1. 1. 1741 v Jemníkách (dcera Josefa Landy a Anny Šímové), později užívala příjmení Dandová, ale manžel není zapsán. Prohledat oddací matriky farnosti Pchery z let asi 1756–1775 (SOA Praha, eBadatelna) a najít její sňatek s Dandou.'] },
  { id: 'RQ-2', status: 'open', pids: ['P207'],
    t: ['Connect Martin Landa to the Landa family', 'Připojit Martina Landu k rodu Landů'],
    d: ['Martin Landa died 17 Nov 1800 at Jemníky no. 9 and is not yet linked to anyone. Check the Pchery burial register for Nov 1800 (it often gives age and parents) and the baptism registers from about the 1730s to see how he fits Josef Landa’s Jemníky line.',
        'Martin Landa zemřel 17. 11. 1800 v Jemníkách č. 9 a zatím není s nikým propojen. Zkontrolovat matriku zemřelých farnosti Pchery za listopad 1800 (často uvádí věk a rodiče) a matriky narozených zhruba z 30. let 18. st., jak navazuje na jemnickou linii Josefa Landy.'] },
  { id: 'RQ-3', status: 'open', pids: ['P105', 'P106'],
    t: ['Remove two duplicate Moriarty cards', 'Odstranit dvě zdvojené karty Moriarty'],
    d: ['Brandon Shane Moriarty and Casey Gary Phillip Sparrow are leftover unlinked copies of Brandan Shane Moriarty and Casey Moriarty, who are now in the tree. Keith has agreed they can go. Also check whether Ryan Cox is still wrongly marked as unlinked.',
        'Brandon Shane Moriarty a Casey Gary Phillip Sparrow jsou nepropojené kopie osob Brandan Shane Moriarty a Casey Moriarty, které už v rodokmenu jsou. Keith souhlasil s jejich odstraněním. Zkontrolovat také, zda Ryan Cox není stále chybně označen jako nepropojený.'] },
  { id: 'RQ-4', status: 'open', pids: ['P130', 'P069', 'P420', 'P331'],
    t: ['Check the whole tree for duplicate people', 'Zkontrolovat celý rodokmen kvůli zdvojeným osobám'],
    d: ['Look for people entered twice (similar names, spellings or the same dates and parents), especially among the 73 people Alan added. Known pairs: Lisa Moriarty (two cards) and Jacob Long (two cards). Make a list of proposed merges for Keith to approve before anything is deleted.',
        'Najít osoby zapsané dvakrát (podobná jména, pravopis nebo stejná data a rodiče), hlavně mezi 73 osobami, které přidal Alan. Známé dvojice: Lisa Moriarty (dvě karty) a Jacob Long (dvě karty). Sestavit seznam navržených sloučení ke schválení Keithem, než se cokoli smaže.'] },
  { id: 'RQ-5', status: 'open', pids: [],
    t: ['Weekly tidy-up check', 'Týdenní kontrola pořádku'],
    d: ['Once a week: list anyone not linked into the tree, pick out interesting new facts from recent additions, and check that English and Czech notes match.',
        'Jednou týdně: vypsat osoby nepropojené s rodokmenem, vybrat zajímavé nové údaje z posledních přírůstků a zkontrolovat, že si anglické a české poznámky odpovídají.'] },
  { id: 'RQ-6', status: 'open', pids: [],
    t: ['Missing photos list', 'Seznam chybějících fotografií'],
    d: ['Make a list or tab of everyone who has no portrait yet, so family can upload photos quickly.',
        'Vytvořit seznam nebo záložku všech osob, které ještě nemají portrét, aby rodina mohla rychle nahrát fotografie.'] },
];
const rqCz = () => typeof window.ftGetLang === 'function' && window.ftGetLang() === 'cz';
const rqT = (en, cs) => rqCz() ? cs : en;
function rqName(pid) {
  try { const p = (typeof P !== 'undefined' && P.get) ? P.get(pid) : null; return p ? fullName(p) : pid; } catch (e) { return pid; }
}
function rqRender() {
  const w = $('#researchq'); if (!w) return;
  const open = RQ_JOBS.filter(j => j.status === 'open'), done = RQ_JOBS.filter(j => j.status !== 'open');
  const card = j => '<div class="rq-job" style="border:1px solid #d9c3a0;border-radius:10px;padding:12px 14px;margin:10px 0;background:#fffaf2">' +
    '<h3 style="margin:0 0 6px">' + esc(j.id) + ' · ' + esc(rqCz() ? j.t[1] : j.t[0]) +
    ' <span style="font-size:13px;font-weight:600;color:' + (j.status === 'open' ? '#a0522d' : '#2e7d32') + '">' + (j.status === 'open' ? rqT('Open', 'Otevřeno') : rqT('Done', 'Hotovo')) + '</span></h3>' +
    '<p style="margin:0 0 6px">' + esc(rqCz() ? j.d[1] : j.d[0]) + '</p>' +
    (j.pids.length ? '<div>' + j.pids.map(pid => '<button type="button" class="btn small rq-p" data-pid="' + esc(pid) + '">' + esc(rqName(pid)) + '</button>').join(' ') + '</div>' : '') + '</div>';
  w.innerHTML = '<h2>' + rqT('Research queue', 'Fronta výzkumu') + '</h2>' +
    '<p>' + rqT('Jobs waiting to be done on the family tree, shared by Keith’s bot and Alan’s bot. Whoever picks up a job reports the findings to Keith first; nothing is deleted or merged until Keith approves.',
      'Úkoly, které čekají na zpracování v rodokmenu, sdílené Keithovým a Alanovým botem. Kdo úkol převezme, nejdřív pošle zjištění Keithovi; nic se nesmaže ani nesloučí, dokud to Keith neschválí.') + '</p>' +
    open.map(card).join('') + (done.length ? '<h3>' + rqT('Finished', 'Dokončeno') + '</h3>' + done.map(card).join('') : '');
  w.querySelectorAll('.rq-p').forEach(b => b.addEventListener('click', () => { if (typeof openProfile === 'function') openProfile(b.dataset.pid); }));
  const bd = $('#rqcount'); if (bd) bd.textContent = open.length ? String(open.length) : '';
}
function rqBuildTab() {
  const nav = $('#tabs'), main = $('main');
  if (!nav || !main || $('#tab-researchq')) return;
  const nb = document.createElement('button');
  nb.dataset.tab = 'researchq'; nb.className = 'pr-manual rq-tab';
  nb.innerHTML = '<span class="rq-lbl"></span> <span class="badge" id="rqcount"></span>';
  const anchor = nav.querySelector('button[data-tab="questions"]');
  if (anchor) nav.insertBefore(nb, anchor); else nav.appendChild(nb);
  const sec = document.createElement('section');
  sec.id = 'tab-researchq'; sec.className = 'tab';
  sec.innerHTML = '<div class="wrap pr-manual" id="researchq"></div>';
  main.appendChild(sec);
  const lbl = () => { const l = nb.querySelector('.rq-lbl'); if (l) l.textContent = rqT('Research queue', 'Fronta výzkumu'); };
  lbl(); rqRender();
  window.addEventListener('ft-lang', () => { lbl(); rqRender(); });
}
function rqSafeBuild() { try { rqBuildTab(); } catch (e) { console.warn('research queue:', e); } }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rqSafeBuild); else rqSafeBuild();
