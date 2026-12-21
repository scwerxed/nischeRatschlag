// Kuratierte Ziel-Listen der Themenseiten – zentral, damit sowohl die Seite
// selbst als auch der Rückwärts-Index in `themenseiten.ts` sie nutzen kann.
// Jeder Slug muss in `posts.ts` existieren.

// Kuratierte Ziele mit Hitze-Begründung, gruppiert nach Kühl-Faktor.
export const HITZE_GROUPS: { title: string; note: string; picks: { slug: string; warum: string }[] }[] = [
  {
    title: 'Kühle Klammen, Höhlen & Wasserfälle',
    note: 'In Schluchten und Höhlen hat es oft 15–20 °C weniger als draußen – die natürlichste Klimaanlage des Landes.',
    picks: [
      { slug: 'eisriesenwelt-werfen', warum: 'In der größten Eishöhle der Welt hat es konstant um 0 °C – Jacke nicht vergessen.' },
      { slug: 'liechtensteinklamm', warum: 'Enge Schlucht, Sprühnebel und Schatten – angenehm kühl selbst an Hitzetagen.' },
      { slug: 'wasserlochklamm-palfau', warum: 'Wasserfälle und schattiger Steig durch die Klamm.' },
      { slug: 'lurgrotte-tropfsteinhoehle-steiermark', warum: 'Konstant um 10 °C in der größten Tropfsteinhöhle Österreichs.' },
      { slug: 'krimmler-wasserfaelle', warum: 'Der Sprühnebel der 380-m-Fälle kühlt die Luft am Wasserfallweg spürbar ab.' },
      { slug: 'salzwelten-hallein-duerrnberg', warum: 'Tief im Berg bleibt es kühl – Ausflug und Abkühlung in einem.' },
    ],
  },
  {
    title: 'Höhenluft: über 1.500 m ist es kühler',
    note: 'Pro 1.000 Höhenmeter sinkt die Temperatur um rund 6 °C – oben wandert es sich auch im Hochsommer angenehm.',
    picks: [
      { slug: 'stubaital-stubaier-gletscher', warum: 'Auf über 3.000 m liegt selbst im Juli Schnee.' },
      { slug: 'hintertuxer-gletscher', warum: 'Ganzjahres-Gletscher – Winterluft mitten im Sommer.' },
      { slug: 'dachstein-gletscher-skywalk', warum: 'Gletscherluft und Fernblick statt Tal-Hitze.' },
      { slug: 'luenersee-wandern', warum: 'Uferrundweg auf knapp 2.000 m – frische Bergluft garantiert.' },
      { slug: 'grossglockner-tagesausflug', warum: 'Hochalpenstraße bis über 2.500 m – oben weht immer ein kühler Wind.' },
      { slug: 'giglachseen-schladminger-tauern', warum: 'Hochgelegene Bergseen mit erfrischend kaltem Wasser.' },
    ],
  },
  {
    title: 'Wasser direkt vor der Tür',
    note: 'Wenn schon Hitze, dann mit Abkühlung in Reichweite: Ziele, bei denen der Sprung ins Wasser dazugehört.',
    picks: [
      { slug: 'weissensee-kaernten-geheimtipp', warum: 'Bergsee auf 930 m mit Trinkwasserqualität – erfrischend statt badewannenwarm.' },
      { slug: 'achensee-tirol', warum: 'Alpin-frisches Wasser, dazu kühlender Talwind.' },
      { slug: 'plansee-tirol-baden', warum: 'Stiller, kühler Bergsee – der Fjord Tirols.' },
      { slug: 'gosausee-dachstein-spiegelung', warum: 'Früh starten: schattiger Uferweg + kaltes Gletscherwasser.' },
      { slug: 'alte-donau-baden-wien', warum: 'Abkühlung ohne Anreise – mitten in Wien, mit der U-Bahn erreichbar.' },
      { slug: 'donauinsel-wien', warum: 'Kilometerlange Gratis-Ufer: Wer eine ruhige Stelle sucht, geht einfach weiter die Insel entlang.' },
      { slug: 'attersee-baden', warum: 'Tiefes, klares Wasser, das auch im Hochsommer frisch bleibt.' },
    ],
  },
];

// Kuratierte Aussichtsziele, gruppiert nach Art des "Aufstiegs".
export const AUSSICHT_GROUPS: { title: string; note: string; picks: { slug: string; warum: string }[] }[] = [
  {
    title: 'Seilbahn hoch, Aussicht sofort',
    note: 'Bergbahnen nehmen dir den kompletten Aufstieg ab. Oben wartet meist ein Gasthaus mit Terrasse – mehr braucht es nicht für einen guten Tag.',
    picks: [
      { slug: 'rax-seilbahn', warum: 'Österreichs älteste Personenseilbahn bringt dich aufs sanfte Hochplateau – oben genügen flache Wege.' },
      { slug: 'schoeckl-graz-hausberg', warum: 'Grazer Hausberg per Seilbahn: Rundblick über die Steiermark ohne einen einzigen Höhenmeter zu Fuß.' },
      { slug: 'untersberg-salzburg', warum: 'In Minuten von Salzburg-Nähe auf über 1.800 m – der Blick reicht weit über Stadt und Alpenvorland.' },
      { slug: 'dachstein-krippenstein', warum: 'Mehrsektionen-Seilbahn hinauf zum „5fingers"-Aussichtssteg mit Blick über den Hallstätter See.' },
      { slug: 'kitzsteinhorn-kaprun', warum: 'Gletscherwelt und Aussichtsplattform auf rund 3.000 m, komplett per Bahn erschlossen.' },
      { slug: 'hintertuxer-gletscher', warum: 'Ganzjahres-Gletscher – Hochgebirgspanorama auch dann, wenn Wandern keine Option ist.' },
      { slug: 'luenersee-wandern', warum: 'Die Bahn bringt dich direkt an den Seespiegel auf knapp 2.000 m; der Uferweg ist flach.' },
      { slug: 'festung-kufstein', warum: 'Standseilbahn statt Burgberg-Aufstieg – Innblick und Altstadtpanorama inklusive.' },
      { slug: 'karren-dornbirn', warum: 'Aus der Dornbirner Innenstadt in wenigen Minuten hinauf – Blick über Rheintal, Bodensee und die Schweizer Berge.' },
    ],
  },
  {
    title: 'Panoramastraßen: Aussicht ab dem Parkplatz',
    note: 'Hier fährst du direkt in die Höhe. Beachte: Diese Straßen sind in der Regel mautpflichtig und im Winter gesperrt – Öffnungszeitraum und Tarife vorab beim Betreiber prüfen.',
    picks: [
      { slug: 'grossglockner-tagesausflug', warum: 'Die Hochalpenstraße führt bis über 2.500 m; an der Kaiser-Franz-Josefs-Höhe steht man hoch über der Pasterze, dem größten Gletscher Österreichs.' },
      { slug: 'nockalmstrasse-panoramastrasse', warum: 'Sanfte Nockberge-Kuppen, viele Parkbuchten mit Aussicht – Panorama fast ohne Aussteigen.' },
      { slug: 'silvretta-hochalpenstrasse', warum: 'Serpentinen zum Stausee auf über 2.000 m mit Blick auf die Gletscher der Silvretta.' },
      { slug: 'villacher-alpe-dobratsch-wanderung', warum: 'Die Alpenstraße führt weit hinauf; von den oberen Parkplätzen ist es nur noch ein kurzer Weg zur Aussicht.' },
      { slug: 'gaisberg-salzburg-aussicht', warum: 'Salzburgs Hausberg ist bis fast zum Gipfel befahrbar – der beste Stadtblick mit minimalem Aufwand.' },
    ],
  },
  {
    title: 'Aussichtstürme & Plattformen',
    note: 'Gebaute Aussicht: Lift oder kurze Treppe, dafür ein Rundumblick, den man sich sonst erwandern müsste.',
    picks: [
      { slug: 'pyramidenkogel-woerthersee', warum: 'Höchster Holzaussichtsturm der Welt mit Lift – Rundblick über den Wörthersee und die Karawanken.' },
      { slug: 'dachstein-gletscher-skywalk', warum: 'Hängebrücke, Skywalk und „Treppe ins Nichts" direkt bei der Bergstation.' },
      { slug: 'hallstatt-salzkammergut', warum: 'Der Skywalk „Welterbeblick" ist per Schrägaufzug erreichbar – der berühmteste Blick des Salzkammerguts.' },
      { slug: 'geschriebenstein-wandern-burgenland', warum: 'Aussichtsturm auf dem höchsten Punkt des Burgenlands, über kurze Waldwege erreichbar.' },
    ],
  },
  {
    title: 'Kurze Wege, große Wirkung',
    note: 'Kein Lift nötig – hier stimmt einfach das Verhältnis: wenig Höhenmeter, viel Landschaft. Gut für Familien und alle, die es gemütlich mögen.',
    picks: [
      { slug: 'schneeberg-wandern', warum: 'Die Zahnradbahn erledigt den Aufstieg; oben reicht eine kurze Plateaurunde für alpines Panorama.' },
      { slug: 'gosausee-dachstein-spiegelung', warum: 'Flacher Uferweg, und der Dachstein spiegelt sich im See – eines der schönsten Motive Österreichs.' },
      { slug: 'wienerwald-wandern', warum: 'Kahlenberg und Leopoldsberg sind mit Bus erreichbar, der Blick über Wien beginnt am Parkplatz.' },
      { slug: 'maria-woerth-woerthersee', warum: 'Die Halbinsel-Kirche liegt eben am Ufer – Postkartenblick über den See ohne jeden Anstieg.' },
      { slug: 'stift-goettweig', warum: 'Mit dem Auto bis zum Stift auf dem Berg – von der Restaurant-Terrasse reicht der Blick über Kremstal, Donau und Wachau.' },
    ],
  },
];

