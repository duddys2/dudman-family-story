/* ================= What's New =================
   To add a site update, add ONE object at the top of WHATS_NEW_HIGHLIGHTS (newest first). */
const WHATS_NEW_HIGHLIGHTS = [
  { date: '1 Jan 2027', title: 'Open places in Google Maps or Apple Maps',
    text: 'Click or tap an underlined place or address to open it in Google Maps or Apple Maps. Tap here to see it on Keith’s profile. / Kliknutím nebo klepnutím na podtržené místo či adresu jej otevřete v aplikaci Mapy Google nebo Apple Mapy. Klepnutím sem to uvidíte v Keithově profilu.',
    titleCs: 'Otevření míst v aplikaci Mapy Google nebo Apple Mapy',
    go: { person: 'P075' } },
  { date: '31 Dec 2026', title: 'Add a child’s mother or father at the same time',
    text: 'When you add a child with “+ Child”, you can now open “Add the child’s mother too” (or father) and enter the other parent at the same time. They don’t need to be married: leave “They were married” unticked and the note says so. Tap here to try it from Keith’s profile. / Když přidáváte dítě tlačítkem „+ Dítě“, můžete nyní otevřít „Přidat také matku dítěte“ (nebo otce) a zadat druhého rodiče zároveň. Nemusí být sezdaní: nechte „Byli sezdaní“ nezaškrtnuté a poznámka to uvede. Klepnutím sem to vyzkoušíte z Keithova profilu.',
    titleCs: 'Přidání matky nebo otce dítěte zároveň s dítětem',
    go: { person: 'P075' } },
  { date: '31 Dec 2026', title: 'Safe Delete button at the bottom of each person',
    text: 'Editors now have a Delete this person button at the bottom of each person’s details. It asks you to type the person’s first name to confirm, family branch anchors cannot be deleted, and any deletion can be undone from Edit history. Tap here to see it on Keith’s profile. / Editoři nyní mají dole v údajích každé osoby tlačítko Smazat tuto osobu. Pro potvrzení je nutné napsat křestní jméno osoby, hlavní osoby větví smazat nelze a každé smazání lze vrátit v Historii úprav. Klepnutím sem jej uvidíte na Keithově profilu.',
    titleCs: 'Bezpečné tlačítko Smazat dole u každé osoby',
    go: { person: 'P075' } },
  { date: '31 Dec 2026', title: 'Close a person by clicking outside',
    text: 'When a person’s details are open, you can now close them by clicking anywhere outside the panel, as well as with the × button. Tap here to try it on Keith’s profile. / Když jsou otevřené údaje o osobě, můžete je nyní zavřít kliknutím kamkoli mimo panel, nejen tlačítkem ×. Klepnutím sem si to vyzkoušíte na Keithově profilu.',
    titleCs: 'Zavření osoby kliknutím mimo panel',
    go: { person: 'P075' } },
  { date: '31 Dec 2026', title: 'New: Research queue tab',
    text: 'A new Research queue tab lists the family tree jobs still waiting to be done, such as finding who Dorota Dandová married and tidying up duplicate people, so Keith’s and Alan’s bots can share the work. Tap here to open it. / Nová záložka Fronta výzkumu ukazuje úkoly v rodokmenu, které ještě čekají na zpracování, například kdo si vzal Dorotu Dandovou nebo úklid zdvojených osob, aby se o práci mohli dělit Keithův a Alanův bot. Klepnutím sem ji otevřete.',
    titleCs: 'Novinka: záložka Fronta výzkumu',
    go: { tab: 'researchq' } },
  { date: '31 Dec 2026', title: 'Much more room for notes',
    text: 'The Notes box when editing or adding a person is now bigger and holds up to 20,000 characters (it was 4,000), so long notes no longer fill up. You can also drag its corner to make it taller. Tap here to open Keith’s profile and try Edit. / Pole Poznámky při úpravě nebo přidání osoby je nyní větší a pojme až 20 000 znaků (dříve 4 000), takže se dlouhé poznámky už nezaplní. Jeho roh můžete také roztáhnout. Klepnutím sem otevřete Keithův profil a zkuste Upravit.',
    titleCs: 'Mnohem více místa na poznámky',
    go: { person: 'P075' } },
  { date: '30 Dec 2026', title: 'Family comments and problem reports translate automatically',
    text: 'Recent comments and problem reports now appear in the language you selected, English or Czech. Tap “Show original” to read the original wording. / Nedávné komentáře a nahlášené problémy se nyní zobrazují ve vybraném jazyce, angličtině nebo češtině. Původní znění zobrazíte tlačítkem „Zobrazit originál“.',
    titleCs: 'Rodinné komentáře a hlášení problémů se automaticky překládají',
    go: { familyShared: 'favourites' } },
  { date: '29 Dec 2026', title: 'New: Rita Nash’s family memory of Polly and Louie',
    text: 'Rita Nash shared a family memory about Polly and Louie. We think they may have been Lilian Watson’s sisters, but this is awaiting Rita’s confirmation. Tap here to open Lilian’s profile. / Rita Nashová se podělila o rodinnou vzpomínku na Polly a Louie, které podle nás mohly být sestrami Lilian Watsonové; čekáme na potvrzení od Rity. Klepnutím sem otevřete Lilianin profil.',
    titleCs: 'Novinka: rodinná vzpomínka Rity Nashové na Polly a Louie',
    go: { person: 'P117' } },
  { date: '28 Dec 2026', title: 'New: flags on Unknown Photos',
    text: 'Every photo on the Unknown Photos page now has a small flag in the corner: an English flag for the English side of the family, or a Czech flag for the Czech side. All the photos there now are English side. When you add a photo you can choose English side or Czech side, and Keith can change it later. Tap here to open Unknown Photos. / Každá fotografie na stránce Neznámé fotky má nyní v rohu malou vlajku: anglickou pro anglickou stranu rodiny, nebo českou pro českou stranu. Všechny fotografie, které tam jsou nyní, patří k anglické straně. Při přidávání fotografie můžete zvolit anglickou, nebo českou stranu a Keith ji může později změnit. Klepnutím sem otevřete Neznámé fotky.',
    titleCs: 'Novinka: vlajky u neznámých fotek',
    go: { tab: 'unknown' } },
  { date: '28 Dec 2026', title: 'New: reported problems and Family favourites',
    text: 'Everyone signed in can now see the problems the family has reported and whether each one is open or resolved. Family favourites shows the most-viewed profiles and tabs, the top-rated stories and profiles, recent comments, and who was recently on the site. Both are linked at the bottom of “Report a problem” and next to “About & confidence guide”. Tap here to see the reported problems. / Všichni přihlášení nyní vidí problémy, které rodina nahlásila, a zda jsou otevřené, nebo vyřešené. Část Oblíbené v rodině ukazuje nejčastěji zobrazené profily a karty, nejlépe hodnocené příběhy a profily, nedávné komentáře a to, kdo byl nedávno na webu. Odkazy na obojí najdete dole v okně „Nahlásit problém“ a vedle odkazu na informace o archivu. Klepnutím zde zobrazíte nahlášené problémy.',
    titleCs: 'Novinka: nahlášené problémy a Oblíbené v rodině',
    go: { familyShared: 'reports' } },
  { date: '28 Dec 2026', title: 'New: mini family tree in “How are we related?”',
    text: 'When you pick two people in “How are we related?”, a small family tree now shows just the part of the family that connects them: the shared ancestors or the marriage link at the top, and the branch down to each person, with portraits, life years and each step labelled (son of, daughter of, married). Tap any person to open their profile, or use Full screen. Tap here to see Keith & Neil as an example. / Když v části „Jak jsme příbuzní?“ vyberete dvě osoby, malý rodokmen nyní ukáže jen tu část rodiny, která je spojuje: nahoře společné předky nebo sňatek a pod nimi větev ke každé z obou osob, s portréty, roky života a popisem každého kroku (syn, dcera, sňatek). Klepnutím na osobu otevřete její profil, nebo použijte celou obrazovku. Klepnutím zde zobrazíte jako příklad Keitha a Neila.',
    titleCs: 'Novinka: malý rodokmen v části „Jak jsme příbuzní?“',
    go: { tab: 'relate', relatePair: ['P075', 'P076'] } },
  { date: '28 Dec 2026', title: 'New: Play Family Story — vintage black-and-white slideshows',
    text: 'Every couple and family in the tree now has a 30-second animated black-and-white “Play Family Story” slideshow, styled like vintage silent cinema. It opens with a birthplace backdrop (London streets, a Bohemian village, the English coast or countryside), shows their marriage with seasonal or wartime touches, brings their children in along a timeline, and lets you glide straight into the next generation. Open any person’s profile to try it, or tap here to watch Alan & Hilary Dudman’s story. / Každý pár a rodina v rodokmenu má nyní 30sekundovou animovanou černobílou prezentaci „Přehrát rodinný příběh“ ve stylu starého němého filmu. Začíná kulisou rodiště (ulice Londýna, česká vesnice, anglické pobřeží či venkov), ukáže sňatek se sezónními či válečnými detaily, postupně představí děti na časové ose a umožní plynule přejít k další generaci. Vyzkoušejte ji na profilu kohokoli v rodokmenu, nebo klepnutím zde spusťte příběh Alana a Hilary Dudmanových.',
    titleCs: 'Novinka: Přehrát rodinný příběh — historické černobílé prezentace',
    go: { familyStory: 'F020' } },
  { date: '28 Dec 2026', title: 'New: Family buttons on the English Maps and the Jemníky Map',
    text: 'Both maps now have a “Family” row of buttons at the top. On the English Maps you can choose Dudman, Fraser & Spencer, Baker & Long, Gilbert & Watson or Moriarty & Gladwin; on the Jemníky Map you can choose Landa, Štulík, Tůma, Dajč, Richter, Beránek, Důras or Dudman. Tap a family to see only its places or houses, tap more families to add them, and tap “All families” to see everything again. The pins, the counts and the place or house details update straight away, and the Era, Region and language controls keep working as before. / Obě mapy mají nahoře nově řadu tlačítek „Rodina“. Na Anglických mapách si můžete vybrat Dudmanovy, Fraserovy a Spencerovy, Bakerovy a Longovy, Gilbertovy a Watsonovy nebo Moriartyovy a Gladwinovy; na Mapě Jemníků Landovy, Štulíkovy, Tůmovy, Dajčovy, Richterovy, Beránkovy, Důrasovy nebo Dudmanovy. Klepnutím na rodinu zobrazíte jen její místa nebo domy, klepnutím na další rodiny je přidáte a tlačítkem „Všechny rodiny“ znovu zobrazíte vše. Špendlíky, počty i podrobnosti o místě či domě se ihned aktualizují a ovládání období, oblasti a jazyka funguje jako dříve.',
    titleCs: 'Novinka: tlačítka rodin na Anglických mapách a na Mapě Jemníků',
    go: { tab: 'england', top: true } },
  { date: '28 Dec 2026', title: 'New: 7 new Fun Facts, and mark Fun Facts as read',
    text: 'Fun Facts has 7 new verified stories from both sides of the family: Charles and Maude, who died 10 weeks apart in 1983; Cyril and Mabel Gilbert’s golden wedding and almost 55 years of marriage; the wartime trail from Westminster to Weston-super-Mare and Hampstead; Saturday weddings in England and Monday or Tuesday weddings in Bohemia; two weddings on 1 February, 95 years apart; two New Year’s Day births; and a name given again at Jemníky 7. New Fun Facts are marked “New” and shown at the top. Tap “Mark as read” on a card, or “Mark all read”, and read cards move below the “Read” line. The Fun Facts tab shows how many are still unread. / V sekci Zajímavosti je 7 nových ověřených příběhů z obou stran rodiny: Charles a Maude, kteří zemřeli v roce 1983 s odstupem 10 týdnů; zlatá svatba Cyrila a Mabel Gilbertových a jejich téměř 55 let manželství; válečná stopa z Westminsteru přes Weston-super-Mare do Hampsteadu; sobotní svatby v Anglii a pondělní či úterní v Čechách; dvě svatby 1. února s odstupem 95 let; dvě narození na Nový rok; a jméno použité znovu v Jemníkách 7. Nové zajímavosti jsou označené „Nové“ a zobrazené nahoře. Klepněte u karty na „Označit jako přečtené“ nebo na „Označit vše jako přečtené“ a přečtené karty se přesunou pod čáru „Přečtené“. Záložka Zajímavosti ukazuje, kolik jich ještě zbývá přečíst.',
    titleCs: 'Novinka: 7 nových zajímavostí a označování zajímavostí jako přečtených',
    go: { tab: 'facts', top: true } },
  { date: '28 Dec 2026', title: 'Easier editing: marriage dates, connecting unlinked relatives & changing parents',
    text: 'Thank you very much to Lenka Richterová for her helpful feedback! Editors can now edit marriage dates and places right beside each spouse, connect unlinked relatives into the tree in one click, and remove or replace wrong parents instead of hitting a dead end. We also detached Anna Nedvědová’s wrong parent link and fixed overlapping Czech lines in Edit history. / Moc děkujeme Lence Richterové za skvělou zpětnou vazbu! Editoři nyní mohou upravovat datum a místo sňatku přímo u každého manžela či manželky, jedním kliknutím zařadit nepropojené příbuzné do stromu a snadno odebrat či nahradit špatné rodiče. Také jsme odpojili špatné rodiče u Anny Nedvědové a opravili překrývání českých řádků v Historii úprav.',
    titleCs: 'Snazší úpravy: data sňatků, zařazení nepropojených příbuzných a změna rodičů',
    go: { person: 'P352' } },
  { date: '28 Dec 2026', title: 'Thank you, Lenka Richterová!',
    text: 'A big thank-you to Lenka Richterová for everything she has added to the family tree. She filled in her grandparents, Miroslav Fink and Anna Finková née Roškaninová, and confirmed that Anna Nedvědová née Finková is her great-grandmother, the mother of her grandfather Miroslav. She added the older Vlček, Podzimek and Oplt ancestors, with links to the original Smečno parish registers in the Prague State Regional Archives (SOA Praha), and shared wedding dates and family details across her branch. She also uploaded a photo of Tomáš in Budapest. Her notes from 27 Dec 2026 have now been tidied: the wedding dates are in the marriage fields, the old “???” placeholders are gone, and the Smečno register scans carry a thank-you to Lenka as well as to the archive. / Velké poděkování Lence Richterové za vše, co do rodokmenu doplnila. Doplnila své prarodiče, Miroslava Finka a Annu Finkovou roz. Roškaninovou, a potvrdila, že Anna Nedvědová roz. Finková je její prababička, matka jejího dědečka Miroslava. Přidala starší předky z rodů Vlčků, Podzimků a Opltů spolu s odkazy na originální smečenské matriky ve Státním oblastním archivu v Praze (SOA Praha) a sdílela data svateb a rodinné údaje ve své větvi. Nahrála také fotografii Tomáše z Budapešti. Její poznámky z 27. 12. 2026 jsou nyní upravené: data svateb jsou v polích pro sňatek, staré zástupné znaky „???“ jsou pryč a skeny smečenských matrik nesou poděkování Lence i archivu.',
    titleCs: 'Děkujeme, Lenko Richterová!',
    go: { person: 'P087' } },
  { date: '27 Dec 2026', title: 'New: a Franklin branch button above the tree',
    text: 'The branch buttons above the tree now include Franklin, right beside Dudman. Joan Dudman, Alan’s sister, married Michael Franklin, and their children Sue, Philip and Chris are Keith’s first cousins on the Dudman side. Like Baker & Long beside Dudman, the Franklin family is now drawn as its own colour-coded branch: Michael with Joan (shown again as a dashed card, with a line back to her place among the Dudman children), Sue and Leslie with Stephen and Andrew, Philip and Jane with Daniel and James, and Chris. Click Franklin to cycle visible → faded → hidden, or click ↗ to jump straight to Michael and Joan. / Tlačítka větví nad rodokmenem nyní obsahují i Franklinovi, hned vedle Dudmanových. Joan Dudmanová, Alanova sestra, se provdala za Michaela Franklina a jejich děti Sue, Philip a Chris jsou Keithovi bratranci a sestřenice z Dudmanovy strany. Stejně jako Bakerovi a Longovi vedle Dudmanových je rodina Franklinových nyní zakreslena jako vlastní barevně odlišená větev: Michael s Joan (znovu zobrazenou jako čárkovaná karta s čárou zpět na její místo mezi dětmi Dudmanových), Sue a Leslie se Stephenem a Andrewem, Philip a Jane s Danielem a Jamesem a Chris. Kliknutím na Franklin přepínáte zobrazení viditelná → zeslabená → skrytá, šipkou ↗ skočíte přímo na Michaela a Joan.',
    titleCs: 'Novinka: tlačítko větve Franklinových nad rodokmenem',
    go: { branch: 'franklin' } },
  { date: '27 Dec 2026', title: 'New: the Watson family story — orphaned young, and Nan Mabel’s “top secret”',
    text: 'A new bilingual story in Fun Facts, Family history, tells the Watson family memories shared by Rita Nash and Keith Dudman. Mabel Constance Watson and her brother George Watson lost their parents very young — their mother Lilian died in Shoreditch in February 1923, aged 42, and their father George Snr in Brentford in June 1928, aged 45 — and, as the family remembers it, young George stepped up as the man of the house at around 14. Keith remembers that Nan Mabel never spoke about her family background; everything was “top secret”. Rita and her mother Lily also remembered a small old photograph of a Black person and wondered about an earlier ancestor. The family memories are credited to Rita Nash and Keith Dudman, separately from the confirmed death records. / Nový dvojjazyčný příběh v sekci Zajímavosti, Rodinná historie, vypráví rodinné vzpomínky Watsonových, které sdíleli Rita Nashová a Keith Dudman. Mabel Constance Watsonová a její bratr George Watson přišli velmi mladí o rodiče — jejich matka Lilian zemřela v Shoreditchi v únoru 1923 ve věku 42 let a jejich otec George starší v Brentfordu v červnu 1928 ve věku 45 let — a podle rodinných vzpomínek se mladý George asi ve čtrnácti letech ujal role hlavy rodiny. Keith vzpomíná, že babička Mabel o svém rodinném původu nikdy nemluvila; všechno bylo „přísně tajné“. Rita a její maminka Lily také vzpomínaly na malou starou fotografii černošského člověka a uvažovaly o dřívějším předkovi. Rodinné vzpomínky jsou připsány Ritě Nashové a Keithu Dudmanovi, odděleně od potvrzených úmrtních záznamů.',
    titleCs: 'Novinka: příběh rodiny Watsonových — osiřeli mladí a babiččino „přísně tajné“',
    go: { story: 'story-watson-family' } },
  { date: '27 Dec 2026', title: 'Updated · confirmed: Hana Benešová is a blood relative — the Smečno parish registers prove it',
    text: 'We weren’t sure — now we are sure! The Fun Facts story “A first lady from Smečno?” is updated and marked confirmed. The Smečno birth entry of 4 September 1853 (Muncifaj no. 83) shows that Hana Benešová’s father, Václav Vlček, was the son of Václav Vlček, mason’s journeyman of Muncifaj no. 83, and Anna Šulcová née Malcová. That father is the same Václav Vlček (P223) who married Anna Podzimková in 1844 and whose daughter Anna Dorota (P222) was born at the same house in 1846: same parents, same trade, same house. So Anna Dorota and Hana’s father were half-siblings, and First Lady Hana Benešová is a confirmed blood relative on Simona and Milan’s Czech branch. The original “open mystery” note is kept below the new proof, with copies of the parish scans from SOA Praha. / Nebylo to jisté — teď už to jisté je! Příběh „První dáma ze Smečna?“ v sekci Fun facts je aktualizován a označen jako potvrzený. Smečenský zápis o narození ze 4. září 1853 (Muncifaj č. 83) ukazuje, že otec Hany Benešové, Václav Vlček, byl synem Václava Vlčka, tovaryše zednického z Muncifaje č. 83, a Anny Šulcové roz. Malcové. Tento otec je tentýž Václav Vlček (P223), který se roku 1844 oženil s Annou Podzimkovou a jehož dcera Anna Dorota (P222) se roku 1846 narodila ve stejném domě: stejní rodiče, stejné řemeslo, stejný dům. Anna Dorota a Hanin otec tedy byli nevlastní sourozenci a první dáma Hana Benešová je potvrzenou pokrevní příbuznou v české větvi Simony a Milana. Původní poznámka o „otevřené záhadě“ zůstává pod novým důkazem spolu s kopiemi matričních snímků ze SOA Praha.',
    titleCs: 'Aktualizováno · potvrzeno: Hana Benešová je pokrevní příbuzná — smečenské matriky to dokazují',
    go: { story: 'story-hana-benesova' } },
  { date: '27 Dec 2026', title: 'New: “Our Family Story” and a New Discoveries tab for relatives found in the archives',
    text: 'The site now has a more inclusive name, “Our Family Story”, covering the Dudman, Baker, Gilbert, Watson, Richter and Fink families and the extended English and Czech branches. A new “New Discoveries” tab, “People you might not know”, lists the relatives uncovered through parish registers, censuses and archives. If you already knew about someone, tap “✓ I knew about them” on their card. / Stránky mají nový, širší název „Náš rodinný příběh“, který zahrnuje rodiny Dudmanových, Bakerových, Gilbertových, Watsonových, Richterových a Finkových i širší anglické a české větve. Nová záložka „Nové objevy“ („Lidé, které možná neznáte“) uvádí příbuzné nalezené v matrikách, sčítáních lidu a archivech. Pokud jste o někom už věděli, klepněte na jeho kartě na „✓ Věděl(a) jsem o nich“.',
    titleCs: 'Novinka: „Náš rodinný příběh“ a záložka Nové objevy s příbuznými nalezenými v archivech',
    go: { tab: 'discoveries' } },
  { date: '27 Dec 2026', title: 'New: listen to more music by Jiří Družecký',
    text: 'The story of Jiří Družecký, the composer born in Jemníky, now has a music player with six performances, including his concertos for oboe and timpani, a wind octet partita and the Kyrie from his Missa Solemnis, alongside the existing Partita No. 46 excerpt. Choose a piece to play it right on the page. / Příběh Jiřího Družeckého, skladatele narozeného v Jemníkách, má nyní hudební přehrávač se šesti provedeními, včetně koncertů pro hoboj a tympány, partity pro dechový oktet a Kyrie z jeho Missa Solemnis, a také s původní ukázkou z Partity č. 46. Vyberte skladbu a přehrajte si ji přímo na stránce.',
    titleCs: 'Novinka: poslechněte si další hudbu Jiřího Družeckého',
    go: { story: 'story-jiri-druzecky' } },
  { date: '27 Dec 2026', title: 'New: Jemníky population timeline in Fun facts',
    text: 'The Jemníky village history, from 1228, now has an interactive population timeline. A chart and year slider show the census counts from 1869 to 2021, plus the latest official figure of 298 inhabitants at 1 January 2026. Tap a point or a milestone to see the inhabitants, the number of houses where the census recorded it, and a short note for that year. / Historie obce Jemníky od roku 1228 má nově interaktivní časovou osu počtu obyvatel. Graf a posuvník let ukazují výsledky sčítání od roku 1869 do roku 2021 a nejnovější oficiální údaj 298 obyvatel k 1. lednu 2026. Klepnutím na bod nebo milník zobrazíte počet obyvatel, počet domů, pokud ho sčítání uvádí, a krátkou poznámku k danému roku.',
    titleCs: 'Novinka: časová osa počtu obyvatel Jemníků v sekci Fun facts',
    go: { tab: 'facts', anchor: 'jemniky-history-pop' } },
  { date: '27 Dec 2026', title: 'New: Unknown Photos, where the family can help name mystery faces',
    text: 'A new “Unknown Photos” tab collects old family photos where nobody is sure yet who is in them. Open one and see the names people have suggested for each face. If you agree, tap “Yes, that’s right”; if you think it is someone else, tap “Suggest another name” and type it, or leave a clue underneath. Family editors can add mystery photos and tag faces, which links them straight to the tree and adds the photo to that person’s profile. / Nová záložka „Neznámé fotky“ shromažďuje staré rodinné fotografie, u kterých zatím není jisté, kdo na nich je. Otevřete některou a podívejte se, jaká jména lidé navrhli ke každému obličeji. Pokud souhlasíte, klepněte na „Ano, souhlasí“; pokud si myslíte, že je to někdo jiný, klepněte na „Navrhnout jiné jméno“ a napište ho, nebo pod fotografii přidejte vodítko. Editoři rodiny mohou přidávat neznámé fotografie a označovat obličeje, čímž je propojí přímo s rodokmenem a fotografie se přidá na profil dané osoby.',
    titleCs: 'Novinka: Neznámé fotky, kde může rodina pomoci pojmenovat neznámé obličeje',
    go: { tab: 'unknown' } },
  { date: '27 Dec 2026', title: 'New: tag faces in family photos and link them to the tree',
    text: 'Open any family photo and you will see neat squares around the faces that have been named, each with the person’s name underneath. Click a name to jump to that person’s profile, or use “Hide tags” to view the photo clean. Family editors can press “Tag a face”, click or drag a square around any face, and pick the person from the tree: the photo is then added to their profile automatically, framed on that face. If you don’t know who someone is, you can still leave a name or a clue as a text-only tag. Try it on the “Watsons + Family” photo on Uncle George Watson’s profile, where the faces already identified are tagged. / Otevřete jakoukoli rodinnou fotografii a uvidíte úhledné rámečky kolem pojmenovaných obličejů, pod každým se jménem dané osoby. Kliknutím na jméno přejdete na její profil, nebo pomocí „Skrýt štítky“ zobrazíte fotografii bez označení. Editoři rodiny mohou stisknout „Označit obličej“, kliknout nebo táhnout rámeček kolem libovolného obličeje a vybrat osobu z rodokmenu: fotografie se pak automaticky přidá na její profil se zaměřením na tento obličej. Pokud nevíte, kdo to je, můžete přesto zanechat jméno nebo vodítko jako textový štítek. Vyzkoušejte to na fotografii „Watsons + Family“ na profilu strýce George Watsona, kde jsou už rozpoznané obličeje označené.',
    titleCs: 'Novinka: označujte obličeje na rodinných fotografiích a propojte je s rodokmenem',
    go: { person: 'P124' } },
  { date: '27 Dec 2026', title: 'New: Memories & stories on every profile, translated between English and Czech',
    text: 'Every person’s profile now has a warm “Memories & stories” card, just for signed-in family. Describe what someone was like if you remember them, or share a funny story, a favourite habit or something you heard about them. Write in English or Czech: it is translated automatically, and you can always view the original wording. The first memory is Keith’s childhood memory of Auntie Lily and Uncle Ernie and their cigarette cards. Auntie Lily and Uncle Ernie also have a new portrait from their back garden in Friern Barnet / East Barnet. / Každý profil má nyní milou kartu „Vzpomínky a příběhy“, určenou jen pro přihlášenou rodinu. Popište, jaký člověk byl, pokud si ho pamatujete, nebo se podělte o vtipnou historku, oblíbený zvyk či něco, co jste o něm slyšeli. Pište česky nebo anglicky: text se přeloží automaticky a kdykoli si můžete zobrazit původní znění. První vzpomínkou je Keithova vzpomínka z dětství na tetu Lily a strýce Ernieho a jejich obrázky z cigaretových krabiček. Teta Lily a strýc Ernie mají také nový portrét z jejich zahrádky ve Friern Barnet / East Barnet.',
    titleCs: 'Novinka: Vzpomínky a příběhy na každém profilu, přeložené mezi angličtinou a češtinou',
    go: { person: 'P120' } },
  { date: '27 Dec 2026', title: 'Tentative Fink archive lead: Jaroslav Fink (1875–1938), Újezd pod Kladnem',
    text: 'A tentative earlier Fink generation from the Prague State Regional Archives (SOA Praha) is now drawn above Miroslav Fink in the Fink branch, marked ??? because the link is not yet proven. Jaroslav Fink, a market trader (born 4 April 1875 in Minkovice no. 108, district Slaný; died 20 June 1938), and his wife Marie née Janečková (married 26 October 1898 in Liboc; died 14 June 1943 ???) lived in Újezd pod Kladnem and were the only resident Fink family found in the Kladno registers for 1913–1946. A ??? placeholder marks the unknown connecting generation, because Czech birth records from 1925 onwards are still private. Anna Nedvědová née Finková of Újezd no. 21 and her two infant sons named Jaroslav Fink (1928 and 1929–1930) are shown as a probable daughter and grandsons. Original register scans and archive links are on the profiles. Lenka can confirm, edit or delete this link. / Nad Miroslavem Finkem je ve větvi Finkových nyní zakreslena předběžná starší generace Finků ze Státního oblastního archivu v Praze (SOA Praha), označená ???, protože vazba zatím není prokázána. Jaroslav Fink, trhovec (narozen 4. dubna 1875 v Minkovicích č. 108, okr. Slaný; zemřel 20. června 1938), a jeho manželka Marie roz. Janečková (sňatek 26. října 1898 v Liboci; zemřela 14. června 1943 ???) žili v Újezdě pod Kladnem a byli jedinou usedlou rodinou Finků nalezenou v kladenských matrikách z let 1913–1946. Neznámou spojující generaci označuje zástupná osoba ???, protože české matriky narozených od roku 1925 jsou dosud neveřejné. Anna Nedvědová roz. Finková z Újezda čp. 21 a její dva synové-kojenci jménem Jaroslav Fink (1928 a 1929–1930) jsou uvedeni jako pravděpodobná dcera a vnuci. Na profilech jsou originální snímky matrik a odkazy do archivu. Lenka může tuto vazbu potvrdit, upravit nebo smazat.',
    titleCs: 'Předběžná archivní stopa Finků: Jaroslav Fink (1875–1938), Újezd pod Kladnem',
    go: { person: 'P349' } },
  { date: '27 Dec 2026', title: 'Portraits now appear next to names across the whole site',
    text: 'Where a person has a portrait, it now appears beside their name everywhere: in the profile header and next to parents, partners, brothers, sisters and children, in search results, the “Viewing as” picker, the Surnames lists, the Timeline, the maps and stories. The face framing you choose is used everywhere. The Legend (Key) now has a × close button, and clicking outside it or pressing Escape closes it. / Pokud má osoba portrét, zobrazí se nyní vedle jejího jména všude: v záhlaví profilu a u rodičů, partnerů, sourozenců a dětí, ve výsledcích hledání, ve výběru „Prohlížím jako“, v seznamech příjmení, na časové ose, na mapách a v příbězích. Zvolené zaměření obličeje se použije všude. Legenda má nyní tlačítko × pro zavření a zavře se také kliknutím mimo ni nebo klávesou Escape.',
    titleCs: 'Portréty se nyní zobrazují u jmen v celém webu',
    go: { person: 'P304' } },
  { date: '27 Dec 2026', title: 'Colour-coded branches, 3-click filter, tree portraits & face framing',
    text: 'Every family branch across the top of the tree (Dudman, Baker & Long, Gilbert & Watson, Richter, Fink, Tims, Moriarty & Gladwin) is now subtly colour-coded to match its cards. Click any branch name to cycle visible → faded → hidden (or click ↗ to jump straight to it, and “Show all” to restore everything). People with portrait photos now show a thumbnail on their tree card that smoothly enlarges on hover. Inside each profile, an always-visible drop box lets you drag-and-drop or paste (⌘V) photos straight in, and the new “Frame face” picker lets you click a person’s face and zoom in so group photos focus cleanly on that person on the tree. / Každá rodinná větev v horní liště rodokmenu (Dudmanovi, Bakerovi a Longovi, Gilbertovi a Watsonovi, Richterovi, Finkovi, Timsovi, Moriartyovi a Gladwinovi) je nyní jemně barevně odlišena stejně jako příslušné karty. Kliknutím na název větve přepínáte zobrazení viditelná → zeslabená → skrytá (šipkou ↗ na větev skočíte a tlačítkem „Zobrazit vše“ vše vrátíte). Lidé s portrétem mají nyní na kartě v rodokmenu miniaturu, která se po najetí myší plynule zvětší. V každém profilu je trvale viditelné pole pro přetažení nebo vložení fotky (⌘V) a nový nástroj „Zaměřit obličej“ umožní vybrat obličej a přiblížení i ze skupinové fotografie.',
    titleCs: 'Barevné větve, 3-klikový filtr, portréty v rodokmenu a zaměření obličeje',
    go: { tab: 'tree', top: true } },
  { date: '27 Dec 2026', title: 'Smečno parish records verified: Václav Vlček, Anna Podzimková & Anna Vlčková',
    text: 'Following Lenka Richterová’s research, we verified both original Smečno parish register entries in the Prague State Regional Archives (SOA Praha): the 26 November 1844 marriage of Václav Vlček (from Lužná, age 37) and widow Anna Pospíšilová née Podzimková (from Sobotka, age 38), and the legitimate birth of their daughter Anna Dorota Vlčková on 28 May 1846 at Smečno no. 83. We also corrected the Czech wording in “A first lady from Smečno?” (neprovdanou dceru) and attached copies of both original parish register scans with direct archive links to their profiles. / Na základě výzkumu Lenky Richterové jsme ověřili oba originální matriční zápisy ze Smečna v archivu SOA Praha: svatbu Václava Vlčka (z Lužné, 37 let) s vdovou Annou Pospíšilovou roz. Podzimkovou (ze Sobotky, 38 let) dne 26. listopadu 1844 i manželské narození jejich dcery Anny Doroty Vlčkové 28. května 1846 ve Smečně č. 83. Opravili jsme také český překlad v příběhu „První dáma ze Smečna?“ (neprovdanou dceru) a ke všem třem profilům připojili kopie originálních matričních zápisů s přímými odkazy do archivu.',
    titleCs: 'Ověřené matriky ze Smečna: Václav Vlček, Anna Podzimková a Anna Vlčková',
    go: { person: 'P222' } },
  { date: '26 Dec 2026', title: 'Twins fun fact: Cecil and Cyril Baker, with their portrait',
    text: 'The twins Fun Fact now includes one more pair: Cecil Baker and Cyril Baker, the twin brothers of Alan Dudman’s mother Elizabeth Baker and Alan’s uncles, as Keith’s mum Hilary Tims confirmed. It explains the strong probable FreeBMD match (Axbridge, Somerset, 1921), which is not yet proved by a birth certificate, and shows the vintage portrait of the twins, about 1926–1928. The portrait is also on both brothers’ profiles. / Karta dvojčat v sekci Fun facts nově uvádí další pár: Cecila Bakera a Cyrila Bakera, bratry-dvojčata Elizabeth Bakerové, matky Alana Dudmana, a Alanovy strýce, jak potvrdila Keithova maminka Hilary Tims. Vysvětluje silnou pravděpodobnou shodu ve FreeBMD (Axbridge, Somerset, 1921), která zatím není doložena rodným listem, a ukazuje dobový portrét dvojčat z doby kolem let 1926–1928. Portrét je také na profilech obou bratrů.',
    titleCs: 'Karta dvojčat: Cecil a Cyril Bakerovi a jejich portrét',
    go: { tab: 'facts', anchor: 'twins-fact' } },
  { date: '26 Dec 2026', title: 'See how everyone is related to you, and new view-only accounts',
    text: 'Every profile now shows how that person is related to you, with a link to the connecting path. Use “Viewing as” near the top of the page to see the tree from anyone else’s perspective. Keith can also create view-only accounts for relatives who only want to browse, leave feedback and report problems. / Každý profil nyní ukazuje, jak jste s danou osobou příbuzní, a obsahuje odkaz na cestu mezi vámi. Pomocí volby „Prohlížím jako“ v horní části stránky se můžete na rodokmen podívat očima kohokoli jiného. Keith může také vytvářet účty pouze pro prohlížení pro příbuzné, kteří chtějí jen číst, zanechávat zpětnou vazbu a nahlašovat problémy.',
    titleCs: 'Zjistěte, jak jste s každým příbuzní, a nové účty pouze pro prohlížení',
    go: { viewingAs: true } },
  { date: '26 Dec 2026', title: 'Enjoy, confirm and comment on family stories',
    text: 'Give a thumbs-up to profiles, Fun Facts stories and maps you enjoyed. On every person profile, you can also agree or disagree with the information, or leave a short family note or memory for other relatives. / Označte palcem nahoru profily, příběhy v Zajímavostech a mapy, které se vám líbily. U každého profilu můžete také vyjádřit souhlas či nesouhlas s uvedenými údaji nebo zanechat krátkou rodinnou poznámku či vzpomínku pro ostatní příbuzné.',
    titleCs: 'Hodnoťte rodinné příběhy, potvrzujte údaje a komentujte',
    go: { feedback: 'P146' } },
  { date: '26 Dec 2026', title: 'See where each person’s information came from',
    text: 'Every profile now shows which information came from the family, what was added through research, and any recorded changes or discrepancies. Coloured markers on the tree and in the Legend distinguish these sources. / Každý profil nyní ukazuje, které údaje pocházejí od rodiny, co bylo doplněno z výzkumu a jaké jsou zaznamenané změny či nesrovnalosti. Barevné značky v rodokmenu a v legendě tyto zdroje rozlišují.',
    titleCs: 'Zjistěte, odkud pocházejí údaje o jednotlivých osobách',
    go: { provenance: 'P146' } },
  { date: '26 Dec 2026', title: 'Explore surnames and family branches',
    text: 'The new Surnames tab brings together family branch statistics and every surname, grouping Czech masculine and feminine forms. Search for a surname, see its people and show them on the family tree. / Nová záložka Příjmení nabízí statistiky rodových větví a všechna příjmení, přičemž spojuje české mužské a ženské tvary. Vyhledejte příjmení, zobrazte si jeho nositele a ukažte je v rodokmenu.',
    titleCs: 'Prozkoumejte příjmení a rodové větve',
    go: { tab: 'surnames', top: true } },
  { date: '26 Dec 2026', title: 'Jiří Družecký: the composer from Jemníky',
    text: 'A new bilingual story tells the life of Jiří Družecký (Georg Druschetzky, 1745–1819), born at the mill in Jemníky, with his portrait and a short piece of his music to play. / Nový dvojjazyčný příběh vypráví o životě Jiřího Družeckého (Georga Druschetzkyho, 1745–1819), který se narodil v jemnickém mlýně; najdete v něm jeho portrét a krátkou ukázku jeho hudby.',
    titleCs: 'Jiří Družecký: skladatel z Jemníků',
    go: { story: 'story-jiri-druzecky' } },
  { date: '26 Dec 2026', title: 'Report a problem privately to Keith',
    text: 'Found a mistake or something that does not work? Use “Report a problem” at the top of any page to send Keith a private report. / Našli jste chybu nebo něco nefunguje? Tlačítkem „Nahlásit problém“ v horní části každé stránky můžete Keithovi poslat soukromé hlášení.',
    titleCs: 'Soukromě nahlaste problém Keithovi',
    go: { report: true } },
  { date: '26 Dec 2026', title: 'Branch buttons fixed, every button checked, and Jemníky house no. 101',
    text: 'The Tims family, Moriarty & Gladwin and Richter family buttons above the tree now always jump to that branch, even when Family info or Researched info is switched off (the needed source is turned back on, with a short note). Every button and link on the site was checked; the “Try” example buttons in How are we related? and the “All English / Vše česky” buttons for the Czech fun facts, which gave errors, now work. In Jemníky, the Záhoří photo caption now names only houses no. 39 and 45, and house no. 101 is shown as built in 2000; build years from the address register are labelled as the year the current standing building was completed. / Tlačítka Rodina Timsových, Moriartyovi a Gladwinovi a Rodina Richterových nad rodokmenem nyní vždy přejdou na danou větev, i když jsou Rodinné informace nebo Informace z výzkumu vypnuté (potřebný zdroj se znovu zapne a zobrazí se krátká poznámka). Byla zkontrolována všechna tlačítka a odkazy na webu; ukázková tlačítka „Zkuste“ v sekci Jak jsme příbuzní? a tlačítka „All English / Vše česky“ u českých zajímavostí, která hlásila chyby, nyní fungují. V Jemníkách popisek fotografie Záhoří uvádí jen č. p. 39 a 45 a dům č. p. 101 je uveden jako postavený v roce 2000; roky výstavby z registru adres jsou označeny jako rok dokončení současné stojící budovy.',
    titleCs: 'Opravena tlačítka větví, zkontrolována všechna tlačítka a dům č. p. 101 v Jemníkách',
    go: { tab: 'tree', top: true } },
  { date: '26 Dec 2026', title: 'English / Czech switch for the whole site',
    text: 'A compact EN | CZ switch in the top-right corner of the header now switches the whole site between English and Czech, including the tabs, search, profiles, maps, Fun facts, stories and What’s New. Your choice is remembered in this browser. The EN/CZ buttons on individual stories, village cards, notes and maps still switch just that one item. / Kompaktní přepínač EN | CZ v pravém horním rohu záhlaví nyní přepne celý web mezi angličtinou a češtinou, včetně záložek, vyhledávání, profilů, map, Zajímavostí, příběhů a sekce Co je nového. Vaše volba se v tomto prohlížeči zapamatuje. Tlačítka EN/CZ u jednotlivých příběhů, karet obcí, poznámek a map dál přepínají jen danou položku.',
    titleCs: 'Přepínač angličtiny a češtiny pro celý web',
    go: { tab: 'tree', top: true } },
  { date: '26 Dec 2026', title: 'Village histories, ancestral villages, new stories and clickable What’s New',
    text: 'New in Fun facts: the history of Jemníky from 1228 with 15 old photographs from the village chronicles and almanacs (also on the Jemníky Map), an Ancestral Czech villages showcase of the places where the Czech ancestors lived, with links to the ancestors from each village, the open family mystery “A first lady from Smečno?”, and Frank Dudman’s 1884 Artists at Home photographs. Stories now also appear on the profiles of the people involved. Every highlight in this list can be clicked to jump straight to it. / Nově v sekci Fun facts: historie Jemníků od roku 1228 s 15 starými fotografiemi z obecních kronik a almanachů (také na mapě Jemníků), přehled rodových českých obcí s odkazy na předky z každé obce, otevřená rodinná záhada „První dáma ze Smečna?“ a fotografie Franka Dudmana z knihy Artists at Home (1884). Příběhy se nově zobrazují i na profilech osob, kterých se týkají. Na každou novinku v tomto seznamu lze kliknout a přejít přímo k ní.',
    go: { tab: 'facts', anchor: 'village-stories' } },
  { date: '26 Dec 2026', title: 'Tomáš Richter’s family and Lenka’s twin sister',
    text: 'Tomáš Richter and Lenka Richterová (née Finková) are shown with their approximate marriage date (about 10–15 years ago, ???), and their twin daughters Anna and Emma Richterová now have an approximate birth year (~2012 ???). Lenka’s twin sister Alena Finková is added, linked through their parents, who lived in Kladno and whose names are not yet known (shown as ??? Fink and ??? Finková). The Fun facts twins card mentions both twin pairs. / U Tomáše Richtera a Lenky Richterové (roz. Finkové) je doplněno přibližné datum svatby (asi před 10–15 lety, ???) a u jejich dcer-dvojčat Anny a Emmy Richterových přibližný rok narození (~2012 ???). Přibyla Lenčino dvojče, sestra Alena Finková, propojená přes rodiče, kteří žili v Kladně a jejichž jména zatím nejsou známa (uvedeni jako ??? Fink a ??? Finková). Karta dvojčat v sekci Fun facts zmiňuje oba páry dvojčat.',
    go: { person: 'P086' } },
  { date: '26 Dec 2026', title: 'Landa farm at Jemníky no. 39',
    text: 'The Landa farming family of Jemníky č.p. 39, about 47 m from no. 101, is now in the tree and on the Jemníky Map: Josef "Pepa" Landa, Věroslava Landová, Jiří "Jirka" Landa (born 1973), his wife Monika and their two daughters. The map also shows the 1951 chronicle record of Josef Landa of č. 39 and mentions the old Landa farm and inn "U Landů" at č.p. 18. A possible link to Simona\'s Landa ancestors through Anna Landová\'s brother Josef (b. 1904) is marked ??? until Milan confirms it. / Do rodokmenu a na mapu Jemníků přibyl statek Landových č.p. 39: Josef „Pepa“ Landa, Věroslava Landová, Jiří „Jirka“ Landa (nar. 1973), jeho manželka Monika a jejich dvě dcery. Nejisté údaje jsou označeny ???.',
    go: { tab: 'jemniky', house: 39 } },
  { date: '26 Dec 2026', title: 'English Maps: where the English family came from',
    text: 'The new English Maps / Anglické mapy tab, next to the Jemníky Map, shows a zoomable map of England with the towns, villages and districts where the English ancestors were born, married, lived and died, from the Hampshire villages to Brighton, London, Barnet and Somerset. An era filter (1700s to today) shows how the family moved, and each place lists its ancestors with years and occupations, plus historical pictures such as Southampton docks in 1862, the Brighton Chain Pier and Barnet in 1900. It follows the Family info / Researched info buttons. / Nová záložka English Maps / Anglické mapy vedle Mapy Jemníků zobrazuje přibližovatelnou mapu Anglie s místy, kde se angličtí předkové narodili, ženili, žili a zemřeli. Filtr období ukazuje, jak se rodina stěhovala, a u každého místa jsou předkové s obrázky z té doby.',
    go: { tab: 'england' } },
  { date: '26 Dec 2026', title: 'Clearer Jemníky map, current residents and map overlays',
    text: 'The Jemníky map now opens on a clear aerial view of the whole village, with a larger year slider showing who lived in each house. Houses 45 and 101 include recent and current family residents. Overlay / Compare lets you switch each map on or off and adjust its opacity. / Mapa Jemníků se nyní otevře na přehledném leteckém snímku celé obce a má výraznější časový posuvník. U domů č.p. 45 a 101 jsou doplněni novější a současní obyvatelé. V režimu překrytí lze jednotlivé mapy zapínat, vypínat a měnit jejich krytí.',
    go: { tab: 'jemniky' } },
  { date: '26 Dec 2026', title: 'Switch Family info and Researched info on or off',
    text: 'Two buttons at the top of the site let you show or hide information given by the family and information found through research, independently. Your choice is remembered in this browser. / Dvě tlačítka nahoře umožňují nezávisle zobrazit či skrýt informace od rodiny a informace z výzkumu.',
    go: { tab: 'tree', top: true } },
  { date: '26 Dec 2026', title: 'Jemníky village growth time-lapse',
    text: 'The Jemníky Map / Mapa Jemníků tab now plays the village’s changes from 1770 to today, fading between historical maps and a modern aerial photograph while family houses appear and fade. You can also compare any two eras. / Nově lze přehrát vývoj Jemníků od roku 1770 do současnosti a porovnat libovolná dvě období.',
    go: { tab: 'jemniky' } },
  { date: '26 Dec 2026', title: 'Jemníky historical map, Richter ancestors, occupations and photos',
    text: 'The new Jemníky Map / Mapa Jemníků tab shows historical maps from 1836 to 2010 and the family records for eight houses, in English and Czech. Czech parish registers add the Suntych, Wagenknecht and Turek ancestors, and English profiles now include occupations, life stories and historical images, including HMS Dauntless and a photograph taken by Frank Dudman in 1883. Uncertain details are marked ???.',
    go: { tab: 'jemniky' } },
  { date: '26 Dec 2026', title: 'New research added across the English and Czech family',
    text: 'Added 49 relatives and cited records from five research reports: the Hampshire Dudman, Moody and Kemish lines, the Gilbert, Watson, Barnes and Nash families, the Somerset Baker and Long families, Evelyn Walker, and the early Czech parish registers (with English translations). Probable, candidate and conflicting information is marked ??? and explained in the profiles; original family chart details are preserved.',
    go: { tab: 'records' } },
  { date: '26 Dec 2026', title: 'Bilingual Czech family interesting facts (English & Czech)',
    text: 'Added 8 verified interesting-fact cards for Milan Richter’s Czech side inside the Fun facts tab — covering 320+ years in Jemníky (č.p. 7), Josef Richter’s 1879 Imperial-Royal estate bailiff & Baron Mendel regiment record, the Hřebečsko borderland, Teutsch → Dajč surname evolution, trades, the 1778 Jemníky naming puzzle, and the 1878 Jemníky twins — each toggleable between English and Czech.',
    go: { tab: 'facts', anchor: 'cz-facts-sec' } },
  { date: '26 Dec 2026', title: 'Milan Richter’s 10-generation Czech family branch & click-to-translate',
    text: 'Added 132 relatives and 41 families from Milan Richter’s genealogy research, tracing Simona’s father’s side back 10 generations to Václav Landa and Dorota Kalinová (married 1706 in Vinařice, living at Jemníky 7), along with Czech parish register transcripts and archive links. Wherever Czech notes appear on a profile, click “Show English translation” to toggle between the original Czech and English.',
    go: { person: 'P216' } },
  { date: '17 Dec 2026', title: 'More on Nan’s Baker family in Questions for Alan',
    text: 'The question about Elizabeth Baker’s Somerset family and the twins Cecil and Cyril now sets out what the free records and Dad’s scans confirm, the unconfirmed Axbridge (Baker and Long) lead, and four questions for Alan. No possible relatives have been added to the tree.',
    go: { alanq: true } },
  { date: '12 Dec 2026', title: 'Zoom right into the tree',
    text: 'The tree now zooms much deeper (up to 400%) and glides smoothly: two-finger scroll on a trackpad moves it in every direction, pinch or the + / \u2212 buttons zoom, and a live percentage shows where you are. New Vertical / Horizontal switch above the tree, and a \u201cZoom in here\u201d button on every person (or double-click their card) to dive into their immediate family.',
    go: { tab: 'tree' } },
  { date: '12 Dec 2026', title: 'Add a relative in one tap',
    text: 'Every person\u2019s card now has + Parent, + Spouse, + Sibling and + Child buttons, so anyone signed in can add a mother, father, wife, husband, sister, brother, son or daughter straight into the tree. Each addition is linked automatically, shows up here and in Edit history, and can be undone.',
    go: { tab: 'tree' } },
  { date: '12 Dec 2026', title: 'Family photo uploads',
    text: 'Everyone signed in can now add photos directly to any person\u2019s card, from a phone or a computer. The first two family photos, Alan and Elizabeth\u2019s 1950s camping trip and Cyril and May\u2019s 50th anniversary, are now live on their cards.',
    go: { person: 'P062' } },
  { date: '12 Dec 2026', title: "What's New & Admin invites",
    text: "Added this live What's New tab, plus an Admin tab for Keith to invite family members by name so they can pick their own password on first sign-in.",
    go: { tab: 'whatsnew' } },
  { date: '12 Dec 2026', title: 'Brighton Dudman breakthrough (~1810)',
    text: 'Public records point to Frank Dudman (b. ~1854 Brighton) being the son of Eliza Dudman of Brighton (baptised 1821, daughter of John & Elizabeth Dudman), with David Dudman & Ellen Moody marrying in Southampton in 1861 (pending family review).',
    go: { person: 'P318' } },
  { date: '11 Dec 2026', title: 'Questions for Alan',
    text: 'Added a dedicated "Questions for Alan" tab with 7 questions, answer boxes, and the confirmed 1950s vintage camping photo of Alan and his mum Elizabeth.',
    go: { alanq: true } },
  { date: '11 Dec 2026', title: 'Interactive New Relatives & Suggested Relatives',
    text: 'Rebuilt the "New relatives from public records" tab so anyone in the family can Verify, mark Needs more info, Reject, flag Worth pursuing, or suggest a relative to research.',
    go: { tab: 'records' } },
  { date: '11 Dec 2026', title: 'Extended 5-line public-records search',
    text: 'Found ~50 new citations across the Baker (including twins Cecil & Cyril Baker, 1921), Furr (Hitchin), Watson (back to 1845), Gilbert, and Dudman lines (awaiting family review).',
    go: { tab: 'records' } },
  { date: '9\u201310 Dec 2026', title: 'Family logins & first updates',
    text: "Alan Dudman and Hilary Tims signed in, Alan added 5 relatives on his branch, and Mum's album wedding/family notes were added.",
    go: { tab: 'history' } }
];

