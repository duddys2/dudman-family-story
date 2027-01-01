/* ================= Whole-site English / Czech switch (top-right EN | CZ) =================
   Added 26 Dec 2026. The chosen language is kept in localStorage 'ft_lang' ('en' or 'cz', default 'en').
   UI text is translated in the page itself (text nodes and placeholder/title/aria-label/alt attributes),
   so every part of the app, including screens drawn later, follows the chosen language.
   Content that already has English and Czech versions (story cards, Czech-side facts, Czech notes with
   an English translation, the Jemníky and English maps, bilingual "English / česky" labels) is switched
   to the chosen language, while each card keeps its own EN/CZ button. */
const FT_LANG_KEY = 'ft_lang';
var FT_LANG = 'en';
try { const v = localStorage.getItem(FT_LANG_KEY); if (v === 'cz' || v === 'cs') FT_LANG = 'cz'; } catch (_) {}
function ftIsCz() { return FT_LANG === 'cz'; }

const FT_CS = {
  /* family story slideshow */
  "Play Family Story": "Přehrát rodinný příběh",
  "🎬 Play Family Story": "🎬 Přehrát rodinný příběh",
  "Play Parents’ Story": "Přehrát příběh rodičů",
  "🎬 Play Parents’ Story": "🎬 Přehrát příběh rodičů",
  /* new discoveries */
  "New Discoveries": "Nové objevy",
  /* unknown photos */
  "Unknown Photos": "Neznámé fotky",
  "Here are family photos where nobody is sure yet who is in them. Do you recognise anyone? Open a photo, look at the names people have suggested, and tap": "Tady jsou rodinné fotografie, u kterých zatím nikdo s jistotou neví, kdo na nich je. Poznáváte někoho? Otevřete fotografii, podívejte se na jména, která lidé navrhli, a klepněte na",
  "✓ Yes, that’s right": "✓ Ano, souhlasí",
  "if you agree, or": "pokud souhlasíte, nebo na",
  "✎ Suggest another name": "✎ Navrhnout jiné jméno",
  "if you think it is someone else. You can also leave a clue below the photo, such as where it was taken or who owned the album.": "pokud si myslíte, že je to někdo jiný. Pod fotografii můžete také napsat vodítko, například kde byla pořízena nebo komu patřilo album.",
  "Family editors can add a mystery photo with the box below, and draw a box around any face to name the person, which links them straight to the tree.": "Editoři rodiny mohou níže přidat neznámou fotografii a nakreslit rámeček kolem libovolného obličeje, aby osobu pojmenovali, čímž ji propojí přímo s rodokmenem.",
  "Add a mystery photo": "Přidat neznámou fotografii",
  "Add a mystery photo: drop it here or choose a file": "Přidat neznámou fotografii: přetáhněte ji sem nebo vyberte soubor",
  "Drop a photo here, or tap to choose one": "Přetáhněte sem fotografii, nebo klepnutím vyberte",
  "Caption": "Popisek",
  "(optional)": "(nepovinné)",
  "For example: Four children by a gate": "Například: Čtyři děti u branky",
  "Clue": "Vodítko",
  "Clue:": "Vodítko:",
  "Where it came from, or anything that might help": "Odkud pochází nebo cokoli, co by mohlo pomoci",
  "Date": "Datum",
  "For example: about 1955": "Například: kolem roku 1955",
  "Add to Unknown Photos": "Přidat mezi neznámé fotky",
  "Cancel": "Zrušit",
  "Needs ID": "Neznámé",
  "Identified": "Určené",
  "✓ Identified": "✓ Určené",
  "? Needs ID": "? Neznámé",
  "Show photos": "Zobrazit fotografie",
  "Loading…": "Načítání…",
  "No mystery photos yet": "Zatím žádné neznámé fotografie",
  "No photos identified yet": "Zatím žádné určené fotografie",
  "Every mystery photo has been identified": "Všechny neznámé fotografie už jsou určené",
  "When you find an old photo and wonder who is in it, add it here. Family members can then help put names to the faces.": "Když najdete starou fotografii a nevíte, kdo na ní je, přidejte ji sem. Členové rodiny pak mohou pomoci přiřadit obličejům jména.",
  "When a mystery photo is added, it will appear here, and you can help put names to the faces.": "Až někdo přidá neznámou fotografii, objeví se tady a vy můžete pomoci přiřadit obličejům jména.",
  "Photos marked as identified will be kept here, with the names everyone agreed on.": "Fotografie označené jako určené zůstanou tady i se jmény, na kterých se všichni shodli.",
  "Thank you, everyone! Look under “Identified” or “All” to see the photos that have been solved.": "Děkujeme všem! Podívejte se pod „Určené“ nebo „Vše“ na fotografie, které už jsou vyřešené.",
  "The unknown photos could not be loaded just now. Please try again in a moment.": "Neznámé fotografie se teď nepodařilo načíst. Zkuste to prosím za chvilku znovu.",
  "Who is in this photo?": "Kdo je na této fotografii?",
  "Unknown family photo": "Neznámá rodinná fotografie",
  "face named": "pojmenovaný obličej",
  "faces named": "pojmenované obličeje",
  "note": "poznámka",
  "notes": "poznámky",
  "Do you recognise anyone?": "Poznáváte někoho?",
  "Face": "Obličej",
  "✓ You agree": "✓ Souhlasíte",
  "No faces have been named yet. Press “Tag a face”, then draw a box around a face.": "Zatím nebyl pojmenován žádný obličej. Stiskněte „Označit obličej“ a nakreslete kolem obličeje rámeček.",
  "No faces have been named yet. If you recognise someone, write it below.": "Zatím nebyl pojmenován žádný obličej. Pokud někoho poznáváte, napište to níže.",
  "No clues yet. Be the first to say who you think this is!": "Zatím žádná vodítka. Buďte první, kdo napíše, kdo si myslí, že to je!",
  "Suggests": "Navrhuje",
  "Leave a clue, for example: this is at Granny’s house in Barnet": "Napište vodítko, například: to je u babičky v Barnetu",
  "Leave a clue": "Napsat vodítko",
  "Send": "Odeslat",
  "✓ Mark as Identified": "✓ Označit jako určené",
  "? Mark as Needs ID": "? Označit jako neznámé",
  "Delete this photo": "Smazat tuto fotografii",
  "Delete this note": "Smazat tuto poznámku",
  "Delete this note for everyone?": "Smazat tuto poznámku pro všechny?",
  "Delete this photo for everyone, with its notes? This cannot be undone.": "Smazat tuto fotografii i s poznámkami pro všechny? Tuto akci nelze vrátit zpět.",
  "Type the name you think is right": "Napište jméno, které považujete za správné",
  "Suggest another name": "Navrhnout jiné jméno",
  "Save": "Uložit",
  "Preparing the photo…": "Připravuji fotografii…",
  "Saving…": "Ukládám…",
  "Please choose a photo first.": "Nejprve prosím vyberte fotografii.",
  "Added by": "Přidal(a)",
  "Tag a face": "Označit obličej",
  /* legend, about, questions, records, relate */
  'start person': 'výchozí osoba',
  'Colours show the branch': 'Barvy označují větev',
  'dashed card = same person shown again (married in); the dashed teal line leads to their own family': 'čárkovaná karta = tatáž osoba zobrazená znovu (přivdaná/přiženěná); čárkovaná tyrkysová čára vede k její vlastní rodině',
  'Dot:': 'Tečka:',
  'probable/likely': 'pravděpodobné',
  'uncertain (needs checking)': 'nejisté (nutno ověřit)',
  'corrected/added online': 'opraveno/přidáno online',
  'Mum & Dad’s scans': 'Maminčiny a tátovy skeny',
  'old file': 'starý soubor',
  'About this archive & the confidence badges': 'O tomto archivu a značkách spolehlivosti',
  'This app is built only from four kinds of source, and every person says which ones they come from:': 'Tato aplikace vychází pouze ze čtyř druhů zdrojů a u každé osoby je uvedeno, ze kterých pochází:',
  'Dad’s scans 1–5': 'Tátovy skeny 1–5',
  ': Keith’s earlier tree (37 people).': ': Keithův dřívější rodokmen (37 osob).',
  ': facts he told us directly.': ': údaje, které nám sám sdělil.',
  ': the public index of births, marriages and deaths registered in England and Wales. Index entries give a quarter and district, not a full date.': ': veřejný rejstřík narození, sňatků a úmrtí zapsaných v Anglii a Walesu. Záznamy uvádějí čtvrtletí a obvod, nikoli přesné datum.',
  'several independent sources agree.': 'shoduje se několik nezávislých zdrojů.',
  'one strong source or a reading of the connecting lines.': 'jeden spolehlivý zdroj nebo výklad spojovacích čar.',
  'a plausible match that is not proven.': 'věrohodná shoda, která není prokázána.',
  'handwriting or placement is doubtful.': 'rukopis nebo umístění je nejisté.',
  'no confidence note beyond where it came from.': 'bez poznámky ke spolehlivosti kromě údaje o původu.',
  'The coloured dot on each tree card shows the same level.': 'Barevná tečka na každé kartě rodokmenu ukazuje stejnou úroveň.',
  'Blue items': 'Modré položky',
  'in the timeline and fun facts are': 'na časové ose a v zajímavostech jsou',
  'general history': 'obecné dějiny',
  ', added for context, and not family records. Dates are shown as written on the sources; two-digit years were read as 19xx (or 20xx for 00–26).': ', doplněné pro souvislost, nikoli rodinné záznamy. Data jsou uvedena tak, jak jsou zapsána ve zdrojích; dvouciferné roky byly čteny jako 19xx (nebo 20xx pro 00–26).',
  'Write the answer here (saved in this browser only)': 'Sem napište odpověď (ukládá se jen v tomto prohlížeči)',
  'Type your answer here…': 'Sem napište svou odpověď…',
  'Submit answer': 'Odeslat odpověď',
  'Other open questions': 'Další otevřené otázky',
  'Answered': 'Zodpovězeno',
  'Your answer': 'Vaše odpověď',
  'Hide answered questions': 'Skrýt zodpovězené otázky',
  'No answer yet': 'Zatím bez odpovědi',
  'A lead that is not confirmed yet:': 'Stopa, která zatím není potvrzena:',
  'Questions for you:': 'Otázky pro vás:',
  'What we know (free indexes and Dad’s scans):': 'Co víme (volně dostupné rejstříky a tátovy skeny):',
  'Places where the sources disagree or the handwriting is unclear. Nothing here is guessed: the tree shows what the records say, and these are the things only family memory or a certificate can settle.': 'Místa, kde si zdroje odporují nebo je rukopis nejasný. Nic zde není odhadováno: rodokmen ukazuje, co říkají záznamy, a toto jsou věci, které může rozhodnout jen rodinná paměť nebo matriční doklad.',
  '. Answers are kept in this browser only. Short answers are fine, and “I don’t know” or “not sure” is a useful answer too. You can come back any time to change an answer or add to it.': '. Odpovědi se ukládají jen v tomto prohlížeči. Stačí krátké odpovědi a užitečná je i odpověď „nevím“ nebo „nejsem si jistý“. Kdykoli se můžete vrátit a odpověď změnit nebo doplnit.',
  'Alan, these are questions just for you, from Keith and the family tree research. Please type whatever you remember in the box under each question and press': 'Alane, toto jsou otázky jen pro tebe od Keitha a z výzkumu rodokmenu. Napiš prosím, co si pamatuješ, do pole pod každou otázkou a stiskni',
  'Czech facts language': 'Jazyk zajímavostí',
  '(general history)': '(obecné dějiny)',
  'Pick any two people. The app works the relationship out from the parent and partner links in the records. It never guesses beyond them.': 'Vyberte libovolné dvě osoby. Aplikace určí příbuzenský vztah podle vazeb rodičů a partnerů v záznamech. Nikdy neodhaduje nic nad jejich rámec.',
  'Choose two people shown by the current information filter.': 'Vyberte dvě osoby zobrazené aktuálním filtrem informací.',
  'That is the same person.': 'To je tatáž osoba.',
  '→ father': '→ otec', '→ mother': '→ matka', '→ parent': '→ rodič',
  '→ son': '→ syn', '→ daughter': '→ dcera', '→ child': '→ dítě',
  '→ husband': '→ manžel', '→ wife': '→ manželka', '→ partner': '→ partner/ka',
  'Lifespans of everyone with a recorded birth year. The': 'Délka života všech, u nichž je zaznamenán rok narození.',
  'items are': 'Položky jsou',
  /* header, navigation */
  'Our Family Story': 'Náš rodinný příběh',
  'Dudman · Baker · Gilbert · Watson · Richter · Fink & extended English & Czech branches': 'Dudman · Baker · Gilbert · Watson · Richter · Fink a širší anglické a české větve',
  "Keith's family tree, from Dad's 2010 hand-drawn tree, the old MacFamilyTree file and public records": 'Keithův rodokmen podle tátova ručně kresleného stromu z roku 2010, starého souboru MacFamilyTree a veřejných záznamů',
  'Search a name…': 'Hledat jméno…',
  'Search people': 'Hledat osoby',
  'Family info': 'Informace od rodiny',
  'Researched info': 'Informace z výzkumu',
  'Choose which information to show': 'Vyberte, které informace zobrazit',
  'Info given by the family (Keith, Alan, Hilary, Milan)': 'Informace od rodiny (Keith, Alan, Hilary, Milan)',
  'Info found in public records, parish registers & archives': 'Informace z veřejných záznamů, matrik a archivů',
  'Show all': 'Zobrazit vše',
  'Showing Family info only': 'Zobrazeny pouze informace od rodiny',
  'Showing Researched info only': 'Zobrazeny pouze informace z výzkumu',
  'Both sources are switched off': 'Oba zdroje jsou vypnuté',
  'No information selected': 'Nejsou vybrány žádné informace',
  'Turn on Family info or Researched info above to view the tree.': 'Chcete-li zobrazit rodokmen, zapněte výše Informace od rodiny nebo Informace z výzkumu.',
  'These original scans and transcriptions are Family info. Turn on Family info to see them.': 'Tyto původní skeny a přepisy jsou informace od rodiny. Chcete-li je zobrazit, zapněte Informace od rodiny.',
  'These new relatives and records are Researched info. Turn on Researched info to see them.': 'Tito noví příbuzní a záznamy jsou informace z výzkumu. Chcete-li je zobrazit, zapněte Informace z výzkumu.',
  'Hide all': 'Skrýt vše',
  'Family tree': 'Rodokmen',
  'Timeline': 'Časová osa',
  'Jemníky Map': 'Mapa Jemníků',
  'English Maps': 'Anglické mapy',
  'How are we related?': 'Jak jsme příbuzní?',
  'Fun facts': 'Zajímavosti',
  "Mum and Dad's original tree information": 'Původní rodokmen od maminky a tatínka',
  'Mum and Dad’s original tree information': 'Původní rodokmen od maminky a tatínka',
  'New relatives from public records': 'Noví příbuzní z veřejných záznamů',
  'Questions for Alan': 'Otázky pro Alana',
  'Open questions': 'Otevřené otázky',
  'Edit history': 'Historie úprav',
  'Help': 'Nápověda',
  'What’s New': 'Co je nového',
  "What's New": 'Co je nového',
  'Admin': 'Správa',
  'Private family archive': 'Soukromý rodinný archiv',
  ': it contains birth dates of living people, so please do not share it or copy it anywhere public': ': obsahuje data narození žijících osob, proto jej prosím nikde veřejně nesdílejte ani nekopírujte',
  'About & confidence guide': 'O archivu a spolehlivosti údajů',
  'Change password': 'Změnit heslo',
  'Log out': 'Odhlásit se',
  'New since your last visit': 'Nové od vaší poslední návštěvy',
  /* tree */
  'Zoom in': 'Přiblížit',
  'Zoom out': 'Oddálit',
  'Show whole tree': 'Zobrazit celý rodokmen',
  'Current zoom level (tap for 100%)': 'Aktuální přiblížení (klepnutím 100 %)',
  'Current zoom (tap for 100%)': 'Aktuální přiblížení (klepnutím 100 %)',
  'All': 'Vše',
  'Vertical': 'Svisle',
  'Horizontal': 'Vodorovně',
  'Tree direction': 'Směr rodokmenu',
  'Generations run top to bottom': 'Generace jdou shora dolů',
  'Generations run left to right': 'Generace jdou zleva doprava',
  'Legend': 'Legenda',
  'Links between branches': 'Vazby mezi větvemi',
  'David & Ellen (oldest)': 'David a Ellen (nejstarší)',
  'Keith’s family': 'Keithova rodina',
  "Keith's family": 'Keithova rodina',
  'Gilbert & Watson': 'Gilbertovi a Watsonovi',
  'Richter family': 'Rodina Richterových',
  'Tims family': 'Rodina Timsových',
  'Moriarty & Gladwin': 'Moriartyovi a Gladwinovi',
  'Dudman family (Keith’s father’s side)': 'Dudmanovi (rodina z otcovy strany Keitha)',
  'Gilbert & Watson (Keith’s mother’s side)': 'Gilbertovi a Watsonovi (rodina z matčiny strany Keitha)',
  'Tims (Hilary’s second husband’s family)': 'Timsovi (rodina druhého manžela Hilary)',
  'Richter (Simona’s side)': 'Richterovi (Simonina strana)',
  'Moriarty & Gladwin (from Dad’s extras sheet)': 'Moriartyovi a Gladwinovi (z tátova doplňkového listu)',
  'Names with no clear link yet': 'Jména zatím bez jasné vazby',
  '↗ see their own family': '↗ viz jejich vlastní rodina',
  "Drag or two-finger scroll to move, pinch to zoom, double-click a card to zoom right in, tap a card for the person's story": 'Posouvejte tažením nebo dvěma prsty, přibližujte sevřením prstů, dvojklikem na kartu přiblížíte detail, klepnutím na kartu otevřete příběh osoby',
  'Drag or two-finger scroll to move, pinch to zoom, double-click a card to zoom right in, tap a card for the person’s story': 'Posouvejte tažením nebo dvěma prsty, přibližujte sevřením prstů, dvojklikem na kartu přiblížíte detail, klepnutím na kartu otevřete příběh osoby',
  'No one by that name in the tree': 'Nikdo s tímto jménem v rodokmenu není',
  '(unnamed)': '(beze jména)',
  /* profile */
  'Close': 'Zavřít',
  '🇨🇿 Original Czech': '🇨🇿 Původní čeština',
  '🇬🇧 Show English translation': '🇬🇧 Zobrazit anglický překlad',
  '🇬🇧 English translation': '🇬🇧 Anglický překlad',
  '🇨🇿 Show original Czech': '🇨🇿 Zobrazit původní češtinu',
  'Close ×': 'Zavřít ×',
  'Life': 'Život',
  'Born': 'Narození',
  'Died': 'Úmrtí',
  'Occupation': 'Povolání',
  'Family': 'Rodina',
  'Parents:': 'Rodiče:',
  'Brothers & sisters:': 'Sourozenci:',
  'Partner:': 'Partner/ka:',
  'Children:': 'Děti:',
  'Children together:': 'Společné děti:',
  'Related person ???:': 'Příbuzná osoba ???:',
  'Brighton family recorded in the census ???:': 'Brightonská rodina zapsaná při sčítání ???:',
  'Jemníky:': 'Jemníky:',
  'not recorded': 'neuvedeno',
  'not in the records': 'není v záznamech',
  'No researched birth record': 'Žádný dohledaný záznam o narození',
  'Notes': 'Poznámky',
  'Public records (FreeBMD index)': 'Veřejné záznamy (rejstřík FreeBMD)',
  'Open question': 'Otevřená otázka',
  'See all open questions': 'Zobrazit všechny otevřené otázky',
  'Where this comes from': 'Odkud to pochází',
  'Show on the tree': 'Zobrazit v rodokmenu',
  'Zoom in here': 'Přiblížit sem',
  'Zoom the tree in on this person and their immediate family': 'Přiblížit rodokmen na tuto osobu a její nejbližší rodinu',
  '✎ Edit': '✎ Upravit',
  'History': 'Historie',
  'Photos': 'Fotografie',
  'Historical images': 'Historické obrázky',
  'Source': 'Zdroj',
  'Open this scan': 'Otevřít tento sken',
  'Enlarge image': 'Zvětšit obrázek',
  'Start person of the old tree': 'Výchozí osoba starého rodokmenu',
  'No separate researched notes for this person.': 'K této osobě nejsou žádné samostatné poznámky z výzkumu.',
  'Turn on Family info or Researched info above to view this person.': 'Pro zobrazení této osoby zapněte výše Informace od rodiny nebo Informace z výzkumu.',
  'This person is hidden by the current information filter.': 'Tato osoba je skryta aktuálním filtrem informací.',
  'Stories & things of interest': 'Příběhy a zajímavosti',
  'Open →': 'Otevřít →',
  'Confirmed': 'Potvrzeno',
  'Probable': 'Pravděpodobné',
  'Likely': 'Spíše pravděpodobné',
  'Uncertain': 'Nejisté',
  'No clear link': 'Bez jasné vazby',
  "From Dad's scans": 'Z tátových skenů',
  'From the old tree file': 'Ze starého souboru rodokmenu',
  'Told by Keith': 'Podle Keitha',
  'Corrected by family': 'Opraveno rodinou',
  'Added by family': 'Přidáno rodinou',
  'confirmed': 'potvrzeno',
  'probable': 'pravděpodobné',
  'likely': 'spíše pravděpodobné',
  'uncertain': 'nejisté',
  'Old MacFamilyTree file': 'Starý soubor MacFamilyTree',
  'FreeBMD (public index)': 'FreeBMD (veřejný rejstřík)',
  "Mum’s scan 5": 'Maminčin sken 5',
  'Mum’s photo album (caption)': 'Maminčino fotoalbum (popisek)',
  "Milan Richter's family tree (2026)": 'Rodokmen Milana Richtera (2026)',
  'Milan Richter’s family tree (2026)': 'Rodokmen Milana Richtera (2026)',
  'Birth registered': 'Narození zapsáno',
  'Birth registered:': 'Narození zapsáno:',
  'Marriage registered': 'Sňatek zapsán',
  'Marriage registered:': 'Sňatek zapsán:',
  'Death registered': 'Úmrtí zapsáno',
  'Death registered:': 'Úmrtí zapsáno:',
  'Birth:': 'Narození:',
  'Marriage:': 'Sňatek:',
  'Death:': 'Úmrtí:',
  'Baptism:': 'Křest:',
  'Burial:': 'Pohřeb:',
  'Birth': 'Narození',
  'Marriage': 'Sňatek',
  'Death': 'Úmrtí',
  'Baptism': 'Křest',
  'Burial': 'Pohřeb',
  '← Prev': '← Předchozí',
  'Next →': 'Další →',
  'Fit': 'Přizpůsobit',
  'Add a photo': 'Přidat fotografii',
  '📷 Add a photo': '📷 Přidat fotografii',
  'Choose a photo': 'Vyberte fotografii',
  'Caption (optional)': 'Popisek (nepovinné)',
  'Who is in it, where, what was happening': 'Kdo na ní je, kde a co se dělo',
  'Rough date (optional)': 'Přibližné datum (nepovinné)',
  'e.g. summer 1962, or c. 1988': 'např. léto 1962 nebo kolem 1988',
  'Upload photo': 'Nahrát fotografii',
  'Cancel': 'Zrušit',
  'Delete this photo': 'Smazat tuto fotografii',
  'Loading photos…': 'Načítání fotografií…',
  'Preview': 'Náhled',
  'Family photo': 'Rodinná fotografie',
  'Open photo': 'Otevřít fotografii',
  /* relationship */
  'First person': 'První osoba',
  'Second person': 'Druhá osoba',
  'Swap': 'Prohodit',
  'Try:': 'Zkuste:',
  'Clear highlight': 'Zrušit zvýraznění',
  'Show this chain on the tree': 'Zobrazit tento řetězec v rodokmenu',
  'The chain through the records': 'Řetězec podle záznamů',
  /* timeline */
  'The family against the world': 'Rodina v kontextu světových dějin',
  'Year by year': 'Rok po roce',
  'Dudman family': 'Rodina Dudmanových',
  'General history': 'Obecné dějiny',
  'blue': 'modré',
  ', added for context. They are not from the family records.': ', doplněné pro souvislost. Nejsou z rodinných záznamů.',
  'Births, marriages and deaths from the records, with general history in blue for context.': 'Narození, sňatky a úmrtí podle záznamů, obecné dějiny jsou pro souvislost modře.',
  'Lifespans of family members against world events': 'Životy členů rodiny v porovnání se světovými událostmi',
  /* facts and stories */
  'Worked out from the records in this app. Items marked': 'Vypočteno ze záznamů v této aplikaci. Položky označené',
  'mix in general history for fun.': 'pro zajímavost kombinují obecné dějiny.',
  'Family + history': 'Rodina + dějiny',
  'sets of twins': 'párů dvojčat',
  'a Christmas Day wedding': 'svatba na Boží hod vánoční',
  'generations on the longest line': 'generací v nejdelší linii',
  'oldest recorded birth': 'nejstarší zaznamenané narození',
  'longest recorded life': 'nejdelší zaznamenaný život',
  'people have “Marie” in their name': 'osob má ve jméně „Marie“',
  'surnames that became middle names': 'příjmení, která se stala druhými jmény',
  'public-record entries mention Barnet': 'záznamů ve veřejných rejstřících zmiňuje Barnet',
  'lived through both World Wars (recorded dates)': 'zažili obě světové války (podle zaznamenaných dat)',
  'years where the family met the wider world': 'let, kdy se rodina setkala s okolním světem',
  'Family': 'Rodina',
  'Things of Interest': 'Zajímavosti a příběhy',
  'Stories on this page': 'Příběhy na této stránce',
  'Ancestral villages': 'Rodové obce',
  'Jemníky history & photos': 'Historie a fotografie Jemníků',
  'Ancestral Czech villages': 'Rodové české obce',
  'A first lady from Smečno?': 'První dáma ze Smečna?',
  'Frank Dudman, Artists at Home': 'Frank Dudman, Artists at Home',
  'The Watson family story': 'Příběh rodiny Watsonových',
  'More ancestral Czech villages →': 'Další rodové české obce →',
  'In the tree:': 'V rodokmenu:',
  'Czech family side — Interesting facts': 'Česká větev — Zajímavosti',
  'Verified highlights from Milan Richter’s 10-generation Czech family research (Richter, Landa, Felkl, Dajč & Wagenknecht lines). Switch any card or the whole section between English and Czech.': 'Ověřené zajímavosti z Milanova výzkumu české rodiny napříč 10 generacemi (linie Richter, Landa, Felkl, Dajč a Wagenknecht). Každou kartu i celou sekci lze přepínat mezi angličtinou a češtinou.',
  'From the Czech family interesting facts.': 'Ze zajímavostí o české větvi rodiny.',
  /* scans */
  'Zoom & read': 'Přiblížit a číst',
  'Transcription': 'Přepis',
  'People who cite this scan': 'Osoby, které se na tento sken odvolávají',
  'Scan 1: the main sheet, "DUDMAN FAMILY TREE"': 'Sken 1: hlavní list „DUDMAN FAMILY TREE“',
  'Scan 2: the "extras" sheet': 'Sken 2: doplňkový list',
  'Scan 3: notebook page': 'Sken 3: stránka ze zápisníku',
  'Scan 4: notebook page': 'Sken 4: stránka ze zápisníku',
  'Scan 5: the "GILBERT – WATSON FAMILY" chart': 'Sken 5: schéma „GILBERT – WATSON FAMILY“',
  'The big sheet: David Dudman and Ellen Moody at the top, down through the photographers and the Spencer and Fraser branches to Alan and his three sons.': 'Velký list: nahoře David Dudman a Ellen Moodyová, přes fotografy a větve Spencerových a Fraserových až k Alanovi a jeho třem synům.',
  "Alan's later partners, the Moriarty and Gladwin branch, and Alan's three sons with their families.": 'Alanovy pozdější partnerky, větev Moriartyových a Gladwinových a Alanovi tři synové s rodinami.',
  "Bob's family (Robert Charles Dudman, Susan Welsh and their children) and Alan's marriages. The page edges are cut off.": 'Bobova rodina (Robert Charles Dudman, Susan Welshová a jejich děti) a Alanova manželství. Okraje stránky jsou oříznuté.',
  "Robert Albert Fraser Spencer Dudman's children, and Joan's family with the Franklins.": 'Děti Roberta Alberta Frasera Spencera Dudmana a Joanina rodina s Franklinovými.',
  "A white-on-black chart of Keith's mother's side: Gilbert, Furr, Watson and Barnes ancestors, Cyril and Mabel, their children, and Keith and Neil's families. The right-hand edge is cut off in the photo.": 'Bílé schéma na černém podkladu z matčiny strany Keitha: předkové Gilbert, Furr, Watson a Barnes, Cyril a Mabel, jejich děti a rodiny Keitha a Neila. Pravý okraj je na fotografii oříznutý.',
  /* maps */
  'Language / Jazyk': 'Jazyk',
  'Language': 'Jazyk',
  'Era': 'Období',
  'Region': 'Oblast',
  'Map of England': 'Mapa Anglie',
  'Map of England with county outlines': 'Mapa Anglie s hranicemi hrabství',
  'All England': 'Celá Anglie',
  'All eras': 'Všechna období',
  'Go to': 'Přejít na',
  'Places': 'Místa',
  'Choose a place': 'Vyberte místo',
  '1951–today': '1951–dnes',
  'Drag to move · scroll or pinch to zoom · tap a pin': 'Posouvejte tažením · přibližujte kolečkem nebo prsty · klepněte na špendlík',
  'Previous year': 'Předchozí rok',
  'Next year': 'Následující rok',
  'Map period': 'Období mapy',
  'Jump to year': 'Přejít na rok',
  'Choose a house': 'Vyberte dům',
  'Jemníky village growth': 'Vývoj obce Jemníky',
  'Find a person or occupation': 'Najít osobu nebo povolání',
  'Find a person or occupation…': 'Najít osobu nebo povolání…',
  'Year': 'Rok',
  'Village growth controls': 'Ovládání vývoje obce',
  'Playback speed': 'Rychlost přehrávání',
  'Restart from 1770': 'Znovu od roku 1770',
  'Overlay / Compare': 'Překrytí / porovnání',
  '▶ Play': '▶ Přehrát',
  '↺ Restart': '↺ Znovu',
  'Whole map': 'Celá mapa',
  'Village centre': 'Střed obce',
  'Open full image': 'Otevřít celý obrázek',
  'All houses': 'Všechny domy',
  'Today': 'Dnes',
  'Show on map': 'Zobrazit na mapě',
  'Earlier family house': 'Dřívější rodinný dům',
  'Family documented in this period': 'Rodina doložená v tomto období',
  'Later house (when showing all)': 'Pozdější dům (při zobrazení všech)',
  'Parish register': 'Matrika',
  'Undated': 'Bez data',
  'Children born here ???:': 'Děti narozené zde ???:',
  /* records, questions, history */
  'Records found for us': 'Záznamy nalezené pro nás',
  'Suggested relatives': 'Navržení příbuzní',
  'Please sign in to the family tree website to see and review these records.': 'Pro zobrazení a posouzení těchto záznamů se prosím přihlaste na web rodokmenu.',
  'Nothing here changes the main tree until someone clicks Verify.': 'Nic zde nezmění hlavní rodokmen, dokud někdo neklepne na Ověřit.',
  'You can always undo any change in the Edit history.': 'Každou změnu lze kdykoli vrátit v Historii úprav.',
  'FT is not defined': 'Tato část je dostupná po přihlášení na webu rodokmenu.',
  'Every correction, addition and deletion made by Keith or Alan, newest first. Nothing is ever lost: Undo restores the earlier value (if a later change depends on it, undo the newer one first).': 'Všechny opravy, doplnění a smazání provedené Keithem nebo Alanem, nejnovější první. Nic se neztratí: funkce Zpět obnoví dřívější hodnotu (pokud na ní závisí pozdější změna, vraťte nejprve tu novější).',
  'Save answer': 'Uložit odpověď',
  'Loading…': 'Načítání…',
  /* what's new */
  'The latest changes, answers and reviews from the family, updated every time you open this tab, followed by the site updates and research highlights.': 'Nejnovější změny, odpovědi a posouzení od rodiny, aktualizované při každém otevření této záložky, a za nimi novinky na webu a zajímavosti z výzkumu.',
  'Recent family activity': 'Nedávná aktivita rodiny',
  'Site updates & research highlights': 'Novinky na webu a zajímavosti z výzkumu',
  'No family activity yet.': 'Zatím žádná rodinná aktivita.',
  'New': 'Nové',
  'Open this update / Otevřít tuto novinku': 'Otevřít tuto novinku',
  'Someone': 'Někdo',
  'The import': 'Import',
  'an open question': 'otevřená otázka',
  'a public record': 'veřejný záznam',
  /* admin */
  'Admin: family accounts': 'Správa: rodinné účty',
  'Add a family member': 'Přidat člena rodiny',
  'Full name (their login)': 'Celé jméno (jejich přihlašovací jméno)',
  'e.g. Clive Dudman': 'např. Clive Dudman',
  'Email address (optional, for the invite email)': 'E-mailová adresa (nepovinné, pro pozvánku)',
  'Email address (optional, for the email)': 'E-mailová adresa (nepovinné, pro e-mail)',
  'e.g. clive@example.com': 'např. clive@example.com',
  'e.g. name@example.com': 'např. jmeno@example.com',
  'Create account': 'Vytvořit účet',
  'Family accounts': 'Rodinné účty',
  'Copy invite message': 'Kopírovat text pozvánky',
  'Done': 'Hotovo',
  'Reset password': 'Obnovit heslo',
  'Yes, reset': 'Ano, obnovit',
  /* editing */
  'Gender': 'Pohlaví',
  'Not recorded': 'Neuvedeno',
  'Male': 'Muž',
  'Female': 'Žena',
  'Born: date': 'Narození: datum',
  'Died: date': 'Úmrtí: datum',
  'Born: year or date': 'Narození: rok nebo datum',
  'Died: year or date': 'Úmrtí: rok nebo datum',
  'Died: place': 'Úmrtí: místo',
  'e.g. 19.7.1974': 'např. 19.7.1974',
  'e.g. 1952 or 19.7.1974': 'např. 1952 nebo 19.7.1974',
  'leave empty if alive': 'nechte prázdné, pokud žije',
  'leave empty if not known': 'nechte prázdné, pokud není známo',
  'Notes (optional)': 'Poznámky (nepovinné)',
  'Save changes': 'Uložit změny',
  '+ Parent': '+ Rodič',
  '+ Child': '+ Dítě',
  '+ Spouse': '+ Manžel/ka',
  '+ Sibling': '+ Sourozenec',
  'and': 'a',
  '+ Partner': '+ Partner/ka',
  'Delete this person…': 'Smazat tuto osobu…',
  'Open question on this person:': 'Otevřená otázka k této osobě:',
  'This resolves the question (remove the open-question flag)': 'Tím se otázka vyřeší (odstranit označení otevřené otázky)',
  'Back': 'Zpět',
  'Add to the tree': 'Přidat do rodokmenu',
  'Adding…': 'Přidávání…',
  'Add anyway': 'Přesto přidat',
  'Still living': 'Stále žije',
  'Which family?': 'Která rodina?',
  'Start a new marriage / family': 'Založit nové manželství / rodinu',
  'A new family (other parent not in the tree yet)': 'Nová rodina (druhý rodič zatím není v rodokmenu)',
  'no other parent recorded': 'druhý rodič neuveden',
  'Fill the empty partner slot': 'Doplnit chybějícího partnera',
  '(no children recorded)': '(žádné děti neuvedeny)',
  'View': 'Zobrazit',
  'Both parents are already in the tree. Open the parent you want to change and edit them instead.': 'Oba rodiče už v rodokmenu jsou. Otevřete rodiče, kterého chcete změnit, a upravte jej.',
  'This person anchors a branch of the tree, so deleting them would break the layout. Use': 'Tato osoba je základem větve rodokmenu, takže jejím smazáním by se rozbilo rozvržení. Použijte',
  'to correct their details instead.': 'a opravte její údaje.',
  'Edit': 'Upravit',
  'Every change keeps the old value. Undo puts it back.': 'Každá změna uchovává původní hodnotu. Funkce Zpět ji obnoví.',
  '↶ Undo': '↶ Zpět',
  'No, keep them': 'Ne, ponechat',
  'Leads found in the free public indexes of births, marriages and deaths (FreeBMD) and the free census (FreeCEN), with the exact reference beside each one so you can look it up yourself. Everyone who is signed in sees the same list and who did what.': 'Tipy nalezené ve volně přístupných veřejných rejstřících narození, sňatků a úmrtí (FreeBMD) a ve volně přístupném sčítání lidu (FreeCEN); u každého je přesný odkaz, abyste si ho mohli sami dohledat. Všichni přihlášení vidí stejný seznam i to, kdo co udělal.',
  'Alexander Graham Bell patents the telephone': 'Alexander Graham Bell si nechává patentovat telefon',
  'Queen Victoria proclaimed Empress of India': 'královna Viktorie prohlášena indickou císařovnou',
  'Second Boer War': 'druhá búrská válka',
  'Death of Queen Victoria': 'úmrtí královny Viktorie',
  'The Wright brothers make the first powered flight': 'bratři Wrightové uskutečňují první motorový let',
  'The Titanic sinks': 'potopení Titaniku',
  'First World War': 'první světová válka',
  'Influenza pandemic ("Spanish flu")': 'pandemie chřipky („španělská chřipka“)',
  'General Strike in Britain': 'generální stávka v Británii',
  'Edward VIII abdicates': 'abdikace Eduarda VIII.',
  'Second World War': 'druhá světová válka',
  'The NHS is launched': 'vznik britské státní zdravotní služby (NHS)',
  'Queen Elizabeth II becomes Queen': 'Alžběta II. se stává královnou',
  'Coronation of Queen Elizabeth II': 'korunovace královny Alžběty II.',
  'England win the World Cup at Wembley': 'Anglie vítězí na mistrovství světa ve fotbale ve Wembley',
  'Apollo 11 Moon landing': 'přistání Apolla 11 na Měsíci',
  'The UK joins the European Economic Community': 'Velká Británie vstupuje do Evropského hospodářského společenství',
  'The Berlin Wall falls': 'pád Berlínské zdi',
  'Velvet Revolution begins in Czechoslovakia': 'začátek sametové revoluce v Československu',
  'The Czech Republic becomes an independent country': 'vznik samostatné České republiky',
  'The Channel Tunnel opens': 'otevření tunelu pod Lamanšským průlivem',
  'The Czech Republic joins the European Union': 'Česká republika vstupuje do Evropské unie',
  'London Olympic Games open': 'zahájení olympijských her v Londýně',
  'WHO declares COVID-19 a pandemic': 'WHO vyhlašuje pandemii covidu-19',
  'generations on the longest line': 'generací v nejdelší linii',
  'oldest recorded birth': 'nejstarší zaznamenané narození',
  'longest recorded life': 'nejdelší zaznamenaný život',
  'surnames that became middle names': 'příjmení, která se stala druhými jmény',
  'public-record entries mention Barnet': 'záznamů z veřejných rejstříků zmiňuje Barnet',
  'lived through both World Wars (recorded dates)': 'prožilo obě světové války (podle zaznamenaných dat)',
  'years where the family met the wider world': 'let, kdy se rodina setkala s dějinami světa',
  '(general history)': '(obecné dějiny)',
  'The most-used first and middle names:': 'Nejčastější křestní a druhá jména:',
  'From the Czech family interesting facts.': 'Ze zajímavostí o české větvi rodiny.',
  'Confirmed: the Smečno mason Václav Vlček was Hana Benešová’s grandfather.': 'Potvrzeno: smečenský zedník Václav Vlček byl dědečkem Hany Benešové.',
  'Four photogravures from Artists at Home, photographed by Frank Dudman for J. P. Mayall.': 'Čtyři světlotisky z knihy Artists at Home, které Frank Dudman pořídil pro J. P. Mayalla.',
  'Photographs taken by Emily’s husband Frank for Artists at Home.': 'Fotografie, které Emiliin manžel Frank pořídil pro knihu Artists at Home.',
  'From 1228 and the Martinic estate to the Landa bell tower, the Landa inn and the village photographs.': 'Od roku 1228 a martinického panství až po Landovu zvoničku, Landovu hospodu a fotografie obce.',
  'Czech family interesting fact': 'Zajímavost o české větvi rodiny',
  'Only you can see this tab. Add a family member here and they get a one-time starter password. The first time they sign in with their name, they are asked to choose their own password.': 'Tuto záložku vidíte jen vy. Zde přidáte člena rodiny a ten dostane jednorázové počáteční heslo. Při prvním přihlášení svým jménem bude požádán, aby si zvolil vlastní heslo.',
  'No changes have been made yet.': 'Zatím nebyly provedeny žádné změny.',
  /* Color-coded branches, 3-state filter, portraits & face-framing */
  'Dudman': 'Dudmanovi',
  'Baker & Long': 'Bakerovi a Longovi',
  'Gilbert & Watson': 'Gilbertovi a Watsonovi',
  'Richter': 'Richterovi',
  'Fink': 'Finkovi',
  'Tims': 'Timsovi',
  'Franklin': 'Franklinovi',
  'Moriarty & Gladwin': 'Moriartyovi a Gladwinovi',
  'Unlinked': 'Nepropojení',
  'Baker & Long (Elizabeth Baker’s Somerset family)': 'Bakerovi a Longovi (somersetští příbuzní Elizabeth Bakerové)',
  'Fink (Lenka Richterová’s family)': 'Finkovi (rodina Lenky Richterové)',
  'Show all': 'Zobrazit vše',
  'Jump to branch': 'Přejít na větev',
  'Franklin (Joan Dudman’s family, Keith’s cousins)': 'Franklinovi (rodina Joan Dudmanové, Keithovi bratranci a sestřenice)',
  'Click a branch: visible → faded → hidden': 'Kliknutí na větev: viditelná → zeslabená → skrytá',
  'Drop photo here or paste (⌘V)': 'Sem přetáhněte fotku nebo vložte (⌘V)',
  'Drop a photo here, paste (⌘V), or choose a file': 'Přetáhněte fotku sem, vložte (⌘V), nebo vyberte soubor',
  'Frame face': 'Zaměřit obličej',
  'Set as main portrait': 'Nastavit jako hlavní portrét',
  'Use as main tree portrait': 'Použít jako hlavní portrét v rodokmenu',
  'Tree preview': 'Náhled v rodokmenu',
  'Save framing': 'Uložit zaměření',
  'Main tree portrait': 'Hlavní portrét v rodokmenu',
  'Click on the person’s face, then adjust zoom for the tree thumbnail': 'Klikněte na obličej osoby a upravte přiblížení pro miniaturu v rodokmenu',
  'Surname': 'Příjmení', 'Given name': 'Křestní jméno', 'Middle name(s)': 'Další jména', 'Maiden name': 'Rodné příjmení',
  'Birth date': 'Datum narození', 'Birth place': 'Místo narození', 'Death date': 'Datum úmrtí', 'Death place': 'Místo úmrtí',
  'male': 'muž', 'female': 'žena', '(empty)': '(prázdné)', 'The import:': 'Import:',
  'Corrected by Lenka Richter': 'Opravila Lenka Richterová', 'Added by Lenka Richter': 'Přidala Lenka Richterová',
  'Corrected by Alan Dudman': 'Opravil Alan Dudman', 'Added by Alan Dudman': 'Přidal Alan Dudman', 'Corrected by Keith Dudman': 'Opravil Keith Dudman',
  'Keith Dudman (27 Dec 2026)': 'Keith Dudman (27. 12. 2026)',
  'Marriage date added by Lenka Richter (27 Dec 2026)': 'Datum sňatku doplnila Lenka Richterová (27. 12. 2026)',
  "Marriage date and daughters' birth date added by Lenka Richter (27 Dec 2026)": 'Datum sňatku a datum narození dcer doplnila Lenka Richterová (27. 12. 2026)',
  'Found & added by Lenka Richter (27 Dec 2026)': 'Našla a přidala Lenka Richterová (27. 12. 2026)',
  'SOA Praha parish registers (research 27 Dec 2026)': 'Matriky SOA Praha (výzkum 27. 12. 2026)',
  "Added as a tentative lead at Keith Dudman's request (27 Dec 2026)": 'Přidáno jako předběžná stopa na žádost Keitha Dudmana (27. 12. 2026)',
  'Corrected by Lenka Richter (28 Dec 2026)': 'Opravila Lenka Richterová (28. 12. 2026)',
  '✎ Edit marriage': '✎ Upravit sňatek',
  'Edit marriage': 'Upravit sňatek',
  '+ Add parent': '+ Přidat rodiče',
  'Remove / change parents': 'Odebrat / změnit rodiče',
  'Connect to tree…': 'Zařadit do stromu…',
  'Link existing person…': 'Propojit s existující osobou…',
  'Unlinked relative': 'Nepropojený příbuzný',
  '— not connected to the main tree yet.': '— zatím není zařazen do hlavního rodokmenu.',
  'Verified from Lenka Richterová research (2026)': 'Ověřeno podle výzkumu Lenky Richterové (2026)',
  "Updated 28 Dec 2026 per Lenka Richterová's confirmation": 'Aktualizováno 28. 12. 2026 podle potvrzení Lenky Richterové',
  'Confirmed and added by Lenka Richter (28 Dec 2026)': 'Potvrdila a přidala Lenka Richterová (28. 12. 2026)',
  'Confirmed by Lenka Richter (28 Dec 2026)': 'Potvrdila Lenka Richterová (28. 12. 2026)',
};