// Kuratierte Schlechtwetter-Ziele, gruppiert danach, wie gut sie Regen vertragen.
export const REGEN_GROUPS: { title: string; note: string; picks: { slug: string; warum: string }[] }[] = [
  {
    title: 'Komplett drinnen: Thermen & Wasserwelten',
    note: 'Der klassische Regentag-Retter – warmes Wasser, Dampf und Ruhe, während es draußen schüttet. Familien planen am besten einen halben bis ganzen Tag ein.',
    picks: [
      { slug: 'therme-loipersdorf-steiermark', warum: 'Große Thermenlandschaft mit Sauna- und Familienbereich – ein Regentag vergeht hier schnell.' },
      { slug: 'rogner-bad-blumau-therme', warum: 'Hundertwasser-Architektur als Sehenswürdigkeit für sich – schauen und baden zugleich.' },
      { slug: 'therme-lutzmannsburg', warum: 'Stark auf Familien mit kleinen Kindern ausgelegt, viel überdachter Wasserspaß.' },
      { slug: 'bad-kleinkirchheim-therme-ski', warum: 'Thermalwasser mit Bergblick – funktioniert bei Regen genauso wie bei Sonne.' },
    ],
  },
  {
    title: 'Unter Tage: Höhlen & Bergwerke',
    note: 'Im Berg ist das Wetter egal. Wichtig: Drinnen ist es dauerhaft kühl (oft um 10 °C oder darunter) – warme Jacke und feste Schuhe gehören auch im Hochsommer ins Gepäck.',
    picks: [
      { slug: 'eisriesenwelt-werfen', warum: 'Die größte Eishöhle der Welt – der Zustieg ist allerdings im Freien, Regenjacke einpacken.' },
      { slug: 'lurgrotte-tropfsteinhoehle-steiermark', warum: 'Führung durch die größte Tropfsteinhöhle Österreichs, weitgehend wettergeschützt.' },
      { slug: 'salzwelten-hallein-duerrnberg', warum: 'Rutschen, Grubenbahn und Salzsee tief im Berg – klassischer Familien-Plan-B.' },
      { slug: 'erzberg-eisenerz-steiermark', warum: 'Schaubergwerk unter Tage; die Fahrt mit dem Riesen-Muldenkipper ist dagegen im Freien.' },
    ],
  },
  {
    title: 'Kultur im Trockenen: Burgen, Stifte & Museen',
    note: 'Innenräume mit Substanz – gut für zwei bis drei Stunden. Bei vielen Burgen liegen Höfe und Zuwege im Freien, ein Schirm schadet also nie.',
    picks: [
      { slug: 'stift-admont-bibliothek', warum: 'Die größte Klosterbibliothek der Welt plus Museen – viel Programm komplett drinnen.' },
      { slug: 'stift-melk', warum: 'Bibliothek, Marmorsaal und Stiftskirche; nur der Park will trockenes Wetter.' },
      { slug: 'schloss-eggenberg-graz', warum: 'Prunkräume und Museen unter einem Dach, gut mit der Grazer Altstadt kombinierbar.' },
      { slug: 'burg-hochosterwitz-ausflug', warum: 'Sehr fotogen, aber Achtung: Der Aufstieg über die 14 Tore verläuft im Freien.' },
      { slug: 'burg-hohenwerfen', warum: 'Innenräume und Museum im Trockenen – die Greifvogelschau findet draußen statt.' },
      { slug: 'festung-kufstein', warum: 'Über die Standseilbahn hinauf, viel Ausstellung im Inneren der Festung.' },
      { slug: 'riegersburg-burg-ausflug', warum: 'Burgmuseum plus Schokoladen- und Haubenmanufaktur im Tal als Schlechtwetter-Reserve.' },
      { slug: 'eisenstadt-schloss-esterhazy', warum: 'Schlossräume und Haydnsaal – kompakter Kulturausflug für einen Regenvormittag.' },
      { slug: 'stift-klosterneuburg', warum: 'Verduner Altar und Kaiserzimmer komplett drinnen, direkt vor den Toren Wiens – kein Auto nötig.' },
      { slug: 'stift-st-florian', warum: 'Prunkräume, Bibliothek, Basilika und Bruckners Gruft – alles drinnen, nur eine knappe halbe Stunde von Linz.' },
      { slug: 'stift-goettweig', warum: 'Kaiserstiege mit Troger-Fresko und Museum im Kaisertrakt liegen drinnen – nur der Terrassenblick über die Wachau braucht klare Sicht.' },
    ],
  },
  {
    title: 'Erlebniswelten für Familien',
    note: 'Wenn Kinder dabei sind und der Tag gerettet werden muss: Ziele, bei denen der Großteil überdacht ist.',
    picks: [
      { slug: 'swarovski-kristallwelten', warum: 'Die Wunderkammern sind komplett drinnen; Garten und Spielturm liegen im Freien.' },
      { slug: 'minimundus-klagenfurt', warum: 'Die Modelle stehen im Freien, aber die Indoor-Ausstellung (rund 1.500 m², mit 4D-Kino) füllt laut Betreiber etwa eine Stunde – für einen verregneten Nachmittag, nicht für einen ganzen Tag.' },
      { slug: 'haus-des-meeres-wien', warum: 'Haie, Krokodile und Tropenhaus auf vielen Stockwerken im Flakturm – komplett drinnen. An Regenwochenenden aber entsprechend voll.' },
    ],
  },
  {
    title: 'Städte bei Regen',
    note: 'Altstädte mit Arkaden, Passagen, Kaffeehäusern und Museen in Gehweite – da lässt sich ein Guss gut aussitzen.',
    picks: [
      { slug: 'graz-altstadt-sehenswuerdigkeiten', warum: 'Landhaushof, Passagen und Museen liegen dicht beieinander – kurze Wege zwischen Trockenzonen.' },
      { slug: 'innsbruck-sehenswuerdigkeiten', warum: 'Goldenes Dachl, Hofburg und Museen kompakt in der Altstadt.' },
      { slug: 'salzburg-stadt-altstadt', warum: 'Getreidegasse, Festung und Museen – Salzburg ist Regen gewohnt.' },
      { slug: 'wien-schoenbrunn', warum: 'Prunkräume, Palmenhaus und Wagenburg als Innenprogramm, wenn der Park ausfällt.' },
      { slug: 'wien-stephansdom-altstadt', warum: 'Dom, Katakomben und die Kaffeehäuser ringsum – Wiens bester Regentag-Klassiker.' },
      { slug: 'museumsquartier-wien', warum: 'Mehrere Museen auf einem Areal, dazwischen überdachte Arkaden – ein ganzer Regentag ohne Umsteigen.' },
      { slug: 'schloss-belvedere-wien', warum: 'Klimt-Sammlung im Oberen Belvedere; der Garten geht auch bei Nieselwetter.' },
      { slug: 'hofburg-schatzkammer-wien', warum: 'Kaiserappartements und Schatzkammer sind reines Innenprogramm mitten in der Innenstadt.' },
      { slug: 'hundertwasserhaus-kunsthauswien', warum: 'Die Fassade wirkt bei jedem Wetter, das KunstHausWien daneben ist reines Innenprogramm.' },
      { slug: 'linz-ausflug', warum: 'Ars Electronica Center und Lentos liegen zentral – Linz punktet gerade bei Schlechtwetter.' },
      { slug: 'klagenfurt-stadtfuehrung', warum: 'Kompakte Altstadt mit Innenhöfen und Lokalen, gut als Wörthersee-Ersatzprogramm.' },
    ],
  },
  {
    title: 'Wasserfälle & Klammen – bei Regen oft am schönsten',
    note: '⚠️ Wichtig: Klammen und Wasserfallwege können bei Starkregen wegen Steinschlag oder Hochwasser gesperrt werden. Vorab die Betreiber-Seite prüfen und bei Gewitter grundsätzlich verzichten. Bei leichtem Regen dagegen führen die Fälle am meisten Wasser.',
    picks: [
      { slug: 'krimmler-wasserfaelle', warum: 'Nach Regen besonders gewaltig – Regenjacke sowieso nötig, der Sprühnebel macht ohnehin nass.' },
      { slug: 'liechtensteinklamm', warum: 'Die enge Schlucht wirkt bei feuchtem Wetter noch dramatischer. Sperren vorab prüfen.' },
      { slug: 'wasserlochklamm-palfau', warum: 'Steg und Wasserfälle direkt am Weg; bei starkem Regen kann gesperrt werden.' },
    ],
  },
];

