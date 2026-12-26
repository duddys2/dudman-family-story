'use strict';
const D = Object.assign({}, window.APP_DATA); // Separate view container; the loaded records remain unchanged.
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P = new Map(D.people.map(p => [p.id, p]));
const FM = new Map(D.families.map(f => [f.id, f]));
const parentFam = {}, famsOf = {};
D.families.forEach(f => {
  f.children.forEach(c => { if (!parentFam[c]) parentFam[c] = f.id; });
  f.partners.forEach(p => { (famsOf[p] = famsOf[p] || []).push(f.id); });
});
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTHS_L = ['January','February','March','April','May','June','July','August','September','October','November','December'];

/* ---------- dates (the dataset keeps dates as written; this reads them) ---------- */
function yy(y) { y = +y; if (y >= 100) return y; return y > 26 ? 1900 + y : 2000 + y; }
function parseDate(raw) {
  if (!raw) return null;
  const s = String(raw).trim();
  const approx = /\?/.test(s);
  const t = s.replace(/\?/g, '').trim();
  let m;
  if ((m = t.match(/^(\d{1,2})[.\/ ]+(\d{1,2})[.\/ ]+(\d{2,4})$/))) return { d: +m[1], m: +m[2], y: yy(m[3]), approx, raw: s, twoDigit: m[3].length === 2 };
  if ((m = t.match(/^(\d{1,2})[.\/ ]+(\d{4})$/))) return { m: +m[1], y: +m[2], approx, raw: s };
  if ((m = t.match(/^(\d{4})$/))) return { y: +m[1], approx, raw: s };
  if ((m = t.match(/^(\d{1,2})[.\/ ]+(\d{1,2})[.\/ ]*$/))) return { d: +m[1], m: +m[2], approx, raw: s };
  const ym = s.match(/\b(1[5-9]\d{2}|20\d{2})\b/);
  if (ym) return { y: +ym[1], approx: approx || /c\.|before/.test(s), raw: s, custom: true };
  return { raw: s, approx };
}
function fmtDate(dt) {
  if (!dt) return '';
  if (dt.custom) return dt.raw;
  const q = dt.approx ? (String(dt.raw).includes('???') ? ' (???)' : ' (?)') : '';
  if (dt.y && dt.m && dt.d) return `${dt.d} ${MONTHS[dt.m - 1]} ${dt.y}${q}`;
  if (dt.y && dt.m) return `${MONTHS_L[dt.m - 1]} ${dt.y}${q}`;
  if (dt.y) return `${dt.y}${q}`;
  if (dt.m && dt.d) return `${dt.d} ${MONTHS_L[dt.m - 1]} (year not recorded)`;
  return dt.raw;
}
function dateOf(p, which) { return parseDate(p[which] && p[which].date); }
function yearOf(p, which) { const d = dateOf(p, which); return d && d.y ? d.y : null; }
function ageAt(b, d) {
  if (!b || !d || !b.y || !d.y) return null;
  let a = d.y - b.y;
  if (b.m && d.m && (d.m < b.m || (d.m === b.m && b.d && d.d && d.d < b.d))) a--;
  return a;
}
function lifeYears(p) {
  const b = dateOf(p, 'birth'), d = dateOf(p, 'death');
  const mark = x => String(x.raw).includes('???') ? '???' : (x.approx ? '?' : '');
  const by = b && b.y ? b.y + mark(b) : '', dy = d && d.y ? d.y + mark(d) : '';
  if (by && dy) return `${by}\u2013${dy}`;
  if (by) return `b. ${by}`;
  if (dy) return `d. ${dy}`;
  return '';
}

/* ---------- names ---------- */
function fullName(p) { return [p.given, p.middle, p.surname].filter(Boolean).join(' ') || '(unnamed)'; }
function displayName(p) {
  let n = fullName(p);
  if (p.maidenName && p.maidenName !== p.surname) n += ` (n\u00e9e ${p.maidenName})`;
  return n;
}
function cardName(p) {
  const mids = (p.middle || '').split(/\s+/).filter(Boolean);
  const mk = (full) => mids.map((w, i) => ((full && i === 0) || /[^A-Za-z\u00C0-\u024F]/.test(w)) ? w : w[0] + '.').join(' ');
  let l1 = [p.given, mk(true)].filter(Boolean).join(' ');
  if (l1.length > 19) l1 = [p.given, mk(false)].filter(Boolean).join(' ');
  let l2 = p.surname || '';
  if (p.maidenName && p.maidenName !== p.surname) l2 = l2 ? `${l2} (n\u00e9e ${p.maidenName})` : `n\u00e9e ${p.maidenName}`;
  const cut = (s, n) => s.length > n ? s.slice(0, n - 1) + '\u2026' : s;
  const uncertain = (l1 + ' ' + l2).includes('???');
  if (uncertain) {
    const clean = x => x.replace(/\s*\(\?\?\?\)/g, '').trim();
    return [cut(clean(l1) || '(unnamed)', 21), '??? ' + cut(clean(l2), 22)];
  }
  return [cut(l1 || '(unnamed)', 21), cut(l2, 26)];
}
function firstName(p) { return p.given || fullName(p); }
function findP(given, surname, midStart) {
  // Branch anchors are looked up by their fixed ids (built from the original dataset), so correcting a name never breaks the app.
  const key = [given, surname == null ? '' : surname, midStart || ''].join('|');
  if (typeof ANCHORS !== 'undefined' && ANCHORS[key] && P.get(ANCHORS[key])) return P.get(ANCHORS[key]);
  if (typeof SF !== 'undefined' && !sfAll() && typeof ANCHORS !== 'undefined' && ANCHORS[key] && !P.get(ANCHORS[key])) return undefined;
  return D.people.find(p => p.given === given && (!surname || p.surname === surname || p.maidenName === surname) && (!midStart || (p.middle || '').startsWith(midStart)));
}

/* ---------- confidence badges ---------- */
const LEVELS = {
  confirmed: ['Confirmed', 'confirmed'], probable: ['Probable', 'probable'], likely: ['Likely', 'likely'],
  uncertain: ['Uncertain', 'uncertain'], unlinked: ['No clear link', 'unlinked'],
  scans: ["From Dad's scans", 'scans'], mft: ['From the old tree file', 'mft'], keith: ['Told by Keith', 'keith'],
  corrected: ['Corrected by family', 'corrected'], added: ['Added by family', 'corrected']
};
function confKey(c) {
  const m = String(c || '').toLowerCase().match(/^(confirmed|probable|likely|uncertain|unlinked)/);
  return m ? m[1] : null;
}
function levelOf(p) {
  if (p.corrections && Object.keys(p.corrections).length) return 'corrected';
  if (p.addedBy) return 'added';
  const k = confKey(p.confidence);
  if (k) return k;
  const s = p.sources || [];
  if (s.includes('Keith')) return 'keith';
  if (s.some(x => x.startsWith("Dad's scan"))) return 'scans';
  return 'mft';
}
function badge(key, label) { const l = LEVELS[key] || [key, 'unlinked']; return `<span class="bd ${l[1]}">${esc(label || l[0])}</span>`; }
function srcLabel(s) { return s === 'MFT9 file' ? 'Old MacFamilyTree file' : s === 'Keith' ? 'Keith' : s === 'FreeBMD' ? 'FreeBMD (public index)' : s; }
function scanNo(s) { const m = /^Dad's scan (\d)/.exec(s); return m ? +m[1] : null; }
