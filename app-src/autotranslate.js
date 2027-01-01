/* ================= Automatic English <-> Czech translation of family-written text =================
   Added 28 Dec 2026. Comments, edit-history summaries, What's New activity, one-language profile notes,
   source credits, photo captions and Unknown Photos notes/clues are shown in the language chosen at the
   top of the page (EN / CZ). Text already written in that language is left as it is.
   Translations come from the existing translate-memory Edge Function (Gemini, key kept server-side);
   if that cannot translate a text, the free MyMemory service is used. Results are cached in this browser,
   so each text is translated only once. The original wording is always kept and can be shown with one click.
   No API keys are used in the browser. */

/* Curated Czech versions of the existing edit-history summaries (shown instantly, no translation service needed). */
const UT_SEED = {
  "Resolved all three of Lenka Richter's problem reports (detached Anna Nedvědová's wrong parents and added easier editing for marriage dates, connecting unlinked relatives, and changing/removing parents). Thank you very much, Lenka, for your feedback!":
    'Vyřešena všechna tři hlášení od Lenky Richterové (odebráni špatní rodiče Anny Nedvědové a přidána snazší úprava dat sňatků, zařazování nezařazených příbuzných a změna či odebrání rodičů). Moc děkujeme, Lenko, za tvou zpětnou vazbu!',
  "Tidy Lenka Richterová's 27 Dec 2026 notes: formal marriage dates (Tomáš & Lenka 5.9.2009 Kladno; Miroslav & Alena Fink 14.9.1978; Alena & Petr Karfík 4.6.2005 Kladno; Karel Oplt & Anna Vlčková 1.2.1869), remove stale ??? placeholders, bilingual notes, attach Smečno 1846 birth scan to P344, with thanks to Lenka Richterová":
    'Upraveny poznámky Lenky Richterové z 27. 12. 2026: data sňatků zapsána do polí pro sňatek (Tomáš a Lenka 5. 9. 2009 Kladno; Miroslav a Alena Finkovi 14. 9. 1978; Alena a Petr Karfíkovi 4. 6. 2005 Kladno; Karel Oplt a Anna Vlčková 1. 2. 1869), odstraněny zastaralé zástupné znaky ???, dvojjazyčné poznámky, k P344 připojen sken smečenského záznamu o narození z roku 1846, s poděkováním Lence Richterové',
  "Move Miroslav Fink (P351) under mother Anna Nedvědová née Finková (P352) per Lenka's confirmation":
    'Miroslav Fink (P351) přesunut pod matku Annu Nedvědovou roz. Finkovou (P352) podle potvrzení Lenky',
  'Added Anna Finková as the wife of Miroslav Fink': 'Přidána Anna Finková jako manželka Miroslava Finka',
  'Add residence 26 Elmfield Road, Potters Bar to Cyril (P090) and Mabel (P091) Gilbert': 'Doplněno bydliště 26 Elmfield Road, Potters Bar, u Cyrila (P090) a Mabel (P091) Gilbertových',
  'Remove Donald T. Watson (P291) & note Edwin L. Watson (P290) assessment': 'Odstraněn Donald T. Watson (P291) a doplněno posouzení Edwina L. Watsona (P290)',
  'Record approx. death date c. 2021–2022 for James "Jim" Watson (P127); Keith (27 Dec 2026)': 'Zapsáno přibližné datum úmrtí kolem 2021–2022 u Jamese „Jima“ Watsona (P127); Keith (27. 12. 2026)',
  'Add nickname Jim to James Watson (P127) and update Lucy Watson (P362) with never married & est. birth c. 1966–1971; Keith (27 Dec 2026)': 'Doplněna přezdívka Jim u Jamese Watsona (P127) a upraven záznam Lucy Watsonové (P362): nikdy se nevdala, odhadované narození kolem 1966–1971; Keith (27. 12. 2026)',
  'Add Lucy Watson (P362) to Jim & Jean Watson (F045), plus Michael Watson (P129) Polish wife (P363) and son (P364) in F121; Keith (27 Dec 2026)': 'Přidána Lucy Watsonová (P362) k Jimovi a Jean Watsonovým (F045) a dále polská manželka (P363) a syn (P364) Michaela Watsona (P129) v rodině F121; Keith (27. 12. 2026)',
  'Add Graham Willsher (P359), first husband of Susan Willsher (P064), and their children Leanne Willsher (P360) and David Willsher (P361), family F120; Keith (27 Dec 2026)': 'Přidán Graham Willsher (P359), první manžel Susan Willsherové (P064), a jejich děti Leanne Willsherová (P360) a David Willsher (P361), rodina F120; Keith (27. 12. 2026)',
  'Add Sophie Dudman (P355), Jo Dudman (P356, wife of Uncle Bob, F119), Tom Mewes (P357) and Edward Mewes (P358); Heather Dearnley (P056) name cleanup; Ziggy (P057) and Ben Mewes (P054) confirmed by Keith (27 Dec 2026)': 'Přidáni Sophie Dudmanová (P355), Jo Dudmanová (P356, manželka strýce Boba, F119), Tom Mewes (P357) a Edward Mewes (P358); upraveno jméno Heather Dearnleyové (P056); Ziggy (P057) a Ben Mewes (P054) potvrzeni Keithem (27. 12. 2026)',
  "Tentative SOA Praha Fink lead (Jaroslav Fink 1875–1938, Újezd pod Kladnem) linked ??? above Miroslav Fink, with register scans; Keith's memory of Auntie Lily, Ernie and Rita Nash": 'Předběžná stopa Finkových ze SOA Praha (Jaroslav Fink 1875–1938, Újezd pod Kladnem) připojena ??? nad Miroslava Finka, se skeny matrik; Keithova vzpomínka na tetu Lily, Ernieho a Ritu Nashovou',
  'Verify Lenka Richterova Smecno 1844/1846 parish records (F085, P222, P223, P224, P341) + attach SOA Praha register scans': 'Ověřeny smečenské matriční záznamy z let 1844/1846 podle Lenky Richterové (F085, P222, P223, P224, P341) a připojeny skeny matrik SOA Praha',
  'Added Petr Karfík as the husband of Alena Karfíková': 'Přidán Petr Karfík jako manžel Aleny Karfíkové',
  'Added František Opplt as the husband of Anna Opplt': 'Přidán František Opplt jako manžel Anny Oppltové',
  'Added Anna Opplt as the mother of Karel Oplt': 'Přidána Anna Oppltová jako matka Karla Oplta',
  'Added Jan Podzimek as the husband of Anna Podzimková': 'Přidán Jan Podzimek jako manžel Anny Podzimkové',
  'Added Anna Podzimková as the mother of Anna Vlčková': 'Přidána Anna Podzimková jako matka Anny Vlčkové',
  'Deleted Anna Vlčková Vlček': 'Odstraněna Anna Vlčková Vlček',
  'Added Anna Vlčková Vlček as the wife of František Vlček': 'Přidána Anna Vlčková Vlček jako manželka Františka Vlčka',
  'Added František Vlček as the father of Václav Vlček': 'Přidán František Vlček jako otec Václava Vlčka',
  'Added Anna Vlčková as the mother of Václav Vlček': 'Přidána Anna Vlčková jako matka Václava Vlčka',
  'Show nicknames Pepa and Jirka on the Landa farm profiles (č.p. 39)': 'Zobrazeny přezdívky Pepa a Jirka na profilech statku Landových (č. p. 39)',
  'Landa farm Jemníky č.p. 39: Josef "Pepa", Věroslava, Jiří "Jirka", Monika and two daughters added (26 Dec 2026)': 'Statek Landových v Jemníkách č. p. 39: přidáni Josef „Pepa“, Věroslava, Jiří „Jirka“, Monika a dvě dcery (26. 12. 2026)',
  '26 Dec 2026: Richter parish records, occupations, life stories and historical photos': '26. 12. 2026: matriční záznamy Richterových, povolání, životní příběhy a historické fotografie',
  'Add 26 Dec 2026 research: Dudman, Moody, Kemish, Gilbert, Watson, Baker, Walker, Nash and early Czech lines': 'Doplněn výzkum z 26. 12. 2026: linie Dudman, Moody, Kemish, Gilbert, Watson, Baker, Walker, Nash a starší české linie',
  'Repair: restore full records of Elizabeth (P021) and Alan (P062), which the camping-photo note patch (#276) had replaced with notes-only records; camping-photo note kept': 'Oprava: obnoveny úplné záznamy Elizabeth (P021) a Alana (P062), které úprava s poznámkou o fotce z kempu (#276) nahradila záznamy obsahujícími jen poznámky; poznámka o fotce z kempu zachována',
  'Add vintage camping photo note to Alan George Dudman (P062) and Elizabeth Baker (P021)': 'Doplněna poznámka o staré fotce z kempu u Alana George Dudmana (P062) a Elizabeth Bakerové (P021)',
  'Mabel Constance (May) Gilbert née Watson: birth date 11 Dec 1913 confirmed (Keith)': 'Mabel Constance (May) Gilbertová roz. Watsonová: potvrzeno datum narození 11. 12. 1913 (Keith)',
  'Added Robbie Cox as a child of Lisa Moriarty': 'Přidán Robbie Cox jako dítě Lisy Moriartyové',
  'Added Lisa moriarty as a parent of Ryan Cox': 'Přidána Lisa Moriartyová jako rodič Ryana Coxe',
  'Cyril & May Gilbert: 50th wedding anniversary c. 1988 (provisional) (Keith)': 'Cyril a May Gilbertovi: 50. výročí svatby kolem 1988 (předběžně) (Keith)',
  'Cyril Henry Gilbert: went camping with Nan (May) (Keith)': 'Cyril Henry Gilbert: jezdil kempovat s babičkou (May) (Keith)',
  'Cyril Henry Gilbert: owned a motorbike with a sidecar (Keith)': 'Cyril Henry Gilbert: měl motorku s postranním vozíkem (Keith)',
  "Mum's photo album: Hilary's middle name Mavis, 1938 wedding at Northolt Church, 17 Jun 1970 wedding, Deirdre (Dee)": 'Maminčino fotoalbum: druhé jméno Hilary je Mavis, svatba 1938 v kostele v Northoltu, svatba 17. 6. 1970, Deirdre (Dee)',
  "Added 'New relatives from public records' page (unverified findings), at Keith's request": 'Přidána stránka „Noví příbuzní z veřejných záznamů“ (neověřené nálezy) na Keithovu žádost',
  "Scan 5 (Gilbert–Watson chart) people marked uncertain until checked against records, at Keith's request": 'Osoby ze skenu 5 (schéma Gilbert–Watson) označeny jako nejisté, dokud nebudou ověřeny podle záznamů, na Keithovu žádost',
  "Mabel's name: Mabel (May) Constance Watson; May is short for Mabel (Keith)": 'Jméno Mabel: Mabel (May) Constance Watsonová; May je zkratka jména Mabel (Keith)',
  "Mabel's full name set to Mabel May Constance Watson (Keith)": 'Celé jméno Mabel nastaveno na Mabel May Constance Watsonová (Keith)',
  "Mabel's name corrected: Mabel May, maiden surname Constance (Keith)": 'Opraveno jméno Mabel: Mabel May, rodné příjmení Constance (Keith)',
  "Chris = Christine Moriarty confirmed (previously married to Richard Moriarty, daughters Lisa and Gemma); Gemma's husband corrected from Kathy to Keith Gladwin": 'Potvrzeno, že Chris = Christine Moriartyová (dříve vdaná za Richarda Moriartyho, dcery Lisa a Gemma); manžel Gemmy opraven z Kathy na Keitha Gladwina',
  "Added Chris (Christine) as Alan Dudman's third wife, married 2002": 'Přidána Chris (Christine) jako třetí manželka Alana Dudmana, sňatek 2002',
  "Scan 5 (Gilbert–Watson chart) re-attributed to Mum, Hilary Tims (née Gilbert), at Keith's request": 'Sken 5 (schéma Gilbert–Watson) nově připsán mamince, Hilary Timsové (roz. Gilbertové), na Keithovu žádost',
  'Imported Dad’s scan 5 (Gilbert–Watson chart): 23 new people, 14 existing people updated': 'Importován tátův sken 5 (schéma Gilbert–Watson): 23 nových osob, 14 stávajících osob upraveno',
  'Spelling: old file “Malcom Pen”, Mum’s scan 5 “Malcolm Penn”.': 'Pravopis: starý soubor „Malcom Pen“, maminčin sken 5 „Malcolm Penn“.'
};
const UT_MON_BACK = { 'ledna': 'Jan', 'února': 'Feb', 'března': 'Mar', 'dubna': 'Apr', 'května': 'May', 'června': 'Jun', 'července': 'Jul', 'srpna': 'Aug', 'září': 'Sep', 'října': 'Oct', 'listopadu': 'Nov', 'prosince': 'Dec' };
function utSeedLookup(text) {
  const t = utNorm(text);
  if (UT_SEED[t]) return UT_SEED[t];
  // the page turns "27 Dec 2026" into "27. prosince 2026" and "c. 1988" into "kolem 1988" in Czech mode
  const back = t.replace(/\b(\d{1,2})\. (ledna|února|března|dubna|května|června|července|srpna|září|října|listopadu|prosince)\b\.?/g, (m, d, mo) => d + ' ' + UT_MON_BACK[mo])
    .replace(/\bkolem (?=\d)/g, 'c. ');
  return UT_SEED[back] || null;
}
const UT_CACHE_KEY = 'ft_tr_cache_v1';
const UT_SEL = ['.fb-comment', '.fsh-text', '.utext', '.note:not(.cz-note)', '.pv-note', 'span.src', '.phcap > b',
  '.up-note-body', '.up-card-hint', '.up-p-hint', '.up-card-title', '.up-p-title'].join(',');