// Kuratierte Zeitfenster – „zeit“ ist die realistische Gesamtdauer vor Ort.
export const DAUER_GROUPS: { title: string; note: string; picks: { slug: string; zeit: string }[] }[] = [
  {
    title: 'Unter 2 Stunden',
    note: 'Schnell hin, kurz staunen, ohne Stress zurück – ideal für spontane Lücken im Tag.',
    picks: [
      { slug: 'pyramidenkogel-woerthersee', zeit: '1–2 Std. inkl. Turm & Rutsche' },
      { slug: 'liechtensteinklamm', zeit: 'ca. 1,5 Std. inkl. Klammweg' },
      { slug: 'gaisberg-salzburg-aussicht', zeit: 'mit dem Bus hinauf: Gipfelrunde in 1 Std.' },
      { slug: 'alte-donau-baden-wien', zeit: 'Abendbad ab 1 Std.' },
      { slug: 'krimmler-wasserfaelle', zeit: 'Unterer Fall: ca. 1 Std. hin und zurück' },
    ],
  },
  {
    title: 'Ein halber Tag',
    note: 'Vormittag oder Nachmittag – genug Zeit für ein echtes Erlebnis samt Einkehr.',
    picks: [
      { slug: 'gruener-see-tragoess', zeit: 'Rundweg + Anfahrt ≈ 4–5 Std.' },
      { slug: 'luenersee-wandern', zeit: 'Bahn + Seerunde ≈ 4 Std.' },
      { slug: 'burg-hochosterwitz-ausflug', zeit: 'Aufstieg + Burg ≈ 3 Std.' },
      { slug: 'stift-melk', zeit: 'Führung + Stiftspark ≈ 3–4 Std.' },
      { slug: 'traunsee-gmunden', zeit: 'Stadt + Seepromenade ≈ 4 Std.' },
      { slug: 'schloss-eggenberg-graz', zeit: 'Prunkräume + Park ≈ 3 Std.' },
      { slug: 'minimundus-klagenfurt', zeit: 'Park 1,5–3 Std. + Indoor ≈ 1 Std.' },
    ],
  },
  {
    title: 'Ein ganzer Tag',
    note: 'Früh los, spät zurück – diese Ziele füllen einen Tag, ohne dass Langeweile aufkommt.',
    picks: [
      { slug: 'hallstatt-salzkammergut', zeit: 'Ort + Salzwelten + Skywalk' },
      { slug: 'grossglockner-tagesausflug', zeit: 'Hochalpenstraße mit Stopps' },
      { slug: 'wachau-duernstein', zeit: 'Schiff + Rad + Heuriger' },
      { slug: 'dachstein-krippenstein', zeit: 'Seilbahn + 5fingers + Eishöhle' },
      { slug: 'schneeberg-wandern', zeit: 'Zahnradbahn + Plateau-Wanderung' },
      { slug: 'hochschwab-wandern', zeit: 'lange Zustiege – nur mit ganzem Tag' },
    ],
  },
  {
    title: 'Ein Wochenende',
    note: 'Manche Ziele entfalten sich erst mit einer Übernachtung – langsamer Morgen inklusive.',
    picks: [
      { slug: 'weissensee-kaernten-geheimtipp', zeit: 'entschleunigt erst ab 2 Tagen richtig' },
      { slug: 'bad-aussee-ausseerland', zeit: 'Ausseerland in Ruhe erkunden' },
      { slug: 'grossarltal-tal-der-almen', zeit: 'Almen-Wochenende mit Hüttenabend' },
      { slug: 'alpbachtal-schoenstes-dorf', zeit: 'Dorf, Almen & Bergbahnen' },
    ],
  },
];

