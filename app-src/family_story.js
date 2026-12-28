/* ================= Vintage Black-and-White Family Story Slideshow =================
   Animated ~30-second silent-film / archival cinema slideshow for any family in FM.
   Fully bilingual (EN / CS via ftIsCz() and 'ft-lang' event), uses only facts in the tree. */
(function () {
  'use strict';

  const SCENES = [
    { id: 'opening',  dur: 7.5 },
    { id: 'marriage', dur: 7.5 },
    { id: 'children', dur: 8.5 },
    { id: 'closing',  dur: 6.5 }
  ];
  const TOTAL_DUR = SCENES.reduce((a, s) => a + s.dur, 0); // 30.0s
  const SCENE_STARTS = [];
  { let acc = 0; SCENES.forEach(s => { SCENE_STARTS.push(acc); acc += s.dur; }); }

  const CS_MONTHS_GEN = [
    'ledna', 'února', 'března', 'dubna', 'května', 'června',
    'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'
  ];
  const CS_MONTHS_NOM = [
    'leden', 'únor', 'březen', 'duben', 'květen', 'červen',
    'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'
  ];

  const S = {
    open: false,
    fid: null,
    t: 0,
    playing: false,
    raf: null,
    lastTs: 0,
    sceneIdx: -1,
    overlay: null,
    fadeTimer: null
  };

  const isCz = () => typeof ftIsCz === 'function' && ftIsCz();
  const T = (en, cs) => isCz() ? cs : en;

  /* ---------- Date, Season & Wartime helpers (strictly from existing data) ---------- */
  function extractDateMeta(raw) {
    if (!raw) return null;
    const s = String(raw).trim();
    if (!s) return null;
    const pd = parseDate(s) || { raw: s };
    let y = pd.y || null;
    let m = pd.m || null;
    let d = pd.d || null;
    let q = null;

    if (!m) {
      const dmy = s.match(/\b(\d{1,2})[.\\/](\d{1,2})[.\\/](1[5-9]\d{2}|20\d{2})\b/);
      if (dmy) { d = +dmy[1]; m = +dmy[2]; if (!y) y = +dmy[3]; }
    }
    const qm = s.match(/\bQ([1-4])\s*(1[5-9]\d{2}|20\d{2})?\b/i);
    if (qm) {
      q = +qm[1];
      if (!y && qm[2]) y = +qm[2];
    }
    if (!m) {
      const mNames = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
      const lower = s.toLowerCase();
      for (let i = 0; i < mNames.length; i++) {
        if (new RegExp('\\b' + mNames[i] + '[a-z]*\\b').test(lower)) { m = i + 1; break; }
      }
    }
    if (!d && m) {
      const dm = s.match(/\b(\d{1,2})\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i);
      if (dm) d = +dm[1];
    }
    return { d, m, y, q, approx: !!pd.approx, custom: !!pd.custom, raw: s };
  }

  function fmtStoryDate(raw) {
    if (!raw) return '';
    const dm = extractDateMeta(raw);
    if (!dm) return '';
    const cz = isCz();
    if (dm.custom && !dm.q) return dm.raw;
    const qmark = dm.approx ? (dm.raw.includes('???') ? ' (???)' : ' (?)') : '';
    if (dm.q && dm.y && /^Q[1-4]\s*\d{4}/i.test(dm.raw.replace(/\?/g, '').trim())) {
      return cz ? (dm.q + '. čtvrtletí ' + dm.y + qmark) : ('Q' + dm.q + ' ' + dm.y + qmark);
    }
    if (dm.y && dm.m && dm.d && !dm.custom) {
      return cz
        ? (dm.d + '. ' + CS_MONTHS_GEN[dm.m - 1] + ' ' + dm.y + qmark)
        : (dm.d + ' ' + MONTHS_L[dm.m - 1] + ' ' + dm.y + qmark);
    }
    if (dm.y && dm.m && !dm.custom) {
      return cz
        ? (CS_MONTHS_NOM[dm.m - 1] + ' ' + dm.y + qmark)
        : (MONTHS_L[dm.m - 1] + ' ' + dm.y + qmark);
    }
    if (dm.y && !dm.custom) return dm.y + qmark;
    return dm.raw;
  }

  function detectSeason(raw) {
    const dm = extractDateMeta(raw);
    if (!dm) return null;
    if (dm.m === 12 && dm.d && dm.d >= 24 && dm.d <= 26) return 'christmas';
    if (dm.m) {
      if (dm.m === 12 || dm.m <= 2) return 'winter';
      if (dm.m >= 3 && dm.m <= 5) return 'spring';
      if (dm.m >= 6 && dm.m <= 8) return 'summer';
      return 'autumn';
    }
    if (dm.q) {
      return ['winter', 'spring', 'summer', 'autumn'][dm.q - 1] || null;
    }
    return null;
  }

  function detectWartime(raw) {
    const dm = extractDateMeta(raw);
    if (!dm || !dm.y) return null;
    if (dm.y >= 1914 && dm.y <= 1918) return 'ww1';
    if (dm.y >= 1939 && dm.y <= 1945) return 'ww2';
    return null;
  }

  /* ---------- Birthplace-themed B&W historical SVG backdrops ---------- */
  function detectBackdropTheme(f, partners) {
    const texts = [];
    partners.forEach(p => {
      if (p.birth && p.birth.place) texts.push(p.birth.place);
      if (p.death && p.death.place) texts.push(p.death.place);
    });
    if (f.marriage && f.marriage.place) texts.push(f.marriage.place);
    const all = texts.join(' ');
    if (/jemn[ií]k|sme[cč]n|pchery|kladno|sl[aá]n|jedom[eě]lic|slatina|prah|prague|bohemia|czech|[cč]ech|morav|rakovn|louny|beroun|litom|brno|plze[nň]/i.test(all)) {
      return 'bohemia';
    }
    if (/london|islington|hampstead|kensington|hackney|shoreditch|barnet|bromley|croydon|hornsey|stoke newington|middlesex|enfield|finchley|tottenham|pancras|marylebone|lambeth|southwark|camberwell|greenwich|woolwich|brentford|edmonton|hendon|willesden|paddington|chelsea|westminster|holborn|stepney|poplar|bethnal|wandsworth|lewisham|fulham|hammersmith/i.test(all)) {
      return 'london';
    }
    if (/brighton|southampton|portsmouth|dover|hastings|margate|bournemouth|plymouth|exeter|torquay|cornwall|devon|sussex|isle of wight|folkestone|eastbourne|worthing|weymouth|poole|southend|ramsgate|scarborough|whitby|blackpool|liverpool|bristol|coast|sea/i.test(all)) {
      return 'coast';
    }
    return 'countryside';
  }

  function themeLabel(theme) {
    if (theme === 'bohemia') return T('Bohemian Village', 'Česká vesnice');
    if (theme === 'london') return T('Historic London', 'Historický Londýn');
    if (theme === 'coast') return T('English Coast', 'Anglické pobřeží');
    return T('English Countryside', 'Anglický venkov');
  }

  function svgBackdrop(theme) {
    if (theme === 'bohemia') {
      return '<svg class="fs-bg-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<defs><linearGradient id="fsSkyB" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#191714"/><stop offset="58%" stop-color="#3c3730"/><stop offset="100%" stop-color="#1d1a16"/></linearGradient></defs>' +
        '<rect width="1200" height="700" fill="url(#fsSkyB)"/>' +
        '<circle cx="930" cy="145" r="46" fill="#d9d0be" opacity="0.16"/>' +
        '<path d="M0,455 Q210,365 440,415 T880,395 T1200,445 L1200,700 L0,700 Z" fill="#292520"/>' +
        '<path d="M0,510 Q280,445 610,490 T1200,480 L1200,700 L0,700 Z" fill="#1f1c18"/>' +
        /* Bohemian village church with onion dome */
        '<g fill="#14120f" stroke="#7d7262" stroke-opacity="0.35" stroke-width="1.2">' +
          '<rect x="545" y="318" width="46" height="172"/>' +
          '<path d="M540,320 Q568,286 596,320 Z"/>' +
          '<path d="M558,288 Q568,258 578,288 Q585,270 568,242 Q551,270 558,288 Z"/>' +
          '<line x1="568" y1="224" x2="568" y2="246" stroke="#a69882" stroke-width="2"/>' +
          '<line x1="561" y1="232" x2="575" y2="232" stroke="#a69882" stroke-width="2"/>' +
          '<path d="M591,375 L698,375 L698,490 L591,490 Z"/>' +
          '<polygon points="586,375 645,335 704,375"/>' +
          /* Village cottages with baroque gables (Jemníky / Smečno style) */
          '<rect x="165" y="420" width="130" height="82"/><polygon points="155,420 230,368 305,420"/>' +
          '<rect x="315" y="432" width="115" height="72"/><polygon points="306,432 372,388 438,432"/>' +
          '<rect x="760" y="424" width="138" height="78"/><polygon points="750,424 829,374 908,424"/>' +
          '<rect x="920" y="438" width="110" height="68"/><polygon points="912,438 975,396 1038,438"/>' +
        '</g>' +
        /* Warm faintly lit cottage windows */
        '<g fill="#c9bca4" opacity="0.28">' +
          '<rect x="192" y="446" width="16" height="20"/><rect x="242" y="446" width="16" height="20"/>' +
          '<rect x="350" y="454" width="15" height="18"/><rect x="804" y="448" width="16" height="20"/>' +
          '<rect x="846" y="448" width="16" height="20"/><rect x="956" y="458" width="15" height="18"/>' +
          '<ellipse cx="568" cy="355" rx="7" ry="13"/>' +
        '</g>' +
        /* Linden trees & country lane */
        '<g fill="#12100d">' +
          '<ellipse cx="115" cy="435" rx="44" ry="52"/><rect x="110" y="472" width="10" height="45"/>' +
          '<ellipse cx="478" cy="446" rx="34" ry="42"/><rect x="474" y="475" width="8" height="35"/>' +
          '<ellipse cx="1078" cy="430" rx="48" ry="56"/><rect x="1072" y="470" width="11" height="48"/>' +
        '</g>' +
        '<path d="M520,700 Q595,585 635,500 L662,500 Q652,585 730,700 Z" fill="#2d2822" opacity="0.7"/>' +
        '</svg>';
    }
    if (theme === 'london') {
      return '<svg class="fs-bg-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<defs><linearGradient id="fsSkyL" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#141311"/><stop offset="60%" stop-color="#35312c"/><stop offset="100%" stop-color="#191714"/></linearGradient></defs>' +
        '<rect width="1200" height="700" fill="url(#fsSkyL)"/>' +
        '<ellipse cx="600" cy="440" rx="560" ry="130" fill="#8c8273" opacity="0.1"/>' +
        /* Distant St Pauls dome & Elizabeth Tower silhouette */
        '<g fill="#23201c">' +
          '<path d="M510,430 L510,335 Q565,255 620,335 L620,430 Z"/>' +
          '<rect x="557" y="252" width="16" height="30"/><line x1="565" y1="234" x2="565" y2="255" stroke="#5e564b" stroke-width="2"/>' +
          '<rect x="860" y="255" width="44" height="190"/><polygon points="856,255 882,192 908,255"/>' +
          '<circle cx="882" cy="288" r="11" fill="#bfb4a0" opacity="0.32"/>' +
        '</g>' +
        /* Victorian terraced townhouses */
        '<g fill="#151310" stroke="#6f6659" stroke-opacity="0.3" stroke-width="1">' +
          '<rect x="0" y="340" width="180" height="230"/><rect x="180" y="360" width="165" height="210"/>' +
          '<rect x="345" y="385" width="145" height="185"/><rect x="705" y="380" width="150" height="190"/>' +
          '<rect x="920" y="352" width="140" height="218"/><rect x="1060" y="330" width="140" height="240"/>' +
          /* Chimney pots */
          '<rect x="35" y="315" width="22" height="25"/><rect x="115" y="318" width="20" height="22"/>' +
          '<rect x="225" y="338" width="22" height="22"/><rect x="965" y="328" width="22" height="24"/>' +
          '<rect x="1105" y="304" width="24" height="26"/>' +
        '</g>' +
        /* Glowing gas streetlamps */
        '<g stroke="#9b8f7d" stroke-width="2.5" fill="none">' +
          '<line x1="255" y1="570" x2="255" y2="455"/><line x1="945" y1="570" x2="945" y2="455"/>' +
        '</g>' +
        '<circle cx="255" cy="448" r="24" fill="#d9ccb4" opacity="0.16"/><circle cx="255" cy="448" r="6" fill="#ece2cf" opacity="0.55"/>' +
        '<circle cx="945" cy="448" r="24" fill="#d9ccb4" opacity="0.16"/><circle cx="945" cy="448" r="6" fill="#ece2cf" opacity="0.55"/>' +
        /* Cobblestone street */
        '<rect x="0" y="560" width="1200" height="140" fill="#13110e"/>' +
        '<path d="M0,565 L1200,565 M0,595 L1200,595 M0,635 L1200,635" stroke="#5c5448" stroke-opacity="0.22" stroke-width="1"/>' +
        '</svg>';
    }
    if (theme === 'coast') {
      return '<svg class="fs-bg-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<defs><linearGradient id="fsSkyC" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#171614"/><stop offset="56%" stop-color="#3f3b35"/><stop offset="100%" stop-color="#1c1a17"/></linearGradient></defs>' +
        '<rect width="1200" height="700" fill="url(#fsSkyC)"/>' +
        '<circle cx="880" cy="175" r="52" fill="#e0d6c3" opacity="0.15"/>' +
        /* Chalk cliffs & lighthouse */
        '<path d="M0,380 L170,365 L265,435 L335,480 L0,480 Z" fill="#2c2823"/>' +
        '<path d="M170,365 L235,435 L185,480 L110,480 Z" fill="#464038" opacity="0.45"/>' +
        '<rect x="132" y="295" width="18" height="74" fill="#171512"/><polygon points="128,295 141,275 154,295" fill="#171512"/>' +
        '<path d="M148,288 L460,210 L460,305 Z" fill="#e6dcc8" opacity="0.08"/>' +
        /* Victorian seaside pier */
        '<g stroke="#171512" fill="#171512">' +
          '<rect x="520" y="458" width="680" height="10"/>' +
          '<rect x="580" y="468" width="7" height="55"/><rect x="680" y="468" width="7" height="55"/>' +
          '<rect x="780" y="468" width="7" height="55"/><rect x="880" y="468" width="7" height="55"/>' +
          '<rect x="980" y="468" width="7" height="55"/><rect x="1080" y="468" width="7" height="55"/>' +
          '<path d="M975,458 L975,418 Q1020,386 1065,418 L1065,458 Z"/>' +
        '</g>' +
        /* Sea & gentle waves */
        '<rect x="0" y="480" width="1200" height="220" fill="#1a1815"/>' +
        '<path d="M0,515 Q150,500 300,515 T600,515 T900,515 T1200,515" fill="none" stroke="#9e927f" stroke-opacity="0.22" stroke-width="2"/>' +
        '<path d="M0,560 Q180,545 360,560 T720,560 T1080,560 T1200,560" fill="none" stroke="#9e927f" stroke-opacity="0.16" stroke-width="1.5"/>' +
        '<path d="M0,615 Q140,602 280,615 T560,615 T840,615 T1200,615" fill="none" stroke="#9e927f" stroke-opacity="0.12" stroke-width="1.5"/>' +
        '</svg>';
    }
    /* English countryside */
    return '<svg class="fs-bg-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="fsSkyE" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#181613"/><stop offset="56%" stop-color="#3d3830"/><stop offset="100%" stop-color="#1b1814"/></linearGradient></defs>' +
      '<rect width="1200" height="700" fill="url(#fsSkyE)"/>' +
      '<circle cx="290" cy="155" r="48" fill="#dfd5c2" opacity="0.15"/>' +
      '<path d="M0,450 Q260,360 540,425 T1200,410 L1200,700 L0,700 Z" fill="#27231e"/>' +
      '<path d="M0,510 Q340,455 700,505 T1200,485 L1200,700 L0,700 Z" fill="#1d1a16"/>' +
      /* Stone parish church spire */
      '<g fill="#14120f" stroke="#7c7161" stroke-opacity="0.3" stroke-width="1.2">' +
        '<rect x="755" y="340" width="38" height="145"/>' +
        '<polygon points="752,340 774,242 796,340"/>' +
        '<rect x="793" y="395" width="96" height="90"/>' +
        '<polygon points="788,395 841,360 894,395"/>' +
      '</g>' +
      /* Hedgerows and oak trees */
      '<g fill="#12100d">' +
        '<ellipse cx="195" cy="435" rx="68" ry="52"/><rect x="188" y="472" width="14" height="55"/>' +
        '<ellipse cx="365" cy="462" rx="46" ry="38"/><rect x="360" y="488" width="10" height="36"/>' +
        '<ellipse cx="1025" cy="445" rx="62" ry="48"/><rect x="1019" y="478" width="12" height="50"/>' +
      '</g>' +
      '<path d="M470,700 Q550,585 600,500 L628,500 Q606,585 685,700 Z" fill="#2c2720" opacity="0.72"/>' +
      '</svg>';
  }

  /* ---------- Portraits & Vintage Monogram Cards ---------- */
  function initialsOf(p) {
    if (!p) return '?';
    const g = (p.given || '').trim();
    const s = (p.surname || p.maidenName || '').trim();
    const a = g ? g[0].toUpperCase() : '';
    const b = s ? s[0].toUpperCase() : '';
    return (a + b) || '?';
  }

  function personBirthYear(p) {
    if (!p) return '';
    const b = dateOf(p, 'birth');
    if (!b || !b.y) return '';
    return String(b.y) + (b.approx ? '?' : '');
  }

  function renderPortraitCard(p, sizeClass) {
    if (!p) return '';
    const port = typeof getPersonPortrait === 'function' ? getPersonPortrait(p.id) : null;
    const yrsRaw = lifeYears(p);
    const yrs = isCz() ? yrsRaw.replace(/^b\. /, 'nar. ').replace(/^d\. /, 'zem\u0159. ') : yrsRaw;
    const name = fullName(p);
    const maiden = (p.maidenName && p.maidenName !== p.surname)
      ? (isCz() ? 'roz. ' + p.maidenName : 'née ' + p.maidenName)
      : '';
    const cls = 'fs-card ' + (sizeClass || '');

    if (port && port.src) {
      const fx = port.focus && typeof port.focus.x === 'number' ? port.focus.x : 50;
      const fy = port.focus && typeof port.focus.y === 'number' ? port.focus.y : 35;
      return '<div class="' + cls + ' fs-has-photo">' +
        '<div class="fs-frame">' +
          '<img class="fs-photo" src="' + esc(port.src) + '" alt="' + esc(name) + '" style="object-position:' + fx + '% ' + fy + '%">' +
        '</div>' +
        '<div class="fs-cname">' + esc(name) + '</div>' +
        (maiden ? '<div class="fs-csub">' + esc(maiden) + '</div>' : '') +
        (yrs ? '<div class="fs-cyrs">' + esc(yrs) + '</div>' : '') +
      '</div>';
    }
    return '<div class="' + cls + ' fs-monogram-card">' +
      '<div class="fs-frame fs-mono-frame">' +
        '<div class="fs-mono-ring">' +
          '<span class="fs-mono-init">' + esc(initialsOf(p)) + '</span>' +
        '</div>' +
        '<span class="fs-mono-orn" aria-hidden="true">❦</span>' +
      '</div>' +
      '<div class="fs-cname">' + esc(name) + '</div>' +
      (maiden ? '<div class="fs-csub">' + esc(maiden) + '</div>' : '') +
      (yrs ? '<div class="fs-cyrs">' + esc(yrs) + '</div>' : '') +
    '</div>';
  }

  /* ---------- Seasonal & Wartime Atmospheric Particles ---------- */
  function renderSeasonalLayer(season) {
    if (!season) return '';
    let items = '';
    if (season === 'christmas' || season === 'winter') {
      const count = season === 'christmas' ? 22 : 16;
      for (let i = 0; i < count; i++) {
        const left = ((i * 37 + 11) % 96) + 2;
        const delay = ((i * 0.43) % 5).toFixed(2);
        const dur = (5.5 + (i % 5) * 1.1).toFixed(2);
        const sz = (10 + (i % 4) * 4);
        const ch = (season === 'christmas' && i % 4 === 0) ? '✦' : '❄';
        items += '<span class="fs-part fs-snow" style="left:' + left + '%;animation-delay:-' + delay + 's;animation-duration:' + dur + 's;font-size:' + sz + 'px">' + ch + '</span>';
      }
      return '<div class="fs-fx fs-fx-' + season + '" aria-hidden="true">' + items + '</div>';
    }
    if (season === 'spring') {
      for (let i = 0; i < 16; i++) {
        const left = ((i * 41 + 7) % 94) + 3;
        const delay = ((i * 0.47) % 5).toFixed(2);
        const dur = (6 + (i % 4) * 1.2).toFixed(2);
        const sz = 11 + (i % 3) * 4;
        items += '<span class="fs-part fs-blossom" style="left:' + left + '%;animation-delay:-' + delay + 's;animation-duration:' + dur + 's;font-size:' + sz + 'px">✿</span>';
      }
      return '<div class="fs-fx fs-fx-spring" aria-hidden="true">' + items + '</div>';
    }
    if (season === 'autumn') {
      for (let i = 0; i < 16; i++) {
        const left = ((i * 43 + 5) % 94) + 3;
        const delay = ((i * 0.51) % 5).toFixed(2);
        const dur = (6.2 + (i % 4) * 1.1).toFixed(2);
        const sz = 12 + (i % 3) * 4;
        items += '<span class="fs-part fs-leaf" style="left:' + left + '%;animation-delay:-' + delay + 's;animation-duration:' + dur + 's;font-size:' + sz + 'px">❧</span>';
      }
      return '<div class="fs-fx fs-fx-autumn" aria-hidden="true">' + items + '</div>';
    }
    if (season === 'summer') {
      return '<div class="fs-fx fs-fx-summer" aria-hidden="true">' +
        '<div class="fs-sun-orb"></div>' +
        '<div class="fs-sun-ray fs-ray-1"></div>' +
        '<div class="fs-sun-ray fs-ray-2"></div>' +
        '<div class="fs-sun-ray fs-ray-3"></div>' +
      '</div>';
    }
    return '';
  }

  function renderWartimeLayer(war) {
    if (!war) return '';
    return '<div class="fs-fx fs-fx-war" aria-hidden="true">' +
      '<div class="fs-beam fs-beam-l"></div>' +
      '<div class="fs-beam fs-beam-r"></div>' +
    '</div>';
  }

  function seasonBadge(season) {
    if (season === 'christmas') return T('Christmas Wedding', 'Vánoční svatba');
    if (season === 'winter') return T('Winter Wedding', 'Zimní svatba');
    if (season === 'spring') return T('Spring Wedding', 'Jarní svatba');
    if (season === 'summer') return T('Summer Wedding', 'Letní svatba');
    if (season === 'autumn') return T('Autumn Wedding', 'Podzimní svatba');
    return '';
  }

  function warBadge(war) {
    if (war === 'ww1') return T('Wartime Wedding · First World War (1914–1918)', 'Válečná svatba · První světová válka (1914–1918)');
    if (war === 'ww2') return T('Wartime Wedding · Second World War (1939–1945)', 'Válečná svatba · Druhá světová válka (1939–1945)');
    return '';
  }

  /* ---------- Family data gathering ---------- */
  function getFamilyContext(fid) {
    const f = FM.get(fid);
    if (!f) return null;
    const partners = (f.partners || []).map(id => P.get(id)).filter(Boolean);
    const children = (f.children || []).map(id => P.get(id)).filter(Boolean).slice().sort((a, b) => {
      const ya = yearOf(a, 'birth') || 9999;
      const yb = yearOf(b, 'birth') || 9999;
      return ya - yb;
    });
    const marrRaw = f.marriage && f.marriage.date ? f.marriage.date : '';
    const marrPlace = f.marriage && f.marriage.place ? f.marriage.place : '';
    const theme = detectBackdropTheme(f, partners);
    const season = detectSeason(marrRaw);
    const war = detectWartime(marrRaw);
    const nextGen = children.map(c => {
      const cfids = (famsOf[c.id] || []).filter(cfid => FM.has(cfid));
      return { child: c, fids: cfids };
    });
    return { f, partners, children, marrRaw, marrPlace, theme, season, war, nextGen };
  }

  function coupleTitle(partners) {
    if (!partners.length) return T('Family Story', 'Rodinný příběh');
    if (partners.length === 1) return fullName(partners[0]);
    return fullName(partners[0]) + ' & ' + fullName(partners[1]);
  }

  /* ---------- Scene Renderers ---------- */
  function renderScene1(ctx) {
    const bYears = ctx.partners.map(p => {
      const by = personBirthYear(p);
      return by ? (fullName(p) + ' (' + T('b. ', 'nar. ') + by + ')') : fullName(p);
    });
    const places = [];
    ctx.partners.forEach(p => {
      if (p.birth && p.birth.place && !places.includes(p.birth.place)) places.push(p.birth.place);
    });
    return '<div class="fs-scene fs-s1">' +
      '<div class="fs-kb-wrap">' + svgBackdrop(ctx.theme) + '</div>' +
      '<div class="fs-intertitle">' +
        '<div class="fs-kicker">' + esc(T('A Family Chronicle', 'Rodinná kronika')) + ' · ' + esc(themeLabel(ctx.theme)) + '</div>' +
        '<div class="fs-rule" aria-hidden="true"><span>❦</span></div>' +
        '<h2 class="fs-title">' + esc(coupleTitle(ctx.partners)) + '</h2>' +
        '<div class="fs-subline">' + bYears.map(esc).join(' &nbsp;·&nbsp; ') + '</div>' +
        (places.length ? '<div class="fs-place">' + esc(places.join(' · ')) + '</div>' : '') +
        '<div class="fs-s1-portraits">' +
          ctx.partners.map(p => renderPortraitCard(p, 'fs-card-sm')).join('') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderScene2(ctx) {
    const dateStr = fmtStoryDate(ctx.marrRaw);
    const sBadge = seasonBadge(ctx.season);
    const wBadge = warBadge(ctx.war);
    const hasTwo = ctx.partners.length >= 2;
    const heading = (dateStr || ctx.marrPlace)
      ? T('Meeting & Marriage', 'Setkání a sňatek')
      : T('Together in Family', 'Společná rodina');

    return '<div class="fs-scene fs-s2' + (ctx.war ? ' fs-is-war' : '') + '">' +
      '<div class="fs-kb-wrap fs-kb-alt">' + svgBackdrop(ctx.theme) + '</div>' +
      renderWartimeLayer(ctx.war) +
      renderSeasonalLayer(ctx.season) +
      '<div class="fs-intertitle fs-s2-card">' +
        '<div class="fs-kicker">' + esc(heading) + '</div>' +
        (wBadge ? '<div class="fs-badge fs-badge-war">' + esc(wBadge) + '</div>' : '') +
        (sBadge ? '<div class="fs-badge fs-badge-season">' + esc(sBadge) + '</div>' : '') +
        '<div class="fs-couple-row">' +
          (ctx.partners[0] ? renderPortraitCard(ctx.partners[0], 'fs-card-md') : '') +
          (hasTwo
            ? '<div class="fs-hearts" aria-hidden="true">' +
                '<span class="fs-heart fs-h1">♥</span>' +
                '<span class="fs-heart fs-h2">♥</span>' +
                '<span class="fs-heart fs-h3">♥</span>' +
              '</div>'
            : '') +
          (ctx.partners[1] ? renderPortraitCard(ctx.partners[1], 'fs-card-md') : '') +
        '</div>' +
        '<div class="fs-marr-meta">' +
          (dateStr ? '<div class="fs-marr-date">' + esc(T('Married ', 'Sňatek ')) + esc(dateStr) + '</div>' : '') +
          (ctx.marrPlace ? '<div class="fs-marr-place">' + esc(ctx.marrPlace) + '</div>' : '') +
          (!dateStr && !ctx.marrPlace ? '<div class="fs-marr-note">' + esc(T('Marriage date not recorded in the tree', 'Datum sňatku není v rodokmenu zaznamenáno')) + '</div>' : '') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderScene3(ctx) {
    const n = ctx.children.length;
    const many = n > 5;
    let body;
    if (!n) {
      body = '<div class="fs-empty-kids">' + esc(T('No children recorded for this family in the tree.', 'U této rodiny nejsou v rodokmenu zaznamenány děti.')) + '</div>';
    } else {
      const countLbl = isCz()
        ? (n === 1 ? '1 dítě' : (n >= 2 && n <= 4 ? n + ' děti' : n + ' dětí'))
        : (n === 1 ? '1 child' : n + ' children');
      body = '<div class="fs-kids-count">' + esc(countLbl) + '</div>' +
        '<div class="fs-timeline' + (many ? ' fs-tl-many' : '') + '">' +
          '<div class="fs-tl-line" aria-hidden="true"></div>' +
          ctx.children.map((c, idx) => {
            const by = personBirthYear(c);
            return '<button type="button" class="fs-tl-item" data-fs-child-idx="' + idx + '" data-fs-profile="' + esc(c.id) + '" title="' + esc(T('Open profile', 'Otevřít profil')) + '">' +
              '<span class="fs-tl-dot" aria-hidden="true"></span>' +
              '<span class="fs-tl-yr">' + esc(by || '—') + '</span>' +
              renderPortraitCard(c, many ? 'fs-card-xs' : 'fs-card-sm') +
            '</button>';
          }).join('') +
        '</div>';
    }
    return '<div class="fs-scene fs-s3">' +
      '<div class="fs-kb-wrap">' + svgBackdrop(ctx.theme) + '</div>' +
      '<div class="fs-intertitle fs-s3-card">' +
        '<div class="fs-kicker">' + esc(T('The Next Generation Arrives', 'Přichází další generace')) + '</div>' +
        '<h3 class="fs-s3-title">' + esc(T('Children of ', 'Děti: ')) + esc(coupleTitle(ctx.partners)) + '</h3>' +
        body +
      '</div>' +
    '</div>';
  }

  function renderScene4(ctx) {
    const withOwnFam = ctx.nextGen.filter(x => x.fids.length > 0);
    const withoutOwnFam = ctx.nextGen.filter(x => x.fids.length === 0);

    let nextHtml = '';
    if (withOwnFam.length) {
      nextHtml += '<div class="fs-next-group">' +
        '<div class="fs-next-lbl">' + esc(T('Follow next generation →', 'Další generace →')) + '</div>' +
        '<div class="fs-next-list">' +
          withOwnFam.map(x => {
            const cfid = x.fids[0];
            const cf = FM.get(cfid);
            const other = cf ? (cf.partners || []).filter(id => id !== x.child.id).map(id => P.get(id)).filter(Boolean) : [];
            const label = other.length ? (fullName(x.child) + ' & ' + fullName(other[0])) : fullName(x.child);
            return '<div class="fs-next-row">' +
              '<button type="button" class="fs-next-btn" data-fs-next="' + esc(cfid) + '">' +
                '<span>' + esc(label) + '</span>' +
                '<span class="fs-arrow">→</span>' +
              '</button>' +
              '<button type="button" class="fs-prof-btn" data-fs-profile="' + esc(x.child.id) + '">' + esc(T('Profile', 'Profil')) + '</button>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
    }

    const jumpPeople = withoutOwnFam.length ? withoutOwnFam.map(x => x.child) : (!withOwnFam.length ? ctx.partners : []);
    if (jumpPeople.length) {
      nextHtml += '<div class="fs-jump-group">' +
        '<div class="fs-next-lbl">' + esc(withoutOwnFam.length ? T('Jump to a child’s profile', 'Přejít na profil dítěte') : T('Explore profiles', 'Prohlédnout profily')) + '</div>' +
        '<div class="fs-jump-chips">' +
          jumpPeople.map(p => '<button type="button" class="fs-prof-btn" data-fs-profile="' + esc(p.id) + '">' + esc(fullName(p)) + ' ↗</button>').join('') +
        '</div>' +
      '</div>';
    }

    return '<div class="fs-scene fs-s4">' +
      '<div class="fs-kb-wrap fs-kb-alt">' + svgBackdrop(ctx.theme) + '</div>' +
      '<div class="fs-intertitle fs-s4-card">' +
        '<div class="fs-kicker">' + esc(T('Finis', 'Konec')) + '</div>' +
        '<div class="fs-rule" aria-hidden="true"><span>❦</span></div>' +
        '<h2 class="fs-title">' + esc(T('The Story Continues…', 'Příběh pokračuje…')) + '</h2>' +
        '<div class="fs-subline">' + esc(coupleTitle(ctx.partners)) + '</div>' +
        nextHtml +
        '<div class="fs-s4-actions">' +
          '<button type="button" class="fs-ctrl-btn" data-fs-replay="1">↺ ' + esc(T('Replay story', 'Přehrát znovu')) + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- Playback & UI State ---------- */
  function sceneForTime(t) {
    for (let i = SCENES.length - 1; i >= 0; i--) {
      if (t >= SCENE_STARTS[i] - 0.001) return i;
    }
    return 0;
  }

  function fmtSec(sec) {
    const s = Math.max(0, Math.min(TOTAL_DUR, Math.floor(sec + 0.05)));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function ensureOverlay() {
    if (S.overlay) return S.overlay;
    const el = document.createElement('div');
    el.id = 'fs-modal';
    el.className = 'fs-modal pr-manual';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Family Story Slideshow');
    el.hidden = true;
    el.innerHTML =
      '<div class="fs-shell">' +
        '<div class="fs-topbar">' +
          '<div class="fs-top-title" id="fs-top-title"></div>' +
          '<div class="fs-top-right">' +
            '<div class="fs-lang-pill" role="group" aria-label="Language">' +
              '<button type="button" data-fs-lang="en">EN</button>' +
              '<button type="button" data-fs-lang="cz">CZ</button>' +
            '</div>' +
            '<button type="button" class="fs-close" id="fs-close" aria-label="Close">&times;</button>' +
          '</div>' +
        '</div>' +
        '<div class="fs-stage" id="fs-stage">' +
          '<div class="fs-screen" id="fs-screen"></div>' +
          '<div class="fs-grain" aria-hidden="true"></div>' +
          '<div class="fs-vignette" aria-hidden="true"></div>' +
          '<div class="fs-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
        '</div>' +
        '<div class="fs-controls">' +
          '<div class="fs-scrub-row">' +
            '<span class="fs-time" id="fs-time">0:00 / 0:30</span>' +
            '<div class="fs-scrub-wrap">' +
              '<input type="range" id="fs-scrub" class="fs-scrub" min="0" max="' + TOTAL_DUR + '" step="0.05" value="0" aria-label="Timeline scrubber">' +
              '<div class="fs-ticks" aria-hidden="true">' +
                SCENE_STARTS.slice(1).map(st => '<span style="left:' + ((st / TOTAL_DUR) * 100).toFixed(2) + '%"></span>').join('') +
              '</div>' +
            '</div>' +
            '<span class="fs-scene-num" id="fs-scene-num">1 / 4</span>' +
          '</div>' +
          '<div class="fs-btn-row">' +
            '<button type="button" class="fs-ctrl-btn" id="fs-prev"></button>' +
            '<button type="button" class="fs-ctrl-btn fs-ctrl-primary" id="fs-play"></button>' +
            '<button type="button" class="fs-ctrl-btn" id="fs-next"></button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(el);
    S.overlay = el;

    el.addEventListener('click', e => {
      if (e.target === el) { closeFamilyStory(); return; }
      const langBtn = e.target.closest('[data-fs-lang]');
      if (langBtn) {
        if (typeof ftSetLang === 'function') ftSetLang(langBtn.dataset.fsLang);
        else renderCurrentScene(true);
        return;
      }
      if (e.target.closest('#fs-close')) { closeFamilyStory(); return; }
      if (e.target.closest('#fs-play')) { togglePlay(); return; }
      if (e.target.closest('#fs-prev')) { jumpScene(Math.max(0, sceneForTime(S.t) - 1)); return; }
      if (e.target.closest('#fs-next')) { jumpScene(Math.min(SCENES.length - 1, sceneForTime(S.t) + 1)); return; }
      if (e.target.closest('[data-fs-replay]')) { S.t = 0; S.sceneIdx = -1; S.playing = true; renderCurrentScene(true); startLoop(); return; }
      const nxt = e.target.closest('[data-fs-next]');
      if (nxt) { transitionToFamily(nxt.dataset.fsNext); return; }
      const pr = e.target.closest('[data-fs-profile]');
      if (pr) {
        const pid = pr.dataset.fsProfile;
        closeFamilyStory();
        if (typeof openProfile === 'function') openProfile(pid);
        return;
      }
    });

    const scrub = el.querySelector('#fs-scrub');
    scrub.addEventListener('input', () => {
      S.t = parseFloat(scrub.value) || 0;
      renderCurrentScene(false);
      updateControls();
    });

    return el;
  }

  function updateControls() {
    if (!S.overlay) return;
    const idx = sceneForTime(S.t);
    const cz = isCz();
    const scrub = S.overlay.querySelector('#fs-scrub');
    if (scrub && document.activeElement !== scrub) scrub.value = S.t.toFixed(2);
    const timeEl = S.overlay.querySelector('#fs-time');
    if (timeEl) timeEl.textContent = fmtSec(S.t) + ' / ' + fmtSec(TOTAL_DUR);
    const numEl = S.overlay.querySelector('#fs-scene-num');
    if (numEl) numEl.textContent = (idx + 1) + ' / ' + SCENES.length;

    const prev = S.overlay.querySelector('#fs-prev');
    const next = S.overlay.querySelector('#fs-next');
    const play = S.overlay.querySelector('#fs-play');
    if (prev) {
      prev.textContent = '‹ ' + T('Prev', 'Předchozí');
      prev.disabled = idx <= 0;
    }
    if (next) {
      next.textContent = T('Next', 'Další') + ' ›';
      next.disabled = idx >= SCENES.length - 1;
    }
    if (play) {
      if (S.playing) play.textContent = '❚❚ ' + T('Pause', 'Pozastavit');
      else if (S.t >= TOTAL_DUR - 0.05) play.textContent = '↺ ' + T('Replay', 'Znovu');
      else play.textContent = '▶ ' + T('Play', 'Přehrát');
    }
    S.overlay.querySelectorAll('[data-fs-lang]').forEach(b => {
      const on = (b.dataset.fsLang === 'cz') === cz;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const closeBtn = S.overlay.querySelector('#fs-close');
    if (closeBtn) closeBtn.setAttribute('aria-label', T('Close', 'Zavřít'));
  }

  function updateChildReveal(idx) {
    if (idx !== 2 || !S.overlay) return;
    const items = S.overlay.querySelectorAll('.fs-tl-item');
    if (!items.length) return;
    const rel = Math.max(0, S.t - SCENE_STARTS[2]);
    const windowDur = Math.max(1.8, SCENES[2].dur - 1.6);
    const step = windowDur / items.length;
    items.forEach((el, i) => {
      const show = rel >= i * step * 0.85;
      el.classList.toggle('fs-in', show);
    });
  }

  function renderCurrentScene(force) {
    if (!S.open || !S.overlay || !S.fid) return;
    const ctx = getFamilyContext(S.fid);
    if (!ctx) return;
    const idx = sceneForTime(S.t);

    const topTitle = S.overlay.querySelector('#fs-top-title');
    if (topTitle) topTitle.textContent = T('Family Story', 'Rodinný příběh') + ' — ' + coupleTitle(ctx.partners);

    if (force || idx !== S.sceneIdx) {
      S.sceneIdx = idx;
      const screen = S.overlay.querySelector('#fs-screen');
      if (screen) {
        let html = '';
        if (idx === 0) html = renderScene1(ctx);
        else if (idx === 1) html = renderScene2(ctx);
        else if (idx === 2) html = renderScene3(ctx);
        else html = renderScene4(ctx);
        screen.innerHTML = html;
      }
    }
    updateChildReveal(idx);
    updateControls();
  }

  function tick(ts) {
    if (!S.open || !S.playing) { S.raf = null; return; }
    if (!S.lastTs) S.lastTs = ts;
    const dt = Math.min(0.25, (ts - S.lastTs) / 1000);
    S.lastTs = ts;
    S.t = Math.min(TOTAL_DUR, S.t + dt);
    renderCurrentScene(false);
    if (S.t >= TOTAL_DUR) {
      S.playing = false;
      S.raf = null;
      updateControls();
      return;
    }
    S.raf = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (S.raf) cancelAnimationFrame(S.raf);
    S.lastTs = 0;
    if (S.playing) S.raf = requestAnimationFrame(tick);
  }

  function togglePlay() {
    if (S.playing) {
      S.playing = false;
      if (S.raf) { cancelAnimationFrame(S.raf); S.raf = null; }
      updateControls();
    } else {
      if (S.t >= TOTAL_DUR - 0.05) { S.t = 0; S.sceneIdx = -1; }
      S.playing = true;
      renderCurrentScene(false);
      startLoop();
    }
  }

  function jumpScene(idx) {
    S.t = SCENE_STARTS[idx] || 0;
    S.sceneIdx = -1;
    renderCurrentScene(true);
    if (S.playing) startLoop();
  }

  function transitionToFamily(fid) {
    if (!FM.has(fid)) return;
    if (!S.overlay) { openFamilyStory(fid); return; }
    const stage = S.overlay.querySelector('#fs-stage');
    if (stage) stage.classList.add('fs-gliding');
    clearTimeout(S.fadeTimer);
    S.fadeTimer = setTimeout(() => {
      S.fid = fid;
      S.t = 0;
      S.sceneIdx = -1;
      S.playing = true;
      renderCurrentScene(true);
      startLoop();
      if (stage) stage.classList.remove('fs-gliding');
    }, 260);
  }

  function openFamilyStory(fid) {
    if (!fid || !FM.has(fid)) return;
    const el = ensureOverlay();
    S.fid = fid;
    S.t = 0;
    S.sceneIdx = -1;
    S.open = true;
    S.playing = true;
    el.hidden = false;
    document.body.classList.add('fs-open');
    renderCurrentScene(true);
    startLoop();
    const closeBtn = el.querySelector('#fs-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeFamilyStory() {
    if (!S.open) return;
    S.open = false;
    S.playing = false;
    if (S.raf) { cancelAnimationFrame(S.raf); S.raf = null; }
    clearTimeout(S.fadeTimer);
    if (S.overlay) S.overlay.hidden = true;
    document.body.classList.remove('fs-open');
  }

  /* ---------- Global wiring ---------- */
  window.openFamilyStory = openFamilyStory;
  window.closeFamilyStory = closeFamilyStory;
  window.fsJumpScene = jumpScene;

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-play-story]');
    if (!btn) return;
    const fid = btn.dataset.playStory;
    if (fid && FM.has(fid)) openFamilyStory(fid);
  });

  document.addEventListener('keydown', e => {
    if (!S.open) return;
    if (e.key === 'Escape') { e.preventDefault(); closeFamilyStory(); }
    else if (e.key === ' ' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT') { e.preventDefault(); togglePlay(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); jumpScene(Math.max(0, sceneForTime(S.t) - 1)); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); jumpScene(Math.min(SCENES.length - 1, sceneForTime(S.t) + 1)); }
  });

  window.addEventListener('ft-lang', () => {
    if (S.open) renderCurrentScene(true);
  });
})();