const UT = { cache: null, pending: new Map(), failed: new Map(), queue: [], active: 0, timer: null, edgeDownUntil: 0 };

function utLoad() {
  if (UT.cache) return UT.cache;
  try { UT.cache = JSON.parse(localStorage.getItem(UT_CACHE_KEY) || '{}') || {}; } catch (_) { UT.cache = {}; }
  return UT.cache;
}
function utSave() {
  try {
    const keys = Object.keys(UT.cache);
    if (keys.length > 1500) keys.slice(0, keys.length - 1200).forEach(k => delete UT.cache[k]);
    localStorage.setItem(UT_CACHE_KEY, JSON.stringify(UT.cache));
  } catch (_) {}
}
function utHash(s) {
  let h1 = 0x811c9dc5, h2 = 0x01000193 ^ s.length;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619); h2 = Math.imul(h2 ^ c, 2246822519); }
  return (h1 >>> 0).toString(36) + (h2 >>> 0).toString(36) + ':' + s.length;
}
const utNorm = s => String(s || '').replace(/\s+/g, ' ').trim();

/* Language guess that is not fooled by Czech names (with diacritics) inside English sentences. */
const UT_EN = new Set(('the and of to was were is are in on at with for from by as his her their they he she it this that these those ' +
  'added add moved move married marriage born birth died death son daughter wife husband father mother brother sister child children ' +
  'family notes note photo photos tree recorded confirmed corrected updated removed deleted imported import research registered census ' +
  'about after before also which who whom whose been has have had not no new old first second under per thanks thank tidy remove ' +
  'record tentative lead scans scan attached attach assessment nickname residence approx est birthplace place date year years aged ' +
  'living lived parents parents\' grandmother grandfather great uncle aunt memory memories story stories wedding').split(' '));