// Kuratierte Öffi-Ziele – „anreise“ = konkreter Bahn-Hinweis.
export const BAHNHOF_GROUPS: { title: string; note: string; picks: { slug: string; anreise: string }[] }[] = [
  {
    title: 'Ziel direkt an der Bahn',
    note: 'Aussteigen und loslegen – diese Ziele liegen wenige Gehminuten vom Bahnhof entfernt.',
    picks: [
      { slug: 'schneeberg-wandern', anreise: 'Bahnhof Puchberg – die Zahnradbahn startet direkt daneben' },
      { slug: 'zell-am-see-zeller-see', anreise: 'Bahnhof Zell am See liegt direkt am See' },
      { slug: 'bregenz-bodensee', anreise: 'Vom Bahnhof in 5 Min. an der Seepromenade' },
      { slug: 'stift-melk', anreise: 'Bahnhof Melk, ca. 15 Min. zu Fuß zum Stift' },
      { slug: 'festung-kufstein', anreise: 'Bahnhof Kufstein, 10 Min. zur Festung' },
      { slug: 'seefeld-tirol', anreise: 'Die Mittenwaldbahn hält mitten im Ort' },
      { slug: 'kitzbuehel-ausflug', anreise: 'Bahnhof Kitzbühel im Ortszentrum' },
      { slug: 'murau-murtalbahn', anreise: 'Bahnhof Murau liegt an der nostalgischen Murtalbahn – die Altstadt ist in wenigen Gehminuten erreicht' },
      { slug: 'semmeringbahn-weltkulturerbe', anreise: 'Bahnhof Semmering liegt direkt an der Weltkulturerbe-Strecke – Ausgangspunkt für den Bahnwanderweg' },
      { slug: 'mariazell-wallfahrt-ausflug', anreise: 'Die historische Mariazellerbahn endet im Ortszentrum, nur wenige Schritte zur Basilika' },
      { slug: 'bad-gastein-wasserfall', anreise: 'Bahnhof Bad Gastein liegt mitten im Ort, der Wasserfall rauscht direkt daneben' },
      { slug: 'st-anton-am-arlberg', anreise: 'Bahnhof St. Anton am Arlberg liegt zentral im Ort, kurzer Weg zu den Liften' },
      { slug: 'feldkirch-altstadt-schattenburg', anreise: 'Bahnhof Feldkirch, wenige Gehminuten zur Lauben-Altstadt' },
      { slug: 'eisenstadt-schloss-esterhazy', anreise: 'Bahnhof Eisenstadt, rund 15–20 Gehminuten zum Schloss oder kurz mit dem Stadtbus' },
    ],
  },
  {
    title: 'Bahn + Schiff oder Bus',
    note: 'Ein Umstieg gehört dazu – dafür beginnt das Erlebnis schon bei der Anreise.',
    picks: [
      { slug: 'hallstatt-salzkammergut', anreise: 'Bahn bis Hallstatt, dann die Fähre über den See – schönste Ankunft Österreichs' },
      { slug: 'rax-seilbahn', anreise: 'Bahn bis Payerbach-Reichenau, Bus zur Seilbahn' },
      { slug: 'traunsee-gmunden', anreise: 'Bahn bis Gmunden, Straßenbahn bis zum See' },
      { slug: 'attersee-baden', anreise: 'Lokalbahn ab Vöcklamarkt direkt an den See' },
      { slug: 'wolfgangsee-st-gilgen', anreise: 'Bahn bis Salzburg oder Bad Ischl, Bus an den See' },
      { slug: 'wachau-duernstein', anreise: 'Bahn bis Krems oder Melk, weiter per Schiff oder Rad' },
    ],
  },
  {
    title: 'Stadt & U-Bahn',
    note: 'Städtische Ziele, bei denen das Auto nur stören würde.',
    picks: [
      { slug: 'wien-schoenbrunn', anreise: 'U4 Station Schönbrunn' },
      { slug: 'wien-prater', anreise: 'U1/U2 Praterstern' },
      { slug: 'alte-donau-baden-wien', anreise: 'U1 Alte Donau' },
      { slug: 'wien-stephansdom-altstadt', anreise: 'U1/U3 Stephansplatz – Ausstieg direkt am Dom' },
      { slug: 'naschmarkt-wien', anreise: 'U1/U2/U4 Karlsplatz oder U4 Kettenbrückengasse – beide direkt am Markt' },
      { slug: 'haus-des-meeres-wien', anreise: 'U3 Neubaugasse, einige Gehminuten zum Esterházypark' },
      { slug: 'salzburg-stadt-altstadt', anreise: 'Vom Hauptbahnhof per Bus oder 20 Min. zu Fuß' },
      { slug: 'graz-altstadt-sehenswuerdigkeiten', anreise: 'Straßenbahn ab Hauptbahnhof ins Zentrum' },
      { slug: 'innsbruck-sehenswuerdigkeiten', anreise: 'Altstadt 10 Min. vom Hauptbahnhof' },
      { slug: 'linz-ausflug', anreise: 'Straßenbahn ab Hauptbahnhof zum Hauptplatz' },
      { slug: 'klagenfurt-stadtfuehrung', anreise: 'Vom Hauptbahnhof gut 15 Min. zu Fuß oder mit dem Stadtbus in die Altstadt' },
    ],
  },
];

