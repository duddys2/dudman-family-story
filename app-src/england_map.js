/* ================= English Maps / Anglické mapy =================
   A separate tab from the Jemníky Map. Places and people are taken from the family tree data and the
   26 Dec 2026 research notes; uncertain links keep the tree's ??? marker. */
const ENGLAND_DATA = {"places":[{"id":"michelmersh","name":{"en":"Michelmersh","cs":"Michelmersh"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":51.0322,"lon":-1.5048,"events":[{"pid":"P271","y":1798,"src":"research","role":{"en":"baptised here","cs":"pokřtěn(a) zde"}},{"pid":"P268","y":1826,"src":"research","role":{"en":"buried here","cs":"pohřben(a) zde"},"q":true},{"pid":"P269","y":1835,"src":"research","role":{"en":"buried here","cs":"pohřben(a) zde"},"q":true},{"pid":"P268","y":1779,"src":"research","role":{"en":"of Michelmersh at his marriage ???","cs":"z Michelmershe při svém sňatku ???"},"y2":1826,"q":true}],"photos":["michelmersh"],"blurb":{"en":"A village on the River Test. Charlotte Kemish, David Dudman’s probable mother ???, was baptised at St Mary’s in 1798. James and Christian Kemish, a possible earlier generation ???, were buried here.","cs":"Vesnice na řece Test. Charlotte Kemish, pravděpodobná matka Davida Dudmana ???, byla v roce 1798 pokřtěna v kostele sv. Marie. James a Christian Kemishovi, možná starší generace ???, zde byli pohřbeni."},"approx":false},{"id":"wellow","name":{"en":"Wellow","cs":"Wellow"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":50.9722,"lon":-1.5893,"events":[{"pid":"P268","y":1779,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true},{"pid":"P269","y":1779,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true}],"photos":[],"blurb":{"en":"James Kemish and Christian Pearce are said to have married at Wellow in 1779 ???. Their link to Charlotte Kemish is only a possible lead.","cs":"James Kemish a Christian Pearce se podle záznamů vzali ve Wellow v roce 1779 ???. Jejich vztah k Charlotte Kemish je pouze možná stopa."},"approx":false},{"id":"sherfield","name":{"en":"Sherfield English","cs":"Sherfield English"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":50.999,"lon":-1.5861,"events":[{"pid":"P271","y":1821,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true},{"pid":"P272","y":1821,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true}],"photos":[],"blurb":{"en":"Charlotte Kemish married her first husband, George Moody, at Sherfield English in 1821 ???.","cs":"Charlotte Kemish se v roce 1821 provdala za svého prvního manžela George Moodyho v Sherfield English ???."},"approx":false},{"id":"lockerley","name":{"en":"Lockerley","cs":"Lockerley"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":51.0397,"lon":-1.5856,"events":[{"pid":"P002","y":1839,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"}},{"pid":"P270","y":1792,"src":"research","role":{"en":"baptised here","cs":"pokřtěn(a) zde"},"q":true},{"pid":"P264","y":1792,"src":"research","role":{"en":"named as parents at a baptism here ???","cs":"uvedeni jako rodiče při zdejším křtu ???"},"q":true},{"pid":"P265","y":1792,"src":"research","role":{"en":"named as parents at a baptism here ???","cs":"uvedeni jako rodiče při zdejším křtu ???"},"q":true},{"pid":"P266","y":1791,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"},"q":true},{"pid":"P278","y":1809,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"},"y2":1861},{"pid":"P285","y":1846,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"},"q":true},{"pid":"P286","y":1851,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"},"q":true},{"pid":"P278","y":1851,"src":"research","role":{"en":"at Lockerley Green, 1851 ???","cs":"v Lockerley Green, 1851 ???"},"q":true},{"pid":"P279","y":1851,"src":"research","role":{"en":"at Lockerley Green, 1851 ???","cs":"v Lockerley Green, 1851 ???"},"q":true}],"photos":["lockerley"],"blurb":{"en":"A small farming village west of Romsey. Ellen Moody, who married David Dudman in 1861, was born here in 1839, and her father Charles Moody was born here about 1809.","cs":"Malá zemědělská vesnice západně od Romsey. Ellen Moody, která se v roce 1861 provdala za Davida Dudmana, se zde narodila v roce 1839 a její otec Charles Moody zde přišel na svět kolem roku 1809."},"approx":false},{"id":"houghton","name":{"en":"Houghton","cs":"Houghton"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":51.0986,"lon":-1.5216,"events":[{"pid":"P267","y":1798,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"},"q":true},{"pid":"P266","y":1861,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true,"occ":{"en":"agricultural labourer","cs":"zemědělský dělník"}},{"pid":"P267","y":1861,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true}],"photos":[],"blurb":{"en":"A village by the River Test near Stockbridge. William Dudman, a possible brother of Thomas ???, lived here in 1861 with his wife Mary, who was born at Houghton.","cs":"Vesnice u řeky Test nedaleko Stockbridge. William Dudman, možný bratr Thomase ???, zde v roce 1861 žil se svou ženou Mary, která se narodila v Houghton."},"approx":false},{"id":"broughton","name":{"en":"Broughton","cs":"Broughton"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":51.1003,"lon":-1.5701,"events":[{"pid":"P270","y":1830,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true},{"pid":"P271","y":1830,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true}],"photos":[],"blurb":{"en":"Charlotte Moody, widow, married Thomas Deadman (Dudman) at Broughton in 1830 ???.","cs":"Vdova Charlotte Moody se v roce 1830 provdala v Broughtonu za Thomase Deadmana (Dudmana) ???."},"approx":false},{"id":"frenchmoor","name":{"en":"Frenchmoor","cs":"Frenchmoor"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":51.0555,"lon":-1.6161,"events":[{"pid":"P274","y":1830,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"},"q":true},{"pid":"P270","y":1841,"src":"research","role":{"en":"recorded here in 1841 ???","cs":"zaznamenán zde v roce 1841 ???"},"q":true,"occ":{"en":"carpenter","cs":"tesař"}},{"pid":"P271","y":1841,"src":"research","role":{"en":"recorded here in 1841 ???","cs":"zaznamenána zde v roce 1841 ???"},"q":true},{"pid":"P275","y":1841,"src":"research","role":{"en":"recorded here in 1841 ???","cs":"zaznamenán zde v roce 1841 ???"},"q":true},{"pid":"P001","y":1841,"src":"research","role":{"en":"in his father’s household, 1841 ???","cs":"v domácnosti svého otce, 1841 ???"},"q":true}],"photos":[],"blurb":{"en":"A hamlet near West Tytherley. The 1841 census, as cited by a compiled tree, places Thomas Dudman’s family at “Finchmoor” (Frenchmoor) ???.","cs":"Osada u West Tytherley. Sčítání lidu z roku 1841, jak je cituje sestavený rodokmen, umisťuje rodinu Thomase Dudmana do „Finchmoor“ (Frenchmoor) ???."},"approx":false},{"id":"tytherley","name":{"en":"West Tytherley","cs":"West Tytherley"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":51.0674,"lon":-1.6105,"events":[{"pid":"P001","y":1842,"src":"research","role":{"en":"christened here ???","cs":"pokřtěn zde ???"},"q":true},{"pid":"P276","y":1834,"src":"research","role":{"en":"baptised here","cs":"pokřtěn(a) zde"},"q":true}],"photos":[],"blurb":{"en":"David Dudman was christened at West Tytherley in 1842, and his sister Jane baptised there in 1834, according to a compiled tree ???.","cs":"David Dudman byl podle sestaveného rodokmenu pokřtěn ve West Tytherley v roce 1842 a jeho sestra Jane tam byla pokřtěna v roce 1834 ???."},"approx":false},{"id":"dean","name":{"en":"Dean (East & West Dean)","cs":"Dean (East a West Dean)"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":51.0363,"lon":-1.6092,"events":[{"pid":"P001","y":1837,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"},"q":true},{"pid":"P002","y":1861,"src":"research","role":{"en":"at Dean Gate, East Dean, 1861","cs":"v Dean Gate, East Dean, 1861"}},{"pid":"P278","y":1841,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1861,"occ":{"en":"dealer","cs":"obchodník"}},{"pid":"P279","y":1841,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1861},{"pid":"P271","y":1851,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1861},{"pid":"P273","y":1851,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1861,"occ":{"en":"agricultural labourer","cs":"zemědělský dělník"}},{"pid":"P280","y":1841,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true},{"pid":"P281","y":1841,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true},{"pid":"P282","y":1841,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true}],"photos":["lockerley"],"blurb":{"en":"East and West Dean are neighbouring parishes near Lockerley. The 1861 sailor David Dudman was born at “Deane (or Dean)”, and newly married Ellen was at Dean Gate, East Dean, with her parents in 1861.","cs":"East Dean a West Dean jsou sousední farnosti nedaleko Lockerley. Námořník David Dudman ze sčítání 1861 se narodil v „Deane (or Dean)“ a čerstvě vdaná Ellen byla v roce 1861 s rodiči v Dean Gate, East Dean."},"approx":false},{"id":"awbridge","name":{"en":"Awbridge","cs":"Awbridge"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":51.0095,"lon":-1.5265,"events":[{"pid":"P271","y":1798,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"}}],"photos":[],"blurb":{"en":"Charlotte, later England, was born at Awbridge, according to the 1861 census.","cs":"Charlotte, později Englandová, se podle sčítání z roku 1861 narodila v Awbridge."},"approx":false},{"id":"pitton","name":{"en":"Pitton","cs":"Pitton"},"county":{"en":"Wiltshire","cs":"Wiltshire"},"region":"hampshire","lat":51.081,"lon":-1.6998,"events":[{"pid":"P273","y":1792,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"},"q":true}],"photos":[],"blurb":{"en":"Henry England, Charlotte’s third husband, was born at Pitton in Wiltshire.","cs":"Henry England, třetí manžel Charlotte, se narodil v Pittonu ve Wiltshire."},"approx":false},{"id":"stockbridge","name":{"en":"Stockbridge district","cs":"Obvod Stockbridge"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":51.1141,"lon":-1.493,"events":[{"pid":"P270","y":1843,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true},{"pid":"P271","y":1846,"src":"research","role":{"en":"marriage registered here ???","cs":"sňatek zapsán zde ???"},"q":true},{"pid":"P273","y":1846,"src":"research","role":{"en":"marriage registered here ???","cs":"sňatek zapsán zde ???"},"q":true},{"pid":"P266","y":1878,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true},{"pid":"P287","y":1862,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true}],"photos":[],"blurb":{"en":"Stockbridge registration district covered the Dean and Tytherley villages. Several Dudman births, marriages and deaths were registered here.","cs":"Registrační obvod Stockbridge zahrnoval vesnice Dean a Tytherley. Bylo zde zapsáno několik narození, sňatků a úmrtí Dudmanových."},"approx":true},{"id":"romsey","name":{"en":"Romsey district","cs":"Obvod Romsey"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":50.9891,"lon":-1.4999,"events":[{"pid":"P002","y":1839,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}},{"pid":"P283","y":1841,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true},{"pid":"P284","y":1844,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true},{"pid":"P278","y":1875,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true},{"pid":"P279","y":1874,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true}],"photos":[],"blurb":{"en":"Romsey registration district, which included Lockerley. Ellen Moody’s birth was registered here in 1839.","cs":"Registrační obvod Romsey, kam patřilo i Lockerley. Narození Ellen Moody zde bylo zapsáno v roce 1839."},"approx":true},{"id":"southampton","name":{"en":"Southampton","cs":"Southampton"},"county":{"en":"Hampshire","cs":"Hampshire"},"region":"hampshire","lat":50.9025,"lon":-1.4042,"events":[{"pid":"P001","y":1861,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P002","y":1861,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P001","y":1861,"src":"research","role":{"en":"aboard HMS Dauntless, Port of Southampton","cs":"na palubě HMS Dauntless, přístav Southampton"},"occ":{"en":"able seaman","cs":"námořník (able seaman)"}}],"photos":["dauntless","southdock"],"blurb":{"en":"The great port on Southampton Water. David Dudman and Ellen Moody’s marriage was registered in Southampton in the March quarter of 1861, and that same year David was enumerated aboard HMS Dauntless, a Coast Guard ship in Southampton Water.","cs":"Velký přístav v Southampton Water. Sňatek Davida Dudmana a Ellen Moody byl v Southamptonu zapsán v prvním čtvrtletí roku 1861 a téhož roku byl David zapsán na palubě HMS Dauntless, lodi pobřežní stráže v Southampton Water."},"approx":false},{"id":"brighton","name":{"en":"Brighton","cs":"Brighton"},"county":{"en":"Sussex","cs":"Sussex"},"region":"sussex","lat":50.8215,"lon":-0.1401,"events":[{"pid":"P003","y":1854,"src":"family","role":{"en":"born here","cs":"narozen(a) zde"}},{"pid":"P003","y":1861,"src":"research","role":{"en":"at Surrey Street, 1861","cs":"v Surrey Street, 1861"},"y2":1871,"occ":{"en":"scholar, later artist and photographer","cs":"žák, později umělec a fotograf"}},{"pid":"P318","y":1861,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1871,"q":true,"occ":{"en":"professional rubber / medical rubber","cs":"masérka (professional / medical rubber)"}},{"pid":"P319","y":1846,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"},"q":true,"occ":{"en":"medical rubber","cs":"masér (medical rubber)"}},{"pid":"P320","y":1871,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true},{"pid":"P321","y":1861,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true},{"pid":"P322","y":1861,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true},{"pid":"P008","y":1879,"src":"research","role":{"en":"baptised here","cs":"pokřtěn(a) zde"}},{"pid":"P004","y":1879,"src":"research","role":{"en":"named as mother at a baptism here","cs":"uvedena jako matka při zdejším křtu"}}],"photos":["brightonpier","brightonstn","woolner"],"blurb":{"en":"The seaside town of Brighton. The family chart gives Frank Leslie Dudman’s birth as “1854 ? Brighton”. In 1861 and 1871 he lived there with his mother Eliza, and his son Frank Harold was baptised at St Nicholas in 1879.","cs":"Přímořské město Brighton. Rodinný diagram uvádí narození Franka Leslieho Dudmana jako „1854 ? Brighton“. V letech 1861 a 1871 tam žil se svou matkou Elizou a jeho syn Frank Harold byl v roce 1879 pokřtěn v kostele sv. Mikuláše."},"approx":false},{"id":"eastbourne","name":{"en":"Eastbourne","cs":"Eastbourne"},"county":{"en":"East Sussex","cs":"Východní Sussex"},"region":"sussex","lat":50.7664,"lon":0.2782,"events":[{"pid":"P012","y":1879,"src":"family","role":{"en":"born here","cs":"narozen(a) zde"},"q":true},{"pid":"P003","y":1918,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true}],"photos":[],"blurb":{"en":"Norman Dudman’s birth is written on the family chart as “b 1886 ? Eastbourne”; the birth index gives December quarter 1879, Eastbourne ???. Frank Dudman’s probable death was registered in Eastbourne in 1918 ???.","cs":"Narození Normana Dudmana je na rodinném diagramu zapsáno jako „b 1886 ? Eastbourne“; rejstřík uvádí čtvrté čtvrtletí 1879, Eastbourne ???. Pravděpodobné úmrtí Franka Dudmana bylo v Eastbourne zapsáno v roce 1918 ???."},"approx":false},{"id":"cuckfield","name":{"en":"Cuckfield district","cs":"Obvod Cuckfield"},"county":{"en":"Sussex","cs":"Sussex"},"region":"sussex","lat":51.0055,"lon":-0.1393,"events":[{"pid":"P014","y":1887,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true}],"photos":[],"blurb":{"en":"Violet Emily Dudman’s probable birth was registered in Cuckfield district in 1887 ???. The district includes Hassocks, which appears in a boxed address list on the family chart.","cs":"Pravděpodobné narození Violet Emily Dudman bylo v roce 1887 zapsáno v obvodu Cuckfield ???. Do obvodu patří Hassocks, které se objevuje v orámovaném seznamu adres na rodinném diagramu."},"approx":true},{"id":"islington","name":{"en":"Islington","cs":"Islington"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.5384,"lon":-0.0999,"events":[{"pid":"P001","y":1891,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1901,"q":true,"occ":{"en":"general labourer","cs":"nádeník"}},{"pid":"P001","y":1901,"src":"family","role":{"en":"family chart: Rhodes Street, Islington","cs":"rodinný diagram: Rhodes Street, Islington"},"y2":1910,"occ":{"en":"stonemason","cs":"kameník"}},{"pid":"P001","y":1910,"src":"research","role":{"en":"died here","cs":"zemřel(a) zde"}},{"pid":"P002","y":1891,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1901,"q":true,"occ":{"en":"mantle maker","cs":"švadlena plášťů"}},{"pid":"P004","y":1910,"src":"family","role":{"en":"family chart: Rhodes Street, 1910","cs":"rodinný diagram: Rhodes Street, 1910"}},{"pid":"P005","y":1867,"src":"family","role":{"en":"family chart: born, Mitford Road West","cs":"rodinný diagram: narozen, Mitford Road West"}},{"pid":"P005","y":1867,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}},{"pid":"P006","y":1872,"src":"family","role":{"en":"family chart: Putney Street, Islington","cs":"rodinný diagram: Putney Street, Islington"}},{"pid":"P006","y":1872,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}},{"pid":"P007","y":1878,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}},{"pid":"P007","y":1901,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true,"occ":{"en":"charwoman","cs":"uklízečka"}},{"pid":"P287","y":1913,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true}],"photos":["islington1866","canonbury"],"blurb":{"en":"North London. The family chart places David Dudman at Rhodes Street, Islington, and his children John and David at Mitford Road and Putney Street. David died in 1910, registered in Islington.","cs":"Severní Londýn. Rodinný diagram umisťuje Davida Dudmana do Rhodes Street v Islingtonu a jeho děti Johna a Davida do Mitford Road a Putney Street. David zemřel v roce 1910, úmrtí bylo zapsáno v Islingtonu."},"approx":false},{"id":"stokenewington","name":{"en":"Stoke Newington","cs":"Stoke Newington"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.5579,"lon":-0.0822,"events":[{"pid":"P001","y":1871,"src":"research","role":{"en":"Green Lanes, 1871 ???","cs":"Green Lanes, 1871 ???"},"q":true},{"pid":"P002","y":1871,"src":"research","role":{"en":"Green Lanes, 1871 ???","cs":"Green Lanes, 1871 ???"},"q":true},{"pid":"P288","y":1871,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true},{"pid":"P289","y":1871,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true}],"photos":[],"blurb":{"en":"In 1871 David and Ellen’s family was at Millfield Place, Green Lanes, Stoke Newington, according to a compiled tree’s census transcription ???.","cs":"V roce 1871 byla rodina Davida a Ellen v Millfield Place, Green Lanes, Stoke Newington, podle přepisu sčítání v sestaveném rodokmenu ???."},"approx":false},{"id":"hornsey","name":{"en":"Hornsey","cs":"Hornsey"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.5874,"lon":-0.121,"events":[{"pid":"P001","y":1881,"src":"research","role":{"en":"Myddleton Road, 1881 ???","cs":"Myddleton Road, 1881 ???"},"q":true},{"pid":"P002","y":1881,"src":"research","role":{"en":"Myddleton Road, 1881 ???","cs":"Myddleton Road, 1881 ???"},"q":true}],"photos":[],"blurb":{"en":"In 1881 David and Ellen were at Myddleton Road, Hornsey, according to a compiled tree’s census transcription ???.","cs":"V roce 1881 byli David a Ellen v Myddleton Road, Hornsey, podle přepisu sčítání v sestaveném rodokmenu ???."},"approx":false},{"id":"hackney","name":{"en":"Hackney","cs":"Hackney"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.5432,"lon":-0.0494,"events":[{"pid":"P289","y":1869,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true},{"pid":"P289","y":1871,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true},{"pid":"P118","y":1877,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P119","y":1877,"src":"research","role":{"en":"married here","cs":"sňatek zde"}}],"photos":[],"blurb":{"en":"George Jesse Dudman, a son of David and Ellen, was born in 1869 and died in 1871, both registered in Hackney ???. Samuel Barnes and Hannah Maria Slater married in Hackney in 1877.","cs":"George Jesse Dudman, syn Davida a Ellen, se narodil v roce 1869 a zemřel v roce 1871, obojí zapsáno v Hackney ???. Samuel Barnes a Hannah Maria Slater se v Hackney vzali v roce 1877."},"approx":false},{"id":"edmonton","name":{"en":"Edmonton district","cs":"Obvod Edmonton"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.6268,"lon":-0.0773,"events":[{"pid":"P002","y":1901,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true}],"photos":[],"blurb":{"en":"Ellen Dudman’s probable death was registered in Edmonton district in 1901 ???.","cs":"Pravděpodobné úmrtí Ellen Dudman bylo v roce 1901 zapsáno v obvodu Edmonton ???."},"approx":true},{"id":"shoreditch","name":{"en":"Shoreditch","cs":"Shoreditch"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.5267,"lon":-0.0799,"events":[{"pid":"P009","y":1876,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true},{"pid":"P116","y":1902,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P117","y":1902,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P117","y":1923,"src":"research","role":{"en":"death registered here","cs":"úmrtí zapsáno zde"}},{"pid":"P290","y":1921,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true}],"photos":[],"blurb":{"en":"Emily Grace Fraser’s birth was registered in Shoreditch in 1876 ???. George Watson and Lilian Constance Barnes married there in 1902.","cs":"Narození Emily Grace Fraser bylo v roce 1876 zapsáno v Shoreditch ???. George Watson a Lilian Constance Barnes se tam vzali v roce 1902."},"approx":false},{"id":"southwark","name":{"en":"Southwark","cs":"Southwark"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.5057,"lon":-0.0996,"events":[{"pid":"P117","y":1881,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}}],"photos":[],"blurb":{"en":"Lilian Constance Barnes’s birth was registered in St Saviour, Southwark, in 1881.","cs":"Narození Lilian Constance Barnes bylo v roce 1881 zapsáno ve farnosti St Saviour, Southwark."},"approx":false},{"id":"kensington","name":{"en":"Kensington & Ladbroke Crescent","cs":"Kensington a Ladbroke Crescent"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.499,"lon":-0.1991,"events":[{"pid":"P003","y":1877,"src":"family","role":{"en":"family chart: “Jan 1877 Artist 12 Ladbroke Crescent”","cs":"rodinný diagram: „Jan 1877 Artist 12 Ladbroke Crescent“"},"occ":{"en":"artist","cs":"umělec"}},{"pid":"P003","y":1877,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P004","y":1877,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P003","y":1887,"src":"family","role":{"en":"family chart: “1887 Photographer … Kensington”","cs":"rodinný diagram: „1887 Photographer … Kensington“"},"occ":{"en":"photographer","cs":"fotograf"}},{"pid":"P008","y":1877,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}},{"pid":"P107","y":1878,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P108","y":1878,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P276","y":1891,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true},{"pid":"P307","y":1900,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true},{"pid":"P308","y":1900,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true},{"pid":"P309","y":1914,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true},{"pid":"P310","y":1917,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true}],"photos":[],"blurb":{"en":"West London. Frank Dudman married Emily Spencer in 1877; the family chart notes “Jan 1877 Artist 12 Ladbroke Crescent”. Henry Gilbert and Fanny Ryder married in Kensington in 1878.","cs":"Západní Londýn. Frank Dudman se v roce 1877 oženil s Emily Spencer; rodinný diagram uvádí „Jan 1877 Artist 12 Ladbroke Crescent“. Henry Gilbert a Fanny Ryder se v Kensingtonu vzali v roce 1878."},"approx":false},{"id":"chelsea","name":{"en":"Chelsea","cs":"Chelsea"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.4889,"lon":-0.1654,"events":[{"pid":"P276","y":1863,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true},{"pid":"P277","y":1863,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true},{"pid":"P108","y":1853,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true}],"photos":[],"blurb":{"en":"Jane Dudman and John Henry Upson’s marriage was registered in Chelsea in 1863 ???. Fanny Ryder’s birth was registered in Chelsea in 1853 ???.","cs":"Sňatek Jane Dudman a Johna Henryho Upsona byl v roce 1863 zapsán v Chelsea ???. Narození Fanny Ryder bylo v Chelsea zapsáno v roce 1853 ???."},"approx":false},{"id":"hammersmith","name":{"en":"Hammersmith","cs":"Hammersmith"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.492,"lon":-0.2236,"events":[{"pid":"P003","y":1881,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"occ":{"en":"photographer","cs":"fotograf"}},{"pid":"P307","y":1936,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true}],"photos":["woolner"],"blurb":{"en":"In 1881 Frank Dudman, photographer, lived at William Terrace, Hammersmith. In 1883 he photographed artists in their studios for Artists at Home.","cs":"V roce 1881 žil fotograf Frank Dudman ve William Terrace v Hammersmith. V roce 1883 fotografoval umělce v jejich ateliérech pro knihu Artists at Home."},"approx":false},{"id":"fulham","name":{"en":"Fulham","cs":"Fulham"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.4744,"lon":-0.2068,"events":[{"pid":"P109","y":1881,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}},{"pid":"P109","y":1908,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P110","y":1908,"src":"research","role":{"en":"married here","cs":"sňatek zde"}}],"photos":[],"blurb":{"en":"Henry James Gilbert’s birth was registered in Fulham in 1881, and he married Ethel Furr there in 1908.","cs":"Narození Henryho Jamese Gilberta bylo v roce 1881 zapsáno ve Fulhamu a v roce 1908 se tam oženil s Ethel Furr."},"approx":false},{"id":"camden","name":{"en":"Camden Town","cs":"Camden Town"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.5393,"lon":-0.1428,"events":[{"pid":"P003","y":1892,"src":"research","role":{"en":"branch manager, Hellis and Sons studio, High Street","cs":"vedoucí pobočky ateliéru Hellis and Sons, High Street"},"occ":{"en":"photographer, branch manager","cs":"fotograf, vedoucí pobočky"}}],"photos":[],"blurb":{"en":"Before 1892 Frank Dudman became branch manager of the Hellis and Sons photography studio at 160 High Street, Camden Town.","cs":"Před rokem 1892 se Frank Dudman stal vedoucím pobočky fotografického ateliéru Hellis and Sons na adrese 160 High Street, Camden Town."},"approx":false},{"id":"pancras","name":{"en":"St Pancras district","cs":"Obvod St Pancras"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.5259,"lon":-0.1291,"events":[{"pid":"P004","y":1914,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true}],"photos":[],"blurb":{"en":"A possible death of Emily Dudman née Spencer was registered in Pancras district in 1914 ???.","cs":"Možné úmrtí Emily Dudman, rozené Spencer, bylo v roce 1914 zapsáno v obvodu Pancras ???."},"approx":true},{"id":"pimlico","name":{"en":"Pimlico & Westminster","cs":"Pimlico a Westminster"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.489,"lon":-0.1399,"events":[{"pid":"P008","y":1910,"src":"family","role":{"en":"family margin note: “1910 Photographer 65 Sutherland St Pimlico” ???","cs":"poznámka na okraji rodinného diagramu: „1910 Photographer 65 Sutherland St Pimlico“ ???"},"q":true},{"pid":"P008","y":1914,"src":"family","role":{"en":"family margin note: “1914 … Westminster 4H Peabody” ???","cs":"poznámka na okraji rodinného diagramu: „1914 … Westminster 4H Peabody“ ???"},"q":true},{"pid":"P038","y":1938,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true},{"pid":"P038","y":1938,"src":"family","role":{"en":"died at St George’s Hospital, Hanover Square","cs":"zemřel v nemocnici St George’s Hospital, Hanover Square"}}],"photos":[],"blurb":{"en":"Margin notes on the family chart list photographer’s addresses in Pimlico (1910) and Westminster (1914); they do not name the person ???. Roy Albert Henry Dudman died as an infant in 1938 at St George’s Hospital, Hanover Square.","cs":"Poznámky na okraji rodinného diagramu uvádějí adresy fotografa v Pimlico (1910) a Westminsteru (1914); osobu nejmenují ???. Roy Albert Henry Dudman zemřel jako nemluvně v roce 1938 v nemocnici St George’s Hospital, Hanover Square."},"approx":false},{"id":"lambeth","name":{"en":"Lambeth","cs":"Lambeth"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.4952,"lon":-0.1163,"events":[{"pid":"P023","y":1913,"src":"family","role":{"en":"family chart: “Dunn General lying in Hosp York Rd Lambeth” (possibly a birthplace)","cs":"rodinný diagram: „Dunn General lying in Hosp York Rd Lambeth“ (možná místo narození)"}},{"pid":"P022","y":1914,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}}],"photos":[],"blurb":{"en":"A note on the family chart beside Evelyn links her with a lying-in hospital on York Road, Lambeth. Frederick Alexander’s birth was registered in Lambeth in 1914.","cs":"Poznámka na rodinném diagramu u Evelyn ji spojuje s porodnicí na York Road v Lambeth. Narození Fredericka Alexandera bylo v Lambeth zapsáno v roce 1914."},"approx":false},{"id":"streatham","name":{"en":"Streatham","cs":"Streatham"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.4298,"lon":-0.1311,"events":[{"pid":"P008","y":1953,"src":"family","role":{"en":"died; Streatham Park Crematorium","cs":"zemřel; krematorium Streatham Park"}}],"photos":[],"blurb":{"en":"Frank Harold Dudman died on 2 February 1953; the family chart mentions Streatham Park Crematorium.","cs":"Frank Harold Dudman zemřel 2. února 1953; rodinný diagram zmiňuje krematorium Streatham Park."},"approx":false},{"id":"southnorwood","name":{"en":"South Norwood","cs":"South Norwood"},"county":{"en":"Croydon, Surrey","cs":"Croydon, Surrey"},"region":"london","lat":51.3981,"lon":-0.0768,"events":[{"pid":"P015","y":1902,"src":"family","role":{"en":"born here","cs":"narozen(a) zde"}},{"pid":"P008","y":1902,"src":"family","role":{"en":"family margin note: “1902 Photographer 14 Bruce Rd South Norwood” ???","cs":"poznámka na okraji rodinného diagramu: „1902 Photographer 14 Bruce Rd South Norwood“ ???"},"q":true}],"photos":["croydonrail"],"blurb":{"en":"Leslie Edward Fraser Spencer Dudman was born at South Norwood, Croydon, on 3 July 1902.","cs":"Leslie Edward Fraser Spencer Dudman se narodil v South Norwood, Croydon, 3. července 1902."},"approx":false},{"id":"thorntonheath","name":{"en":"Thornton Heath","cs":"Thornton Heath"},"county":{"en":"Croydon, Surrey","cs":"Croydon, Surrey"},"region":"london","lat":51.3991,"lon":-0.0986,"events":[{"pid":"P009","y":1900,"src":"family","role":{"en":"family chart: Moffatt Road, Thornton Heath","cs":"rodinný diagram: Moffatt Road, Thornton Heath"}}],"photos":[],"blurb":{"en":"The family chart gives Emily Grace Fraser’s address as Moffatt Road, Thornton Heath, Upper Norwood.","cs":"Rodinný diagram uvádí adresu Emily Grace Fraser jako Moffatt Road, Thornton Heath, Upper Norwood."},"approx":false},{"id":"croydon","name":{"en":"Croydon","cs":"Croydon"},"county":{"en":"Surrey","cs":"Surrey"},"region":"london","lat":51.3737,"lon":-0.1003,"events":[{"pid":"P008","y":1900,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P009","y":1900,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P009","y":1960,"src":"family","role":{"en":"died, Duppas Hill nursing home, Croydon","cs":"zemřela, domov důchodců Duppas Hill, Croydon"}},{"pid":"P291","y":1922,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true}],"photos":["croydonrail"],"blurb":{"en":"Frank Harold Dudman and Emily Grace Fraser married in Croydon district in December 1900. The family chart records Emily’s death at a nursing home on Duppas Hill, Croydon.","cs":"Frank Harold Dudman a Emily Grace Fraser se v prosinci 1900 vzali v obvodu Croydon. Rodinný diagram uvádí Emiliino úmrtí v domově na Duppas Hill v Croydonu."},"approx":false},{"id":"palmersgreen","name":{"en":"Palmers Green","cs":"Palmers Green"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.6178,"lon":-0.1092,"events":[{"pid":"P124","y":1977,"src":"research","role":{"en":"of Palmers Green","cs":"z Palmers Green"},"y2":1985},{"pid":"P125","y":1977,"src":"research","role":{"en":"of Palmers Green","cs":"z Palmers Green"}}],"photos":["palmers"],"blurb":{"en":"North London suburb. Probate records give George Watson (1907–1985) and Alice Jane Watson née Gregory (1905–1977) of Palmers Green.","cs":"Předměstí na severu Londýna. Pozůstalostní záznamy uvádějí George Watsona (1907–1985) a Alice Jane Watson, rozenou Gregory (1905–1977), z Palmers Green."},"approx":false},{"id":"hampstead","name":{"en":"Hampstead","cs":"Hampstead"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.5565,"lon":-0.1783,"events":[{"pid":"P062","y":1946,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}}],"photos":["hampstead"],"blurb":{"en":"Keith’s father Alan George Dudman was born in 1946, registered in Hampstead.","cs":"Keithův otec Alan George Dudman se narodil v roce 1946, narození bylo zapsáno v Hampsteadu."},"approx":false},{"id":"barnet","name":{"en":"Barnet & East Barnet","cs":"Barnet a East Barnet"},"county":{"en":"Hertfordshire / Greater London","cs":"Hertfordshire / Velký Londýn"},"region":"london","lat":51.6531,"lon":-0.2002,"events":[{"pid":"P020","y":1936,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true},{"pid":"P021","y":1936,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true},{"pid":"P020","y":1976,"src":"research","role":{"en":"death registered here","cs":"úmrtí zapsáno zde"}},{"pid":"P021","y":1976,"src":"research","role":{"en":"died, St Stephen’s Hospital, Barnet","cs":"zemřela, nemocnice St Stephen’s Hospital, Barnet"}},{"pid":"P109","y":1953,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true},{"pid":"P110","y":1956,"src":"family","role":{"en":"died, The General Hospital, Barnet","cs":"zemřela, The General Hospital, Barnet"}},{"pid":"P110","y":1956,"src":"research","role":{"en":"lived, East Barnet","cs":"žila v East Barnet"}},{"pid":"P120","y":1945,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P121","y":1945,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P120","y":1983,"src":"research","role":{"en":"died, East Barnet","cs":"zemřela v East Barnet"}},{"pid":"P121","y":1981,"src":"research","role":{"en":"died, East Barnet","cs":"zemřel v East Barnet"}},{"pid":"P063","y":1948,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}},{"pid":"P072","y":1972,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}},{"pid":"P076","y":1974,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}},{"pid":"P075","y":1974,"src":"family","role":{"en":"born here","cs":"narozen(a) zde"}},{"pid":"P103","y":1990,"src":"family","role":{"en":"born here","cs":"narozen(a) zde"}}],"photos":["barnet1900","barnetmap"],"blurb":{"en":"North of London, on the old road to the north. Keith, his twin Neil and his brother Clive were born in Barnet in the 1970s, and several grandparents and great-grandparents died in Barnet.","cs":"Severně od Londýna, na staré silnici na sever. Keith, jeho dvojče Neil a bratr Clive se v 70. letech narodili v Barnetu a několik prarodičů a pradědů či prababiček v Barnetu zemřelo."},"approx":false},{"id":"hatfield","name":{"en":"Hatfield","cs":"Hatfield"},"county":{"en":"Hertfordshire","cs":"Hertfordshire"},"region":"london","lat":51.7635,"lon":-0.2259,"events":[{"pid":"P062","y":1970,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P063","y":1970,"src":"research","role":{"en":"married here","cs":"sňatek zde"}}],"photos":[],"blurb":{"en":"Keith’s parents Alan George Dudman and Hilary M. Gilbert married in 1970, registered in Hatfield district.","cs":"Keithovi rodiče Alan George Dudman a Hilary M. Gilbert se vzali v roce 1970, sňatek byl zapsán v obvodu Hatfield."},"approx":false},{"id":"northolt","name":{"en":"Northolt","cs":"Northolt"},"county":{"en":"Middlesex","cs":"Middlesex"},"region":"london","lat":51.5485,"lon":-0.3695,"events":[{"pid":"P090","y":1938,"src":"family","role":{"en":"married, Northolt Church","cs":"sňatek, kostel v Northolt"}},{"pid":"P091","y":1938,"src":"family","role":{"en":"married, Northolt Church","cs":"sňatek, kostel v Northolt"}}],"photos":[],"blurb":{"en":"Keith’s maternal grandparents Cyril Gilbert and Mabel Watson married on 5 March 1938; the wedding photograph is captioned “Northolt Church”.","cs":"Keithovi prarodiče z matčiny strany Cyril Gilbert a Mabel Watson se vzali 5. března 1938; svatební fotografie má popisek „Northolt Church“."},"approx":false},{"id":"brentford","name":{"en":"Brentford district","cs":"Obvod Brentford"},"county":{"en":"Middlesex","cs":"Middlesex"},"region":"london","lat":51.4864,"lon":-0.3217,"events":[{"pid":"P124","y":1936,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P125","y":1936,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P090","y":1938,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P091","y":1938,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P116","y":1928,"src":"research","role":{"en":"death registered here","cs":"úmrtí zapsáno zde"}}],"photos":[],"blurb":{"en":"George Watson and Alice J. Gregory married in Brentford district in 1936, and Cyril Gilbert and Mabel Watson in 1938.","cs":"George Watson a Alice J. Gregory se v roce 1936 vzali v obvodu Brentford, Cyril Gilbert a Mabel Watson v roce 1938."},"approx":true},{"id":"bromley","name":{"en":"Bromley","cs":"Bromley"},"county":{"en":"Kent","cs":"Kent"},"region":"london","lat":51.4028,"lon":0.0148,"events":[{"pid":"P022","y":1942,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P023","y":1942,"src":"research","role":{"en":"married here","cs":"sňatek zde"}},{"pid":"P058","y":1946,"src":"family","role":{"en":"family chart: “Bromley Kent”","cs":"rodinný diagram: „Bromley Kent“"}}],"photos":[],"blurb":{"en":"Frederick Alexander Dudman and Evelyn Priscilla Walker married in 1942, registered in Bromley. The family chart notes “Bromley Kent” beside William.","cs":"Frederick Alexander Dudman a Evelyn Priscilla Walker se vzali v roce 1942, sňatek byl zapsán v Bromley. Rodinný diagram uvádí u Williama „Bromley Kent“."},"approx":false},{"id":"bexley","name":{"en":"Bexley","cs":"Bexley"},"county":{"en":"Kent","cs":"Kent"},"region":"london","lat":51.4417,"lon":0.1505,"events":[{"pid":"P015","y":1953,"src":"family","role":{"en":"family chart: address, 1953–1960","cs":"rodinný diagram: adresa, 1953–1960"},"y2":1960}],"photos":[],"blurb":{"en":"The family chart gives Leslie Edward Dudman’s address in Bexley, Kent, in February 1953 and October 1960.","cs":"Rodinný diagram uvádí adresu Leslieho Edwarda Dudmana v Bexley, Kent, v únoru 1953 a říjnu 1960."},"approx":false},{"id":"sidcup","name":{"en":"Sidcup","cs":"Sidcup"},"county":{"en":"Kent","cs":"Kent"},"region":"london","lat":51.4264,"lon":0.101,"events":[{"pid":"P026","y":1938,"src":"family","role":{"en":"born here","cs":"narozen(a) zde"}}],"photos":[],"blurb":{"en":"Anne’s birth is written on the family chart as “b 1938 Sidcup/Kent”.","cs":"Narození Anne je na rodinném diagramu zapsáno jako „b 1938 Sidcup/Kent“."},"approx":false},{"id":"richmond","name":{"en":"Richmond upon Thames district","cs":"Obvod Richmond upon Thames"},"county":{"en":"London","cs":"Londýn"},"region":"london","lat":51.4406,"lon":-0.3076,"events":[{"pid":"P014","y":1968,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true}],"photos":[],"blurb":{"en":"A possible death of Violet Emily Dudman was registered in Richmond upon Thames in 1968 ???.","cs":"Možné úmrtí Violet Emily Dudman bylo v roce 1968 zapsáno v Richmondu upon Thames ???."},"approx":true},{"id":"bath","name":{"en":"Bath","cs":"Bath"},"county":{"en":"Somerset","cs":"Somerset"},"region":"somerset","lat":51.3814,"lon":-2.3597,"events":[{"pid":"P279","y":1809,"src":"research","role":{"en":"born here","cs":"narozen(a) zde"}}],"photos":["bathpump","bathqueen"],"blurb":{"en":"Sarah, wife of Charles Moody and mother of Ellen, was born in Bath, Somerset, about 1808–1809.","cs":"Sarah, manželka Charlese Moodyho a matka Ellen, se narodila v Bathu v Somersetu kolem let 1808–1809."},"approx":false},{"id":"oldland","name":{"en":"Oldland Common, Bitton","cs":"Oldland Common, Bitton"},"county":{"en":"Gloucestershire","cs":"Gloucestershire"},"region":"somerset","lat":51.4401,"lon":-2.4695,"events":[{"pid":"P326","y":1861,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1871,"q":true,"occ":{"en":"engine driver","cs":"strojvedoucí"}},{"pid":"P327","y":1861,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1871,"q":true,"occ":{"en":"stay maker","cs":"výrobkyně korzetů"}},{"pid":"P292","y":1861,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1871,"q":true},{"pid":"P328","y":1871,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true,"occ":{"en":"plasterer and tiler","cs":"štukatér a pokrývač"}},{"pid":"P329","y":1871,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true,"occ":{"en":"catching paper at mill","cs":"odebírání papíru v mlýně"}}],"photos":[],"blurb":{"en":"East of Bristol. Evan Long and his sister Anna Maria were born at Oldland Common about 1857; in 1861 and 1871 their father Alfred was an engine driver.","cs":"Východně od Bristolu. Evan Long a jeho sestra Anna Maria se narodili v Oldland Common kolem roku 1857; v letech 1861 a 1871 byl jejich otec Alfred strojvedoucím."},"approx":false},{"id":"creech","name":{"en":"Creech St Michael","cs":"Creech St Michael"},"county":{"en":"Somerset","cs":"Somerset"},"region":"somerset","lat":51.0241,"lon":-3.0378,"events":[{"pid":"P298","y":1880,"src":"research","role":{"en":"baptised here","cs":"pokřtěn(a) zde"},"q":true},{"pid":"P292","y":1881,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1911,"occ":{"en":"paper maker, paper glazer, paper mill masher","cs":"papírník, hladič papíru, dělník v papírně"}},{"pid":"P293","y":1881,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"y2":1911,"occ":{"en":"paper sorter (1911)","cs":"třídička papíru (1911)"}},{"pid":"P294","y":1891,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true,"occ":{"en":"agricultural labourer","cs":"zemědělský dělník"}},{"pid":"P330","y":1901,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true,"occ":{"en":"yard labourer at the paper mill","cs":"dělník na dvoře papírny"}},{"pid":"P331","y":1901,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true,"occ":{"en":"mason’s labourer","cs":"zednický pomocník"}}],"photos":["creech"],"blurb":{"en":"A village east of Taunton with a paper mill that opened in 1875. Evan Long and Anna Maria lived here from 1881 to 1911, and their daughter Alice Amelia was baptised here in 1880.","cs":"Vesnice východně od Tauntonu s papírnou otevřenou v roce 1875. Evan Long a Anna Maria zde žili v letech 1881 až 1911 a jejich dcera Alice Amelia zde byla v roce 1880 pokřtěna."},"approx":false},{"id":"taunton","name":{"en":"Taunton district","cs":"Obvod Taunton"},"county":{"en":"Somerset","cs":"Somerset"},"region":"somerset","lat":51.0148,"lon":-3.1029,"events":[{"pid":"P298","y":1880,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true}],"photos":[],"blurb":{"en":"Alice Amelia Long’s birth was registered in Taunton district in 1880 ???.","cs":"Narození Alice Amelie Long bylo v roce 1880 zapsáno v obvodu Taunton ???."},"approx":true},{"id":"burnham","name":{"en":"Burnham","cs":"Burnham"},"county":{"en":"Somerset","cs":"Somerset"},"region":"somerset","lat":51.2377,"lon":-2.9987,"events":[{"pid":"P295","y":1881,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true,"occ":{"en":"engineer","cs":"strojník"}},{"pid":"P296","y":1881,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true},{"pid":"P323","y":1881,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true,"occ":{"en":"domestic servant","cs":"služebná"}},{"pid":"P324","y":1881,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true,"occ":{"en":"brick labourer","cs":"cihlářský dělník"}},{"pid":"P325","y":1881,"src":"research","role":{"en":"lived here","cs":"žil(a) zde"},"q":true,"occ":{"en":"brick labourer","cs":"cihlářský dělník"}}],"photos":[],"blurb":{"en":"Seaside town next to Highbridge. In 1881 George Baker, engineer, and Sarah lived at Albert Place, Burnham, with their children ???.","cs":"Přímořské město vedle Highbridge. V roce 1881 žil strojník George Baker se Sarah a dětmi v Albert Place v Burnhamu ???."},"approx":false},{"id":"highbridge","name":{"en":"Highbridge","cs":"Highbridge"},"county":{"en":"Somerset","cs":"Somerset"},"region":"somerset","lat":51.2195,"lon":-2.9752,"events":[{"pid":"P297","y":1881,"src":"research","role":{"en":"baptised here","cs":"pokřtěn(a) zde"},"q":true},{"pid":"P298","y":1946,"src":"research","role":{"en":"of the Somerset Hotel, Newtown Road ???","cs":"ze Somerset Hotel, Newtown Road ???"},"q":true},{"pid":"P299","y":1946,"src":"research","role":{"en":"administrator of his mother’s estate ???","cs":"správce pozůstalosti své matky ???"},"q":true,"occ":{"en":"licensed victualler","cs":"hostinský"}},{"pid":"P302","y":1946,"src":"research","role":{"en":"administrator of an estate ???","cs":"správce pozůstalosti ???"},"q":true,"occ":{"en":"railway fireman","cs":"železniční topič"}}],"photos":["highbridgechurch","highbridgestn"],"blurb":{"en":"A railway town on the Somerset coast. A Henry William Baker, the candidate for Elizabeth Baker’s father ???, was baptised here in 1881, and Alice Amelia Baker died in 1946 of the Somerset Hotel, Newtown Road.","cs":"Železniční město na somertském pobřeží. Henry William Baker, kandidát na otce Elizabeth Baker ???, zde byl v roce 1881 pokřtěn a Alice Amelia Baker, uváděná ze Somerset Hotel, Newtown Road, zemřela v roce 1946."},"approx":false},{"id":"axbridge","name":{"en":"Axbridge district","cs":"Obvod Axbridge"},"county":{"en":"Somerset","cs":"Somerset"},"region":"somerset","lat":51.2871,"lon":-2.8173,"events":[{"pid":"P297","y":1902,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true},{"pid":"P298","y":1902,"src":"research","role":{"en":"married here","cs":"sňatek zde"},"q":true},{"pid":"P299","y":1906,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"},"q":true}],"photos":[],"blurb":{"en":"Henry William Baker and Alice Amelia Long’s probable marriage was registered in Axbridge district in 1902 ???.","cs":"Pravděpodobný sňatek Henryho Williama Bakera a Alice Amelie Long byl v roce 1902 zapsán v obvodu Axbridge ???."},"approx":true},{"id":"weston","name":{"en":"Weston-super-Mare district","cs":"Obvod Weston-super-Mare"},"county":{"en":"Somerset","cs":"Somerset"},"region":"somerset","lat":51.3472,"lon":-2.9779,"events":[{"pid":"P039","y":1940,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}},{"pid":"P041","y":1941,"src":"research","role":{"en":"birth registered here","cs":"narození zapsáno zde"}},{"pid":"P297","y":1938,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true},{"pid":"P305","y":1975,"src":"research","role":{"en":"death registered here ???","cs":"úmrtí zapsáno zde ???"},"q":true}],"photos":[],"blurb":{"en":"During the Second World War, Joan (1940) and Robert Charles (1941), children of Robert and Elizabeth Dudman, had their births registered in Weston district.","cs":"Za druhé světové války byla narození Joan (1940) a Roberta Charlese (1941), dětí Roberta a Elizabeth Dudmanových, zapsána v obvodu Weston."},"approx":true},{"id":"truro","name":{"en":"Truro","cs":"Truro"},"county":{"en":"Cornwall","cs":"Cornwall"},"region":"cornwall","lat":50.2633,"lon":-5.0518,"events":[{"pid":"P022","y":1999,"src":"family","role":{"en":"died, hospital in Truro","cs":"zemřel, nemocnice v Truru"}}],"photos":[],"blurb":{"en":"The family chart records Frederick Alexander’s death in 1999 at a hospital in Truro, Cornwall.","cs":"Rodinný diagram uvádí úmrtí Fredericka Alexandera v roce 1999 v nemocnici v Truru v Cornwallu."},"approx":false}],"photos":{"dauntless":{"src":"media/history/hms-dauntless-c1855.jpg","cap":{"en":"HMS Dauntless, lithograph c. 1855. In 1861 David Dudman was recorded aboard her as an able seaman, when she served as a Coast Guard ship in Southampton Water.","cs":"HMS Dauntless, litografie kolem roku 1855. V roce 1861 byl David Dudman na této lodi zapsán jako námořník (able seaman), když sloužila jako loď pobřežní stráže v Southampton Water."},"credit":"T. G. Dutton, published by Day & Son","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:HMS_Dauntless_(1847).jpg"},"southdock":{"src":"media/england/southampton-docks-1862.jpg","cap":{"en":"Bird’s-eye view of the tidal docks at Southampton, Illustrated Times, January 1862, a year after David Dudman and Ellen Moody married in Southampton.","cs":"Ptačí pohled na doky v Southamptonu, Illustrated Times, leden 1862, rok poté, co se David Dudman a Ellen Moody v Southamptonu vzali."},"credit":"P. Brannon, Illustrated Times (1862)","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Birdseye_view_of_the_tidal_docks,_Southampton,_showing_the_relative_positions_of_the_Nashville_and_the_Tuscarora_-_IT_1862.jpg"},"lockerley":{"src":"media/history/lockerley-st-john-2006.jpg","cap":{"en":"St John’s Church, Lockerley, Hampshire, 2006. Ellen Moody was born in Lockerley, and Thomas Dudman’s probable baptism in 1792 was also at Lockerley ???. Modern photograph.","cs":"Kostel sv. Jana, Lockerley, Hampshire, 2006. Ellen Moody se narodila v Lockerley a pravděpodobný křest Thomase Dudmana v roce 1792 byl také v Lockerley ???. Současná fotografie."},"credit":"Richard Townsend, Geograph","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/","source":"https://www.geograph.org.uk/photo/138145"},"michelmersh":{"src":"media/history/michelmersh-st-mary.jpg","cap":{"en":"St Mary’s Church, Michelmersh, where Charlotte Kemish was baptised in 1798. Modern photograph.","cs":"Kostel Panny Marie, Michelmersh, kde byla v roce 1798 pokřtěna Charlotte Kemish. Současná fotografie."},"credit":"Adrian King, Geograph","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/","source":"https://www.geograph.org.uk/photo/805593"},"brightonpier":{"src":"media/england/brighton-chain-pier-1896.jpg","cap":{"en":"The Royal Suspension Chain Pier, Brighton, photographic postcard of 1896. The pier stood on the seafront from 1823 until it was destroyed in a storm in 1896.","cs":"Královské řetězové molo (Chain Pier), Brighton, fotografická pohlednice z roku 1896. Molo stálo na nábřeží od roku 1823, dokud ho v roce 1896 nezničila bouře."},"credit":"Brighton Museums","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/","source":"https://commons.wikimedia.org/wiki/File:The_Old_Chain_Pier,_Brighton.jpg"},"brightonstn":{"src":"media/history/brighton-st-nicholas-1922.jpg","cap":{"en":"St Nicholas, the old parish church of Brighton, illustrated in 1922. Frank Harold Dudman was baptised here on 21 January 1879.","cs":"Kostel sv. Mikuláše, starý farní kostel v Brightonu, vyobrazení z roku 1922. Frank Harold Dudman zde byl pokřtěn 21. ledna 1879."},"credit":"Charles Harper, The Brighton Road (1922); Internet Archive Book Images","license":"No known restrictions","licenseUrl":"https://www.flickr.com/commons/usage/","source":"https://commons.wikimedia.org/wiki/File:St._Nicholas,_The_Old_Parish_Church_Of_Brighthelmstone_(1922)_(14595260207).jpg"},"woolner":{"src":"media/history/frank-dudman-thomas-woolner-1883.jpg","cap":{"en":"Thomas Woolner in his studio with his bust of Tennyson, 1883, photographed by Frank Dudman for Artists at Home (1884). The sitter is the sculptor, not Frank.","cs":"Thomas Woolner ve svém ateliéru s bustou Tennysona, 1883, fotografie Franka Dudmana pro knihu Artists at Home (1884). Na snímku je sochař, nikoli Frank."},"credit":"Frank Dudman for J. P. Mayall; National Portrait Gallery copy NPG x13286, via Emory University","license":"Public domain (published 1884)","licenseUrl":"","source":"https://artistsathome.emorydomains.org/items/show/268"},"islington1866":{"src":"media/england/islington-peabody-1866.jpg","cap":{"en":"Peabody Square, Islington: dwellings for the poor, Illustrated London News, 10 March 1866. David Dudman and Ellen Moody’s family lived in Islington from the 1860s.","cs":"Peabody Square, Islington: byty pro chudé, Illustrated London News, 10. března 1866. Rodina Davida Dudmana a Ellen Moody žila v Islingtonu od 60. let 19. století."},"credit":"The Illustrated London News (1866), Wellcome Collection","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/","source":"https://commons.wikimedia.org/wiki/File:Pea-body_Square,_Islington;_dwellings_for_the_poor._Wellcome_L0004818.jpg"},"canonbury":{"src":"media/england/islington-canonbury-1827.jpg","cap":{"en":"Canonbury House, Islington, engraving by George Cooke, 1827.","cs":"Canonbury House, Islington, rytina George Cooka, 1827."},"credit":"George Cooke (1827), Yale Center for British Art","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:George_Cooke_-_Canonbury_House,_Islington_-_B1977.14.15591_-_Yale_Center_for_British_Art.jpg"},"hampstead":{"src":"media/england/hampstead-heath-1804.jpg","cap":{"en":"A view on Hampstead Heath, looking towards London, coloured engraving, 1804.","cs":"Pohled z Hampstead Heath směrem k Londýnu, kolorovaná rytina, 1804."},"credit":"Francis James Sarjent (1804), British Library","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:A_View_on_Hampstead_Heath,_looking_towards_London_by_Francis_Jukes_Sarjent.jpg"},"barnet1900":{"src":"media/england/barnet-mitre-inn-1900.jpg","cap":{"en":"The yard of the Mitre Inn, Chipping Barnet, 1900.","cs":"Dvůr hostince Mitre Inn, Chipping Barnet, 1900."},"credit":"Unknown photographer (1900)","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:The_Mitre_Inn_yard_Chipping_Barnet_1900.jpg"},"barnetmap":{"src":"media/england/barnet-os-map-1880s.jpg","cap":{"en":"Chipping Barnet on the Ordnance Survey map of Hertfordshire, surveyed 1873–1885.","cs":"Chipping Barnet na mapě hrabství Hertfordshire od Ordnance Survey, mapováno 1873–1885."},"credit":"Ordnance Survey (1873–1885)","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Chipping_Barnet_cropped_from_Map_of_Hertfordshire_Sheet_045,_Ordnance_Survey,_1873-1885.jpg"},"croydonrail":{"src":"media/england/croydon-norwood-railway-1908.jpg","cap":{"en":"Railway junction diagram of Croydon, Norwood and Woodside, Railway Clearing House, 1908, a few years after Leslie Edward Dudman was born at South Norwood.","cs":"Schéma železničního uzlu Croydon, Norwood a Woodside, Railway Clearing House, 1908, několik let poté, co se v South Norwood narodil Leslie Edward Dudman."},"credit":"Railway Clearing House (1908)","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Croydon,_Norwood_%26_Woodside_RJD_53.jpg"},"palmers":{"src":"media/history/palmers-green-triangle-2019.jpg","cap":{"en":"The Triangle, Palmers Green, London, 2019. George and Alice Jane Watson lived at Palmers Green. Modern photograph.","cs":"The Triangle, Palmers Green, Londýn, 2019. George a Alice Jane Watsonovi žili v Palmers Green. Současná fotografie."},"credit":"James Cracknell","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:The_Triangle_(3).jpg"},"bathpump":{"src":"media/england/bath-pump-room-1804.jpg","cap":{"en":"The Pump Room, Bath, aquatint by J. Hill after J. Nattes, 1804, around the time Sarah Moody was born in Bath (about 1808–1809).","cs":"Pump Room, Bath, akvatinta J. Hilla podle J. Nattese, 1804, přibližně v době, kdy se v Bathu narodila Sarah Moody (asi 1808–1809)."},"credit":"J. Hill after J. Nattes (1804), Library of Congress","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Bath_-_the_pump_room,_%26c_-_J._Nattes_del._;_I._Hill_aquatinta._LCCN2004679031.jpg"},"bathqueen":{"src":"media/england/bath-queen-square-1864.jpg","cap":{"en":"Queen Square, Bath, engraving, 1864.","cs":"Queen Square, Bath, rytina, 1864."},"credit":"Unknown engraver (1864)","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Bath_Queen_Square.jpg"},"highbridgechurch":{"src":"media/history/highbridge-st-john-2004.jpg","cap":{"en":"St John the Evangelist, Highbridge, Somerset, 2004. A Henry William Baker, the candidate for Elizabeth’s father ???, was baptised here in 1881. Modern photograph.","cs":"Kostel sv. Jana Evangelisty, Highbridge, Somerset, 2004. Henry William Baker, kandidát na otce Elizabeth ???, zde byl pokřtěn v roce 1881. Současná fotografie."},"credit":"ChurchCrawler","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/","source":"https://commons.wikimedia.org/wiki/File:Highbridge_St_Johns.jpg"},"highbridgestn":{"src":"media/history/highbridge-station-1962.jpg","cap":{"en":"Highbridge Station, Somerset, 21 July 1962. The railways were a major local employer. Local historical context.","cs":"Nádraží Highbridge, Somerset, 21. července 1962. Železnice byla významným místním zaměstnavatelem. Místní historický kontext."},"credit":"Ben Brooksbank, Geograph","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/","source":"https://commons.wikimedia.org/wiki/File:Highbridge_Station,_with_Diesel-hauled_Down_%27Devonian%27_express_geograph-2400057-by-Ben-Brooksbank.jpg"},"creech":{"src":"media/history/creech-st-michael-2009.jpg","cap":{"en":"The canal at Creech St Michael, Somerset, 2009, where the Long family worked at the paper mill. Modern photograph.","cs":"Kanál v Creech St Michael, Somerset, 2009, kde rodina Longových pracovala v papírně. Současná fotografie."},"credit":"Chris Downer, Geograph","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/","source":"https://commons.wikimedia.org/wiki/File:Creech_St._Michael_-_bridge_over_untroubled_water_-_geograph.org.uk_-_1132841.jpg"}}};
const ENG_PLACES = ENGLAND_DATA.places;
const ENG_PHOTOS = ENGLAND_DATA.photos;
const ENG = { lang: 'en', era: 'all', selected: null, region: 'england', k: 1, tx: 0, ty: 0, fitted: false };
try { if (localStorage.getItem('ft_eng_lang') === 'cs') ENG.lang = 'cs'; } catch (_) {}
const et = (en, cs) => ENG.lang === 'cs' ? cs : en;
const el_ = o => o ? (o[ENG.lang] || o.en || '') : '';

const ENG_W = 523.579, ENG_H = 630.0, ENG_K = Math.cos(53 * Math.PI / 180), ENG_S = 100;
function engXY(p) { return [(p.lon + 6.5) * ENG_K * ENG_S, (56.1 - p.lat) * ENG_S]; }

const ENG_ERAS = [
  { id: 'all', en: 'All eras', cs: 'Všechna období' },
  { id: 'c18', en: '1700s', cs: '18. století', a: 1700, b: 1799 },
  { id: 'e19', en: '1800–1850', cs: '1800–1850', a: 1800, b: 1850 },
  { id: 'l19', en: '1851–1900', cs: '1851–1900', a: 1851, b: 1900 },
  { id: 'e20', en: '1901–1950', cs: '1901–1950', a: 1901, b: 1950 },
  { id: 'late', en: '1951–today', cs: '1951–dnes', a: 1951, b: 2100 }
];
const ENG_REGIONS = [
  { id: 'england', en: 'All England', cs: 'Celá Anglie', box: null },
  { id: 'hampshire', en: 'Hampshire', cs: 'Hampshire', box: [-1.80, 50.84, -1.30, 51.17] },
  { id: 'sussex', en: 'Brighton & Sussex', cs: 'Brighton a Sussex', box: [-0.45, 50.70, 0.40, 51.08] },
  { id: 'london', en: 'London & Hertfordshire', cs: 'Londýn a Hertfordshire', box: [-0.45, 51.33, 0.22, 51.82] },
  { id: 'somerset', en: 'Somerset & Bath', cs: 'Somerset a Bath', box: [-3.20, 50.95, -2.25, 51.50] },
  { id: 'cornwall', en: 'Cornwall', cs: 'Cornwall', box: [-5.75, 49.90, -4.15, 50.95] }
];

/* ---------- source filter (Family info / Researched info) ---------- */
function engEventVisible(e) {
  if (typeof SF === 'undefined' || sfAll() || sfNone()) return true;
  return sfFamilyOnly() ? e.src === 'family' : e.src === 'research';
}
function engPersonVisible(pid) {
  if (!pid) return true;
  if (!P.has(pid)) return false;
  if (typeof SF === 'undefined' || sfAll() || sfNone()) return true;
  if (sfMatches(pid)) return true;
  return sfFamilyOnly() && SF_P.has(pid) && sfOrigin(SF_P.get(pid), 'person') === 'family';
}
function engPlaceEvents(p) { return p.events.filter(e => engEventVisible(e) && engPersonVisible(e.pid)); }
function engEraOf(e) {
  const era = ENG_ERAS.find(x => x.id === ENG.era);
  if (!era || era.id === 'all') return true;
  if (e.y == null) return true;
  const a = e.y, b = e.y2 || e.y;
  return b >= era.a && a <= era.b;
}
function engPlaceEraEvents(p) { return engPlaceEvents(p).filter(engEraOf); }

/* ---------- family filter (Family / Rodina chips) ---------- */
const ENG_FAMILY_DEFS = [
  { id: 'dudman', en: 'Dudman', cs: 'Dudmanovi' },
  { id: 'fraser', en: 'Fraser & Spencer', cs: 'Fraserovi a Spencerovi' },
  { id: 'baker', en: 'Baker & Long', cs: 'Bakerovi a Longovi' },
  { id: 'gilbert', en: 'Gilbert & Watson', cs: 'Gilbertovi a Watsonovi' },
  { id: 'franklin', en: 'Franklin', cs: 'Franklinovi' },
  { id: 'tims', en: 'Tims', cs: 'Timsovi' },
  { id: 'moriarty', en: 'Moriarty & Gladwin', cs: 'Moriartyovi a Gladwinovi' }
];
ENG.families = null; // null = all families; otherwise a Set of family ids
const ENG_FAM_CACHE = new Map();
function engPersonFamilies(pid) {
  if (ENG_FAM_CACHE.has(pid)) return ENG_FAM_CACHE.get(pid);
  const out = new Set();
  let list = [];
  try { if (typeof instances !== 'undefined' && instances[pid]) list = instances[pid]; } catch (_) {}
  // own branch cards and spouse cards count; dashed "ghost" copies in another branch do not
  list.forEach(c => { if (c.tree && c.tree !== 'other' && c.role !== 'ghost') out.add(c.tree); });
  if (!out.size) list.forEach(c => { if (c.tree && c.tree !== 'other') out.add(c.tree); });
  const p = P.get(pid) || (typeof SF_P !== 'undefined' ? SF_P.get(pid) : null);
  if (p && [p.surname, p.maidenName].some(n => /^(spencer|fraser)$/i.test(String(n || '').trim()))) out.add('fraser');
  ENG_FAM_CACHE.set(pid, out);
  return out;
}
function engFamiliesAvailable() {
  const present = new Set();
  ENG_PLACES.forEach(p => engPlaceEvents(p).forEach(e => engPersonFamilies(e.pid).forEach(f => present.add(f))));
  return ENG_FAMILY_DEFS.filter(f => present.has(f.id));
}
function engFamiliesAllOn() {
  if (!ENG.families) return true;
  const av = engFamiliesAvailable();
  return av.every(f => ENG.families.has(f.id));
}
function engFamilyOn(id) { return !ENG.families || ENG.families.has(id); }
function engPersonFamilyOn(pid) {
  if (engFamiliesAllOn()) return true;
  const fams = engPersonFamilies(pid);
  for (const f of fams) if (ENG.families.has(f)) return true;
  return false;
}
function engPlaceFamilyEvents(p) { return engPlaceEvents(p).filter(e => engPersonFamilyOn(e.pid)); }
function engFamilyPlaces() { return ENG_PLACES.filter(p => engPlaceFamilyEvents(p).length); }
function engPlaceEraFamilyEvents(p) { return engPlaceFamilyEvents(p).filter(engEraOf); }
function engToggleFamily(id) {
  const av = engFamiliesAvailable().map(f => f.id);
  if (!av.includes(id)) return;
  if (!ENG.families || engFamiliesAllOn()) { ENG.families = new Set([id]); return; }
  if (ENG.families.has(id)) ENG.families.delete(id); else ENG.families.add(id);
  if (!ENG.families.size || av.every(x => ENG.families.has(x))) ENG.families = null;
}
function engFamilyChipsHtml() {
  const av = engFamiliesAvailable();
  if (av.length < 2) return '';
  const all = engFamiliesAllOn();
  const chip = (attr, on, label, color) => '<button type="button" ' + attr + ' class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '">' +
    (color ? '<i class="fam-dot" style="background:' + color + '"></i>' : '') + esc(label) + '</button>';
  return '<div class="eng-filter-row eng-famrow" id="eng-famrow"><span class="eng-filter-label">' + et('Family', 'Rodina') + '</span><div class="jem-chips eng-families" role="group" aria-label="' + et('Family', 'Rodina') + '">' +
    chip('data-eng-family="all"', all, et('All families', 'Všechny rodiny')) +
    av.map(f => chip('data-eng-family="' + f.id + '"', !all && ENG.families.has(f.id), el_(f), (typeof TREES !== 'undefined' && TREES[f.id]) ? TREES[f.id].color : (f.id === 'fraser' ? '#b4532f' : '#7a786e'))).join('') +
    '</div><span class="eng-famhint">' + et('Tap a family to show only its places; tap more families to add them.', 'Klepnutím na rodinu zobrazíte jen její místa; klepnutím na další rodiny je přidáte.') + '</span></div>';
}
function engFamilyNames() {
  if (engFamiliesAllOn()) return '';
  return engFamiliesAvailable().filter(f => ENG.families.has(f.id)).map(f => el_(f)).join(', ');
}
function engVisiblePlaces() { return ENG_PLACES.filter(p => engPlaceEvents(p).length); }
function engPhotosOn() { return typeof SF === 'undefined' || !sfFamilyOnly(); }

function engYears(events) {
  const ys = [];
  events.forEach(e => { if (e.y != null) ys.push(e.y); if (e.y2 != null) ys.push(e.y2); });
  if (!ys.length) return '';
  const a = Math.min(...ys), b = Math.max(...ys);
  return a === b ? String(a) : a + '–' + b;
}
function engPersonLabel(pid) {
  const p = P.get(pid) || (typeof SF_P !== 'undefined' ? SF_P.get(pid) : null);
  if (!p) return pid;
  let n = displayName(p);
  if (ENG.lang === 'cs') n = n.replace(' (née ', ' (roz. ');
  return n;
}
function engPersonYears(pid) {
  const p = P.get(pid) || (typeof SF_P !== 'undefined' ? SF_P.get(pid) : null);
  return p ? lifeYears(p) : '';
}

/* ---------- rendering ---------- */
function engRender() {
  const host = document.getElementById('england'); if (!host) return;
  host.lang = ENG.lang;
  const visible = engVisiblePlaces();
  if (ENG.selected && !visible.some(p => p.id === ENG.selected)) ENG.selected = null;
  const famVisible = visible.filter(p => engPlaceFamilyEvents(p).length);
  const eraCount = famVisible.filter(p => engPlaceEraFamilyEvents(p).length).length;
  const peopleCount = new Set(famVisible.flatMap(p => engPlaceEraFamilyEvents(p).map(e => e.pid))).size;
  host.innerHTML =
    '<div class="jem-head eng-head"><div><h2>' + et('English Maps', 'Anglické mapy') + '</h2>' +
    '<p class="jem-lede">' + et('Where the English side of the family came from: Hampshire villages, Brighton, London and Somerset. Choose a place to see who lived there and pictures from the time.',
      'Odkud pocházela anglická větev rodiny: vesnice v Hampshire, Brighton, Londýn a Somerset. Vyberte místo a uvidíte, kdo tam žil, a obrázky z té doby.') + '</p></div>' +
    '<div class="jem-lang" role="group" aria-label="Language / Jazyk"><button type="button" data-eng-lang="en" aria-pressed="' + (ENG.lang === 'en') + '" class="' + (ENG.lang === 'en' ? 'on' : '') + '">🇬🇧 English</button><button type="button" data-eng-lang="cs" aria-pressed="' + (ENG.lang === 'cs') + '" class="' + (ENG.lang === 'cs' ? 'on' : '') + '">🇨🇿 Čeština</button></div></div>' +
    '<div class="eng-filters">' +
    engFamilyChipsHtml() +
    '<div class="eng-filter-row"><span class="eng-filter-label">' + et('Era', 'Období') + '</span><div class="jem-chips eng-eras" role="group" aria-label="' + et('Era', 'Období') + '">' +
    ENG_ERAS.map(x => '<button type="button" data-eng-era="' + x.id + '" class="' + (ENG.era === x.id ? 'on' : '') + '" aria-pressed="' + (ENG.era === x.id) + '">' + esc(el_(x)) + '</button>').join('') + '</div></div>' +
    '<div class="eng-filter-row"><span class="eng-filter-label">' + et('Go to', 'Přejít na') + '</span><div class="jem-chips eng-regions" role="group" aria-label="' + et('Region', 'Oblast') + '">' +
    ENG_REGIONS.map(x => '<button type="button" data-eng-region="' + x.id + '" class="' + (ENG.region === x.id ? 'on' : '') + '" aria-pressed="' + (ENG.region === x.id) + '">' + esc(el_(x)) + '</button>').join('') + '</div></div>' +
    '</div>' +
    '<p class="eng-count" id="eng-count">' + engCountText(eraCount, peopleCount) + '</p>' +
    '<div class="eng-layout"><div class="eng-mapcol">' +
    '<div class="jem-toolbar eng-toolbar"><button type="button" class="btn small" data-eng-action="out" aria-label="' + et('Zoom out', 'Oddálit') + '">−</button><span id="eng-zoom">100%</span>' +
    '<button type="button" class="btn small" data-eng-action="in" aria-label="' + et('Zoom in', 'Přiblížit') + '">+</button>' +
    '<button type="button" class="btn small" data-eng-action="fit">' + et('All England', 'Celá Anglie') + '</button></div>' +
    '<div id="eng-viewport" tabindex="0" aria-label="' + et('Map of England', 'Mapa Anglie') + '"><div id="eng-stage">' +
    '<img id="eng-base" draggable="false" src="' + esc(histAsset('media/england/england-base.svg')) + '" alt="' + et('Map of England with county outlines', 'Mapa Anglie s hranicemi hrabství') + '">' +
    '<div id="eng-pins"></div></div>' +
    '<div class="eng-hint">' + et('Drag to move · scroll or pinch to zoom · tap a pin', 'Tažením posunete · kolečkem nebo prsty přiblížíte · klepněte na špendlík') + '</div></div>' +
    '<p class="eng-attr">' + et('Outline map drawn from Natural Earth boundaries (public domain). Pins mark towns, villages and registration districts; district pins are approximate.',
      'Obrysová mapa podle hranic Natural Earth (volné dílo). Špendlíky označují města, vesnice a registrační obvody; poloha obvodů je přibližná.') + '</p>' +
    '</div><div class="eng-sidecol"><div id="eng-panel" class="panel eng-panel" aria-live="polite"></div>' +
    '<div class="panel eng-listpanel"><h3>' + et('Places', 'Místa') + '</h3><div id="eng-list" class="eng-list"></div></div></div></div>';
  engRenderPins();
  engInlineBase();
  engRenderList();
  engRenderPanel();
  engBindMap();
  requestAnimationFrame(() => { engFitStage(); if (!ENG.fitted) { ENG.fitted = true; engGoRegion(ENG.region, false); } else engApply(); });
}
function engCountText(places, people) {
  const era = ENG_ERAS.find(x => x.id === ENG.era);
  const eraTxt = era && era.id !== 'all' ? ' · ' + el_(era) : '';
  const famTxt = engFamiliesAllOn() ? '' : ' · ' + engFamilyNames();
  const csPlaces = places === 1 ? '1 místo' : (places >= 2 && places <= 4 ? places + ' místa' : places + ' míst');
  const csPeople = people === 1 ? '1 osoba' : (people >= 2 && people <= 4 ? people + ' osoby' : people + ' osob');
  return et(places + (places === 1 ? ' place · ' : ' places · ') + people + (people === 1 ? ' person' : ' people'), csPlaces + ' · ' + csPeople) + eraTxt + famTxt;
}
function engRenderPins() {
  const box = document.getElementById('eng-pins'); if (!box) return;
  box.innerHTML = engVisiblePlaces().map(p => {
    const [x, y] = engXY(p);
    return '<button type="button" class="eng-pin' + (p.approx ? ' approx' : '') + '" data-eng-pin="' + p.id + '" style="left:' + (x / ENG_W * 100) + '%;top:' + (y / ENG_H * 100) + '%" aria-label="' + esc(el_(p.name)) + '"><span class="eng-dot"></span><span class="eng-pinlabel">' + esc(el_(p.name)) + '</span></button>';
  }).join('');
  engUpdatePins();
}
function engUpdatePins() {
  const stage = document.getElementById('eng-stage'); if (!stage) return;
  const visible = engVisiblePlaces();
  stage.querySelectorAll('.eng-pin').forEach(pin => {
    const p = visible.find(x => x.id === pin.dataset.engPin);
    const famOk = p ? engPlaceFamilyEvents(p).length > 0 : false;
    pin.classList.toggle('famoff', !famOk);
    const inEra = famOk && engPlaceEraFamilyEvents(p).length > 0;
    pin.classList.toggle('dim', !inEra);
    pin.classList.toggle('on', !!p && ENG.selected === p.id);
    const n = famOk ? new Set(engPlaceEraFamilyEvents(p).map(e => e.pid)).size : 0;
    pin.dataset.count = n;
  });
  engCluster();
}
function engCluster() {
  const vp = document.getElementById('eng-viewport'), stage = document.getElementById('eng-stage');
  if (!vp || !stage) return;
  stage.querySelectorAll('.eng-cluster').forEach(c => c.remove());
  const pins = Array.from(stage.querySelectorAll('.eng-pin'));
  pins.forEach(p => { p.classList.remove('clustered'); p.classList.remove('showlabel'); });
  const sw = stage.offsetWidth, sh = stage.offsetHeight;
  const pts = pins.map(pin => ({ pin, x: parseFloat(pin.style.left) / 100 * sw * ENG.k, y: parseFloat(pin.style.top) / 100 * sh * ENG.k }));
  const used = new Set();
  const groups = [];
  const active = pts.filter(p => !p.pin.classList.contains('dim') && !p.pin.classList.contains('famoff'));
  active.forEach(p => {
    if (used.has(p.pin)) return;
    const g = [p]; used.add(p.pin);
    active.forEach(q => { if (!used.has(q.pin) && Math.hypot(q.x - p.x, q.y - p.y) < 22) { g.push(q); used.add(q.pin); } });
    groups.push(g);
  });
  groups.forEach(g => {
    if (g.length === 1) { g[0].pin.classList.add('showlabel'); return; }
    if (g.some(x => x.pin.classList.contains('on')) && ENG.k > 6) { g.forEach(x => x.pin.classList.add('showlabel')); return; }
    g.forEach(x => x.pin.classList.add('clustered'));
    const cx = g.reduce((s, x) => s + parseFloat(x.pin.style.left), 0) / g.length;
    const cy = g.reduce((s, x) => s + parseFloat(x.pin.style.top), 0) / g.length;
    const c = document.createElement('button');
    c.type = 'button'; c.className = 'eng-cluster' + (g.some(x => x.pin.classList.contains('on')) ? ' on' : '');
    c.style.left = cx + '%'; c.style.top = cy + '%';
    c.textContent = g.length;
    c.dataset.engCluster = g.map(x => x.pin.dataset.engPin).join(',');
    c.setAttribute('aria-label', et(g.length + ' places: ', g.length + ' míst: ') + g.map(x => x.pin.getAttribute('aria-label')).join(', '));
    c.title = g.map(x => x.pin.getAttribute('aria-label')).join(', ');
    stage.appendChild(c);
  });
  // Label side: put a label on the left when another pin sits just to its right.
  const act2 = pts.filter(p => !p.pin.classList.contains('dim') && !p.pin.classList.contains('clustered'));
  act2.forEach(s => {
    const w = (s.pin.querySelector('.eng-pinlabel').offsetWidth || 60) + 6;
    const rightBusy = act2.some(o => o !== s && o.x > s.x && o.x - s.x < w + 10 && Math.abs(o.y - s.y) < 16);
    const leftBusy = act2.some(o => o !== s && o.x < s.x && s.x - o.x < w + 10 && Math.abs(o.y - s.y) < 16);
    s.pin.classList.toggle('lbl-left', rightBusy && !leftBusy);
  });
  // Labels: hide labels that would collide.
  const shown = Array.from(stage.querySelectorAll('.eng-pin.showlabel')).map(pin => ({ pin, x: parseFloat(pin.style.left) / 100 * sw * ENG.k, y: parseFloat(pin.style.top) / 100 * sh * ENG.k }));
  shown.sort((a, b) => (b.pin.classList.contains('on') - a.pin.classList.contains('on')) || (+b.pin.dataset.count - +a.pin.dataset.count));
  const placed = [];
  shown.forEach(s => {
    const w = (s.pin.querySelector('.eng-pinlabel').offsetWidth || 60) + 6;
    const left = s.pin.classList.contains('lbl-left');
    const r = left ? { l: s.x - 8 - w, r: s.x - 8, t: s.y - 9, b: s.y + 9 } : { l: s.x + 8, r: s.x + 8 + w, t: s.y - 9, b: s.y + 9 };
    // labels must not cover other pins or cluster bubbles
    const covers = act2.some(o => o !== s && o.x > r.l - 6 && o.x < r.r + 6 && o.y > r.t - 6 && o.y < r.b + 6) ||
      Array.from(stage.querySelectorAll('.eng-cluster')).some(c => { const cx = parseFloat(c.style.left) / 100 * sw * ENG.k, cy = parseFloat(c.style.top) / 100 * sh * ENG.k; return cx > r.l - 14 && cx < r.r + 14 && cy > r.t - 14 && cy < r.b + 14; });
    if (covers || placed.some(o => !(r.r < o.l || r.l > o.r || r.b < o.t || r.t > o.b))) s.pin.classList.add('hidelabel');
    else { s.pin.classList.remove('hidelabel'); placed.push(r); }
  });
}
function engRenderList() {
  const box = document.getElementById('eng-list'); if (!box) return;
  const visible = engFamilyPlaces();
  if (!visible.length) { box.innerHTML = '<p class="eng-empty">' + et('No places to show with the information currently switched on.', 'Se zapnutými informacemi nejsou k dispozici žádná místa.') + '</p>'; return; }
  box.innerHTML = ENG_REGIONS.filter(r => r.id !== 'england').map(r => {
    const ps = visible.filter(p => p.region === r.id);
    if (!ps.length) return '';
    return '<div class="eng-listgroup"><h4>' + esc(el_(r)) + '</h4>' + ps.map(p => {
      const evs = engPlaceEraFamilyEvents(p);
      const n = new Set(evs.map(e => e.pid)).size;
      return '<button type="button" class="eng-listitem' + (ENG.selected === p.id ? ' on' : '') + (evs.length ? '' : ' dim') + '" data-eng-place="' + p.id + '"><span>' + esc(el_(p.name)) + '</span><small>' + (evs.length ? n + ' · ' + esc(engYears(evs)) : et('not in this era', 'mimo toto období')) + '</small></button>';
    }).join('') + '</div>';
  }).join('');
}
function engRenderPanel() {
  const box = document.getElementById('eng-panel'); if (!box) return;
  const p = ENG_PLACES.find(x => x.id === ENG.selected);
  if (p && engPlaceEvents(p).length && !engPlaceFamilyEvents(p).length) {
    box.innerHTML = '<div class="eng-panelhead"><div><h3>' + esc(el_(p.name)) + '</h3><div class="eng-county">' + esc(el_(p.county)) + '</div></div>' +
      '<button type="button" class="btn small" data-eng-action="close" aria-label="' + et('Close', 'Zavřít') + '">×</button></div>' +
      '<p class="eng-note eng-famhidden">' + et('This place is hidden by the Family filter (' + engFamilyNames() + '). None of the people recorded here belong to the families switched on.',
        'Toto místo je skryto filtrem Rodina (' + engFamilyNames() + '). Nikdo ze zde zaznamenaných lidí nepatří k zapnutým rodinám.') + '</p>' +
      '<button type="button" class="btn small" data-eng-family="all">' + et('Show all families', 'Zobrazit všechny rodiny') + '</button>';
    return;
  }
  if (!p || !engPlaceEvents(p).length) {
    box.innerHTML = '<h3>' + et('Choose a place', 'Vyberte místo') + '</h3><p>' + et('Tap a pin on the map or a place in the list. You will see the ancestors recorded there, with years and occupations, and pictures that show the place and the era.',
      'Klepněte na špendlík na mapě nebo na místo v seznamu. Uvidíte předky, kteří jsou tam zaznamenáni, s roky a povoláními, a obrázky, které ukazují místo a dobu.') + '</p>' +
      '<p class="eng-small">' + et('Faded pins are places with no records in the chosen era. A number on the map groups places that are close together; tap it to zoom in. ??? marks an uncertain or probable link, as in the tree.',
      'Vybledlé špendlíky jsou místa bez záznamů ve zvoleném období. Číslo na mapě seskupuje místa blízko sebe; klepnutím přiblížíte. ??? označuje nejistou nebo pravděpodobnou vazbu, stejně jako v rodokmenu.') + '</p>';
    return;
  }
  const all = engPlaceFamilyEvents(p);
  const inEra = all.filter(engEraOf);
  const byPerson = new Map();
  all.forEach(e => { if (!byPerson.has(e.pid)) byPerson.set(e.pid, []); byPerson.get(e.pid).push(e); });
  const rows = Array.from(byPerson.entries()).sort((a, b) => Math.min(...a[1].map(e => e.y || 9999)) - Math.min(...b[1].map(e => e.y || 9999))).map(([pid, evs]) => {
    const outside = !evs.some(engEraOf);
    const yrs = engPersonYears(pid);
    return '<li class="eng-person' + (outside ? ' outside' : '') + '"><button type="button" class="plink eng-plink" data-pid="' + esc(pid) + '">' + esc(engPersonLabel(pid)) + '</button>' + (yrs ? ' <small class="eng-life">' + esc(yrs) + '</small>' : '') +
      '<ul class="eng-events">' + evs.map(e => '<li' + (engEraOf(e) ? '' : ' class="outside"') + '><span class="eng-yr">' + esc(e.y == null ? '' : (e.y2 ? e.y + '–' + e.y2 : String(e.y))) + '</span> ' + esc(el_(e.role)) +
        (e.occ ? ' · <i>' + esc(el_(e.occ)) + '</i>' : '') +
        ' <span class="eng-src ' + e.src + '">' + (e.src === 'family' ? et('Family info', 'Od rodiny') : et('Researched', 'Z výzkumu')) + '</span></li>').join('') + '</ul></li>';
  }).join('');
  let photos = '';
  if (engPhotosOn() && p.photos.length) {
    photos = '<h4>' + et('The place and the era', 'Místo a doba') + '</h4><div class="eng-photos">' + p.photos.map(k => {
      const ph = ENG_PHOTOS[k];
      const lic = ph.licenseUrl ? '<a href="' + esc(ph.licenseUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(ph.license) + '</a>' : esc(ph.license);
      return '<figure class="eng-photo"><button type="button" class="eng-enlarge" data-eng-photo="' + k + '" aria-label="' + et('Enlarge image', 'Zvětšit obrázek') + '"><img loading="lazy" decoding="async" src="' + esc(histAsset(ph.src)) + '" alt="' + esc(el_(ph.cap)) + '"></button>' +
        '<figcaption><span class="hist-desc">' + esc(el_(ph.cap)) + '</span><span class="hist-credit">' + esc(ph.credit) + ' · ' + lic + ' · <a href="' + esc(ph.source) + '" target="_blank" rel="noopener noreferrer">' + et('Source', 'Zdroj') + '</a></span></figcaption></figure>';
    }).join('') + '</div>';
  }
  box.innerHTML = '<div class="eng-panelhead"><div><h3>' + esc(el_(p.name)) + '</h3><div class="eng-county">' + esc(el_(p.county)) + (engYears(all) ? ' · ' + esc(engYears(all)) : '') + '</div></div>' +
    '<button type="button" class="btn small" data-eng-action="close" aria-label="' + et('Close', 'Zavřít') + '">×</button></div>' +
    '<p class="eng-blurb">' + esc(el_(p.blurb)) + '</p>' +
    (!inEra.length ? '<p class="eng-note">' + et('No records here in the chosen era; all records for this place are shown.', 'Ve zvoleném období zde nejsou žádné záznamy; zobrazeny jsou všechny záznamy k tomuto místu.') + '</p>' : '') +
    '<h4>' + et('Family recorded here', 'Rodina zaznamenaná zde') + ' (' + byPerson.size + ')</h4><ul class="eng-people">' + rows + '</ul>' + photos;
}

/* ---------- map view ---------- */
function engFitStage() {
  const vp = document.getElementById('eng-viewport'), st = document.getElementById('eng-stage');
  if (!vp || !st) return;
  const vw = vp.clientWidth, vh = vp.clientHeight;
  if (!vw || !vh) return;
  const fit = Math.min(vw / ENG_W, vh / ENG_H);
  st.style.width = ENG_W * fit + 'px';
  st.style.height = ENG_H * fit + 'px';
  ENG.fit = fit;
  engApply();
}

// County, country and sea names are drawn as HTML labels above the map, so they stay the same size and sharp at every zoom.
let ENG_BASE_LABELS = [];
function engScaleBaseLabels() {
  const vp = document.getElementById('eng-viewport'), st = document.getElementById('eng-stage');
  const layer = document.getElementById('eng-baselabels');
  if (!vp || !st || !layer || !st.offsetWidth) return;
  const sw = st.offsetWidth, sh = st.offsetHeight, vw = vp.clientWidth, vh = vp.clientHeight;
  layer.querySelectorAll('span').forEach((el, i) => {
    const L = ENG_BASE_LABELS[i]; if (!L) return;
    const x = ENG.tx + L.x / ENG_W * sw * ENG.k;
    const y = ENG.ty + L.y / ENG_H * sh * ENG.k;
    el.style.left = x.toFixed(1) + 'px';
    el.style.top = y.toFixed(1) + 'px';
    el.hidden = x < -40 || y < -20 || x > vw + 40 || y > vh + 20;
  });
}
function engInlineBase() {
  const img = document.getElementById('eng-base');
  if (!img || img.tagName.toLowerCase() !== 'img' || img.dataset.loading) return;
  img.dataset.loading = '1';
  fetch(img.src).then(r => r.ok ? r.text() : Promise.reject(r.status)).then(txt => {
    const doc = new DOMParser().parseFromString(txt, 'image/svg+xml');
    const svg = doc.documentElement;
    if (!svg || svg.nodeName.toLowerCase() !== 'svg') return;
    svg.id = 'eng-base';
    svg.setAttribute('aria-hidden', 'true');
    svg.removeAttribute('width'); svg.removeAttribute('height');
    ENG_BASE_LABELS = Array.from(svg.querySelectorAll('text')).map(t => ({ x: +t.getAttribute('x'), y: +t.getAttribute('y'), text: t.textContent, cls: t.getAttribute('class') || '' }));
    svg.querySelectorAll('text').forEach(t => t.remove());
    const cur = document.getElementById('eng-base');
    if (cur && cur.tagName.toLowerCase() === 'img') cur.replaceWith(document.importNode(svg, true));
    const vp = document.getElementById('eng-viewport');
    let layer = document.getElementById('eng-baselabels');
    if (!layer && vp) {
      layer = document.createElement('div');
      layer.id = 'eng-baselabels';
      layer.setAttribute('aria-hidden', 'true');
      vp.appendChild(layer);
    }
    if (layer) layer.innerHTML = ENG_BASE_LABELS.map(L => '<span class="' + esc(L.cls) + '">' + esc(L.text) + '</span>').join('');
    engScaleBaseLabels();
  }).catch(() => { const cur = document.getElementById('eng-base'); if (cur) delete cur.dataset.loading; });
}

function engApply(animate) {
  const vp = document.getElementById('eng-viewport'), st = document.getElementById('eng-stage');
  if (!vp || !st || !st.offsetWidth) return;
  const vw = vp.clientWidth, vh = vp.clientHeight, sw = st.offsetWidth, sh = st.offsetHeight;
  const w = sw * ENG.k, h = sh * ENG.k;
  // keep the map covering the viewport where possible
  if (w <= vw) ENG.tx = (vw - w) / 2; else ENG.tx = Math.min(0, Math.max(vw - w, ENG.tx));
  if (h <= vh) ENG.ty = (vh - h) / 2; else ENG.ty = Math.min(0, Math.max(vh - h, ENG.ty));
  st.classList.toggle('animate', !!animate);
  st.style.transform = 'translate(' + ENG.tx + 'px,' + ENG.ty + 'px) scale(' + ENG.k + ')';
  st.style.setProperty('--inv', String(1 / ENG.k));
  const z = document.getElementById('eng-zoom'); if (z) z.textContent = Math.round(ENG.k * 100) + '%';
  engCluster();
  engScaleBaseLabels();
}
function engZoomAt(factor, sx, sy, animate) {
  const vp = document.getElementById('eng-viewport'); if (!vp) return;
  const k2 = Math.max(1, Math.min(40, ENG.k * factor));
  if (sx == null) { sx = vp.clientWidth / 2; sy = vp.clientHeight / 2; }
  const mx = (sx - ENG.tx) / ENG.k, my = (sy - ENG.ty) / ENG.k;
  ENG.k = k2;
  ENG.tx = sx - mx * k2; ENG.ty = sy - my * k2;
  engApply(animate);
}
function engFitBox(box, animate) {
  const vp = document.getElementById('eng-viewport'), st = document.getElementById('eng-stage');
  if (!vp || !st || !st.offsetWidth) return;
  const vw = vp.clientWidth, vh = vp.clientHeight, sw = st.offsetWidth, sh = st.offsetHeight;
  if (!box) { ENG.k = 1; ENG.tx = 0; ENG.ty = 0; engApply(animate); return; }
  const [x1, y1] = engXY({ lon: box[0], lat: box[3] }), [x2, y2] = engXY({ lon: box[2], lat: box[1] });
  const bw = (x2 - x1) / ENG_W * sw, bh = (y2 - y1) / ENG_H * sh;
  // automatic framing never goes closer than ENG_AUTO_MAX, so the surrounding counties and coast stay in view
  ENG.k = Math.max(1, Math.min(ENG_AUTO_MAX, Math.min(vw / bw, vh / bh) * 0.92));
  const cx = (x1 + x2) / 2 / ENG_W * sw, cy = (y1 + y2) / 2 / ENG_H * sh;
  ENG.tx = vw / 2 - cx * ENG.k; ENG.ty = vh / 2 - cy * ENG.k;
  engApply(animate);
}
// Automatic framing (region buttons, place clicks, clusters, era changes) stops at this zoom, so the view stays
// wide and readable: roughly the south of England with neighbouring counties and the coast. Manual +, wheel,
// pinch and double-click can still zoom in closer (up to 40x), and "All England" returns to the whole map.
const ENG_AUTO_MAX = 2.4;
const ENG_PLACE_ZOOM = 2.2;
function engGoRegion(id, animate) {
  const r = ENG_REGIONS.find(x => x.id === id) || ENG_REGIONS[0];
  ENG.region = r.id;
  document.querySelectorAll('[data-eng-region]').forEach(b => { const on = b.dataset.engRegion === r.id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
  engFitBox(r.box, animate !== false);
}
function engZoomToPlace(p, animate) {
  const vp = document.getElementById('eng-viewport'), st = document.getElementById('eng-stage');
  if (!vp || !st || !st.offsetWidth) return;
  const [x, y] = engXY(p);
  // frame the place at a readable regional zoom (never closer than the automatic cap), whatever the previous zoom
  ENG.k = Math.min(ENG_AUTO_MAX, ENG_PLACE_ZOOM);
  const sw = st.offsetWidth, sh = st.offsetHeight;
  ENG.tx = vp.clientWidth / 2 - x / ENG_W * sw * ENG.k;
  ENG.ty = vp.clientHeight / 2 - y / ENG_H * sh * ENG.k;
  ENG.region = '';
  document.querySelectorAll('[data-eng-region]').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); });
  engApply(animate !== false);
}
function engSelect(id, opts) {
  opts = opts || {};
  ENG.selected = id;
  const p = ENG_PLACES.find(x => x.id === id);
  engRenderPanel();
  engRenderList();
  engUpdatePins();
  if (p && opts.zoom !== false) engZoomToPlace(p);
  if (opts.scrollPanel) {
    const panel = document.getElementById('eng-panel');
    if (panel && window.innerWidth < 900) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
function engRefresh() {
  const host = document.getElementById('england');
  if (!host || !host.dataset.ready) return;
  engRender();
  engApply();
}

function engBindMap() {
  const vp = document.getElementById('eng-viewport'); if (!vp || vp.dataset.bound) return;
  vp.dataset.bound = '1';
  const pts = new Map();
  let drag = null, pinch = null, moved = false;
  vp.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!e.target.closest('button')) { try { vp.setPointerCapture(e.pointerId); } catch (_) {} }
    if (pts.size === 1) { drag = { x: e.clientX, y: e.clientY, tx: ENG.tx, ty: ENG.ty, pin: e.target.closest('button') }; moved = false; vp.classList.add('dragging'); }
    else if (pts.size === 2) {
      const [a, b] = Array.from(pts.values());
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), k: ENG.k };
      drag = null;
    }
  });
  vp.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pts.size === 2) {
      const [a, b] = Array.from(pts.values());
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const r = vp.getBoundingClientRect();
      const mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
      const k2 = Math.max(1, Math.min(40, pinch.k * d / pinch.d));
      const px = (mx - ENG.tx) / ENG.k, py = (my - ENG.ty) / ENG.k;
      ENG.k = k2; ENG.tx = mx - px * k2; ENG.ty = my - py * k2;
      engApply(false); moved = true;
      return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 4) moved = true;
    if (!moved) return;
    ENG.tx = drag.tx + dx; ENG.ty = drag.ty + dy;
    engApply(false);
  });
  const end = e => {
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch = null;
    if (drag && !moved && drag.pin) {
      const pin = drag.pin;
      if (pin.dataset.engPin) engSelect(pin.dataset.engPin, { scrollPanel: true });
      else if (pin.dataset.engCluster) engZoomCluster(pin.dataset.engCluster.split(','));
    }
    drag = null; vp.classList.remove('dragging');
  };
  vp.addEventListener('pointerup', end); vp.addEventListener('pointercancel', e => { pts.delete(e.pointerId); drag = null; pinch = null; vp.classList.remove('dragging'); });
  vp.addEventListener('dblclick', e => { if (e.target.closest('button')) return; const r = vp.getBoundingClientRect(); engZoomAt(1.8, e.clientX - r.left, e.clientY - r.top, true); });
  vp.addEventListener('wheel', e => {
    e.preventDefault();
    const r = vp.getBoundingClientRect();
    engZoomAt(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX - r.left, e.clientY - r.top, false);
  }, { passive: false });
}
function engZoomCluster(ids) {
  const ps = ids.map(id => ENG_PLACES.find(p => p.id === id)).filter(Boolean);
  if (!ps.length) return;
  const xs = ps.map(p => p.lon), ys = ps.map(p => p.lat);
  const pad = 0.012;
  const box = [Math.min(...xs) - pad, Math.min(...ys) - pad * 0.7, Math.max(...xs) + pad, Math.max(...ys) + pad * 0.7];
  const before = ENG.k;
  engFitBox(box, true);
  if (ENG.k < before * 1.3) {
    // places on top of each other: zoom in a step, but never past the automatic cap
    ENG.k = Math.min(ENG_AUTO_MAX, Math.max(ENG.k, before * 1.6));
    engFitBoxKeepCentre(ps);
  }
}
function engFitBoxKeepCentre(ps) {
  const vp = document.getElementById('eng-viewport'), st = document.getElementById('eng-stage');
  const lon = ps.reduce((s, p) => s + p.lon, 0) / ps.length, lat = ps.reduce((s, p) => s + p.lat, 0) / ps.length;
  const [x, y] = engXY({ lon, lat });
  ENG.tx = vp.clientWidth / 2 - x / ENG_W * st.offsetWidth * ENG.k;
  ENG.ty = vp.clientHeight / 2 - y / ENG_H * st.offsetHeight * ENG.k;
  engApply(true);
}
// After an era change, re-frame so the map is always viewable without pressing "All England":
// keep the chosen region, otherwise show the places that have records in the new era.
function engFrameEra() {
  const region = ENG_REGIONS.find(x => x.id === ENG.region);
  if (region && region.box) { engFitBox(region.box, true); return; }
  const ps = engFamilyPlaces().filter(p => engPlaceEraFamilyEvents(p).length);
  if (ps.length < 2) { engFitBox(null, true); return; }
  const lons = ps.map(p => p.lon), lats = ps.map(p => p.lat);
  const box = [Math.min(...lons) - 0.6, Math.min(...lats) - 0.4, Math.max(...lons) + 0.6, Math.max(...lats) + 0.4];
  // if the era's places span most of the country, just show all of England
  const [x1, y1] = engXY({ lon: box[0], lat: box[3] }), [x2, y2] = engXY({ lon: box[2], lat: box[1] });
  if ((x2 - x1) / ENG_W > 0.6 || (y2 - y1) / ENG_H > 0.6) { engFitBox(null, true); return; }
  engFitBox(box, true);
}
function engRefreshFamily() {
  const row = document.getElementById('eng-famrow');
  if (row) { const tmp = document.createElement('div'); tmp.innerHTML = engFamilyChipsHtml(); if (tmp.firstElementChild) row.replaceWith(tmp.firstElementChild); }
  const visible = engFamilyPlaces();
  const c = document.getElementById('eng-count');
  if (c) c.textContent = engCountText(visible.filter(p => engPlaceEraFamilyEvents(p).length).length, new Set(visible.flatMap(p => engPlaceEraFamilyEvents(p).map(x => x.pid))).size);
  engUpdatePins();
  engRenderList();
  engRenderPanel();
  engFrameEra();
}
function engShow() {
  const host = document.getElementById('england'); if (!host) return;
  if (!host.dataset.ready) { host.dataset.ready = '1'; ENG.fitted = false; engRender(); }
  else { engFitStage(); engApply(); }
}