const UT_CS = new Set(('a je jsem jsme jsi jste byl byla byli bylo na se si ze jako když ale taky také moc jeho její že který která které ' +
  'jsou není do od po při pro podle nebo jen už ještě tam tady kde kdo co narodil narodila narodil se zemřel zemřela vzal vzala ' +
  'syn dcera manžel manželka otec matka bratr sestra děti rodina poznámka doplnila doplnil potvrdila potvrdil svatba sňatek ' +
  'narozen narozena narození úmrtí bydlel bydlela pocházela pocházel měl měla mu jí ji ho jejich nich nichž tedy také ' +
  'matriky matrice záznam zápisu zápis roku letech let věku vdova vdovou svobodný přidal přidala opravil opravila').split(' '));
function utGuessLang(t) {
  const words = String(t || '').toLowerCase().replace(/https?:\/\/\S+/g, ' ').split(/[^a-záčďéěíňóřšťúůýž]+/).filter(Boolean);
  let en = 0, cs = 0;
  words.forEach(w => { if (UT_EN.has(w)) en++; if (UT_CS.has(w)) cs++; });
  if (cs > en) return 'cs';
  if (en > cs) return 'en';
  if (/[ěščřžůťďň]/i.test(t)) return 'cs';
  return null; // unknown (names, dates, short labels)
}
const utHasWords = t => (String(t || '').replace(/https?:\/\/\S+/g, ' ').match(/[A-Za-zÀ-ž]{2,}/g) || []).length >= 2;