// Kuratierte Sonnenuntergangs-Ziele, gruppiert nach Art des Aussichtspunkts.
export const SONNENUNTERGANG_GROUPS: { title: string; note: string; picks: { slug: string; warum: string }[] }[] = [
  {
    title: 'Bergblick nach Westen',
    note: 'Bergbahnen fahren meist nur bis kurz vor Sonnenuntergang – Betriebszeiten vorher prüfen, sonst wartet ein Abstieg im Dunkeln. Stirnlampe gehört trotzdem ins Gepäck.',
    picks: [
      { slug: 'untersberg-salzburg', warum: 'Salzburgs Sagenberg mit freiem Rundblick weit über die Alpen – die Bahn bringt dich entspannt zur letzten Fahrt hinauf.' },
      { slug: 'schoeckl-graz-hausberg', warum: 'Grazer Hausberg mit offenem Blick übers Grazer Becken nach Westen.' },
      { slug: 'karren-dornbirn', warum: 'Über dem Rheintal: weiter Blick zum Bodensee und in die Schweizer Berge, wenn die Sonne tiefer steht.' },
      { slug: 'villacher-alpe-dobratsch-wanderung', warum: 'Villachs Hausberg mit freiem Rundblick bis zu den Karawanken – die Alpenstraße führt bis auf gut 1.700 m. Nachts ist die Einfahrt gesperrt, Zeiten vorab prüfen.' },
      { slug: 'rax-seilbahn', warum: 'Weites Hochplateau mit Blick übers Wiener Becken – Österreichs älteste Seilbahn bringt dich in Ruhe hinauf.' },
      { slug: 'geschriebenstein-wandern-burgenland', warum: 'Höchster Punkt des Burgenlands, Aussichtsturm mit freiem Blick übers Hügelland.' },
    ],
  },
  {
    title: 'Seen mit Spiegelung',
    note: 'Zum Abend hin legt sich oft der Wind – dann liegt das Wasser glatt und spiegelt den Himmel am schönsten.',
    picks: [
      { slug: 'maria-woerth-woerthersee', warum: 'Die Halbinsel-Kirche liegt direkt am Ufer – wenn sich der Abendhimmel im Wörthersee spiegelt, eines der meistfotografierten Motive Kärntens.' },
      { slug: 'neusiedler-see-baden-segeln', warum: 'Der flache Steppensee liegt weit offen – freier Blick zum Horizont, oft mit auffrischendem Abendwind.' },
      { slug: 'achensee-tirol', warum: 'Tirols größter See im Nord-Süd-Tal – am Ufer weiter Blick übers Wasser in die tief stehende Sonne.' },
      { slug: 'fuschlsee-baden', warum: 'Kleiner, ruhiger See bei Salzburg – abends meist deutlich leerer als tagsüber.' },
      { slug: 'gosausee-dachstein-spiegelung', warum: 'Der Dachstein spiegelt sich im glatten Wasser – am schönsten, wenn der Wind zum Abend hin einschläft.' },
      { slug: 'luenersee-wandern', warum: 'Stausee auf fast 2.000 m – Abendlicht auf türkisem Wasser, dazu die Stille der Bergwelt.' },
    ],
  },
  {
    title: 'Türme, Straßen & Städte im Abendlicht',
    note: 'Kein Gipfelaufstieg nötig – auch mit wenig Aufwand lässt sich die Abendstimmung genießen.',
    picks: [
      { slug: 'pyramidenkogel-woerthersee', warum: 'Höchster Holzaussichtsturm der Welt, per Lift erreichbar – im Juli und August bis in den Abend geöffnet, dann mit Rundblick über den Wörthersee im Abendlicht.' },
      { slug: 'gaisberg-salzburg-aussicht', warum: 'Salzburgs Hausberg, mit dem Bus erreichbar – die Altstadt liegt bei Sonnenuntergang direkt zu Füßen.' },
      { slug: 'wienerwald-wandern', warum: 'Kahlenberg und Leopoldsberg sind mit dem Bus erreichbar – von dort blickt man über ganz Wien.' },
      { slug: 'hallstatt-salzkammergut', warum: 'Der Blick vom Skywalk über Dorf und See gehört zu den bekanntesten Postkartenmotiven Österreichs.' },
      { slug: 'silvretta-hochalpenstrasse', warum: 'Passstraße über die Bielerhöhe – von den oberen Parkplätzen weiter Blick auf die Gletscher der Silvretta.' },
    ],
  },
];

// Kuratierte Feierabend-Ziele je Stadt (Anfahrt grob ≤ 45 Min., abendtauglich).
export const FEIERABEND_CITIES: { name: string; note: string; picks: { slug: string; abend: string }[] }[] = [
  {
    name: 'Ab Wien',
    note: 'U-Bahn oder kurze Fahrt – und um 22 Uhr liegst du wieder im eigenen Bett.',
    picks: [
      { slug: 'wienerwald-wandern', abend: 'Kahlenberg zum Sonnenuntergang – danach Heuriger in Grinzing' },
      { slug: 'alte-donau-baden-wien', abend: 'Abendbad mit Blick auf die Skyline, bis Sonnenuntergang' },
      { slug: 'wien-prater', abend: 'Hauptallee-Runde nach Büroschluss, Riesenrad in der Dämmerung' },
      { slug: 'donauinsel-wien', abend: 'Sprung ins Wasser nach der Arbeit – U-Bahn hin, Sonnenuntergang über dem Wasser' },
      { slug: 'neusiedler-see-baden-segeln', abend: 'ca. 45 Min.: Abendwind, flacher See, weite Sonnenuntergänge' },
    ],
  },
  {
    name: 'Ab Graz',
    note: 'Hausberg, Schlosspark oder Buschenschank – alles in unter einer Dreiviertelstunde.',
    picks: [
      { slug: 'schoeckl-graz-hausberg', abend: 'Abendrunde am Grazer Hausberg – Seilbahn-Zeiten checken' },
      { slug: 'schloss-eggenberg-graz', abend: 'Pfauen im Abendlicht – der Park hat lange offen' },
      { slug: 'stubenbergsee-baden', abend: 'ca. 40 Min.: Abendbad im warmen Badesee' },
      { slug: 'suedsteirische-weinstrasse', abend: 'ca. 45 Min.: Buschenschank-Abend in den Weinhügeln' },
    ],
  },
  {
    name: 'Ab Salzburg',
    note: 'Zwischen Gaisberg und Seenland liegt der perfekte Feierabend nur Minuten entfernt.',
    picks: [
      { slug: 'gaisberg-salzburg-aussicht', abend: 'DER Feierabendberg: per Bus hinauf, Sonnenuntergang über der Stadt' },
      { slug: 'fuschlsee-baden', abend: 'ca. 25 Min.: Abendbad im smaragdgrünen See' },
      { slug: 'salzburger-seenland-baden', abend: 'Wallersee & Co – flache, warme Seen für den Abendsprung' },
      { slug: 'schloss-hellbrunn-salzburg', abend: 'Abendspaziergang durch den Schlosspark' },
      { slug: 'untersberg-salzburg', abend: 'Mit der Bahn hinauf – letzte Talfahrt unbedingt prüfen' },
    ],
  },
];