/* ---------- patterns for text built from names, numbers and dates ---------- */
const FT_MON = { Jan: 'ledna', Feb: 'února', Mar: 'března', Apr: 'dubna', May: 'května', Jun: 'června', Jul: 'července', Aug: 'srpna', Sep: 'září', Oct: 'října', Nov: 'listopadu', Dec: 'prosince',
  January: 'ledna', February: 'února', March: 'března', April: 'dubna', June: 'června', July: 'července', August: 'srpna', September: 'září', October: 'října', November: 'listopadu', December: 'prosince' };
const FT_MON_NOM = { January: 'leden', February: 'únor', March: 'březen', April: 'duben', May: 'květen', June: 'červen', July: 'červenec', August: 'srpen', September: 'září', October: 'říjen', November: 'listopad', December: 'prosinec' };
function ftYears(n) { n = Math.abs(+n); return n === 1 ? 'rok' : (n >= 2 && n <= 4 ? 'roky' : 'let'); }
const FT_PATTERNS = [
  [/^Showing (Family|Researched) info only · ([0-9]+) people( · faded cards connect researched generations)?$/, m =>
    (m[1] === 'Family' ? 'Zobrazeny pouze informace od rodiny' : 'Zobrazeny pouze informace z výzkumu') + ' · počet osob: ' + m[2] +
    (m[3] ? ' · vybledlé karty propojují prozkoumané generace' : '')],
  [/^([0-9]+)% family · ([0-9]+)% both · ([0-9]+)% researched$/, m => m[1] + ' % rodina · ' + m[2] + ' % obojí · ' + m[3] + ' % výzkum'],
  [/^Whole tree: ([0-9]+) people. Family info only: ([0-9]+). Both family and researched info: ([0-9]+). Discovered through research: ([0-9]+).$/, m =>
    'Celý rodokmen, počet osob: ' + m[1] + '. Pouze informace od rodiny: ' + m[2] + '. Informace od rodiny i z výzkumu: ' + m[3] + '. Objeveno výzkumem: ' + m[4] + '.'],
  [/^(\d+) (face named|faces named)$/, m => m[1] + ' ' + (m[1] === '1' ? 'pojmenovaný obličej' : (+m[1] >= 2 && +m[1] <= 4 ? 'pojmenované obličeje' : 'pojmenovaných obličejů'))],
  [/^(\d+) (note|notes)$/, m => m[1] + ' ' + (m[1] === '1' ? 'poznámka' : (+m[1] >= 2 && +m[1] <= 4 ? 'poznámky' : 'poznámek'))],
  [/^instead of “(.+)”$/, m => 'místo „' + m[1] + '“'],
  [/^Could not (save|delete|read that photo): ?(.*)$/, m => ({ save: 'Nepodařilo se uložit', delete: 'Nepodařilo se smazat', 'read that photo': 'Fotografii se nepodařilo načíst' })[m[1]] + (m[2] ? ': ' + m[2] : '.')],
  [/^Could not read that photo\.$/, () => 'Fotografii se nepodařilo načíst.'],
  [/^(\d{4}(?:–\d{4})?) (.+)$/, m => { const t = ftTrCore(m[2]); return t === null ? null : m[1] + ' ' + t; }],
  [/^(.+?) begins \((\d{4})–(\d{4})\)$/, m => { const t = FT_CS[m[1]]; return t ? (t.charAt(0).toUpperCase() + t.slice(1)) + ' – začátek (' + m[2] + '–' + m[3] + ')' : null; }],
  [/^Christmas Day, (\d{4})$/, m => 'Boží hod vánoční ' + m[1]],
  [/^people have “(.+)” in their name$/, m => 'osob má ve jméně „' + m[1] + '“'],
  [/^(?!.*(?:Christmas|according|\band\b))(.{1,80}?) (born|died|married)((?: on \d{1,2} [A-Z][a-z]{2,8}\.?)|(?: in [A-Z][a-z]+))?$/, m => m[1] + ({ born: ' – narození', died: ' – úmrtí', married: ' – sňatek' })[m[2]] + (m[3] ? m[3].replace(/^ on /, ' ').replace(/^ in /, ', ') : '')],
  [/^married to (.+?)(?:’s|'s) (.+), (.+)$/, m => 'v manželství s osobou ' + m[3] + ', která je pro ' + m[1] + ': ' + ftRelTerm(m[2])],
  [/^the (.+) of (.+?)(?:’s|'s) (husband|wife|partner) (.+)$/, m => ftRelTerm(m[1]) + ' osoby ' + m[4] + ' (' + ({ husband: 'manžel', wife: 'manželka', partner: 'partner/ka' })[m[3]] + ' osoby ' + m[2] + ')'],
  [/^Every flagged conflict in the data \((\d+)\)$/, m => 'Všechny označené rozpory v datech (' + m[1] + ')'],
  [/^(\d+) of (\d+) answered$/, m => 'Zodpovězeno ' + m[1] + ' ze ' + m[2]],
  [/^Confidence: (.+) – (.+); (.+) – (.+)\. Links further along the chain may be only “probable” where they come from Dad’s scans\.$/, m => 'Spolehlivost: ' + m[1] + ' – ' + (ftTrCore(m[2]) || m[2]) + '; ' + m[3] + ' – ' + (ftTrCore(m[4]) || m[4]) + '. Vazby dále v řetězci mohou být jen „pravděpodobné“, pokud pocházejí z tátových skenů.'],
  [/^Their closest shared ancestors? (?:is|are) (.+)\.$/, m => 'Nejbližší společný předek: ' + m[1] + '.'],
  [/^The records do not connect (.+) and (.+) \(yet\)\.$/, m => 'Záznamy (zatím) nespojují ' + m[1] + ' a ' + m[2] + '.'],
  [/^(.+) and (.+) are connected through marriage or step-families \(see the chain below\)\.$/, m => m[1] + ' a ' + m[2] + ' jsou spojeni sňatkem nebo nevlastními rodinami (viz řetězec níže).'],
  [/^Totals: (\d+) people, (\d+) families, (\d+) scans\.$/, m => 'Celkem: ' + m[1] + ' osob, ' + m[2] + ' rodin, ' + m[3] + ' skenů.'],
  [/^likely \(candidate match\)$/, () => 'spíše pravděpodobné (možná shoda)'],
  [/^Daughter's birth record:$/, () => 'Záznam o narození dcery:'],
  [/^b\. (\d.*)$/, m => 'nar. ' + m[1]],
  [/^d\. (\d.*)$/, m => 'zemř. ' + m[1]],
  [/^m\. (\d.*)$/, m => 'sň. ' + m[1]],
  [/^m\. (.+)$/, m => '⚭ ' + m[1]],
  [/^\(n[ée]e (.+)\)$/, m => '(roz. ' + m[1] + ')'],
  [/^n[ée]e (.+)$/, m => 'roz. ' + m[1]],
  [/^born (.+)$/, m => 'roz. ' + m[1]],
  [/^Also written as: (.+)$/, m => 'Také uváděno jako: ' + m[1]],
  [/^Confidence note: (.+)$/, m => 'Poznámka ke spolehlivosti: ' + ftTrCore(m[1])],
  [/^\(aged about (\d+)\)$/, m => '(věk asi ' + m[1] + ' ' + ftYears(m[1]) + ')'],
  [/^\(as written: (.+)\)$/, m => '(jak je zapsáno: ' + m[1] + ')'],
  [/^married (?!on Christmas)(.*)$/, m => 'sňatek ' + m[1]],
  [/^\(end of marriage: (.+)\)$/, m => '(konec manželství: ' + m[1] + ')'],
  [/^\(divorced\)$/, () => '(rozvedeni)'],
  [/^Dad's scan (\d) ↗$/, m => 'Tátův sken ' + m[1] + ' ↗'],
  [/^(\d+) people in this app cite this scan$/, m => 'Na tento sken se v aplikaci odvolává ' + m[1] + ' osob'],
  [/^Open Scan (\d)(.*)$/, m => 'Otevřít sken ' + m[1] + m[2]],
  [/^No\. (\d+)(.*)$/, m => 'Č. p. ' + m[1] + m[2]],
  [/^(\d+) places?: (.*)$/, m => m[1] + ' ' + (+m[1] === 1 ? 'místo' : (+m[1] >= 2 && +m[1] <= 4 ? 'místa' : 'míst')) + ': ' + m[2]],
  [/^(\d+) places · (\d+) people$/, m => m[1] + ' míst · ' + m[2] + ' osob'],
  [/^Add a relative of (.+):$/, m => 'Přidat příbuzného osoby ' + m[1] + ':'],
  [/^Edit (.+)$/, m => 'Upravit: ' + m[1]],
  [/^History of (.+)$/, m => 'Historie: ' + m[1]],
  [/^Delete (.+)\?$/, m => 'Smazat ' + m[1] + '?'],
  [/^Yes, delete (.+)$/, m => 'Ano, smazat ' + m[1]],
  [/^(.+) already has two parents$/, m => m[1] + ' už má dva rodiče'],
  [/^(.+) cannot be deleted$/, m => m[1] + ' nelze smazat'],
  [/^Child of (.+) and…$/, m => 'Dítě: ' + m[1] + ' a…'],
  [/^Child of (.+) and$/, m => 'Dítě: ' + m[1] + ' a'],
  [/^Could not load photos: (.+)$/, m => 'Fotografie se nepodařilo načíst: ' + m[1]],
  [/^Could not load recent activity: (.+)$/, m => 'Nedávnou aktivitu se nepodařilo načíst: ' + m[1]],
  [/^Could not load the accounts: (.+)$/, m => 'Účty se nepodařilo načíst: ' + m[1]],
  [/^Open photo: (.+)$/, m => 'Otevřít fotografii: ' + m[1]],
  [/^New temporary password for (.+)$/, m => 'Nové dočasné heslo pro ' + m[1]],
  [/^Account created for (.+)$/, m => 'Účet vytvořen pro ' + m[1]],
  [/^Give (.+) a new starter password\?$/, m => 'Dát uživateli ' + m[1] + ' nové počáteční heslo?'],
  [/^Undone by (.+)$/, m => 'Vráceno zpět: ' + m[1]],
  [/^Question for Alan: (.+)$/, m => 'Otázka pro Alana: ' + m[1]],
  [/^(.+) updated the details of (.+)$/, m => m[1] + ' upravil(a) údaje osoby ' + m[2]],
  [/^\((\d+) changes\)$/, m => '(' + m[1] + ' změn)'],
  [/^(.+) removed (.+) from the tree$/, m => m[1] + ' odebral(a) ' + m[2] + ' z rodokmenu'],
  [/^(.+) added (.+) to the tree$/, m => m[1] + ' přidal(a) ' + m[2] + ' do rodokmenu'],
  [/^(.+) added a photo$/, m => m[1] + ' přidal(a) fotografii'],
  [/^(.+) added a photo to$/, m => m[1] + ' přidal(a) fotografii k'],
  [/^(.+) updated the details of$/, m => m[1] + ' upravil(a) údaje osoby'],
  [/^(.+) removed$/, m => m[1] + ' odebral(a)'],
  [/^(.+) added$/, m => m[1] + ' přidal(a)'],
  [/^\? \(probable parent\)$/, () => '? (pravděpodobný rodič)'],
  [/^(.+) added a photo to (.+)$/, m => m[1] + ' přidal(a) fotografii k ' + m[2]],
  [/^(.+) suggested a relative to research: (.+)$/, m => m[1] + ' navrhl(a) příbuzného k prozkoumání: ' + m[2]],
  [/^\(being researched\)$/, () => '(zkoumá se)'],
  [/^\(found\)$/, () => '(nalezeno)'],
  [/^\(not found\)$/, () => '(nenalezeno)']
];

/* "English text / český text" labels: show only the half for the chosen language. */
const FT_CZ_CHARS = /[áčďéěíňóřšťúůýž]/gi;
function ftDens(s) { const w = s.split(/\s+/).filter(Boolean).length || 1; return ((s.match(FT_CZ_CHARS) || []).length) / w; }
const FT_BI_WORDS = [['Daughter', 'Dcera'], ['Overlay', 'Compare']];
const FT_BI_SEL = '#tabs, .st-prow, .wndesc, .wngo';
function ftBilingual(s, cz) {
  if (s.indexOf(' / ') < 0) return null;
  let pos = 0, best = -1;
  while ((pos = s.indexOf(' / ', pos)) >= 0) {
    const left = s.slice(0, pos), right = s.slice(pos + 3);
    const dl = ftDens(left), dr = ftDens(right);
    if ((dr >= 0.3 && dr > dl * 1.5) || (dl >= 0.3 && dl > dr * 1.5)) { best = pos; break; }
    pos += 3;
  }
  if (best < 0) return null;
  const left = s.slice(0, best), right = s.slice(best + 3);
  if (ftDens(left) > ftDens(right)) return cz ? left : right;
  return cz ? right : left;
}
function ftBiAllowed(el) { return !!(el && el.closest && el.closest(FT_BI_SEL)); }

/* relationship terms */
const FT_REL = { son: 'syn', daughter: 'dcera', child: 'dítě', father: 'otec', mother: 'matka', parent: 'rodič',
  grandson: 'vnuk', granddaughter: 'vnučka', grandchild: 'vnouče', brother: 'bratr', sister: 'sestra', sibling: 'sourozenec',
  nephew: 'synovec', niece: 'neteř', 'nephew/niece': 'synovec/neteř', uncle: 'strýc', aunt: 'teta', 'uncle/aunt': 'strýc/teta',
  husband: 'manžel', wife: 'manželka', partner: 'partner/ka',
  stepfather: 'nevlastní otec', stepmother: 'nevlastní matka', stepparent: 'nevlastní rodič',
  stepson: 'nevlastní syn', stepdaughter: 'nevlastní dcera', stepchild: 'nevlastní dítě',
  'step-brother': 'nevlastní bratr', 'step-sister': 'nevlastní sestra', 'step-sibling': 'nevlastní sourozenec',
  'father-in-law': 'tchán', 'mother-in-law': 'tchyně', 'parent-in-law': 'tchán/tchyně',
  'brother-in-law': 'švagr', 'sister-in-law': 'švagrová', 'sibling-in-law': 'švagr/švagrová',
  'son-in-law': 'zeť', 'daughter-in-law': 'snacha', 'child-in-law': 'zeť/snacha' };
function ftRelTerm(t) {
  t = t.trim();
  if (FT_REL[t]) return FT_REL[t];
  let m = /^((?:great-)+|\d+×great-)(grandfather|grandmother|grandparent|grandson|granddaughter|grandchild|nephew|niece|nephew\/niece|uncle|aunt|uncle\/aunt)$/.exec(t);
  if (m) {
    const n = m[1].includes('×') ? parseInt(m[1], 10) : (m[1].match(/great-/g) || []).length;
    const base = { grandfather: 'dědeček', grandmother: 'babička', grandparent: 'prarodič', grandson: 'vnuk', granddaughter: 'vnučka', grandchild: 'vnouče',
      nephew: 'synovec', niece: 'neteř', 'nephew/niece': 'synovec/neteř', uncle: 'strýc', aunt: 'teta', 'uncle/aunt': 'strýc/teta' }[m[2]];
    return 'pra'.repeat(n) + base;
  }
  m = /^(half-)(.+)$/.exec(t);
  if (m && FT_REL[m[2]]) return 'nevlastní ' + FT_REL[m[2]];
  m = /^(\d+)(?:st|nd|rd|th) cousin(?: (once|twice|\d+ times) removed)?$/.exec(t);
  if (m) {
    let out = 'bratranec/sestřenice ' + m[1] + '. stupně';
    if (m[2]) { const r = m[2] === 'once' ? '1×' : m[2] === 'twice' ? '2×' : m[2].replace(' times', '×'); out += ' (' + r + ' posunutý o generaci)'; }
    return out;
  }
  m = /^(.+) by marriage$/.exec(t);
  if (m) return ftRelTerm(m[1]) + ' (sňatkem)';
  m = /^spouse of (.+)’s (.+)$/.exec(t);
  if (m) return 'manžel/ka osoby, která je pro ' + m[1] + ': ' + ftRelTerm(m[2]);
  return t;
}
function ftRelSentence(core) {
  const m = /^(.+?) is (.+?)(?:’s|'s) (.+?)\.?$/.exec(core);
  if (!m) return null;
  const dot = /\.$/.test(core) ? '.' : '';
  let rest = m[3], tail = '';
  const ci = rest.indexOf(': ');
  if (ci >= 0) { tail = rest.slice(ci + 2); rest = rest.slice(0, ci); }
  let extra = '';
  let pm = /^(.*?) \((married to|child of) (.+)\)$/.exec(rest);
  if (pm) { rest = pm[1]; extra = ' (' + (pm[2] === 'married to' ? 'v manželství s ' : 'dítě osoby ') + pm[3] + ')'; }
  pm = /^(.*?) \(their parent (.+) is married to (.+)\)$/.exec(rest);
  if (pm) { rest = pm[1]; extra = ' (jejich rodič ' + pm[2] + ' je v manželství s ' + pm[3] + ')'; }
  let out = m[1] + ' – vztah k osobě ' + m[2] + ': ' + ftRelTerm(rest) + extra;
  if (tail) {
    const t2 = /^(.+) is the (.+) of (.+?)(?:’s|'s) (husband|wife|partner) (.+)$/.exec(tail);
    const t3 = /^(.+) is married to (.+?)(?:’s|'s) (.+), (.+)$/.exec(tail);
    if (t2) tail = t2[1] + ' je ' + ftRelTerm(t2[2]) + ' osoby ' + t2[5] + ' (' + ({ husband: 'manžel', wife: 'manželka', partner: 'partner/ka' })[t2[4]] + ' osoby ' + t2[3] + ')';
    else if (t3) tail = t3[1] + ' je v manželství s osobou ' + t3[4] + ', která je pro ' + t3[2] + ': ' + ftRelTerm(t3[3]);
    out += ': ' + tail;
  }
  return out + dot;
}
function ftTrCore(core) {
  if (Object.prototype.hasOwnProperty.call(FT_CS, core)) return FT_CS[core];
  for (const [re, fn] of FT_PATTERNS) { const m = re.exec(core); if (m) return fn(m); }
  let fm;
  if ((fm = /^(.+) is married to (.+?)(?:’s|'s) (.+), (.+)\.$/.exec(core))) return fm[1] + ' je v manželství s osobou ' + fm[4] + ', která je pro ' + fm[2] + ': ' + ftRelTerm(fm[3]) + '.';
  if ((fm = /^(.+) is the (.+) of (.+?)(?:’s|'s) (husband|wife|partner) (.+)\.$/.exec(core))) return fm[1] + ' je ' + ftRelTerm(fm[2]) + ' osoby ' + fm[5] + ' (' + ({ husband: 'manžel', wife: 'manželka', partner: 'partner/ka' })[fm[4]] + ' osoby ' + fm[3] + ').';
  if ((fm = /^married to (.+?)(?:’s|'s) (.+), (.+)$/.exec(core))) return 'v manželství s osobou ' + fm[3] + ', která je pro ' + fm[1] + ': ' + ftRelTerm(fm[2]);
  if ((fm = /^the (.+) of (.+?)(?:’s|'s) (husband|wife|partner) (.+)$/.exec(core))) return ftRelTerm(fm[1]) + ' osoby ' + fm[4] + ' (' + ({ husband: 'manžel', wife: 'manželka', partner: 'partner/ka' })[fm[3]] + ' osoby ' + fm[2] + ')';
  if (/^.+ is .+[’']s .+$/.test(core)) { const r = ftRelSentence(core); if (r) return r; }
  return null;
}
function ftTranslate(text, cz, allowBi) {
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
  const core = m[2].replace(/\s+/g, ' ');
  if (!core) return null;
  // profile story links that carry both languages in one label
  let m2;
  if ((m2 = /^(.+) — ancestral village \/ rodová obec$/.exec(core))) return m[1] + m2[1] + (cz ? ' — rodová obec' : ' — ancestral village') + m[3];
  if (core === 'Jemníky: village history and old photographs / historie obce') return m[1] + (cz ? 'Jemníky: historie obce a staré fotografie' : 'Jemníky: village history and old photographs') + m[3];
  const bi = allowBi ? ftBilingual(core, cz) : null;
  if (bi !== null) return m[1] + bi + m[3];
  if (!cz) return null;
  {
    const lm = /^(.*?)(\s*·)?$/.exec(core);
    const k = lm[1].trim();
    if (k && Object.prototype.hasOwnProperty.call(FT_CS, k) && (lm[2] || k !== core)) return m[1] + core.replace(k, FT_CS[k]) + m[3];
  }
  let out = ftTrCore(core);
  if (out === null) out = core;
  // dates: 19 Jul 1974 -> 19. července 1974; July 1974 -> červenec 1974; (year not recorded)
  out = out.replace(/\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b\.?/g, (s, d, mo) => d + '. ' + FT_MON[mo]);
  out = out.replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December) (\d{3,4})\b/g, (s, mo, y) => FT_MON_NOM[mo] + ' ' + y);
  out = out.replace(/\(year not recorded\)/g, '(rok neuveden)');
  out = out.replace(/\(registration district\)/g, '(matriční obvod)');
  out = out.replace(/ \(n[ée]e /g, ' (roz. ');
  out = out.replace(/\(chart: /g, '(schéma: ');
  out = out.replace(/\bQ([1-4]) (\d{4})\b/g, (s, q, y) => q + '. čtvrtletí ' + y);
  out = out.replace(/\b(Sep|Dec|Jun|Mar) quarter (\d{4})\b/g, (s, q, y) => ({ Sep: '3.', Dec: '4.', Jun: '2.', Mar: '1.' })[q] + ' čtvrtletí ' + y);
  out = out.replace(/\bMother's maiden name\b/g, 'Rodné příjmení matky');
  out = out.replace(/\bc\. (?=\d)/g, 'kolem ');
  out = out.replace(/^Nejbližší společný předek: (.+)$/, (s, x) => 'Nejbližší společný předek: ' + x.replace(/ and /g, ' a '));
  out = out.replace(/\(scans say /g, '(skeny uvádějí ');
  return out === core ? null : m[1] + out + m[3];
}

/* ---------- applying to the DOM ---------- */
const FT_SKIP_SEL = '#fm-popover, .card-literal-name, .pr-manual, .ft-lang, script, style, noscript, textarea, .st-body, .cz-fbody, .cz-text, .st-cap, .st-credit, .note:not(.cz-note), code, .trtext';
const ftTextOrig = new WeakMap();   // text node -> {o: original, a: last value we wrote}
const ftAttrOrig = new WeakMap();   // element -> {attr: {o, a}}
const FT_ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
let ftApplying = false;

function ftSkip(el) { return !el || !!el.closest(FT_SKIP_SEL); }

function ftPlaceIn(node, s) {
  const p = node.parentElement;
  if (!p || !ftIsCz()) return s;
  if (p.closest('#pb dd, #pb .rel small, #pb .sub')) return s.replace(/ in (?=[A-ZÀ-Ž])/g, ', ');
  return s;
}
function ftApplyText(node) {
  const stateParent = node.parentElement;
  if (stateParent && stateParent.matches('#sf-controls .sf-state')) {
    const on = stateParent.closest('[data-sf-toggle]').getAttribute('aria-pressed') === 'true';
    const want = ftIsCz() ? (on ? 'Zap.' : 'Vyp.') : (on ? 'On' : 'Off');
    if (node.nodeValue !== want) node.nodeValue = want;
    return;
  }
  const p = node.parentElement;
  if (!p || ftSkip(p)) {
    if (!p || !p.closest('.note:not(.cz-note)') || p.closest('.ft-lang, script, style, textarea')) return;
    const k = node.nodeValue.replace(/\s+/g, ' ').trim();
    if (!ftIsCz() || !Object.prototype.hasOwnProperty.call(FT_CS, k)) {
      const rec0 = ftTextOrig.get(node);
      if (!(rec0 && !ftIsCz() && node.nodeValue === rec0.a)) return;
    }
  }
  const cur = node.nodeValue;
  let rec = ftTextOrig.get(node);
  if (!rec || cur !== rec.a) rec = { o: cur, a: cur };
  const t = ftTranslate(rec.o, ftIsCz(), ftBiAllowed(p));
  const want = ftPlaceIn(node, t === null ? rec.o : t);
  if (cur !== want) node.nodeValue = want;
  rec.a = want;
  ftTextOrig.set(node, rec);
}
function ftApplyAttr(el, attr) {
  if (!el.hasAttribute(attr) || !el || el.closest('.pr-manual, .ft-lang, script, style, noscript, textarea')) return;
  let store = ftAttrOrig.get(el); if (!store) { store = {}; ftAttrOrig.set(el, store); }
  const cur = el.getAttribute(attr);
  let rec = store[attr];
  if (!rec || cur !== rec.a) rec = { o: cur, a: cur };
  const t = ftTranslate(rec.o, ftIsCz(), rec.o.trim() === 'Language / Jazyk');
  const want = t === null ? rec.o : t;
  if (cur !== want) el.setAttribute(attr, want);
  rec.a = want;
  store[attr] = rec;
}
function ftWnTitles() {
  document.querySelectorAll('.wntext b[data-cs]').forEach(b => { b.textContent = ftIsCz() ? b.dataset.cs : b.dataset.en; });
}
function ftDupSuffixes() {
  document.querySelectorAll('#profile-stories h4 > span.asw, .st-head h2 > span.st-sub').forEach(sp => {
    if (sp.__ftHide === undefined) sp.__ftHide = sp.hidden;
    sp.hidden = ftIsCz() ? true : sp.__ftHide;
  });
}
function ftWalk(root) {
  if (!root) return;
  if (root.nodeType === 3) { ftApplyText(root); return; }
  if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
  if (root.nodeType === 1) { if (ftSkip(root) && !root.matches('.st-body, .cz-fbody, .cz-text')) return; FT_ATTRS.forEach(a => ftApplyAttr(root, a)); }
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) ftApplyText(n);
  if (root.querySelectorAll) root.querySelectorAll('[placeholder],[title],[aria-label],[alt]').forEach(el => FT_ATTRS.forEach(a => ftApplyAttr(el, a)));
}

/* ---------- bilingual content follows the global language ---------- */
function ftSyncBilingual(resetMaps) {
  const cs = ftIsCz() ? 'cs' : 'en';
  if (typeof stSetLang === 'function') {
    document.querySelectorAll('.st-card, .st-profile-frank, .st-barnes-sisters').forEach(c => { try { stSetLang(c, cs); } catch (_) {} });
  }
  const czf = ftIsCz();
  document.querySelectorAll('.cz-fact').forEach(card => {
    const fen = card.querySelector('.cz-fen'), fcz = card.querySelector('.cz-fcz');
    if (!fen || !fcz) return;
    card.dataset.lang = czf ? 'cz' : 'en';
    fen.hidden = czf; fcz.hidden = !czf;
    const tag = card.querySelector('.cz-ftag'); if (tag) tag.textContent = czf ? tag.dataset.cz : tag.dataset.en;
    const ti = card.querySelector('.cz-ftitle'); if (ti) ti.textContent = czf ? ti.dataset.cz : ti.dataset.en;
    const btn = card.querySelector('[data-czf-toggle]');
    if (btn) { btn.textContent = czf ? '🇬🇧 English' : '🇨🇿 Česky'; btn.setAttribute('aria-expanded', czf ? 'true' : 'false'); }
  });
  document.querySelectorAll('[data-czf-all]').forEach(x => x.classList.toggle('on', x.dataset.czfAll === (czf ? 'cz' : 'en')));
  // Czech notes with an English translation: English UI shows the translation, Czech UI the original.
  document.querySelectorAll('.cz-note').forEach(box => {
    const want = ftIsCz() ? 'cz' : 'en';
    const cur = box.dataset.lang === 'en' ? 'en' : 'cz';
    if (cur !== want) { const b = box.querySelector('[data-cz-toggle]'); if (b) b.click(); }
  });
  // Occupations stored in Czech with an English translation: show the matching one.
  document.querySelectorAll('dd > div.asw[lang="cs"]').forEach(div => {
    const dd = div.parentElement;
    const tn = Array.from(dd.childNodes).find(n => n.nodeType === 3 && n.nodeValue.trim());
    if (!tn) return;
    if (tn.__ftOccEn === undefined) tn.__ftOccEn = tn.nodeValue;
    tn.nodeValue = ftIsCz() ? '' : tn.__ftOccEn;
    div.hidden = false;
    if (!ftIsCz()) div.style.display = '';
  });
  if (resetMaps) {
    try {
      if (typeof JEM !== 'undefined' && typeof jemRender === 'function' && JEM.lang !== cs) { JEM.lang = cs; try { localStorage.setItem('ft_jem_lang', cs); } catch (_) {} jemRender(); }
      if (typeof ENG !== 'undefined' && typeof engRender === 'function' && ENG.lang !== cs) { ENG.lang = cs; try { localStorage.setItem('ft_eng_lang', cs); } catch (_) {} engRender(); if (typeof engApply === 'function') engApply(); }
    } catch (e) { console.warn('language sync', e); }
  }
}


function ftProfileStoryRows() {
  const cz = ftIsCz();
  document.querySelectorAll('#profile-stories .st-prow').forEach(row => {
    const b = row.querySelector('b'), sp = row.querySelector('span');
    const target = row.dataset.stJump || '';
    if (b) {
      if (b.__ftEn === undefined) b.__ftEn = b.textContent;
      let want = b.__ftEn;
      if (cz) {
        const fm = /^cz-fact-(\d+)$/.exec(target);
        const card = fm ? document.querySelectorAll('#cz-facts-sec .cz-fact')[+fm[1]] : null;
        const ti = card && card.querySelector('.cz-ftitle');
        if (ti && ti.dataset.cz) want = ti.dataset.cz;
        else if (target === 'story-frank-artists') want = 'Frank Dudman a Artists at Home (1884)';
        else if (target === 'story-watson-family') want = 'Příběh rodiny Watsonových: osiřeli mladí a babiččino „přísně tajné“';
        else if (b.__ftEn === 'A first lady from Smečno? / První dáma ze Smečna?') want = 'První dáma ze Smečna?';
      }
      if (b.textContent !== want) b.textContent = want;
    }
    if (sp) {
      if (sp.__ftEn === undefined) sp.__ftEn = sp.textContent;
      let want = sp.__ftEn;
      const vm = /^village-(.+)$/.exec(target);
      if (cz && vm && typeof ST_VILLAGES !== 'undefined') {
        const v = ST_VILLAGES.find(x => x.id === vm[1]);
        if (v) want = 'První písemná zmínka: ' + (v.firstCs || v.first) + '. ' + (v.factCs || v.factEn);
      }
      if (sp.textContent !== want) sp.textContent = want;
    }
  });
}

function ftApplyAll(resetMaps) {
  ftApplying = true;
  try {
    document.documentElement.lang = ftIsCz() ? 'cs' : 'en';
    ftSyncBilingual(resetMaps);
    ftDupSuffixes();
    ftWnTitles();
    ftWalk(document.body);
    ftProfileStoryRows();
    const h1 = document.querySelector('.top h1'); if (h1) document.title = h1.textContent;
    document.querySelectorAll('.ft-lang button').forEach(b => { const on = b.dataset.ftLang === FT_LANG; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  } finally { ftApplying = false; }
}

function ftSetLang(lang) {
  if (window.ftMapLinks) window.ftMapLinks.restore(document.body);
  FT_LANG = lang === 'cz' ? 'cz' : 'en';
  try { localStorage.setItem(FT_LANG_KEY, FT_LANG); } catch (_) {}
  ftApplyAll(true);
  try { window.dispatchEvent(new CustomEvent('ft-lang', { detail: FT_LANG })); } catch (_) {}
  if (typeof syncBranchChips === 'function') syncBranchChips();
}
window.ftSetLang = ftSetLang;
window.ftGetLang = () => FT_LANG;

/* ---------- the switcher ---------- */
function ftLangHtml() {
  return '<div class="ft-lang" role="group" aria-label="Language / Jazyk"><button type="button" data-ft-lang="en" lang="en" title="English">EN</button><span aria-hidden="true">|</span><button type="button" data-ft-lang="cz" lang="cs" title="Čeština">CZ</button></div>';
}
function ftPlaceSwitcher() {
  const top = document.querySelector('header.top');
  if (!top) return;
  let box = top.querySelector('.ft-topright');
  if (!box) { box = document.createElement('div'); box.className = 'ft-topright'; box.innerHTML = ftLangHtml(); top.appendChild(box); }
  const acct = top.querySelector(':scope > .ft-acct');
  if (acct) box.appendChild(acct);
}
document.addEventListener('click', e => {
  const b = e.target.closest('.ft-lang button[data-ft-lang]');
  if (b) ftSetLang(b.dataset.ftLang);
});

let ftPending = false;
const ftObserver = new MutationObserver(muts => {
  if (ftApplying || ftPending) return;
  ftPending = true;
  requestAnimationFrame(() => {
    ftPending = false;
    ftApplying = true;
    try {
      ftPlaceSwitcher();
      // newly drawn bilingual cards start in the global language
      if (ftIsCz() && typeof stSetLang === 'function') document.querySelectorAll('.st-card[data-lang="en"]:not([data-ft-seen]), .st-profile-frank[data-lang="en"]:not([data-ft-seen])').forEach(c => { try { stSetLang(c, 'cs'); } catch (_) {} });
      document.querySelectorAll('.st-card, .st-profile-frank').forEach(c => c.setAttribute('data-ft-seen', '1'));
      if (!ftIsCz()) document.querySelectorAll('.cz-note[data-lang="cz"]:not([data-ft-seen])').forEach(box => { const b = box.querySelector('[data-cz-toggle]'); if (b) b.click(); box.setAttribute('data-ft-seen', '1'); });
      document.querySelectorAll('.cz-note').forEach(c => c.setAttribute('data-ft-seen', '1'));
      ftDupSuffixes();
    ftWnTitles();
    ftWalk(document.body);
    ftProfileStoryRows();
      document.querySelectorAll('.ft-lang button').forEach(b => { const on = b.dataset.ftLang === FT_LANG; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    } catch (e) { console.warn('language', e); }
    finally { ftApplying = false; }
  });
});
ftObserver.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: FT_ATTRS });
window.addEventListener('storage', e => { if (e.key === FT_LANG_KEY && e.newValue && e.newValue !== FT_LANG) { if (window.ftMapLinks) window.ftMapLinks.restore(document.body);
  FT_LANG = e.newValue === 'cz' ? 'cz' : 'en'; ftApplyAll(true); } });

ftPlaceSwitcher();
ftApplyAll(true);