function utCached(text) {
  const c = utLoad();
  const hit = c[utHash(text)];
  if (hit) return hit;
  const cs = utSeedLookup(text);
  if (cs) return { l: 'en', en: text, cs };
  return null;
}
function utStore(text, lang, en, cs) {
  const c = utLoad();
  c[utHash(text)] = { l: lang, en, cs, t: Date.now() };
  utSave();
}

async function utEdge(text) {
  if (!window.FT || Date.now() < UT.edgeDownUntil) throw new Error('edge unavailable');
  const token = localStorage.getItem(FT.tokenKey);
  if (!token) throw new Error('not signed in');
  const ctl = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = ctl ? setTimeout(() => ctl.abort(), 40000) : null;
  try {
    const r = await fetch(FT.url + '/functions/v1/translate-memory', {
      method: 'POST', signal: ctl ? ctl.signal : undefined,
      headers: { apikey: FT.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_token: token, text })
    });
    let body = null; try { body = await r.json(); } catch (_) {}
    if (r.status === 401 || r.status === 403) UT.edgeDownUntil = Date.now() + 10 * 60 * 1000;
    if (!r.ok || !body || !body.body_en || !body.body_cs) throw new Error((body && body.error) || ('HTTP ' + r.status));
    return body;
  } finally { if (timer) clearTimeout(timer); }
}