// Kuratierte Familien-Ziele – „tipp“ = konkreter Hinweis für den Ausflug mit Kindern.
// Jede Aussage stützt sich auf den jeweiligen Artikel, keine Preise/Öffnungszeiten.
export const FAMILIEN_GROUPS: { title: string; note: string; picks: { slug: string; tipp: string }[] }[] = [
  {
    title: 'Tiere hautnah',
    note: 'Füttern, streicheln, mitwandern: Tiererlebnisse funktionieren schon mit ganz Kleinen – und bleiben lange in Erinnerung.',
    picks: [
      { slug: 'eselwanderung-kaernten', tipp: 'Mit Kleinen in den Eselpark Maltatal (über 100 Tiere, Spielplatz); die Saualpen-Eselwanderung im Juli dauert rund fünf Stunden – eher etwas für ausdauernde Schulkinder.' },
      { slug: 'alpaka-wanderung-kaernten', tipp: 'Gemütliches Tempo, aber nur mit Anmeldung; das Mindestalter ist je Hof verschieden – für ganz Kleine bieten manche Höfe einen Hofbesuch statt der Wanderung.' },
      { slug: 'schloss-rosegg-tierpark-ausflug', tipp: 'Tierpark rund um eine Burgruine, Kleintierzoo zum Füttern, Spielplatz und Heckenlabyrinth – ein entspannter halber Tag.' },
      { slug: 'steppentierpark-pamhagen', tipp: 'Weitläufiges Freigelände mit Streichelbereich, gut mit einem Badetag kombinierbar.' },
      { slug: 'greifvogelschau-adler-kaernten', tipp: 'Rund 40 Minuten Flugschau im Sitzen, die Vögel kommen nah heran; Hunde an der Leine erlaubt. Saison etwa Ende März bis Ende Oktober – Vorführzeiten vorab prüfen.' },
      { slug: 'lainzer-tiergarten-wien', tipp: 'Freilaufendes Wild in Wien, breite Forstwege – einzelne Runden sind kinderwagentauglich.' },
      { slug: 'rust-stoerche-altstadt', tipp: 'Von Frühling bis Spätsommer brüten die Störche direkt auf den Kaminen – Fernglas mitnehmen.' },
      { slug: 'haus-des-meeres-wien', tipp: 'Haie, Krokodile und Fütterungen mit Erklärung – wetterfest, aber Ferien und Wochenenden meiden, dann wird es in den Gängen eng.' },
    ],
  },
  {
    title: 'Erlebniswelten & Freizeitparks',
    note: 'Planbare Ziele mit viel Programm auf kleinem Raum. Familienkarten gibt es oft – Tarife aber immer beim Betreiber prüfen.',
    picks: [
      { slug: 'familypark-st-margarethen', tipp: 'Österreichs größter Freizeitpark, klar auf jüngere Kinder ausgerichtet – ein ganzer Tag.' },
      { slug: 'minimundus-klagenfurt', tipp: 'Fahrende Modellbahnen, eine Tower Bridge, die sich für ein Schiff öffnet, und ein Spielplatz – bei Regen bleibt die Indoor-Ausstellung mit 4D-Kino.' },
      { slug: 'wien-schoenbrunn', tipp: 'Ältester Zoo der Welt plus Kindermuseum im Schloss – leicht ein ganzer Tag.' },
      { slug: 'wien-prater', tipp: 'Die schmalspurige Liliputbahn ist bei Kindern ein Fixpunkt.' },
      { slug: 'salzwelten-hallein-duerrnberg', tipp: 'Grubenbahn, Bergmannsrutschen und Salzsee-Floß – auch bei Regen. Drinnen ist es kühl.' },
      { slug: 'pyramidenkogel-woerthersee', tipp: 'Per Panoramalift hinauf; wer mindestens 130 cm groß ist, kann über die 120 m lange Rutsche hinunter (eigenes Ticket, nicht bei Nässe). Unten wartet ein Spielplatz.' },
      { slug: 'swarovski-kristallwelten', tipp: 'Im Garten warten Spielturm, Karussell und Wasserspiele.' },
    ],
  },
  {
    title: 'Baden mit flachem Einstieg',
    note: 'Warmes Wasser, das langsam tiefer wird, und Platz zum Buddeln. Auch am flachen Ufer gilt: Kinder im Wasser nie aus den Augen lassen.',
    picks: [
      { slug: 'stubenbergsee-baden', tipp: 'Warmer Familienbadesee mit flachen Einstiegen, Tretbooten und Spielplätzen.' },
      { slug: 'klopeiner-see-badeurlaub', tipp: 'Sehr warmes Wasser und eine fast ebene Promenade für den Kinderwagen. Wie flach der Einstieg ist, unterscheidet sich von Bad zu Bad – viele Strandbäder gehören zu Hotels, vorab nachfragen.' },
      { slug: 'podersdorf-am-see', tipp: 'Langgezogenes Strandbad mit flachem Einstieg; bei Wind kühlt der Steppensee rasch ab.' },
      { slug: 'alte-donau-baden-wien', tipp: 'Ruhiges Wasser ohne Strömung, per U-Bahn erreichbar.' },
      { slug: 'donauinsel-wien', tipp: 'Mehrere flach abfallende Abschnitte mit Spielplätzen in Wassernähe.' },
      { slug: 'lunzer-see-baden', tipp: 'Kurzer, flacher Rundweg um den See – Baden und Bewegung ohne Anstrengung.' },
      { slug: 'rheindelta-bodensee-naturschutzgebiet', tipp: 'Rund 300 m Strand am Rohrspitz, an manchen Stellen weit hinaus seicht – am besten per Rad anreisen, Schatten ist rar.' },
      { slug: 'therme-lutzmannsburg', tipp: 'Wenn der See zu kalt ist: lange Rutschen, Baby- und Kleinkindbereich.' },
    ],
  },
  {
    title: 'Kurze Wege, große Natur',
    note: 'Echte Bergkulisse ohne Kinder-Gequengel: kurze, flache Wege oder eine Bahn, die den Aufstieg übernimmt.',
    picks: [
      { slug: 'gosausee-dachstein-spiegelung', tipp: 'Fast ebener Uferrundweg von gut einer Stunde – kinderwagentauglich.' },
      { slug: 'gruener-see-tragoess', tipp: 'Leichter Spazierweg rund um den See, knapp eine Stunde.' },
      { slug: 'krimmler-wasserfaelle', tipp: 'Bis zum unteren Fall sind es ab Krimml nur rund 20 Minuten auf ebenem Weg – Regenjacke gegen den Sprühnebel.' },
      { slug: 'rax-seilbahn', tipp: 'Die Seilbahn übernimmt den Aufstieg, oben bleiben die Höhenunterschiede gering.' },
      { slug: 'schneeberg-wandern', tipp: 'Zahnradbahn hinauf, dann eine leichte Gipfelrunde von 1,5–2 Stunden.' },
    ],
  },
];

// ── Baden mit Hund (Kärnten) ─────────────────────────────────────────────────
// Quelle aller Regeln: Kärnten Werbung, „Baden mit Hund an Kärntner Seen“
// (kaernten.at, abgerufen am 2026-12-06), Lage des Strandbads Reßnig laut Stadt Ferlach.
// Bewusst nur, was dort konkret steht: Seen, zu denen die Quelle nur allgemein
// „hundefreundlich“ sagt (Weissensee, Falkertsee), fehlen. `see` = Gewässername,
// über den die Seite den passenden Seen-Steckbrief findet; `slug` = Artikel, der den
// Ort behandelt (speist auch die Rückverlinkung in `themenseiten.ts`).
// `lage` = Punkte aus den Google-Maps-Links derselben Quelle (aufgelöst am 2026-12-19),
// für „Auf der Karte“ (/karte-Deep-Link). Ohne `name` ist der Punkt die Stelle selbst
// (nur dann auch `geo` im JSON-LD); mit `name` ist es ein Parkplatz, Ausgangspunkt, Teilort
// oder nur der See als Ganzes – so, wie die Quelle verlinkt.

export type HundeArt = 'hundestrand' | 'baden' | 'natur' | 'abkuehlung';

export const HUNDE_ART: Record<HundeArt, { label: string; text: string }> = {
  hundestrand: { label: 'Hundestrand', text: 'Eigene Badezone für Hunde mit direktem Zugang zum Wasser.' },
  baden:       { label: 'Baden erlaubt', text: 'Hunde dürfen ins Wasser, aber nur in ausgewiesenen Bereichen oder Uferabschnitten.' },
  natur:       { label: 'Naturbadeplatz', text: 'Kein offizieller Hundestrand, Baden mit Hund ist aber erlaubt.' },
  abkuehlung:  { label: 'Abkühlung unterwegs', text: 'Kein Badeplatz, aber kühles Wasser am Weg – Klammen und Wasserfälle.' },
};