const WN = { data: null, prevSeen: null, loaded: false };
const wnKey = () => 'dudman-whatsnew-seen:' + String((typeof EDIT !== 'undefined' && EDIT.me) || '').toLowerCase();
function wnGetSeen() { try { return localStorage.getItem(wnKey()); } catch (_) { return null; } }
function wnSetSeen(ts) { try { if (ts) localStorage.setItem(wnKey(), ts); } catch (_) {} }
const wnTime = iso => { const t = Date.parse(iso); return isNaN(t) ? 0 : t; };
function wnWhen(iso) {
  const d = new Date(iso); if (isNaN(d)) return '';
  return d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
const wnFirst = n => String(n || '').trim().split(/\s+/)[0] || 'Someone';

function wnCheckBadge() {
  if (!(typeof EDIT !== 'undefined' && EDIT.on) || typeof ftRpc !== 'function') return;
  ftRpc('get_whats_new', {}).then(d => {
    WN.data = d;
    const seen = wnGetSeen(), dot = $('#wnbadge');
    if (dot) dot.hidden = !(d.latest_ts && (!seen || wnTime(d.latest_ts) > wnTime(seen)));
  }).catch(() => {});
}

function wnBuildTab() {
  if (!(typeof EDIT !== 'undefined' && EDIT.on)) return;
  const nav = $('#tabs'), main = $('main');
  if (!nav || !main || $('#tab-whatsnew')) return;
  const nb = document.createElement('button');
  nb.dataset.tab = 'whatsnew'; nb.className = 'wn-tab';
  nb.innerHTML = 'What\u2019s New <span class="wndot" id="wnbadge" title="New since your last visit" hidden></span>';
  const tree = nav.querySelector('button[data-tab="tree"]');
  if (tree && tree.nextSibling) nav.insertBefore(nb, tree.nextSibling); else nav.appendChild(nb);
  const sec = document.createElement('section');
  sec.id = 'tab-whatsnew'; sec.className = 'tab';
  sec.innerHTML = '<div class="wrap" id="whatsnew"></div>';
  main.appendChild(sec);
  wnRender(null);
  wnCheckBadge();
}

function wnItems(d) {
  const out = [];
  // edits: merge several field changes to the same person made together
  const groups = [];
  (d.edits || []).forEach(e => {
    const last = groups[groups.length - 1];
    if (last && e.kind === 'field' && last.kind === 'field' && last.person_id === e.person_id && last.username === e.username && wnTime(last.ts) === wnTime(e.ts)) { last.n++; return; }
    groups.push(Object.assign({ n: 1 }, e));
  });
  groups.forEach(e => {
    const who = esc(wnFirst(e.username) === 'Import' ? 'The import' : wnFirst(e.username));
    const name = e.person_id && P.get(e.person_id)
      ? '<button class="plink" data-pid="' + esc(e.person_id) + '">' + esc(e.label || displayName(P.get(e.person_id))) + '</button>'
      : esc(e.label || '');
    let text;
    if (e.kind === 'field') text = who + ' updated the details of ' + name + (e.n > 1 ? ' (' + e.n + ' changes)' : '');
    else if (e.kind === 'delete') text = who + ' removed ' + name + ' from the tree';
    else if (e.person_id && e.summary) text = who + ': ' + (e.label && e.summary.includes(e.label) ? '<span class="utext">' + esc(e.summary).replace(esc(e.label), name) + '</span>' : '<span class="utext">' + esc(e.summary) + '</span> \u2013 ' + name);
    else if (e.person_id) text = who + ' added ' + name + ' to the tree';
    else text = who + ': ' + (e.summary ? '<span class="utext">' + esc(e.summary) + '</span>' : esc(e.label || 'updated the tree'));
    out.push({ ts: e.ts, icon: e.kind === 'delete' ? '\u2716' : e.kind === 'field' ? '\u270e' : '\u2795', text });
  });
  (d.answers || []).forEach(a => {
    const q = (typeof ALAN_Q !== 'undefined') ? ALAN_Q.find(x => x.k === a.k) : null;
    const where = q ? 'Question for Alan: \u201c' + esc(q.t) + '\u201d' : 'an open question';
    const note = String(a.note || '');
    out.push({ ts: a.updated_at, icon: '\ud83d\udcac',
      text: esc(wnFirst(a.updated_by)) + ' answered ' + (q ? '<button class="plink" data-wngo="alanq">' + where + '</button>' : where) +
        ': \u201c<span class="utext">' + esc(note.length > 220 ? note.slice(0, 217) + '\u2026' : note) + '</span>\u201d' });
  });
  (d.leads || []).forEach(l => {
    const title = '<button class="plink" data-wngo="records">' + esc(l.title || 'a public record') + '</button>';
    const parts = [];
    if (l.status === 'approved') parts.push('verified ' + title + ' and put it in the tree');
    else if (l.status === 'rejected') parts.push('rejected ' + title);
    else if (l.status === 'needs_more_info') parts.push('marked ' + title + ' as needing more info');
    if (l.worth_pursuing) parts.push((parts.length ? 'and ' : '') + 'flagged ' + (parts.length ? 'it' : title) + ' as worth pursuing');
    const by = l.decided_by || l.pursued_by;
    const ts = [l.decided_at, l.pursued_at, l.at].filter(Boolean).sort((a, b) => wnTime(b) - wnTime(a))[0];
    out.push({ ts, icon: l.status === 'approved' ? '\u2714' : l.worth_pursuing ? '\u2605' : '\u25cf',
      text: esc(wnFirst(by)) + ' ' + (parts.join(' ') || ('reviewed ' + title)) });
  });
  const phg = [];
  (d.photos || []).forEach(p => {
    const k = p.uploaded_by + '|' + (p.caption || '') + '|' + p.uploaded_at;
    let g = phg.find(x => x.k === k); if (!g) { g = { k, p, ids: [] }; phg.push(g); } g.ids.push(p.person_id);
  });
  phg.forEach(g => {
    const who = g.ids.map(id => P.get(id) ? '<button class="plink" data-pid="' + esc(id) + '">' + esc(displayName(P.get(id))) + '</button>' : '').filter(Boolean).join(' and ');
    out.push({ ts: g.p.uploaded_at, icon: '\ud83d\udcf7',
      text: esc(wnFirst(g.p.uploaded_by)) + ' added a photo' + (who ? ' to ' + who : '') + (g.p.caption ? ': \u201c' + esc(g.p.caption) + '\u201d' : '') });
  });
  (d.suggestions || []).forEach(s => {
    const st = { being_researched: ' (being researched)', found: ' (found)', not_found: ' (not found)' }[s.status] || '';
    out.push({ ts: s.at || s.suggested_at, icon: '\u2728',
      text: esc(wnFirst(s.suggested_by)) + ' suggested a relative to research: <button class="plink" data-wngo="sugg">' + esc(s.name) + '</button>' + st });
  });
  return out.filter(x => x.ts).sort((a, b) => wnTime(b.ts) - wnTime(a.ts));
}

function wnRender(d, err) {
  const host = $('#whatsnew'); if (!host) return;
  const prev = WN.prevSeen;
  let act;
  if (err) act = '<div class="note">Could not load recent activity: ' + esc(err) + '</div>';
  else if (!d) act = '<p class="lede">Loading\u2026</p>';
  else {
    const items = wnItems(d);
    act = items.length ? '<ol class="wntl">' + items.map(it => {
      const isNew = prev && wnTime(it.ts) > wnTime(prev);
      return '<li class="wnitem' + (isNew ? ' isnew' : '') + '"><span class="wnicon" aria-hidden="true">' + it.icon + '</span>' +
        '<div class="wnbody"><div class="wntext">' + it.text + (isNew ? ' <span class="wnnew">New</span>' : '') + '</div>' +
        '<div class="wnwhen">' + esc(wnWhen(it.ts)) + '</div></div></li>';
    }).join('') + '</ol>' : '<p class="lede">No family activity yet.</p>';
  }
  host.innerHTML = '<h2>What\u2019s New</h2>' +
    '<p class="lede">The latest changes, answers and reviews from the family, updated every time you open this tab, followed by the site updates and research highlights.</p>' +
    '<section class="wncard"><h3>Recent family activity</h3>' + act + '</section>' +
    '<section class="wncard"><h3>Site updates &amp; research highlights</h3><ol class="wntl">' +
    WHATS_NEW_HIGHLIGHTS.map((h, i) => h.go
      ? '<li class="wnitem wnclick"><span class="wnicon" aria-hidden="true">\u2726</span><button type="button" class="wnbody wnopen" data-wnhl="' + i + '" title="Open this update / Otevřít tuto novinku">' +
        '<span class="wntext"><b' + (h.titleCs ? ' data-en="' + esc(h.title) + '" data-cs="' + esc(h.titleCs) + '"' : '') + '>' + esc(h.title) + '</b></span><span class="wndesc">' + esc(h.text) + '</span><span class="wnfoot"><span class="wnwhen">' + esc(h.date) + '</span><span class="wngo">Open → / Otevřít →</span></span></button></li>'
      : '<li class="wnitem"><span class="wnicon" aria-hidden="true">\u2726</span><div class="wnbody">' +
        '<div class="wntext"><b>' + esc(h.title) + '</b></div><div class="wndesc">' + esc(h.text) + '</div><div class="wnwhen">' + esc(h.date) + '</div></div></li>').join('') +
    '</ol></section>';
}

async function wnOpen() {
  if (!(typeof EDIT !== 'undefined' && EDIT.on)) return;
  if (WN.prevSeen === null || !$('#tab-whatsnew').dataset.visited) WN.prevSeen = wnGetSeen() || '';
  $('#tab-whatsnew').dataset.visited = '1';
  if (!WN.loaded) wnRender(WN.data);
  try {
    const d = await ftRpc('get_whats_new', {});
    WN.data = d; WN.loaded = true;
    wnRender(d);
    if (d.latest_ts) wnSetSeen(d.latest_ts); else wnSetSeen(new Date().toISOString());
    const dot = $('#wnbadge'); if (dot) dot.hidden = true;
  } catch (e) { wnRender(WN.data, e.message); }
}

document.addEventListener('click', e => {
  const g = e.target.closest('[data-wngo]'); if (!g) return;
  const to = g.dataset.wngo;
  if (to === 'alanq' && typeof goAlanQuestions === 'function') { goAlanQuestions(); return; }
  switchTab('records');
  if (to === 'sugg') { const b = document.querySelector('.rv-lane[data-lane="sugg"]'); if (b) b.click(); }
});

(function wnHook() {
  wnBuildTab();
  const orig = switchTab;
  switchTab = function (name, keepProfile) {
    orig(name, keepProfile);
    if (name === 'whatsnew') wnOpen();
  };
})();

/* Every site-update highlight jumps to the tab, story or person it describes. */
function wnGoHighlight(go) {
  if (!go) return;
  if (go.familyStory && typeof openFamilyStory === 'function') { openFamilyStory(go.familyStory); return; }
  if (go.viewingAs) { window.vaOpenExample(); return; }
  if (go.feedback) { fbOpenItem('profile', go.feedback); return; }
  if (go.provenance) {
    const pid = go.provenance;
    closeProfile();
    switchTab('tree', true);
    if (SF_P.has(pid)) {
      if (!sfAll()) sfSet(true, true, { pid: pid });
      goPerson(pid);
      setTimeout(() => { const el = document.getElementById('pv-panel'); if (el && el.dataset.pvPerson === pid) { el.open = true; el.scrollIntoView({ block: 'nearest' }); } }, 120);
    } else {
      $('#legend').classList.add('show');
      $$('#jump .chip.tog').filter(b => /^(Legend|Legenda)$/.test(b.textContent.trim())).forEach(b => b.classList.add('on'));
    }
    return;
  }
  if (go.story) { stGoStory(go.story); return; }
  if (go.familyShared) { openFamilyShared(go.familyShared); return; }
  if (go.report) { openProblemReport(); return; }
  if (go.alanq && typeof goAlanQuestions === 'function') { goAlanQuestions(); return; }
  if (go.person && P.has(go.person)) { goPerson(go.person); return; }
  if (go.branch && typeof BRANCH_JUMPS !== 'undefined' && BRANCH_JUMPS[go.branch]) {
    closeProfile();
    switchTab('tree', true);
    setTimeout(() => BRANCH_JUMPS[go.branch](), 80);
    return;
  }
  if (go.house && typeof jemSelect === 'function') { switchTab('jemniky'); setTimeout(() => jemSelect(go.house, true), 60); return; }
  if (go.tab) {
    switchTab(go.tab);
    if (go.relatePair && typeof window.setRelatePair === 'function') setTimeout(() => {
      try { if (!document.getElementById('relA')) buildRelate(); window.setRelatePair(go.relatePair[0], go.relatePair[1]);
        const pnl = document.querySelector('#relOut .mt-panel') || document.getElementById('relOut'); if (pnl) pnl.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { console.warn('relate highlight', e); }
    }, 80);
    if (go.anchor) setTimeout(() => {
      const el = document.getElementById(go.anchor);
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.classList.add('st-flash'); setTimeout(() => el.classList.remove('st-flash'), 2200);
    }, 120);
    else if (go.top) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-wnhl]'); if (!b) return;
  const h = WHATS_NEW_HIGHLIGHTS[+b.dataset.wnhl];
  if (h && h.go) wnGoHighlight(h.go);
});