function utChunks(text, max) {
  const out = [];
  String(text).split('\n').forEach(line => {
    if (line.length <= max) { out.push(line); return; }
    let cur = '';
    line.split(/(?<=[.;:!?])\s+/).forEach(part => {
      while (part.length > max) {
        let cut = part.lastIndexOf(' ', max); if (cut < max * 0.5) cut = max;
        if (cur) { out.push(cur); cur = ''; }
        out.push(part.slice(0, cut)); part = part.slice(cut).replace(/^\s+/, '');
      }
      if ((cur + ' ' + part).trim().length > max) { out.push(cur); cur = part; }
      else cur = (cur ? cur + ' ' : '') + part;
    });
    if (cur) out.push(cur);
  });
  return out;
}
async function utMyMemoryChunk(q, from, to) {
  const u = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=' + from + '|' + to;
  const r = await fetch(u);
  const d = await r.json();
  const t = d && d.responseData && d.responseData.translatedText;
  if (!r.ok || !t || String(d.responseStatus) !== '200' || /QUERY LENGTH LIMIT|MYMEMORY WARNING/i.test(t)) throw new Error('mymemory failed');
  const ta = document.createElement('textarea'); ta.innerHTML = t; // decode &#39; etc.
  return ta.value.replace(/\u00a0/g, ' ');
}
async function utMyMemory(text, from) {
  const to = from === 'en' ? 'cs' : 'en';
  const chunks = utChunks(text, 450);
  const res = [];
  for (const c of chunks) res.push(c.trim() ? await utMyMemoryChunk(c, from, to) : c);
  // re-join: lines stay lines, split sentences within a line get spaces
  let out = '', li = 0;
  const lines = String(text).split('\n');
  const perLine = lines.map(l => utChunks(l, 450).length);
  perLine.forEach((n, i) => { out += (i ? '\n' : '') + res.slice(li, li + n).join(' '); li += n; });
  return out;
}