export type HundePlatz = {
  name: string;
  ort: string;
  see?: string;
  art: HundeArt;
  regel: string;
  tipp?: string;
  slug?: string;
  lage?: { name?: string; coords: [number, number] }[];
};

export const HUNDE_GROUPS: { title: string; note: string; picks: HundePlatz[] }[] = [
  {
    title: 'Wörthersee, Klagenfurt & Rosental',
    note: 'In den öffentlichen Strandbädern am Wörthersee dürfen Hunde grundsätzlich nicht baden. Ein offizieller Hundebadeplatz liegt am Ostende des Sees in Klagenfurt, die übrigen Möglichkeiten an kleinen Seen, Teichen und Flüssen rundherum.',
    picks: [
      { name: 'Hundewiese beim Strandbad Klagenfurt', ort: 'Klagenfurt, zwischen Strandbad und Maria Loretto', see: 'Wörthersee', art: 'hundestrand', regel: 'Einer der wenigen offiziellen Badeplätze für Hunde direkt am Wörthersee; der Zugang ist kostenlos.', slug: 'beste-badestellen-woerthersee', lage: [{ coords: [46.61715, 14.25445] }] },
      { name: 'Forstsee', ort: 'Techelsberg, oberhalb des Nordufers', art: 'natur', regel: 'Hunde dürfen an großen Teilen des Ufers ins Wasser, einzelne Bereiche sind eigens beschildert. Zugang kostenlos, der Parkplatz kostet.', tipp: 'Vom Parkplatz geht es durch ein kurzes, steiles Waldstück hinunter; die Waldwege rund um den See taugen als Gassirunde.', slug: 'die-10-besten-wanderwege-am-woerthersee', lage: [{ name: 'Parkplatz Forstsee', coords: [46.63576, 14.07779] }] },
      { name: 'Saissersee', ort: 'oberhalb von Velden', art: 'natur', regel: 'Naturbelassener Moorsee zwischen Wald und Wiesen, in dem sich Hunde abkühlen dürfen.', lage: [{ coords: [46.62876, 14.03567] }] },
      { name: 'Trattnigteich', ort: 'Schiefling am Wörthersee', art: 'baden', regel: 'Waldteich, an dem Hunde in ausgewiesenen Bereichen ins Wasser dürfen – auf die Schilder vor Ort achten.', tipp: 'Ein Rundweg über Wald- und Wiesenwege führt um den Teich.', lage: [{ coords: [46.61357, 14.12695] }] },
      { name: 'Sattnitz', ort: 'Klagenfurt, u. a. beim Kalmusbad und bei der Freizeitanlage St. Ruprecht', art: 'natur', regel: 'Mehrere naturbelassene Zugänge zum Fluss, an denen Hunde ins Wasser dürfen.', lage: [{ name: 'Kalmusbad an der Sattnitz', coords: [46.60092, 14.34352] }] },
      { name: 'Strandbad Reßnig', ort: 'Ferlach, an der Drau', art: 'hundestrand', regel: 'Kleiner Badesee mit eigener Hundebadezone und einer großen Freilaufzone für Hunde direkt am Wasser.', lage: [{ coords: [46.5453, 14.2833] }] },
    ],
  },
  {
    title: 'Keutschacher Seental',
    note: 'Laut Kärnten Werbung eine der hundefreundlichsten Gegenden des Landes: Gleich mehrere Campingplätze am Keutschacher See und am Hafnersee haben eigene Hundebereiche.',
    picks: [
      { name: 'Hundebucht beim Strandcamping Süd', ort: 'Keutschacher See, Südufer', see: 'Keutschacher See', art: 'hundestrand', regel: 'Öffentlich zugängliche Hundebucht direkt neben dem Campingplatz. Auf dem Campingplatz selbst sind Hunde willkommen, baden können sie aber nur in der Bucht.', slug: 'keutschacher-seental-radtour', lage: [{ coords: [46.58472, 14.17056] }] },
      { name: 'Camping Brückler Nord', ort: 'Keutschacher See', see: 'Keutschacher See', art: 'hundestrand', regel: 'Campingplatz mit eigenem Badebereich für Hunde, den auch Tagesgäste nutzen dürfen; dazu gibt es eine Tierarztpraxis und einen Hundeshop.', lage: [{ coords: [46.59176, 14.16928] }] },
      { name: 'FKK-Camping Sabotnik', ort: 'Keutschacher See', see: 'Keutschacher See', art: 'baden', regel: 'Hunde sind auf dem Platz willkommen und dürfen in einem eigenen Bereich am See ins Wasser. Auch Tagesgäste sind erlaubt – es gelten die FKK-Regeln.', lage: [{ coords: [46.57814, 14.15168] }] },
      { name: 'Hafnersee', ort: 'Keutschach', art: 'hundestrand', regel: 'Eigener Hundestrand hinter dem Family-Camping Hafnersee; auch an den frei zugänglichen Stellen rund um den See sind Hunde willkommen. Leinen- und Maulkorbpflicht beachten.', lage: [{ coords: [46.58728, 14.13311] }] },
    ],
  },
  {
    title: 'Villach & Ossiacher See',
    note: 'In den meisten Strandbädern am Ossiacher See gilt Leinenpflicht oder Hunde sind gar nicht erlaubt. Dafür gibt es einen Hundestrand, einen freien Uferabschnitt und rund um Villach einige Fluss- und Bachzugänge.',
    picks: [
      { name: 'Hundebadestrand beim ZIS Lauritsch', ort: 'Ossiacher See', see: 'Ossiacher See', art: 'hundestrand', regel: 'Eigener Teil des Strandbads mit Seezugang für Gäste mit Hund. Auf den Liegeflächen gilt Leinenpflicht, baden darf der Hund im gekennzeichneten Bereich.', slug: 'ossiacher-see-badeurlaub', lage: [{ coords: [46.65519, 13.94017] }] },
      { name: 'Seeausfluss am Slatinweg', ort: 'Landskron, Westende des Ossiacher Sees', see: 'Ossiacher See', art: 'natur', regel: 'Frei zugänglicher Uferabschnitt dort, wo der See in den Seebach übergeht; auf der Wiese und am Ufer gilt Leinenpflicht.', tipp: 'Am Ende des Slatinwegs gibt es wenige kostenlose Parkplätze, von dort sind es nur ein paar Schritte zum Wasser.', slug: 'ossiacher-see-badeurlaub', lage: [{ name: 'Slatinweg', coords: [46.64907, 13.89404] }] },
      { name: 'Silbersee', ort: 'Villach', art: 'baden', regel: 'Ausgewiesener Hundebereich am westlichen Ufer, zum Parkplatz hin eingezäunt; die übrigen Zonen sind beschildert.', tipp: 'Früh am Morgen und am Abend ist es dort am ruhigsten.', slug: 'gratis-badestellen-kaernten-insider', lage: [{ coords: [46.60944, 13.90331] }] },
      { name: 'Gail beim Gailspitz', ort: 'Villach, Gailauen', art: 'natur', regel: 'Entlang des Spazierwegs gibt es immer wieder flache Einstiege in den Fluss.', tipp: 'Die Kärnten Werbung empfiehlt, an der Bruno-Kreisky-Straße zu parken und zum Gailspitz zu spazieren.', lage: [{ name: 'Gailspitz', coords: [46.60415, 13.87348] }, { name: 'Parken Bruno-Kreisky-Straße', coords: [46.60239, 13.87006] }] },
      { name: 'Zillerbach', ort: 'Villach-Warmbad', art: 'natur', regel: 'Flacher Bach mit meist schwacher Strömung unter dichtem Laub – auch für kleine oder wasserscheue Hunde. Auf den Wegen rundherum gilt Leinenpflicht.', tipp: 'Vom Straßenrand sind es rund fünf Minuten zu Fuß durch den Wald.', lage: [{ name: 'Zugang Warmbader Straße', coords: [46.59184, 13.82948] }] },
    ],
  },
  {
    title: 'Oberkärnten: Gailtal, Millstätter See & Gegendtal',
    note: 'Offizielle Hundestrände sind hier rar – mit einer großen Ausnahme am Pressegger See. Sonst helfen Naturzugänge abseits der Strandbäder.',
    picks: [
      { name: 'Schluga-Strand', ort: 'Pressegger See, Hermagor', see: 'Pressegger See', art: 'hundestrand', regel: 'Eigene Hundebadezone direkt am See mit Agility-Parcours und schattigen Plätzen – laut Kärnten Werbung eine der bekanntesten Adressen für Urlaub mit Hund im Land.', slug: 'gailtaler-alpen-wandern-geheimtipp', lage: [{ coords: [46.62949, 13.44605] }] },
      { name: 'Gail bei Rattendorf', ort: 'Hermagor, bei der Gailbrücke', art: 'natur', regel: 'Weites Kiesbett mit kaltem Flusswasser und Schotterinseln.', tipp: 'An den Zufahrten zu den Wegen entlang der Gail gibt es Stellplätze am Wegrand.', lage: [{ name: 'Gailbrücke bei Rattendorf', coords: [46.6238, 13.25144] }] },
      { name: 'Südufer des Millstätter Sees', ort: 'Millstätter See, Südufer', see: 'Millstätter See', art: 'natur', regel: 'Kleine Naturzugänge und flache Buchten abseits der Strandbäder, meist nur zu Fuß erreichbar, etwa am Slow Trail. Nicht jeder Abschnitt ist offiziell freigegeben – Schilder beachten.', slug: 'millstaetter-see-wandern-und-schwimmen', lage: [{ name: 'Parkplatz Slow Trail Südufer', coords: [46.8091, 13.51749] }] },
      { name: 'Strandbad Friessner', ort: 'Afritzer See', see: 'Afritzer See', art: 'baden', regel: 'Im Strandbad gibt es einen eigenen Zugang zum Wasser für Hunde.', lage: [{ name: 'Afritzer See', coords: [46.74435, 13.76866] }] },
    ],
  },
  {
    title: 'Mittel- & Südkärnten, Lavanttal',
    note: 'Am Klopeiner See und am Turnersee dürfen Hunde nicht ins Wasser (siehe unten). Ausweichen kann man auf Stauseen, Bergseen und kühle Schluchten.',
    picks: [
      { name: 'Hundebadestrand im Feriendorf', ort: 'Maltschacher See', see: 'Maltschacher See', art: 'hundestrand', regel: 'Eingezäunter Hundebadestrand im Strandbad Feriendorf mit viel Schatten.', lage: [{ coords: [46.70157, 14.14241] }] },
      { name: 'Freibacher Stausee', ort: 'Zell, Südkärnten', art: 'natur', regel: 'Kein eigener Hundestrand, aber viele frei zugängliche Uferstellen, an denen Hunde ins Wasser dürfen.', lage: [{ coords: [46.51674, 14.4501] }] },
      { name: 'Stausee Soboth', ort: 'Soboth, Lavanttal', art: 'baden', regel: 'Hunde dürfen baden – hier gilt die Leinenpflicht aber auch im Wasser.', tipp: 'Uferstraße und Spazierwege liegen zwischen bewaldeten Hügeln und bieten auch an heißen Tagen Schatten.', lage: [{ coords: [46.68521, 15.02825] }] },
      { name: 'Hebalmsee', ort: 'Hebalm, Lavanttal', art: 'baden', regel: 'Kleiner See im Naturschutzgebiet, frei zugänglich – baden dürfen hier nur Hunde, Menschen nicht.', tipp: 'Gut nach einer Runde auf dem Seerundweg.', lage: [{ coords: [46.92199, 15.01651] }] },
      { name: 'Trögerner Klamm & Kupitzklamm', ort: 'Südkärnten', art: 'abkuehlung', regel: 'Schattige Schluchten mit kühlem Gebirgswasser. Festes Schuhwerk; Hinweise zur Leinenpflicht vor Ort beachten.', lage: [{ name: 'Trögerner Klamm', coords: [46.45694, 14.50056] }, { name: 'Kupitzklamm', coords: [46.46472, 14.61528] }] },
      { name: 'Pomswasserfall & Fluderwasserfall', ort: 'Koralpe', art: 'abkuehlung', regel: 'Zum Pomswasserfall rund 30 Minuten vom Koralpenparkplatz, zum Fluderwasserfall auf der Goding rund 45 Minuten vom Alpengasthaus Sonnhof. Unebene Wege, Leinenpflicht.', lage: [{ name: 'Koralpenparkplatz', coords: [46.79093, 14.95646] }, { name: 'Alpengasthaus Sonnhof', coords: [46.78664, 14.94283] }] },
    ],
  },
];

