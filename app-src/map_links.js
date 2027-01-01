/* ================= Clickable places: Google Maps / Apple Maps =================
   Only annotates text already displayed. No tree data is changed. */
(function () {
  const cz = () => typeof window.ftGetLang === 'function' && window.ftGetLang() === 'cz';
  const tx = (en, cs) => typeof uxT === 'function' ? uxT(en, cs) : (cz() ? cs : en);
  const rx = s => s.replace(/[.*+?^$()|[\]\\]/g, '\\$&');

  // Regional context distinguishes villages and towns that share a name.
  const CZ_PLACES = {
    'Jemníky':'Kladno', 'Motyčín':'Kladno', 'Jedomělice':'Slaný', 'Kladno':'', 'Pomezí':'Polička',
    'Hnidousy':'Kladno', 'Banín':'Polička', 'Újezd pod Kladnem':'Kladno', 'Pchery':'Kladno',
    'Slaný':'Kladno', 'Onšovec':'Zruč nad Sázavou', 'Chabeřice':'Kutná Hora', 'Most':'',
    'Jedlová u Poličky':'', 'Studeněves':'Kladno', 'Buštěhrad':'Kladno', 'Tanvald':'Jablonec nad Nisou',
    'Debř':'Čáslav', 'Pohled':'Čáslav', 'Lavičné':'Polička', 'Dříň':'Kladno', 'Slatina':'Kladno',
    'Vinařice':'Kladno', 'Praha':'', 'Hřešice':'Kladno', 'Kvílice':'Slaný', 'Tuřany':'Slaný',
    'Smečno':'Kladno', 'Lužná':'Rakovník', 'Sobotka':'Jičín', 'Horka':'Čáslav', 'Horka II':'Čáslav',
    'Třebichovice':'Kladno', 'Minkovice':'Slaný', 'Podlusky':'Roudnice nad Labem', 'Rakovník':'',
    'Roudnice nad Labem':'', 'Jičín':'', 'Liboc':'Praha', 'Drnov':'Slaný', 'Želenice':'Slaný',
    'Polička':'', 'Zruč nad Sázavou':'', 'Horní Třešňovec':'', 'Řisuty':'Kladno', 'Švermov':'Kladno',
    'Prague':'', 'Londýn':'', 'Brno':'', 'Plzeň':'', 'Litomyšl':'', 'Kutná Hora':'', 'Čáslav':''
  };
  delete CZ_PLACES['Londýn'];
  const EN_PLACES = {
    'Barnet':'Hertfordshire', 'East Barnet':'Hertfordshire', 'Friern Barnet':'London', 'High Barnet':'Hertfordshire',
    'Lockerley':'Hampshire', 'Michelmersh':'Hampshire', 'Romsey':'Hampshire', 'Brighton':'East Sussex',
    'Kensington':'London', 'Stockbridge':'Hampshire', 'Shoreditch':'London', 'Oldland Common':'Gloucestershire',
    'Weston-super-Mare':'Somerset', 'Weston':'Somerset', 'Axbridge':'Somerset', 'Dean':'Hampshire',
    'East Dean':'Hampshire', 'West Dean':'Hampshire', 'Islington':'London', 'Edmonton':'London',
    'Eastbourne':'East Sussex', 'Pancras':'London', 'St Pancras':'London', 'Richmond upon Thames':'London',
    'Richmond':'Surrey', 'South Norwood':'London', 'Upper Norwood':'London', 'Streatham':'London',
    'Sidcup':'Kent', 'Hampstead':'London', 'Bitton':'Gloucestershire', 'Brentford':'London',
    'Bridgwater':'Somerset', 'Bromley':'London', 'Broughton':'Hampshire', 'Burnham-on-Sea':'Somerset',
    'Burnham on Sea':'Somerset', 'Burnham':'Somerset', 'Camberwell':'London', 'Chalk':'Dorset',
    'Chedzoy':'Somerset', 'Chelsea':'London', 'Croydon':'Surrey', 'Dibden Piraeus':'Hampshire',
    'Ealing':'London', 'Frenchmoor':'Hampshire', 'Fulham':'London', 'Hackney':'London', 'Hailsham':'Sussex',
    'Hammersmith':'London', 'Hatfield':'Hertfordshire', 'Hemel Hempstead':'Hertfordshire', 'Hendon':'London',
    'Highbridge':'Somerset', 'Houghton':'Hampshire', 'Isleworth':'London', 'Keynsham':'Somerset',
    'North Petherton':'Somerset', 'Northolt':'London', 'Paddington':'London', 'Pitton':'Wiltshire',
    'Sherfield English':'Hampshire', 'South Stoneham':'Hampshire', 'Southampton':'Hampshire',
    'St George Hanover Square':'London', 'Swindon':'Wiltshire', 'Taunton':'Somerset', 'Truro':'Cornwall',
    'Watford':'Hertfordshire', 'Wellow':'Hampshire', 'West Tytherley':'Hampshire', 'Woolwich':'London',
    'Geddington':'Northamptonshire', 'Alderbury':'Wiltshire', 'Newton Abbot':'Devon', 'Sutton':'London',
    'Bath':'Somerset', 'London':'', 'Potters Bar':'Hertfordshire', 'Holborn':'London', 'Green Lanes':'London',
    'Westminster':'London', 'Marylebone':'London', 'Norwich':'Norfolk', 'Bristol':'', 'Camden Town':'London',
    'Stoke Newington':'London', 'Ladbroke Crescent':'London', 'Herts':'', 'Hampshire':'',
    'Hertfordshire':'', 'Somerset':'', 'Gloucestershire':'', 'Sussex':'', 'East Sussex':'', 'West Sussex':'',
    'Surrey':'', 'Middlesex':'', 'Wiltshire':'', 'Dorset':'', 'Northamptonshire':'', 'Kent':'', 'Cornwall':'',
    'Greater London':'', 'Surrey Mid Eastern':'Surrey', 'Surrey North Eastern':'Surrey'
  };
  const OTHER = {
    'Italy':'Italy', 'Italie':'Italy', 'Itálie':'Italy', 'Užhorod':'Ukraine', 'Uzhhorod':'Ukraine',
    'Pembroke':'Wales', 'Newport, Monmouthshire':'Wales', 'Monmouthshire':'Wales',
    'Canada':'Canada', 'Kanada':'Canada', 'Czech Republic':'Czech Republic', 'Česká republika':'Czech Republic',
    'Česko':'Czech Republic', 'England':'England', 'Anglie':'England', 'Wales':'Wales', 'Scotland':'Scotland',
    'Ireland':'Ireland', 'United Kingdom':'United Kingdom', 'USA':'USA'
  };
  const INFLECTED = {
    'Jemníkách':'Jemníky', 'Jemníků':'Jemníky', 'Jemníkům':'Jemníky', 'Jemníky':'Jemníky',
    'Kladně':'Kladno', 'Kladna':'Kladno', 'Kladnem':'Kladno', 'Slaném':'Slaný', 'Slaného':'Slaný',
    'Pcherách':'Pchery', 'Pcherech':'Pchery', 'Pcher':'Pchery', 'Baníně':'Banín', 'Banína':'Banín', 'Banínu':'Banín',
    'Praze':'Praha', 'Prahy':'Praha', 'Prahu':'Praha', 'Motyčíně':'Motyčín', 'Motyčína':'Motyčín', 'Motyčínu':'Motyčín',
    'Smečně':'Smečno', 'Smečna':'Smečno', 'Jedomělicích':'Jedomělice', 'Jedomělic':'Jedomělice',
    'Hnidousích':'Hnidousy', 'Hnidous':'Hnidousy', 'Vinařicích':'Vinařice', 'Vinařic':'Vinařice',
    'Třebichovicích':'Třebichovice', 'Třebichovic':'Třebichovice', 'Londýně':'London', 'Londýna':'London',
    'Londýn':'London', 'Drnově':'Drnov', 'Drnova':'Drnov', 'Řisutech':'Řisuty', 'Buštěhradu':'Buštěhrad',
    'Studeněvsi':'Studeněves', 'Pomezí':'Pomezí', 'Onšovci':'Onšovec', 'Onšovce':'Onšovec'
  };
  const AMBIGUOUS = new Set(['Most','Dean','Chalk','Bath','Weston','Burnham','Horka','Drnov','Pohled','Richmond','Liberty']);

  const SKIP = '#eng-baselabels, .st-prow, a, button, summary, script, style, noscript, textarea, input, select, option, code, pre, header, #tabs, #privacy, .ft-topright, .search, #treebox, .card, .pill, .mt-card, [data-pid].plink, #editmodal, form, [contenteditable="true"], .fm-place, #fm-popover, #ph h3, h1, .ut-ui, .wntext, .wnhl, .jem-person, .card-literal-name';

  let personalNames = [], knownPairs = new Set(), localityCandidates = [], localityContext = null;
  let signature = '', dict = new Map(), pattern = null, localitySet = new Set(), streetContext = new Map();
  const processed = new WeakSet();
  const groups = new Set();
  const nodeGroup = new WeakMap();

  const STREET = () => /(\d{1,4}[a-zA-Z]?)\s+((?:[A-ZÀ-Ž][a-zà-ž'’-]*\s+){1,4})(Road|Street|Lane|Avenue|Close|Drive|Crescent|Terrace|Hill|Gardens|Grove|Square|Place|Rd|St)\b(?:\s+(?:West|East|North|South)\b)?/gu;

  function records() {
    const out = new Set();
    if (typeof SF_ORIGINAL !== 'undefined') {
      (SF_ORIGINAL.people || []).forEach(x => out.add(x));
      (SF_ORIGINAL.families || []).forEach(x => out.add(x));
    }
    if (typeof D !== 'undefined') {
      (D.people || []).forEach(x => out.add(x));
      (D.families || []).forEach(x => out.add(x));
    }
    if (typeof P !== 'undefined') P.forEach(x => out.add(x));
    if (typeof FM !== 'undefined') FM.forEach(x => out.add(x));
    return Array.from(out).filter(Boolean);
  }
  function eventsOf(x) {
    return ['birth','death','marriage','burial','baptism','christening','residence'].map(k => x[k]).filter(e => e && typeof e === 'object' && typeof e.place === 'string' && e.place.trim());
  }
  function hasWord(s, w) {
    if (!w) return false;
    return new RegExp('(?:^|[^\\p{L}\\p{N}])' + rx(w) + '(?:$|[^\\p{L}\\p{N}])', 'iu').test(s);
  }
  function baseOf(s) {
    return String(s).replace(/\s*\((?:registration district|matriční obvod|FreeBMD)\)/gi, '')
      .replace(/\s*\([^()]*\?[^()]*\)/g, '')
      .replace(/\?+/g, '').replace(/^at home,\s*/i, '').trim();
  }
  const REGIONS = new Set(['Herts','Hampshire','Hertfordshire','Somerset','Gloucestershire','Sussex','East Sussex','West Sussex','Surrey','Middlesex','Wiltshire','Dorset','Northamptonshire','Kent','Cornwall','Greater London','England','Anglie','Czech Republic','Česká republika','Česko','Wales','Scotland','Ireland','Canada','Kanada','United Kingdom','USA','British Columbia']);
  function isParentContext(current, next) {
    if(REGIONS.has(next))return true;
    const base=current.replace(/^(Czech|English).*/, '');
    const v=villageOf(cleanVillage(current));
    if(v && CZ_PLACES[v]===next)return true;
    const parts=current.split(',').map(x=>x.trim());
    const last=parts[parts.length-1];
    if(EN_PLACES[last]===next)return true;
    // Known pairs recorded in the tree, such as "St Mary, Michelmersh".
    return knownPairs.has(current+', '+next) || knownPairs.has(last+', '+next);
  }
  function cleanVillage(s){return s;}
  function locality(s, allowLoose) {
    // Take only following comma-separated locality names, never the rest of a sentence.
    let consumed='',rest=s;

    for(let i=0;i<4;i++){
      const sep=/^(?:,\s*|\/)/.exec(rest);
      if(!sep)break;
      const tail=rest.slice(sep[0].length);
      let chosen='';
      // Longest known locality, without crossing sentence punctuation.
      for(const k of localityCandidates){
        if(tail.startsWith(k) && !/^[\p{L}\p{N}_]/u.test(tail.slice(k.length))){
          // Don't consume the next entry in a list of addresses.
          if(/^\s+(?:no\.|č\.|čp\.|\d)/u.test(tail.slice(k.length)))continue;
          chosen=k;break;
        }
      }
      if(!chosen && allowLoose && i<=1){
        const m=/^[A-ZÀ-Ž][\p{L}'’-]*(?:\s+[A-ZÀ-Ž][\p{L}'’-]*){0,2}/u.exec(tail);
        if(m){
          const name=m[0];
          if(!/^(RG|Born|Died|Married|The|And|With|His|Her|Their|He|She|They|After|Before|In|At|January|February|March|April|May|June|July|August|September|October|November|December|Q\d|FreeBMD|FreeREG|Probate|Possibly|Probably)\b/.test(name)){
            const after=tail.slice(name.length);
            if(!after || /^(?:[,.;:!?)\n\]}'’"]|\s*$)/.test(after) || (/^\s+\p{Ll}/u.test(after)&&!/\s/.test(name)))chosen=name;
          }
        }
      }
      if(!chosen)break;
      chosen=chosen.trim();
      if(!allowLoose && localityContext!==null && !isParentContext(localityContext+(consumed? ', '+consumed.replace(/^[\s,\/]+/,'').replace(/\s*,\s*/g,', '):''),chosen))break;
      consumed+=sep[0]+chosen;
      rest=tail.slice(chosen.length);
    }
    return consumed;
  }

  function cleanQuery(raw) {
    let q = baseOf(raw);
    if (INFLECTED[q]) q = INFLECTED[q];
    if (/^Surrey North Eastern.*Sidcup, Kent/.test(q)) q = 'Sidcup, Kent';
    q = q.replace(/\s*\((?:Pchery parish|works hospital|Horka II)\)/g, '')
      .replace(/^Stoke \(well Norwich\)\s*/, '')
      .replace(/\s+(?:registration district|district)$/i, '')
      .replace(/\s+district(?=,)/i, '')
      .replace(/^Obvod\s+/i, '')
      .replace(/Sidcup\/Kent/g, 'Sidcup, Kent');
    // Czech and English forms of a house number.
    q = q.replace(/\s+(?:no\.|nos\.|č\.\s*p\.|č\.p\.|čp\.|č\.)\s*(?=\d)/gi, ' ');
    const first = /^([\p{L}]+)(.+)$/u.exec(q);
    if (first && INFLECTED[first[1]] && /^\s+\d/.test(first[2])) q = INFLECTED[first[1]] + first[2];
    q = q.replace(/^Banín\s*-\s*Bohnau\b/, 'Banín')
      .replace(/^Debř\s*-\s*Pohled\b/, 'Debř - Pohled')
      .replace(/^Lužná (\d+) u Rakovníka$/, 'Lužná $1, Rakovník')
      .replace(/^Sobotka (\d+) okr\. Jičín$/, 'Sobotka $1, Jičín')
      .replace(/,?\s*okr\.\s*/g, ', ')
      .replace(/^Slaný nemocnice$/, 'Nemocnice Slaný')
      .replace(/^Slaný (\d+) nemocnice$/, 'Slaný $1')
      .replace(/^Tyneke Hosp Truro$/, 'Tyneke Hospice, Truro');
    // Historical records sometimes name two houses; search for the first one.
    if (villageOf(q)) q = q.replace(/(\d),\s*\d+$/, '$1');
    q = q.replace(/,\s*,/g, ', ').replace(/\s{2,}/g, ' ').replace(/^[\s,;]+|[\s,;]+$/g, '');
    return q;
  }
  function villageOf(q) {
    const keys = Object.keys(CZ_PLACES).sort((a,b) => b.length-a.length);
    for (const k of keys) {
      if (q === k || (q.startsWith(k) && /^[\s,(-]/.test(q.slice(k.length)))) return k;
    }
    const f = q.split(/[\s,]/)[0];
    return INFLECTED[f] || null;
  }
  function explicitCountry(q) {
    for (const [k,v] of Object.entries(OTHER)) {
      if (['Italy','Italie','Itálie','Užhorod','Uzhhorod','Pembroke','Newport, Monmouthshire','Monmouthshire'].includes(k)) continue;
      if (hasWord(q,k)) return v;
    }
    return null;
  }
  function queryFor(raw) {
    let q = cleanQuery(raw);
    if (!q || /^(unknown|not recorded|neznám[éoa]|neuvedeno|n\/a|-)$/i.test(q)) return '';
    if (explicitCountry(q)) return q;
    for (const [k,c] of Object.entries(OTHER)) {
      if (['Italy','Italie','Itálie','Užhorod','Uzhhorod','Pembroke','Newport, Monmouthshire','Monmouthshire'].includes(k) && hasWord(q,k)) {
        if (k === 'Užhorod') q = q.replace('Užhorod','Uzhhorod');
        return q === c ? q : q + ', ' + c;
      }
    }
    const village = villageOf(q);
    if (village && village !== 'Prague') {
      const region = CZ_PLACES[village];
      if (region && !hasWord(q, region)) q += ', ' + region;
      return q + ', Czech Republic';
    }
    if (village === 'Prague') return q + ', Czech Republic';
    const en = Object.keys(EN_PLACES).sort((a,b) => b.length-a.length);
    const parts=q.split(',').map(x=>x.trim()).reverse();
    let chosen=null;
    for(const part of parts){
      chosen=en.find(k=>part===k)||null;
      if(chosen)break;
    }
    if(!chosen)chosen=en.find(k=>hasWord(q,k))||null;
    for (const k of (chosen?[chosen]:[])) {
      if (hasWord(q,k)) {
        const region = EN_PLACES[k];
        const alreadyRegion = Object.keys(EN_PLACES).some(c => ['Herts','Hampshire','Hertfordshire','Somerset','Gloucestershire','Sussex','Surrey','Middlesex','Wiltshire','Dorset','Northamptonshire','Kent','Cornwall','Greater London'].includes(c) && hasWord(q,c));
        if (region && !alreadyRegion && !hasWord(q,region)) {
          // For a street address, the locality after the street is the relevant one.
          q += ', ' + region;
        }
        return q + ', England';
      }
    }
    if (/^(?:[A-ZÀ-Ž][\p{L}-]*\s*)+$/u.test(q) && /[áčďéěíňóřšťúůýž]/i.test(q)) return q + ', Czech Republic';
    return q;
  }

  function streetQuery(raw, enclosingText) {
    let q = raw.replace(/\s*\/\s*/g, ', ');
    const m = STREET().exec(q);
    const street = m ? m[0] : q;
    const norm = street.toLowerCase().replace(/\brd\b/g,'road').replace(/\bst\b/g,'street');
    let contextual = queryFor(q);
    const after = q.slice(street.length);
    // Determine country from the locality following the street, not from a street named e.g. London Road or Surrey Street.
    if (after.trim()) {
      const loc = after.replace(/^[\s,]+/, '');
      const lq = queryFor(loc);
      if (/,( England|Czech Republic|Wales|Canada)$/.test(lq)) return street + ', ' + lq;
      return street + ', ' + loc + ', England';
    }
    let contexts = streetContext.get(norm);
    if (!contexts || !contexts.size) {
      const streetName=norm.replace(/^\d+[a-z]?\s+/,'');
      const combined=new Set();
      streetContext.forEach((vals,key)=>{
        if(key.replace(/^\d+[a-z]?\s+/,'')===streetName)vals.forEach(v=>combined.add(v.split(',')[0].trim()));
      });
      if(combined.size===1)contexts=combined;
    }
    if (contexts && contexts.size === 1) {
      const loc = Array.from(contexts)[0];
      const lq = queryFor(loc);
      return street + ', ' + (/,( England|Wales)$/.test(lq) ? lq : lq + ', England');
    }
    if (enclosingText) {
      const idx=enclosingText.indexOf(raw);
      let nearby='';
      if(idx>=0){
        const before=enclosingText.slice(0,idx).split(/[;\n]|\.\s+(?=[A-ZÀ-Ž])/u).pop();
        const after=enclosingText.slice(idx+raw.length).split(/[;\n]|\.\s+(?=[A-ZÀ-Ž])/u)[0];
        nearby=(before||'')+' '+(after||'');
      }
      const keys=Object.keys(EN_PLACES).sort((a,b)=>b.length-a.length);
      const candidates=keys.filter(k=>!REGIONS.has(k)&&hasWord(nearby,k));
      if(candidates.length===1)return street+', '+queryFor(candidates[0]);
    }
    return contextual.endsWith('England') ? contextual : contextual + ', England';
  }

  function refresh() {
    const recs = records();
    const places = new Set();
    recs.forEach(x => eventsOf(x).forEach(e => places.add(e.place.trim())));
    const sig = Array.from(places).sort().join('\u0001') + '|' + recs.length;
    if (sig === signature && pattern) return false;
    signature = sig;
    dict = new Map();
    const add = (name, info) => {
      if (!name || typeof name !== 'string') return;
      name = name.trim();
      if (name.length < 3 || /^(unknown|not recorded|neznámé|neuvedeno|\?+)$/i.test(name)) return;
      if (!dict.has(name)) dict.set(name, info || { canonical:name });
    };
    Object.keys(CZ_PLACES).forEach(k => add(k,{canonical:k, village:true}));
    Object.entries(INFLECTED).forEach(([k,v]) => add(k,{canonical:v, village:!!CZ_PLACES.hasOwnProperty(v) || Object.prototype.hasOwnProperty.call(CZ_PLACES,v)}));
    Object.keys(EN_PLACES).forEach(k => add(k));
    Object.keys(OTHER).forEach(k => add(k));
    if (typeof ENGLAND_DATA !== 'undefined') {
      (ENGLAND_DATA.places || []).forEach(p => {
        const county = p.county && p.county.en ? p.county.en : '';
        ['en','cs'].forEach(l => {
          const n = p.name && p.name[l]; if (!n) return;
          let canonical = p.name.en.replace(/\s+district$/i,'').replace(/^Obvod\s+/,'');
          canonical = canonical.split(/\s+&\s+|,\s*/)[0].replace(/\s*\(.*\)$/,'');
          add(n,{canonical: canonical + (county && !hasWord(canonical,county.split(' / ')[0]) ? ', ' + county.split(' / ')[0] : '') + ', England'});
        });
        const en = p.name && p.name.en || '';
        en.split(/\s+&\s+|,\s*/).forEach(part => {
          part=part.trim();
          if (part && !/[()]/.test(part)) {
            const simple=part.replace(/\s+district$/i,'');
            if (!EN_PLACES[simple]) EN_PLACES[simple] = county.split(' / ')[0];
            add(simple);
          }
        });
      });
    }
    if (typeof ST_VILLAGES !== 'undefined') ST_VILLAGES.forEach(v => {
      const n=(v.name||'').split(/\s*\(|,\s*/)[0];
      if (n && !dict.has(n)) {
        CZ_PLACES[n] = '';
        add(n,{canonical:n,village:true});
      }
    });
    places.forEach(p => {
      add(p,{canonical:p, full:true});
      const translated=p.replace(/\(registration district\)/g,'(matriční obvod)');
      if(translated!==p) add(translated,{canonical:p,full:true});
      const b=baseOf(p);
      if(b!==p) add(b,{canonical:b,full:true});
      const simple=b.replace(/\s*\([^()]*\)/g,'').replace(/\s+district(?=,|$)/gi,'').trim();
      add(simple,{canonical:simple,full:true});
      // Derive additional localities from newly edited "Town, County" records.
      const parts=simple.split(',').map(s=>s.trim());
      if(parts.length>1) parts.forEach(part=>{
        if (!part || /\d/.test(part) || /^at home$/i.test(part) || /^St\.?\s/i.test(part)) return;
        if(!dict.has(part)) {
          const country=explicitCountry(simple);
          if(country || EN_PLACES[parts[parts.length-1]] !== undefined) add(part,{canonical:part+', '+parts.slice(1).filter(x=>x!==part).join(', ')});
        }
      });
    });
    // A bare village remains extensible even if it was also stored as a full place.
    dict.forEach((v,k)=>{
      const c=INFLECTED[k]||k;
      if(Object.prototype.hasOwnProperty.call(CZ_PLACES,c)) { v.village=true; if(!INFLECTED[k]) v.village=true; }
    });
    localitySet=new Set(dict.keys());
    knownPairs=new Set();
    places.forEach(p=>{
      const parts=baseOf(p).split(',').map(x=>x.trim());
      for(let i=0;i<parts.length-1;i++){
        knownPairs.add(parts[i]+', '+parts[i+1]);
        knownPairs.add(parts.slice(0,i+1).join(', ')+', '+parts[i+1]);
      }
    });
    REGIONS.forEach(k=>localitySet.add(k));
    localityCandidates=Array.from(localitySet).filter(k=>k && !/\d|[?()]/.test(k) && !k.includes(',')).sort((a,b)=>b.length-a.length);
    const pn=new Set();
    recs.forEach(x=>{
      if(!x.given)return;
      [x.surname,x.maidenName].filter(Boolean).forEach(sn=>{
        [ [x.given,sn].join(' '), [x.given,x.middle,sn].filter(Boolean).join(' ') ].forEach(n=>{
          const words=n.split(/\s+/);
          if(words.some(w=>dict.has(w)) || dict.has(n))pn.add(n);
        });
      });
    });
    personalNames=Array.from(new Set(Array.from(pn).map(n=>n.replace(/\s*\(\?+\)|\?+/g,'').trim()).filter(n=>n.includes(' '))));
    streetContext=new Map();
    recs.forEach(x=>{
      const texts=[x.notes,x.notesEn].filter(t=>typeof t==='string');
      (Array.isArray(x.publicRecords)?x.publicRecords:[]).forEach(r=>{if(r&&typeof r.detail==='string')texts.push(r.detail);});
      texts.forEach(t=>{
        const re=STREET(); let m;
        while((m=re.exec(t))) {
          const end=m.index+m[0].length;
          const loc=locality(t.slice(end),true);
          if(!loc) continue;
          const norm=m[0].toLowerCase().replace(/\brd\b/g,'road').replace(/\bst\b/g,'street');
          if(!streetContext.has(norm)) streetContext.set(norm,new Set());
          streetContext.get(norm).add(loc.replace(/^[\s,\/]+/,''));
        }
      });
    });
    const keys=Array.from(dict.keys()).sort((a,b)=>b.length-a.length || a.localeCompare(b));
    pattern=new RegExp('(?<![\\p{L}\\p{N}_])(?:'+keys.map(rx).join('|')+')(?![\\p{L}\\p{N}_])','gu');
    return true;
  }

  function matches(text, parent) {
    const found=[];
    const blocked=[];
    const lower=text;
    personalNames.forEach(n=>{
      let i=lower.indexOf(n);
      while(i>=0){blocked.push([i,i+n.length]);i=lower.indexOf(n,i+n.length);}
    });
    const url=/(?:https?:\/\/|www\.)[^\s]+|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g;
    let m;
    while((m=url.exec(text))) blocked.push([m.index,m.index+m[0].length]);
    const overlaps=(a,b,list)=>list.some(x=>a<(x.end!==undefined?x.end:x[1])&&b>(x.start!==undefined?x.start:x[0]));

    // Street addresses take precedence, including numbered streets that contain a town name.
    const sr=STREET();
    while((m=sr.exec(text))) {
      const start=m.index;
      if(start>0 && /[\p{L}\p{N}_]/u.test(text[start-1])) continue;
      if(/^(?:1[5-9]\d\d|20\d\d)$/.test(m[1])) continue;
      let end=start+m[0].length;
      if(end<text.length && /[\p{L}\p{N}_]/u.test(text[end])) continue;
      let loc=locality(text.slice(end),true);
      if(!loc) {
        const tail=text.slice(end);
        if(tail.startsWith(' ')) {
          for(const k of Object.keys(EN_PLACES).sort((a,b)=>b.length-a.length)) {
            if(tail.startsWith(' '+k) && !/^[\p{L}\p{N}_]/u.test(tail.slice(k.length+1))) {loc=' '+k;break;}
          }
        }
      }
      end+=loc.length;
      const raw=text.slice(start,end);
      if(!overlaps(start,end,blocked)) found.push({start,end,query:streetQuery(raw,text)});
    }

    // Stored full addresses also take priority.
    pattern.lastIndex=0;
    const dm=[];
    while((m=pattern.exec(text))) dm.push({start:m.index,end:m.index+m[0].length,name:m[0]});
    dm.forEach(d=>{
      if(overlaps(d.start,d.end,blocked)) return;
      const info=dict.get(d.name);
      let start=d.start,end=d.end, canonical=info.canonical;
      if(info.village) {
        const tail=text.slice(end);
        const hm=/^(?:,?\s+(no\.|nos\.|č\.\s*p\.|č\.p\.|čp\.|č\.)\s*|\s+|(?:,\s*)?čp\.\s*)(\d{1,4}(?:\/\d{1,4})?[a-z]?)(?![\p{L}\p{N}_]|[-–]\d|\.\d)/iu.exec(tail);
        if(hm) {
          const num=parseInt(hm[2],10);
          const marked=!!hm[1] || /čp/.test(hm[0]);
          if(marked || !(num>=1500 && num<=2099)) {
            end+=hm[0].length;
            canonical=(INFLECTED[d.name]||d.name)+' '+hm[2];
          }
        }
      }
      if(!info.full || !/[,?]/.test(d.name)) {
        localityContext=INFLECTED[d.name]||d.name;
        // House numbers don't change which region contains the village.
        const loc=locality(text.slice(end),false);
        localityContext=null;
        if(loc) {end+=loc.length;canonical+=loc;}
      }
      // Do not split possessive names or hyphenated compounds.
      if(start>0 && text[start-1]==='-' && /[\p{L}]/u.test(text[start-2]||'')) return;
      if(text[end]==='-' && /[\p{L}]/u.test(text[end+1]||'')) {
        if(!info.full) return;
      }
      if(AMBIGUOUS.has(d.name) && end===d.end) {
        const before=text.slice(0,start);
        const whole=text.trim()===d.name;
        const contextual=/(?:\b(?:in|at|near|from|to|of|v|ve|z|ze|do|u|na|obec|village|town)|\s*[,(:])\s*$/iu.test(before);
        const following=/^\s+(?:parish|district|church|chapel|\(registration district\)|\(matriční obvod\))/i.test(text.slice(end));
        if(!whole && !contextual && !following && !parent.closest('.eng-panelhead')) return;
      }
      // Counties and countries are still valid places when displayed on their own.
      if(overlaps(start,end,found)) {
        // Prefer a longer stored full place over a partial street match.
        const conflicts=found.filter(f=>start<f.end&&end>f.start);
        if(info.full && conflicts.every(f=>start<=f.start&&end>=f.end&&(end-start)>(f.end-f.start))) {
          conflicts.forEach(f=>found.splice(found.indexOf(f),1));
        } else return;
      }
      let query=queryFor(canonical);
      // A translated or short event value should retain the uncertainty marker outside the link.
      if(INFLECTED[d.name] && end===d.end) query=queryFor(INFLECTED[d.name]);
      if(query) found.push({start,end,query});
    });
    return found.sort((a,b)=>a.start-b.start);
  }

  function skipped(el) {
    if(!el || el.namespaceURI!=='http://www.w3.org/1999/xhtml') return true;
    if(el.closest(SKIP)) return true;
    return false;
  }

  function restore(g) {
    groups.delete(g);
    const s=g.start,e=g.end;
    if(!s.parentNode || s.parentNode!==e.parentNode) return false;
    const parent=s.parentNode;
    let n=s.nextSibling, text='', found=false;
    const remove=[s];
    while(n) {
      if(n===e){found=true;remove.push(n);break;}
      text+=n.textContent;remove.push(n);n=n.nextSibling;
    }
    if(!found)return false;
    if(anchor && remove.some(x=>x===anchor || x.contains(anchor))) close(false);
    const focus=document.activeElement && remove.some(x=>x===document.activeElement || x.contains(document.activeElement));
    g.original.nodeValue=text;
    parent.insertBefore(g.original,s);
    remove.forEach(x=>{if(x.parentNode)x.parentNode.removeChild(x);});
    processed.delete(g.original);
    if(focus) g.restoreFocus=true;
    return true;
  }

  function annotate(node) {
    if(!node || node.nodeType!==3 || !node.parentElement) return;
    const parent=node.parentElement;
    if(skipped(parent)) return;
    if(processed.has(node)) return;
    processed.add(node);
    if(!node.nodeValue || !/[\p{L}]/u.test(node.nodeValue)) return;
    // Translate the complete text node first, so splitting it cannot prevent a translation.
    if(typeof ftApplyText==='function') ftApplyText(node);
    const text=node.nodeValue;
    const ms=matches(text,parent);
    if(!ms.length)return;
    const frag=document.createDocumentFragment();
    const start=document.createComment(''),end=document.createComment('');
    const g={original:node,start,end};
    frag.appendChild(start);
    let pos=0;
    const links=[];
    ms.forEach(m=>{
      if(m.start>pos){const t=document.createTextNode(text.slice(pos,m.start));processed.add(t);nodeGroup.set(t,g);frag.appendChild(t);}
      const a=document.createElement('span');
      a.className='fm-place';
      a.setAttribute('role','button');
      a.setAttribute('tabindex','0');
      a.setAttribute('aria-haspopup','dialog');
      a.setAttribute('aria-expanded','false');
      a.dataset.fmQuery=m.query;
      const t=document.createTextNode(text.slice(m.start,m.end));
      a.appendChild(t);processed.add(t);nodeGroup.set(t,g);nodeGroup.set(a,g);
      frag.appendChild(a);links.push(a);
      pos=m.end;
    });
    if(pos<text.length){const t=document.createTextNode(text.slice(pos));processed.add(t);nodeGroup.set(t,g);frag.appendChild(t);}
    // Preserve a single flex/grid item when a text node is split into several parts.
    const display=getComputedStyle(parent).display;
    if((display==='flex'||display==='inline-flex'||display==='grid'||display==='inline-grid') && frag.childNodes.length>2) {
      const wrapper=document.createElement('span');
      wrapper.className='fm-text';
      while(start.nextSibling)wrapper.appendChild(start.nextSibling);
      frag.appendChild(wrapper);
    }
    frag.appendChild(end);
    parent.replaceChild(frag,node);
    groups.add(g);
  }

  function scan(root) {
    if(!root)return;
    if(root.nodeType===3){annotate(root);return;}
    if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
    if(root.nodeType===1 && skipped(root))return;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];let n;
    while((n=w.nextNode())) if(!processed.has(n))nodes.push(n);
    nodes.forEach(annotate);
  }

  let pop=null,anchor=null;
  function close(returnFocus) {
    if(!pop)return;
    const old=anchor;
    pop.remove();pop=null;anchor=null;
    if(old){old.setAttribute('aria-expanded','false');if(returnFocus&&old.isConnected)old.focus({preventScroll:true});}
  }
  function position() {
    if(!pop||!anchor)return;
    if(!anchor.isConnected||!anchor.getClientRects().length){close(false);return;}
    const r=anchor.getBoundingClientRect();
    const vw=document.documentElement.clientWidth||window.innerWidth, vh=window.innerHeight;
    if(vw<=600) {
      pop.style.left='12px';pop.style.right='12px';pop.style.top='auto';pop.style.bottom='calc(12px + env(safe-area-inset-bottom, 0px))';
      return;
    }
    const w=pop.offsetWidth,h=pop.offsetHeight;
    const left=Math.max(8,Math.min(r.left,vw-w-8));
    let top=r.bottom+6;
    if(top+h>vh-8)top=Math.max(8,r.top-h-6);
    pop.style.left=left+'px';pop.style.top=top+'px';
  }
  function open(a) {
    const was=anchor;
    close(false);
    if(was===a)return;
    anchor=a;
    const q=a.dataset.fmQuery;
    pop=document.createElement('div');
    pop.id='fm-popover';pop.className='pr-manual';
    pop.setAttribute('role','dialog');
    pop.setAttribute('aria-label',tx('Open in maps','Otevřít v mapách'));
    const head=document.createElement('div');head.className='fm-head';
    const title=document.createElement('div');title.className='fm-title';title.textContent=q;
    const x=document.createElement('button');x.type='button';x.className='fm-close';x.textContent='×';
    x.setAttribute('aria-label',tx('Close','Zavřít'));
    head.append(title,x);pop.appendChild(head);
    [
      [tx('Google Maps','Mapy Google'),'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q)],
      [tx('Apple Maps','Apple Mapy'),'https://maps.apple.com/?q='+encodeURIComponent(q)]
    ].forEach(([label,url])=>{
      const l=document.createElement('a');l.href=url;l.target='_blank';l.rel='noopener noreferrer';l.textContent=label;pop.appendChild(l);
    });
    (document.fullscreenElement||document.body).appendChild(pop);
    a.setAttribute('aria-expanded','true');
    position();
    const first=pop.querySelector('a');if(first)first.focus({preventScroll:true});
  }
  function relabel() {
    if(!pop)return;
    const links=pop.querySelectorAll('a');
    if(links[0])links[0].textContent=tx('Google Maps','Mapy Google');
    if(links[1])links[1].textContent=tx('Apple Maps','Apple Mapy');
    pop.setAttribute('aria-label',tx('Open in maps','Otevřít v mapách'));
    pop.querySelector('.fm-close').setAttribute('aria-label',tx('Close','Zavřít'));
  }

  window.addEventListener('click',e=>{
    const t=e.target;
    if(!t||!t.closest)return;
    const a=t.closest('.fm-place');
    if(a){e.preventDefault();e.stopImmediatePropagation();open(a);return;}
    if(pop&&pop.contains(t)){
      if(t.closest('.fm-close')){e.preventDefault();e.stopImmediatePropagation();close(true);return;}
      e.stopPropagation();
      if(t.closest('a'))setTimeout(()=>close(false),0);
      return;
    }
    if(pop)close(false);
  },true);
  ['dblclick','pointerdown','mousedown','touchstart'].forEach(type=>{
    window.addEventListener(type,e=>{
      const t=e.target;
      if(t&&t.closest&&t.closest('.fm-place, #fm-popover'))e.stopPropagation();
    },{capture:true,passive:true});
  });
  window.addEventListener('keydown',e=>{
    const t=e.target;
    const a=t&&t.closest?t.closest('.fm-place'):null;
    if(a&&(e.key==='Enter'||e.key===' ')){
      e.preventDefault();e.stopImmediatePropagation();open(a);return;
    }
    if(!pop)return;
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close(true);return;}
    if(pop.contains(t)){
      if(e.key==='Tab'){
        const items=Array.from(pop.querySelectorAll('button,a'));
        const i=items.indexOf(t);
        if(e.shiftKey&&i===0){e.preventDefault();items[items.length-1].focus();}
        else if(!e.shiftKey&&i===items.length-1){e.preventDefault();items[0].focus();}
      }
      e.stopPropagation();
    }
  },true);
  window.addEventListener('resize',position);
  document.addEventListener('scroll',()=>{if(pop)position();},true);

  let timer=null,pending=new Set();
  function schedule(root) {
    if(root)pending.add(root);
    if(timer)return;
    timer=setTimeout(flush,180);
  }
  function restoreWithin(root) {
    Array.from(groups).forEach(g=>{
      if(!g.start.isConnected){groups.delete(g);return;}
      if(!root||root===document||root===document.body||root===g.start||(root.contains&&root.contains(g.start)))restore(g);
    });
  }
  function flush() {
    timer=null;
    const roots=Array.from(pending);pending=new Set();
    try{
      const changed=refresh();
      if(changed){restoreWithin(document.body);roots.length=0;roots.push(document.body);}
      // Avoid scanning both a parent and its descendants.
      const set=new Set(roots);
      roots.forEach(r=>{
        if(!r.isConnected)return;
        for(let p=r.parentNode;p;p=p.parentNode)if(set.has(p))return;
        scan(r);
      });
      if(pop&&(!anchor||!anchor.isConnected))close(false);
      groups.forEach(g=>{if(!g.start.isConnected)groups.delete(g);});
    }catch(e){console.warn('map links',e);}
  }

  window.ftMapLinks={
    restore:function(root){restoreWithin(root||document.body);close(false);schedule(root&&root.nodeType===1?root:document.body);},
    restoreForStorage:function(root){restoreWithin(root);schedule(root);},
    query:queryFor
  };

  const css=document.createElement('style');
  css.textContent='.fm-place{color:#a34826;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:2px;cursor:pointer;border-radius:2px;overflow-wrap:anywhere}'+
    '.fs-place .fm-place,.fs-scene .fm-place{color:#ffe0a3}'+
    '.fm-place:hover{text-decoration-style:solid}.fm-place:focus-visible{outline:2px solid #a34826;outline-offset:2px}'+
    '#fm-popover{box-sizing:border-box;position:fixed;z-index:100000;width:290px;max-width:calc(100vw - 16px);padding:12px;background:#fffaf0;color:#3a2a1f;border:1px solid #a98f70;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.25);font:15px/1.35 system-ui,sans-serif;text-align:left}'+
    '#fm-popover .fm-head{display:flex;gap:8px;align-items:flex-start;margin-bottom:8px}'+
    '#fm-popover .fm-title{flex:1;font-size:13px;font-weight:600;overflow-wrap:anywhere}'+
    '#fm-popover .fm-close{border:0;background:transparent;color:#3a2a1f;font-size:24px;line-height:24px;padding:0 5px;cursor:pointer;min-width:32px;min-height:32px}'+
    '#fm-popover>a{box-sizing:border-box;display:block;margin-top:6px;padding:12px;border:1px solid #d8c29c;border-radius:8px;background:#f7f0e3;color:#3a2a1f;text-decoration:none;font-weight:600}'+
    '#fm-popover>a:hover,#fm-popover>a:focus-visible{background:#f1dec0;outline:2px solid #a34826}'+
    '@media(max-width:600px){#fm-popover{width:auto;max-width:none}}';
  document.head.appendChild(css);

  new MutationObserver(muts=>{
    muts.forEach(m=>{
      if(pop&&(m.target===pop||pop.contains(m.target)))return;
      if(m.type==='characterData'){
        const g=nodeGroup.get(m.target);
        if(g){restore(g);schedule(g.original);return;}
        processed.delete(m.target);schedule(m.target);
      }else{
        m.addedNodes.forEach(n=>{
          if(n.nodeType===1&&(n.matches('.fm-place,.fm-text,#fm-popover')|| (nodeGroup.has(n))))return;
          if(n.nodeType===3&&(processed.has(n)||nodeGroup.has(n)))return;
          if(n.nodeType===1||n.nodeType===3)schedule(n);
        });
      }
    });
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
  schedule(document.body);
  window.addEventListener('ft-lang',relabel);
})();