/* Returns {l, en, cs} for a text, translating it if needed. */
function utGet(text) {
  const hit = utCached(text);
  if (hit) return Promise.resolve(hit);
  if (UT.pending.has(text)) return UT.pending.get(text);
  const p = new Promise((resolve, reject) => { UT.queue.push({ text, resolve, reject }); utPump(); });
  UT.pending.set(text, p);
  p.then(() => UT.pending.delete(text), () => UT.pending.delete(text));
  return p;
}
function utPump() {
  while (UT.active < 2 && UT.queue.length) {
    const job = UT.queue.shift();
    UT.active++;
    utDo(job.text).then(job.resolve, job.reject).then(() => { UT.active--; utPump(); });
  }
}
async function utDo(text) {
  const guess = utGuessLang(text) || 'en';
  let lang = guess, en = '', cs = '';
  // Editors and admins use the site's own translator first, independent of the free MyMemory quota.
  const useEdgeFirst = typeof EDIT !== 'undefined' && EDIT.on && (EDIT.role === 'admin' || EDIT.role === 'editor');
  let triedEdge = false;
  if (text.length > 450 || (useEdgeFirst && window.FT && Date.now() >= UT.edgeDownUntil)) {
    triedEdge = true;
    try {
      const r = await utEdge(text);
      const e = String(r.body_en || '').trim(), c = String(r.body_cs || '').trim();
      if (utNorm(e) !== utNorm(c)) {
        lang = utGuessLang(text) || (r.lang_original === 'cs' ? 'cs' : 'en');
        en = lang === 'en' ? text : e;
        cs = lang === 'cs' ? text : c;
        en = lang === 'en' ? en : utPreserveUrls(text, en);
        cs = lang === 'cs' ? cs : utPreserveUrls(text, cs);
        utStore(text, lang, en, cs);
        return { l: lang, en, cs };
      }
    } catch (_) {}
  }
  // MyMemory first for short texts: a failed call there does not fill the browser console with errors.
  try {
    const other = await utMyMemory(text, lang);
    if (other && utNorm(other) !== utNorm(text)) { en = lang === 'en' ? text : other; cs = lang === 'cs' ? text : other; }
  } catch (_) {}
  if ((!en || !cs) && !(triedEdge && useEdgeFirst)) {
    try {
      const r = await utEdge(text);
      const e = String(r.body_en || '').trim(), c = String(r.body_cs || '').trim();
      if (utNorm(e) !== utNorm(c)) {
        lang = utGuessLang(text) || (r.lang_original === 'cs' ? 'cs' : 'en');
        en = lang === 'en' ? text : e;
        cs = lang === 'cs' ? text : c;
      }
    } catch (_) {}
  }
  const rec = { l: lang, en: en || text, cs: cs || text };
  if (lang === 'cs') rec.en = utPreserveUrls(text, rec.en);
  else rec.cs = utPreserveUrls(text, rec.cs);
  if ((lang === 'en' && utNorm(rec.cs) !== utNorm(text)) || (lang === 'cs' && utNorm(rec.en) !== utNorm(text))) utStore(text, rec.l, rec.en, rec.cs);
  else UT.failed.set(text, Date.now());
  return rec;
}

/* Keep source links exactly as written, even if a translation service changes or drops them. */
function utPreserveUrls(original, translated) {
  if (translated === original) return translated;
  const re = /https?:\/\/[^\s<>]+/g;
  const src = original.match(re) || [];
  if (!src.length || src.every(u => translated.includes(u))) return translated;
  const dst = translated.match(re) || [];
  if (dst.length === src.length) {
    let i = 0;
    return translated.replace(re, () => src[i++]);
  }
  const missing = src.filter(u => !translated.includes(u));
  return translated + '\n' + missing.join('\n');
}