document.addEventListener('click', e => {
  const photo = e.target.closest('[data-eng-photo]');
  if (photo) {
    const ph = ENG_PHOTOS[photo.dataset.engPhoto];
    if (ph) {
      const lic = ph.licenseUrl ? '<a href="' + esc(ph.licenseUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(ph.license) + '</a>' : esc(ph.license);
      histOpenImage(histAsset(ph.src), el_(ph.cap), '<span class="hist-desc">' + esc(el_(ph.cap)) + '</span><span class="hist-credit">' + esc(ph.credit) + ' · ' + lic + ' · <a href="' + esc(ph.source) + '" target="_blank" rel="noopener noreferrer">Source</a></span>');
    }
    return;
  }
  const host = e.target.closest('#england'); if (!host) return;
  const lang = e.target.closest('[data-eng-lang]');
  if (lang) { ENG.lang = lang.dataset.engLang; try { localStorage.setItem('ft_eng_lang', ENG.lang); } catch (_) {} engRender(); engApply(); return; }
  const era = e.target.closest('[data-eng-era]');
  if (era) {
    ENG.era = era.dataset.engEra;
    host.querySelectorAll('[data-eng-era]').forEach(b => { const on = b.dataset.engEra === ENG.era; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    const visible = engFamilyPlaces();
    const c = document.getElementById('eng-count');
    if (c) c.textContent = engCountText(visible.filter(p => engPlaceEraFamilyEvents(p).length).length, new Set(visible.flatMap(p => engPlaceEraFamilyEvents(p).map(x => x.pid))).size);
    engUpdatePins(); engRenderList(); engRenderPanel();
    engFrameEra();
    return;
  }
  const fam = e.target.closest('[data-eng-family]');
  if (fam) {
    const id = fam.dataset.engFamily;
    if (id === 'all') ENG.families = null; else engToggleFamily(id);
    engRefreshFamily();
    return;
  }
  const reg = e.target.closest('[data-eng-region]');
  if (reg) { engGoRegion(reg.dataset.engRegion, true); return; }
  const item = e.target.closest('[data-eng-place]');
  if (item) { engSelect(item.dataset.engPlace, { scrollPanel: false }); return; }
  const act = e.target.closest('[data-eng-action]');
  if (act) {
    const a = act.dataset.engAction;
    if (a === 'in') engZoomAt(1.5, null, null, true);
    else if (a === 'out') engZoomAt(1 / 1.5, null, null, true);
    else if (a === 'fit') engGoRegion('england', true);
    else if (a === 'close') { ENG.selected = null; engRenderPanel(); engRenderList(); engUpdatePins(); }
  }
});
window.addEventListener('resize', () => { if (document.getElementById('eng-viewport')) { engFitStage(); } });