/** Seen, an denen Hunde laut Kärnten Werbung nicht ins Wasser dürfen. */
export const HUNDE_VERBOTE: { see: string; regel: string; slug?: string }[] = [
  { see: 'Wörthersee', regel: 'In den öffentlichen Strandbädern gilt grundsätzlich ein Badeverbot für Hunde. Ausnahme: die Hundewiese beim Strandbad Klagenfurt.', slug: 'beste-badestellen-woerthersee' },
  { see: 'Faaker See', regel: 'Grundsätzlich Hundebadeverbot. Als Alternativen nennt die Kärnten Werbung die Worounitza und die Gail.', slug: 'faaker-see-badestellen' },
  { see: 'Klopeiner See', regel: 'In einigen Strandbädern (Sportstrandbad Süd, Strandbad Unterburg, Zanzibeach) dürfen Hunde an der Leine mit auf die Liegewiese – ins Wasser aber nicht.', slug: 'klopeiner-see-badeurlaub' },
  { see: 'Turnersee', regel: 'Der See ist Natura-2000-Schutzgebiet. Im Familienstrandbad Ilsenhof und im Strandbad Hribernig sind angeleinte Hunde auf dem Gelände erlaubt, im Wasser nicht.' },
  { see: 'Pirkdorfer See & Sonnegger See', regel: 'Angeleinte Hunde nur in ausgewählten Bereichen, am Sonnegger See nur beim öffentlichen Seezugang. Baden ist für Hunde an beiden Seen nicht gestattet.' },
  { see: 'Goggausee & St. Urbaner See', regel: 'In den öffentlichen Bädern sind Hunde verboten; an den Wegen rund um die Seen gibt es aber Stellen zum Abkühlen.' },
];