/* ---------- showing translations in the page ---------- */
function utWant() { return (typeof ftIsCz === 'function' && ftIsCz()) ? 'cs' : 'en'; }
function utOriginalOf(el) {
  if (el.__utOrig !== undefined) return el.__utOrig;
  if (window.ftMapLinks) window.ftMapLinks.restoreForStorage(el);
  el.__utOrig = el.innerText.replace(/\u00a0/g, ' ');
  el.__utHtml = el.innerHTML;
  return el.__utOrig;
}
function utTextHtml(s) {
  const f = typeof linkifyText === 'function' ? linkifyText : (x => esc(x));
  return f(s).replace(/\n/g, '<br>');
}
function utEligible(el) {
  if (!el || el.closest('.trtext, .ut-ui, textarea')) return false;
  if (!el.getClientRects().length) return false; // only translate what is on screen (hidden tabs are skipped)
  // Closed details can still have client rectangles, but their innerText is empty until opened.
  for (let d = el.parentElement && el.parentElement.closest('details:not([open])'); d; d = d.parentElement && d.parentElement.closest('details:not([open])')) {
    const summary = Array.from(d.children).find(c => c.tagName === 'SUMMARY');
    if (!summary || !summary.contains(el)) return false;
  }
  if (el.matches('.up-note-body') && el.querySelector('button')) return false; // linked person name
  if (el.matches('.up-card-title, .up-p-title') && /^(Who is in this photo\?|Kdo je na této fotce\?)$/.test(el.textContent.trim())) return false;
  if (el.matches('.up-p-hint') && el.querySelector('b')) {
    // clue line starts with a "Clue:" label; handled through its own text
  }
  return true;
}
function utRender(el) {
  const orig = utOriginalOf(el);
  const text = orig.trim();
  const want = utWant();
  const state = el.__utState || '';
  if (!text || !utHasWords(text)) return;
  // bilingual "English / česky" captions already carry both languages
  if (text.indexOf(' / ') >= 0 && typeof ftBilingual === 'function' && ftBilingual(text, true) !== null) return; // already bilingual
  const rec = utCached(text);
  if (!rec) {
    const f = UT.failed.get(text);
    if (f && Date.now() - f < 5 * 60 * 1000) return;
    if (!UT.pending.has(text)) utGet(text).then(() => utSchedule(), () => utSchedule());
    return;
  }
  const translated = rec.l !== want ? (want === 'cs' ? rec.cs : rec.en) : text;
  const isTr = utNorm(translated) !== utNorm(text);
  const showOrig = !!el.__utShowOrig;
  const key = want + '|' + (isTr ? 1 : 0) + '|' + (showOrig ? 1 : 0);
  if (state === key) return;
  el.__utState = key;
  if (!isTr) {
    if (el.__utApplied) { el.innerHTML = el.__utHtml; el.__utApplied = false; }
    return;
  }
  const cz = want === 'cs';
  const label = showOrig ? (cz ? 'Zobrazit překlad' : 'Show translation') : (cz ? 'Zobrazit originál' : 'Show original');
  const from = rec.l === 'cs' ? (cz ? 'Přeloženo z češtiny' : 'Translated from Czech') : (cz ? 'Přeloženo z angličtiny' : 'Translated from English');
  const pre = el.matches('.fb-comment, .fsh-text, .pr-description');
  const shown = showOrig ? el.__utHtml : (pre ? linkifyText(translated) : utTextHtml(translated));
  el.innerHTML = '<span class="trtext ut-shown"' + (showOrig ? '' : ' lang="' + want + '"') + '>' + shown + '</span>' +
    '<span class="ut-ui trtext"> <span class="ut-from">' + (showOrig ? '' : from + ' · ') + '</span>' +
    '<button type="button" class="ut-btn" data-ut-toggle>' + label + '</button></span>';
  el.__utApplied = true;
}
function utScan() {
  let els;
  try { els = document.querySelectorAll(UT_SEL); } catch (_) { return; }
  els.forEach(el => { try { if (utEligible(el)) utRender(el); } catch (e) { console.warn('translate', e); } });
}
function utSchedule() {
  if (UT.timer) return;
  UT.timer = setTimeout(() => { UT.timer = null; utScan(); }, 120);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ut-toggle]');
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const el = b.closest(UT_SEL);
  if (!el) return;
  el.__utShowOrig = !el.__utShowOrig;
  el.__utState = '';
  utRender(el);
}, true);
// Expanding a collapsed section changes only the details element's open attribute.
document.addEventListener('toggle', e => {
  if (e.target.matches && e.target.matches('details[open]')) utSchedule();
}, true);
window.addEventListener('ft-lang', () => { document.querySelectorAll(UT_SEL).forEach(el => { el.__utState = ''; }); utSchedule(); });
new MutationObserver(() => utSchedule()).observe(document.documentElement, { childList: true, subtree: true });
utSchedule();
