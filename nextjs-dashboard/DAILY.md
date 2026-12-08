# DAILY.md — Playbook für die tägliche Weiterentwicklung

Dieses Dokument steuert den **automatischen Tageslauf** (scheduled task `daily-site-improvement`).
Jeder Lauf startet **ohne Gedächtnis** an frühere Sessions — dieses File + `git log` sind der Kontext.

**Ziel:** Pro Tag genau **eine** sinnvolle, fertige Verbesserung der Website — entweder ein
**Feature** oder **Content**. Lieber eine Sache richtig als drei halbe.

---

## Ablauf je Lauf

1. **Orientieren:** dieses File lesen, dazu `git log --oneline -10` — was kam zuletzt? (Siehe „Sparsam arbeiten“.)
2. **Auswählen:** genau *eine* Aufgabe aus dem Backlog unten (oder eine bessere eigene Idee).
   - **Abwechseln:** War der letzte Lauf ein Feature, nimm heute Content — und umgekehrt.
   - Nichts nehmen, was im Log unten schon steht.
3. **Umsetzen:** sorgfältig, nach den Regeln unten.
4. **Doku:** `CLAUDE.md` aktualisieren, wenn sich Architektur/Routen ändern.
5. **Log:** unten einen Eintrag ergänzen (Datum, was, warum).
6. **Backlog pflegen:** erledigten Punkt entfernen, neue Ideen ergänzen.
7. **Commit + Push** auf `main` (aussagekräftige Message, Co-Authored-By-Zeile).

---

## Sparsam arbeiten (Token-Budget)

- **Nur lesen, was die Aufgabe braucht.** Dieses File + `git log --oneline -10` reichen zur Orientierung. `CLAUDE.md` wird automatisch geladen – nicht nochmal mit Read öffnen. `DAILY-ARCHIV.md` nie komplett lesen, höchstens per grep nach einem Stichwort (z. B. „wurde X schon gemacht?“).
- **Code über den Wissensgraphen finden:** erst `graphify update .` (lokal, ohne LLM, wenige Sekunden), dann `graphify query "<Frage>"`, `graphify explain "<Symbol>"` oder `graphify path "<A>" "<B>"`. Danach nur die genannten Dateien/Zeilenbereiche lesen (Read mit offset/limit), nicht ganze Dateien.
- **`app/lib/posts.ts` (~200 Artikel, über 10.000 Zeilen) nie komplett lesen.** Slugs per `grep -n "slug: '…'"` prüfen, einzelne Artikel per Zeilenbereich lesen, Massenänderungen per Skript.
- **Log-Einträge kurz halten:** 3–6 Sätze (was, warum, was prüfen). Details gehören in Commit-Message und Code-Kommentare, nicht in dieses File. Nach jedem Lauf: Bleiben mehr als 5 Einträge im Log, die ältesten nach `DAILY-ARCHIV.md` verschieben (oben anfügen).
- **Websuche gezielt** (nur für Fakten, die in den Text kommen), Ergebnisse nicht doppelt abrufen.

---

## Harte Regeln

- ⚠️ **Kein lokaler Build möglich** (kein Node/pnpm auf der Maschine). Also:
  **keine riskanten Umbauten**, keine neuen Dependencies, keine Änderungen an Build-Config.
  Jede Änderung durch sorgfältiges Review absichern — bestehende Muster kopieren, nicht erfinden.
- **Sprache:** Alle Inhalte auf **Deutsch**, Zielgebiet **Österreich** (langfristig DACH).
- **Keine erfundenen Fakten.** Keine exakten Preise, Öffnungszeiten oder Fahrpläne behaupten.
  Vorsichtig formulieren („kostenpflichtig", „vorab prüfen") — die Seite lebt von Ehrlichkeit.
- **Slugs prüfen:** Jeder in einer kuratierten Liste referenzierte Slug muss in
  `app/lib/posts.ts` existieren. Vor dem Commit per grep gegenchecken.
- **Keine Slug-Dubletten** bei neuen Artikeln.
- **Muster einhalten:** `CATEGORY_STYLE` (blog-utils), `PostArtwork`, `regionName()`,
  `breadcrumbSchema` + `ItemList`-JSON-LD, neue Seiten in `app/sitemap.ts` **und**
  in `app/lib/navigation.ts` eintragen (speist seit 2026-10-20 Menü **und** Footer), untereinander querverlinken.
- **Affiliate-Links** immer über `cloak()` aus `app/lib/affiliate.ts`.
- Bei neuen Orts-Artikeln nach Möglichkeit `startCoords` (+ `startPoint`) setzen.

---

## Backlog (eine Sache pro Tag herausnehmen)

### Features / neue Seiten
- `/baden-mit-hund` (seit 2026-12-06, nur Kärnten) ausbauen: (a) weitere Bundesländer erst mit einer ähnlich konkreten offiziellen Quelle (Landes-Tourismus, Gemeinden) – nichts aus Foren übernehmen; (b) Kärnten: Weissensee und Falkertsee stehen bei der Kärnten Werbung nur pauschal als „hundefreundlich“ – konkrete Stellen bei den Gemeinden nachlesen; (c) Koordinaten je Stelle (die Quelle hat Google-Maps-Links) → Link „Auf der Karte“ bzw. eigene Ebene auf `/karte`; (d) „Wandern mit Hund“ als Gegenstück (kaernten.at hat dazu eine eigene Seite).
- `/kinderwagen-ausfluege` — eigene Seite nur für kinderwagentaugliche Wege. `/familienausfluege` ist seit 2026-09-23 live; für eine reine Kinderwagen-Seite fehlen aber noch genug geprüfte Daten (aktuell nur ~3 `routeVariants` mit `kinderwagentauglich`-Note). Erst nachziehen, wenn mehr Touren das strukturiert ausweisen.
- `/familienausfluege` erweitern: weitere Familien-Ziele aufnehmen, sobald passende Artikel entstehen (z. B. Tierwelt Herberstein, Wildparks in NÖ/OÖ, Sommerrodelbahnen – aktuell ohne eigenen Artikel).
- `/fotospots` — Aussichtspunkte & Foto-Stellen je Bundesland
- `/einkehr` — Hütten/Gasthäuser nach der Wanderung (neues `app/lib/einkehr.ts`)
- `/unterkuenfte/romantisch` — kommerzielle Intent-Seite (Affiliate); `/unterkuenfte/am-see` ist seit 2026-09-16 live. Für „romantisch" fehlt noch ein geeignetes Kriterium in den Daten (kein `typ`/Tag dafür) — erst umsetzen, wenn eine sinnvolle, nicht erfundene Abgrenzung existiert (z. B. Glamping + kleine Ferienwohnungen ohne Camping).
- `/unterkuenfte/basislager` ausbauen: seit 2026-09-26 live, aber nur so gut wie `unterkuenfte.ts` – z. B. Südsteiermark (Leutschach, 1 Ziel), Steyr, Gmunden und Krems fallen unter die 3-Ziele-Schwelle. Neue Unterkunft-Standorte in dichten Artikel-Clustern (z. B. Mariazell, Kitzbühel, Bad Aussee, Mühlviertel) würden mehr Basislager freischalten. (Artikel-Sidebar-Karte + Link aus „Weite Anfahrt“ seit 2026-09-28 erledigt.)
- Weitere Startstädte in `app/lib/wochenendtrip.ts` — Villach/Bregenz/St. Pölten bewusst **nicht**:
  Villach & St. Pölten überschneiden sich zu stark mit Klagenfurt bzw. Wien (Duplicate Content),
  Bregenz hat im 220-km-Radius nur ~25 Ziele. Erst nachziehen, wenn mehr Vorarlberg-Posts da sind.
- Weitere Seen-Themen in `app/lib/seen.ts` — alle 5 `LakeTag`s haben jetzt eine Seite.
  Für ein neues Thema braucht es zuerst einen neuen Tag im `LakeTag`-Typ (z. B. `hund`, `gratis`).
- „Mit Öffis erreichbar"-Badge existiert seit 2026-08-23 auf der Artikelseite und seit
  2026-09-03 auch auf Magazin-Grid + Regionsseiten-Karten (`isOeffiErreichbar()`). Am
  2026-09-11 von ~20 auf 29 kuratierte Artikel in `BAHNHOF_GROUPS` erweitert. **Offen:**
  bei Bedarf weitere klare Bahn-Ziele nachziehen (z. B. Wörgl, Villach, Bad Ischl –
  sofern dafür eigene Artikel entstehen).
- Post-Feld `kosten` → Budget-Karte (Parken, Bahn, Eintritt, Bergbahn, Essen) — ⚠️ kollidiert
  mit der „keine exakten Preise"-Regel; falls umgesetzt, nur grobe Kategorien
  ("günstig/mittel/teuer"), keine Beträge.
- Region-Seiten: Vergleichstabelle der Touren (Dauer, Schwierigkeit, Höhenmeter) — Datenlage
  aktuell dünn: nur noch 1 Post hat `trails` (der Weissensee-Track war ein erfundener 22-km-Rundweg und ist seit 2026-10-17 entfernt, die zwei Dobratsch-Tracks mit geschätzten Wegpunkten seit 2026-10-21), 7 `routeVariants`, die meisten Wandern-Artikel
  liefern nur `difficulty`. Erst sinnvoll, wenn mehr Touren strukturierte Länge/Dauer/Höhenmeter-
  Daten haben (`routeVariants`-Backlog-Punkt unten nachziehen).
- Artikel: „1 Nacht reicht?"-Block für Tagesziele mit langer Anfahrt
- `/karte` weiter ausbauen (Artikel-Layer seit 2026-10-19, Gipfel ganz Österreich seit 2026-11-14, Startansicht Österreich + `?region=` seit 2026-11-19, Kategorie-Filter + `?kat=` + Ansicht in der URL seit 2026-11-21, Liste „Ausflugsziele im Kartenausschnitt“ seit 2026-11-26, „Übernachten im Kartenausschnitt“ seit 2026-12-02, Karten-Links mit `?kat=` von `/badeseen/[bundesland]`, `/wandern-baden` und `/zwei-ausfluege-an-einem-tag` seit 2026-12-06 über `karteHref()`, Abstand zum Deep-Link-Startpunkt in beiden Listen seit 2026-12-08): **offen** (e) bei `?region=` die Pins anderer Bundesländer abschwächen oder einen Umriss zeigen (heute nur Ausschnitt per Rechteck); (k) Ebenen per URL schaltbar (`?ebenen=` o. ä.) – z. B. nur Unterkünfte, damit `/unterkuenfte/*` direkt auf eine Unterkunfts-Karte verlinken kann (die Ebene ist heute schon standardmäßig an, es ginge also ums Ausblenden der Artikel-Pins); (l) im Artikel-Block „Weitere Ziele im Umkreis“ ein Link „Mehr in der Umgebung auf der Karte →“ auf `/karte?lat=&lng=&zoom=11&name=` – seit dem 2026-12-08 zeigt die Liste dort die Abstände zum Startpunkt, auch für Unterkünfte.
- „Weitere Ziele im Umkreis“ (seit 2026-10-14) ist nur so gut wie die Koordinaten. Siehe Content-Punkt „grobe `startCoords` präzisieren“.
- ⚠️ `/karte` **Gipfel-Ebene (Overpass 406):** Beim Live-Test am 2026-10-19 schlug der Overpass-Abruf im Browser mit CORS-Fehler fehl, die Anzeige „Gipfel laden…“ blieb dann dauerhaft stehen (der `catch` in `map-client.tsx` setzt nichts). Per curl antwortet overpass-api.de ohne User-Agent mit **406**, mit Browser-UA mit 200 – evtl. nur vorübergehend überlastet (Fehlerantworten ohne CORS-Header), evtl. eine neue Zugriffsregel. Am 2026-11-04 per curl erneut **406**, diesmal auch mit Browser-UA (der Spiegel overpass.kumi.systems antwortete gar nicht) – spricht eher für eine dauerhafte Zugriffsregel. Fehleranzeige statt Endlos-Ladeanzeige seit 2026-11-12 erledigt. **Offen:** falls der Fehler dauerhaft ist, Abfrage über eine eigene Route (Muster `/api/brouter`, mit Cache) und passendem User-Agent.
- Technisch: `any`-Typen in den Leaflet-Dateien durch `@types/leaflet` ersetzen
- **Ideen aus der Konkurrenzanalyse 2026-10-20** (wanderland.at, bergfex, wassertemperatur.at): (a) **Webcams** je See/Region – nur offizielle Einbettungen (Tourismusverband/Gemeinde), Lizenz prüfen; (b) **„Tour der Woche“** auf der Startseite (rotierend aus kuratierter Liste, wie „Tipp des Tages“); (c) **GPX-Download** für die wenigen Artikel mit echten `trails` (erst wenn mehr belegte Tracks da sind – keine erfundenen Wegverläufe); (d) Trend „seit etwa einem Tag“ seit 2026-11-24 erledigt (Kärnten + OÖ). **Offen:** Salzburg hat im Feed `data.json` keinen Verlauf – falls das Land eine Zeitreihen-Datei anbietet, dort nachziehen; denkbar auch eine kleine Verlaufsgrafik (Sparkline) auf den Steckbriefen aus denselben Zeitreihen; (e) Seen-Steckbriefe: für die 28 Live-Seen seit 2026-11-02 und für 18 Seen nur mit AGES-Proben seit 2026-11-05 erledigt. **Offen:** weitere Proben-Seen bei Bedarf in `PROBEN_SEEN` (`app/lib/seen-messstellen.ts`) nachtragen, z. B. Hechtsee, Schwarzsee (Kitzbühel), Piburger See, Haldensee, Seefelder See, Erlaufsee, Hintersee (Salzburg – im Text klar vom bayerischen Hintersee abgrenzen) – je eigene AGES-Badestelle, aber noch ohne Artikel. `match` immer so wählen, dass er genau die Badestellen dieses Sees trifft (vorher gegen den AGES-Feed prüfen). Ein neuer Bade-Artikel an diesen Seen bekommt automatisch den Link „Alle Badestellen & Proben am See“.
- **PostHog auswerten** (ab ~2 Wochen Daten): Heatmaps der Startseite (werden die Anlass-Chips genutzt?), Scrolltiefe der Artikel, Absprünge im Menü. Erst dann weitere Layout-Entscheidungen.

### Content
- ⚠️ **Newsletter scharfschalten:** Code steht, es fehlen nur die drei Brevo-Env-Vars in
  Vercel (`BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_DOI_TEMPLATE_ID`). Solange sie fehlen,
  antwortet `/api/newsletter` mit 503 und das Formular sagt das ehrlich. Das muss der
  Betreiber selbst im Brevo-Konto anlegen — nicht im Tageslauf machbar.
- **Neue Artikel** (Slug vorher prüfen!) — dünn besetzte Regionen zuerst.
  Stand 2026-10-12 je Region: Kärnten 44, Burgenland 26, Steiermark 26, Salzburg 19, Tirol 18,
  Oberösterreich 18, Niederösterreich 16, Vorarlberg 16, Wien 15 (Wien alleine zuerst – nächster Content-Lauf am besten Wien).
  OÖ (Innviertel/Schärding, Ried/Antiesental, Bad Ischl, Schlögener Schlinge), NÖ (Pielachtal/Dirndlweg,
  Carnuntum, Klosterneuburg, Donau-Auen), Vorarlberg (Hohenems, Bludenz, Großes Walsertal) und Wien
  (Hundertwasserhaus, Naschmarkt, Zentralfriedhof, Kirche am Steinhof) sowie Vorarlberg-Kleinwalsertal aus dem Backlog sind erledigt.
  Freistadt/Mühlviertel und Almsee/Grünau (OÖ) seit 2026-09-29 erledigt.
  Ideen für die nächsten Läufe: OÖ – Cumberland Wildpark Grünau (dann auch für `/familienausfluege`); Wien – Tiergarten Schönbrunn als eigener Artikel prüfen (Überschneidung mit `wien-schoenbrunn`), Augarten/Porzellanmanufaktur; NÖ – Tierwelt/Wildpark (z. B. Wildpark Ernstbrunn), Krems-Altstadt (UNESCO-Welterbe, bisher ohne eigenen Artikel, wird von `wachau-duernstein`/`stift-goettweig` nur erwähnt); Wien – Kahlenberger Dorf/Weinwandern (Überschneidung mit `wienerwald-wandern` prüfen),
  Vorarlberg – inatura Dornbirn (Regen-Ziel, würde `/regentaugliche-ausfluege` in Vorarlberg stärken). (Schloss Hof/Marchfeld und Brandnertal seit 2026-10-02, Haus des Meeres/Wien und Stift St. Florian/OÖ seit 2026-10-07, Stift Göttweig/NÖ und Rheindelta/Vorarlberg seit 2026-10-10 erledigt.)
  Rheindelta/Rohrspitz evtl. später auf `/sonnenuntergang-spots` – bewusst noch nicht, weil der Abendblick bisher nur durch einen Seitentitel belegt ist.
  Neue Fotos: die Artikel ab 2026-10-02 haben noch keinen Eintrag in der generierten `app/lib/post-bilder.ts` und zeigen das Markenmotiv – beim nächsten Neu-Erzeugen der Bilderliste mitnehmen.
  Wolfgangsee-Ostufer/St. Wolfgang bewusst **nicht** genommen — überschneidet sich zu
  stark mit dem bestehenden Artikel `wolfgangsee-st-gilgen` (Salzburg-Seite desselben Sees,
  inkl. Schafbergbahn). Kahlenberg/Leopoldsberg für Wien ebenfalls bewusst übersprungen — bereits
  vollständig als Tour in `wienerwald-wandern` (inkl. `routeVariants`) abgedeckt.
- **Dünne Artikel ausbauen** — der Durchgang durch Wien, Vorarlberg, NÖ, OÖ sowie die
  12 kürzesten Burgenland-/Tirol-Artikel ist abgeschlossen (2026-08-23/24: kittsee-schloss,
  naturpark-rosalia-kogelberg, seefeld-tirol, hintertuxer-gletscher, st-anton-am-arlberg,
  walchsee-kaiserwinkl, podersdorf-am-see, burg-lockenhaus, schloss-halbturn,
  steppentierpark-pamhagen, stubaital-stubaier-gletscher, pitztaler-gletscher). Als Nächstes
  bei Bedarf die übrigen Regionen (Salzburg, Steiermark) auf besonders kurze Artikel prüfen.
  Zusätzliche `##`-Abschnitte mit echtem Inhalt (Geschichte, Aktivitäten, beste Zeit, Anreise),
  keine Floskeln, kein Duplicate Content.
- `startCoords` / `startPoint` für weitere Orts-Artikel nachziehen (16 Artikel haben noch gar keinen Startpunkt und fehlen deshalb im Umkreis-Block, in Wochenendtrips und Basislagern).
- **Grobe `startCoords` präzisieren:** Einige Artikel teilen sich noch identische Sammel-Koordinaten: `[47.84, 16.75]` für 2 Neusiedler-See-Artikel (`neusiedler-see-baden-segeln`, `neusiedler-see-radweg`), `[47.464, 16.636]` für `thermen-burgenland-ueberblick`/`therme-lutzmannsburg` und `[47.81, 16.61]` für `familypark-st-margarethen`/`roemersteinbruch-st-margarethen-oper`. Im Umkreis-Block erscheinen sie als „gleiche Gegend“, der Karten-Deep-Link landet nicht am echten Ziel, und auf `/karte` teilen sie sich einen dunklen Sammel-Pin (aktuell 3 Stück). Je Artikel einen echten Startpunkt setzen, aber nur mit belegter Quelle (OSM/offizielle Seite). (Erledigt: Nockberge/Nockalmstraße 2026-10-17, das Weissensee-Paar, Wörthersee-Schifffahrt 2026-11-20, Wörthersee-Badestellen/mit Kindern/Radweg 2026-11-23. Nur `die-10-besten-wanderwege-am-woerthersee` steht noch auf der Seemitte `[46.62, 14.14]` – als Überblick vertretbar, ein Etappenstart des Rundwanderwegs wäre genauer.)
- `planningMistakes` („Schlecht geplant, wenn …") für weitere Top-Artikel
- `routeVariants` (Kurz/Lang) für weitere Touren-Artikel
- `/badeplaetze`: neue Badeplätze immer gleich mit passender `agesId` anlegen (Liste der IDs: `ages.at/typo3temp/badegewaesser_db.json`, Feld `BADEGEWAESSERID`). Idee: Filter-Chip „Baden erlaubt laut Behörde"/Sperr-Status, sobald es mehr als ~40 Badeplätze gibt.
- Hochwasser-/Pegel-Hinweis für Klammen-/Rafting-Artikel: BMLUK-OGC-API „Pegel Aktuell“ ist geprüft, aber `gesamtcode` (130/230/930) ist undokumentiert – erst mit offizieller Code-Beschreibung umsetzen.
- Weitere Badeplätze in `app/lib/badeplaetze.ts` – Kandidat: **bikebeach St. Andrä** am Westende des Ossiacher Sees (laut Stadt Villach Eintritt frei, Parken in der Saison kostenpflichtig, Liegewiese mit Schatten, zwei Stege, Strandbuffet). Vorher klären, welche AGES-Badestelle passt (nächste ist vermutlich „Ossiacher See, Heiligengestade“ – Abstand prüfen, sonst ohne Qualitätszeile).
- **Neue Bade-Artikel für Seen, die auf `/wassertemperatur` schon stehen, aber keinen Artikel haben** (seit 2026-10-11 unter den Live-Tabellen): Gleinkersee und Offensee seit 2026-10-12 erledigt. Offen z. B. Hintersee und Seewaldsee (Salzburg), Prebersee (Lungau), Ritzensee (Saalfelden), Goldegger See, Pichlinger See (Linz). Stärkt nebenbei Salzburg; ein `Baden`-Artikel mit `startCoords` ≤ 2,5 km von der Badestelle bekommt automatisch die AGES-Karte **und** den Link in der Tabelle – am sichersten die AGES-Koordinaten der Badestelle als `startCoords` nehmen. Hinweise: Der Hintersee (eigene Gemeinde im Flachgau) wird leicht mit dem bekannteren Hintersee bei Ramsau (Bayern) verwechselt – im Titel klar „Salzburg“ dazuschreiben. Der Pleschinger See war bei der AGES 2024 und 2025 nur „mangelhaft“ – falls je ein Artikel, das ehrlich nennen. Titel/Excerpt neuer See-Artikel nicht mit dem Namen eines **anderen** Live-Messstellen-Sees bestücken (z. B. „Traunsee“ beim Offensee), sonst greift `seeMessstellenFuer()` evtl. den falschen See (Grenze 8 km).
- Weitere Kärnten-Seen mit **Live-Messstelle, aber ohne eigenen Artikel**: **Pressegger See** (Gailtal bei Hermagor, 55 ha, Schilf; laut Kärnten Werbung Hundebadezone am Schluga-Strand; bei den AGES-Proben 2026 bis knapp 28 °C) und **Turnersee** (bei St. Kanzian, 13 m tief, am Sablatnigmoor; Hunde dürfen dort laut Kärnten Werbung nicht ins Wasser). Beide stehen jetzt schon in `gailtaler-alpen-wandern-geheimtipp` bzw. `klopeiner-see-badeurlaub` im Text und haben seit 2026-11-02 einen Steckbrief (`/wassertemperatur/pressegger-see`, `/wassertemperatur/turnersee`) – ein Artikel würde dort automatisch unter „Artikel zum See“ erscheinen. Gleiches gilt für Afritzer See, Brennsee, Längsee, Rauschelesee, Grabensee, Obertrumer See, Wallersee und Irrsee (Steckbrief ohne eigenen Artikel). Titel/Excerpt nicht mit dem Namen des Nachbarsees bestücken (siehe Hinweis oben zu `seeMessstellenFuer()`).
- Gleinkersee/Offensee könnten später noch auf `/hitzefreundliche-ausfluege` (Gruppe Wasser) oder in `/beste-ausfluege/juli`/`august` – bewusst noch nicht, um die kuratierten Listen nicht mit zwei Seen derselben Region zu fluten.
- ⚠️⚠️ **Faktencheck der frühen Artikel (höchste Content-Priorität):** 154 der 198 Artikel stammen aus Mai/Juni 2026, also aus der Zeit vor der Regel „per Websuche faktengeprüft“. Beim Site-Audit am 2026-10-13 hatten zwei Kärnten-Artikel grobe Fehler (Rauschelesee als „Bergsee auf 1.027 m auf der Villacher Alpe“, Gösselsdorfer See im Keutschacher Tal, Silbersee in Spittal, Brennsee am Ossiacher See, nicht existierende „Lärchach-Teiche“, unbelegter „Almsee Flattnitz“) – beide sind korrigiert. Die übrigen frühen Kärnten-Artikel (44, am wenigsten nachgeprüft) systematisch durchgehen, je Lauf 3–4 Artikel: Orte/Höhen/Seegrößen gegen Wikipedia bzw. AGES/Messstellen-Koordinaten, Zahlen ohne Quelle entfernen oder vorsichtig formulieren. **Erledigt 2026-10-17:** `nockberge-biosphaerenpark-wandern`, `weissensee-kaernten-geheimtipp`, `millstaetter-see-wandern-und-schwimmen` und der Badeplatz Keutschacher See. **Erledigt 2026-10-20:** `gailtaler-alpen-wandern-geheimtipp`, `klopeiner-see-badeurlaub`, `faaker-see-badestellen` (siehe Log). **Erledigt 2026-10-21:** `ossiacher-see-badeurlaub`, `villacher-alpe-dobratsch-wanderung`, `nassfeld-skigebiet-hermagor` (siehe Log). **Erledigt 2026-11-04:** `weissensee-winter-schlittschuhlaufen`, `bad-kleinkirchheim-therme-ski`, `kaernten-top-10-sehenswuerdigkeiten` samt Kärnten-FAQ, Monatstipps und Regionstext (siehe Log). **Erledigt 2026-11-07:** `burg-hochosterwitz-ausflug`, `gurker-dom-romanik-kaernten`, `velden-am-woerthersee-urlaub`. **Erledigt 2026-11-13:** `drauradweg-klagenfurt-villach`, `klagenfurt-stadtfuehrung`, `karawanken-grenzwanderung-oesterreich-slowenien` (die Top-10-Liste könnte den Karawanken-Artikel jetzt wieder verlinken). **Erledigt 2026-11-15:** `die-10-besten-wanderwege-am-woerthersee`, `kaernten-kulinarik-kaesknodel-reindling`, `schloss-rosegg-tierpark-ausflug` samt Anfänger-FAQ. **Erledigt 2026-11-20:** `heiligenblut-grossglockner-dorf`, `woerthersee-schifffahrt`, `pyramidenkogel-woerthersee` samt zwei Tipps in `themen-picks.ts` (siehe Log). **Erledigt 2026-11-23:** `beste-badestellen-woerthersee`, `woerthersee-mit-kindern`, `woerthersee-radweg-komplett` samt Kärnten-FAQ „kostenlose Badestellen“, Badeplatz-Check und Seen-Vergleich (siehe Log). **Erledigt 2026-11-25:** `grossglockner-tagesausflug`, `minimundus-klagenfurt`, `kaernten-herbst-geheimtipps` samt Tipps in `themen-picks.ts`/`monatstipps.ts` (siehe Log). **Erledigt 2026-12-01:** `woerthersee-hotels-alle-budgets`, `glamping-kaernten-tipps`, `camping-kaernten-direkt-am-see` (siehe Log). **Erledigt 2026-12-04:** `alpaka-wanderung-kaernten`, `lama-trekking-kaernten`, `eselwanderung-kaernten` (siehe Log). **Erledigt 2026-12-07:** `greifvogelschau-adler-kaernten`, `husky-schlittenhunde-kaernten`, `reiten-pferdetrekking-kaernten`, `tiererlebnisse-kaernten-familien` (siehe Log; offen dort nur: konkrete Reiterhöfe mit Ausritten für Tagesgäste nachtragen, falls belegbar – die Kärnten Werbung zeigt Glocknerhof, Biobauernhof Auernig, Ferien am Talhof, ein Islandpferdehof am „Keltenberg“ steht im Magazin von Urlaub am Bauernhof; Husky: der in Berichten genannte Faubelhof bei Hohenthurn/Gailtal und eine Schlittenhundeschule in Stockenboi waren nicht bestätigbar). Damit ist von den frühen Kärnten-Artikeln nur noch offen: eine kurze Nachkontrolle von `gratis-badestellen-kaernten-insider` und `keutschacher-seental-radtour` (beide schon beim Audit am 2026-10-13 neu aufgesetzt; offen z. B. die „ruhigere Liegewiese am Nordufer“ des Keutschacher Sees und „relaxbeach ganzjährig frei zugänglich“ gegen Gemeinde-/Stadtangaben). Danach die frühen Artikel der anderen Bundesländer. Muster der frühen Artikel: frei erfundene Tourennamen („Innernock“, „Wasserwanderweg“), Ziele aus anderen Regionen (Lendspitz-Maiernigg stand beim Millstätter See, liegt aber am Wörthersee; Dobratsch „von der Nockalmstraße aus“) und „gratis“-Behauptungen ohne Beleg – genau darauf achten.
- Weitere Unterkünfte in `app/lib/unterkuenfte.ts` (mehr Affiliate-Fläche). Seit dem Faktencheck 2026-12-01 belegt und naheliegend: Pirkdorfer See/Petzen (Südkärnten, bisher ohne Eintrag) und Döbriach am Millstätter See (Camping).
- Neuer Artikel **Pirkdorfer See / Petzen** (Südkärnten): kleiner See mit Camping- und Glamping-Anlage unter der Petzen (Wander-/Skigebiet) – bisher nur im Glamping-Artikel erwähnt. Prüfen, ob es eine AGES-Badestelle gibt.
- Neuer Artikel **Maltatal: Malta-Hochalmstraße und Kölnbreinsperre** (Oberkärnten, bisher ohne eigenen Artikel; der Eselpark Maltatal steht seit 2026-12-04 im Esel-Artikel und könnte dann verlinkt werden). Maut, Saison und Höhen gegen Verbund/Wikipedia prüfen, `startCoords` am Parkplatz der Sperre.
- **`/reiseinfos` faktenprüfen** (`app/reiseinfos/page.tsx`): Mautpreise und die September-Behauptung sind seit 2026-11-25 raus, offen sind noch der Block „Was kostet ein Österreich-Urlaub?“ (lauter „ab ~X €“-Preise – Preisregel), der Vignettenpreis und der verstümmelte Satz zur Digital-Vignette („gilt erst ab dem 18. Tag nach Kauf rückwirkend nicht“ – Regel bei ASFINAG nachlesen) sowie „Badeseen bis 28 °C“ (gegen AGES prüfen).

---

## Log (neueste zuerst)

<!-- Format: - YYYY-MM-DD — [Feature|Content] Kurzbeschreibung -->

- 2026-12-08 — [Feature] **Karte: Abstand zum Startpunkt in den Listen** (Backlog `/karte` (j)). Öffnet man die Karte per Deep-Link `?lat=&lng=` – also über „Startpunkt auf Karte öffnen“ in jedem Artikel mit Startpunkt –, sortieren „Ausflugsziele im Kartenausschnitt“ und „Übernachten im Kartenausschnitt“ jetzt nach Luftlinie zum Startpunkt statt zur zufälligen Kartenmitte, und jeder Eintrag zeigt den Abstand („am Startpunkt“, „unter 1 km“, „≈ 2,4 km“) samt Hinweis, dass der Weg im Gebirge länger ist. Wählt man ein Bundesland oder ganz Österreich, verschwinden Marker und Abstände wieder (die URL verliert den Punkt dabei ohnehin). Nur `map-client.tsx` geändert, nicht lokal baubar – nach dem Deploy prüfen: Artikel öffnen (z. B. `/blog/pyramidenkogel-woerthersee`) → „Startpunkt auf Karte öffnen“ → Listen mit km, herauszoomen → Liste wächst, bleibt nach Abstand sortiert; danach „Kärnten“ wählen → grüner Startpunkt-Pin weg, Listen ohne km; `/karte` ohne Parameter unverändert.

- 2026-12-07 — [Content] **Faktencheck der letzten vier Kärntner Tier-Artikel** (Greifvogelschau, Husky, Reiten, Sammelartikel), geprüft gegen adlerarena.com, kaernten.at, Urlaub am Bauernhof Kärnten und hundesport.at. Erfunden oder unbelegt waren alle Preisspannen, „überdacht“ bei der Flugschau, „Islandpferde-Höfe besonders beliebt“, Reit-Schwerpunkte im Lavanttal/Gegendtal und „Kinder dürfen beim Esel mitreiten“. Jetzt: die Greifvogelschau ist ein Artikel über die Adlerarena Burg Landskron (Saison, Ablauf, Hunde an der Leine, Kärnten Card; `startCoords` + `startPoint`), Husky ehrlich mit dem einzigen bestätigten Angebot (Innerkrems, 26.12.–5.1., `startCoords`), Reiten mit den belegten Zahlen der Kärnten Werbung (über 70 Höfe, ~1.500 km Reitwege) statt erfundener Höfe, und der Sammelartikel fasst nur noch Geprüftes zusammen, mit Links auf alle Detail-Artikel. Alle vier mit `planningMistakes`; Familien-Tipp in `themen-picks.ts` und drei Verweise in anderen Artikeln angepasst. Nach dem Deploy prüfen: `/blog/greifvogelschau-adler-kaernten` (Startpunkt-Karte, evtl. „Wassertemperatur live“ Ossiacher See, Umkreis-Block), `/blog/husky-schlittenhunde-kaernten`, `/karte` (zwei neue Pins bei Villach und in der Innerkrems).

- 2026-12-06 — [Feature] **Neue Themenseite `/baden-mit-hund`: Baden mit Hund in Kärnten** (Backlog `/mit-hund`; zweiter Lauf am selben Tag – ein paralleler Lauf hat heute schon die Karten-Links gebaut, der nächste Lauf sollte deshalb Content sein). 25 Stellen, an denen Hunde ins Wasser dürfen – 8 Hundestrände (u. a. Hundewiese beim Strandbad Klagenfurt, Hundebucht am Keutschacher See, ZIS Lauritsch am Ossiacher See, Schluga-Strand am Pressegger See, Strandbad Reßnig in Ferlach), dazu Naturbadeplätze, Fluss- und Bachzugänge, nach fünf Gegenden sortiert, je mit Typ-Badge, Regel, Artikel- und Steckbrief-Link; darunter die sechs Seen mit Hundebadeverbot. Einzige Quelle ist die Übersicht der Kärnten Werbung (verlinkt), Seen ohne konkrete Angabe dort fehlen bewusst. Daten in `themen-picks.ts`, Rückverlinkung aus 9 Artikeln (rank 17), verlinkt aus Menü/Footer, Sitemap, Ausflugsplaner, Badeplatz-Check und `/regionen/kaernten`. Live geprüft: Seite mit 25 Karten, 10 Steckbrief- und 9 Artikel-Links; der Rückverweis erscheint z. B. auf `/blog/gailtaler-alpen-wandern-geheimtipp`, bei Artikeln mit vielen Themenseiten (Faaker See, Ossiacher See) fällt er wegen des 6er-Limits von `themenFor()` weg (rank 17 = zuletzt). Noch optisch prüfen: Badges, Menü „Seen & Baden“, `/regionen/kaernten` (Link im Baden-Abschnitt).

- 2026-12-06 — [Feature] **Karten-Links von den Themenseiten** (Backlog `/karte` (g)). `/badeseen/[bundesland]` verlinkt im Abschnitt „Bade-Artikel“ jetzt auf `/karte?region={land}&kat=baden` (nur wenn ein Bade-Artikel der Region einen Startpunkt hat), `/wandern-baden` und `/zwei-ausfluege-an-einem-tag` je Bundesland mit „Auf der Karte →“ auf den passend gefilterten Ausschnitt (Wandern+Baden bzw. die Kategorien der Paare). Alle Links – auch die Kategorie-Links der Regionsseiten – baut jetzt ein gemeinsamer Helper `karteHref(region, kategorien)` in `karte-regionen.ts`, damit die URL-Form überall gleich ist wie die vom Bedienfeld. Nicht lokal baubar – nach dem Deploy prüfen: `/badeseen/kaernten` (Link neben „Bade-Artikel in Kärnten“ → Karte mit nur Bade-Pins in Kärnten), `/wandern-baden` und `/zwei-ausfluege-an-einem-tag` (Link je Bundesland), `/regionen/tirol` (Kategorie-Links unverändert).

- 2026-12-04 — [Content] **Faktencheck Alpaka-Wanderung, Lama-Trekking und Eselwanderung in Kärnten** (drei der sieben Tier-Artikel vom Juni aus dem Backlog), geprüft gegen die Websites der Anbieter, Region Lavanttal/saualpe.com und Wikipedia. Die alten Fassungen nannten keinen einzigen Hof, dafür erfundene Preisspannen („25–40 €“), unbelegte Regionen („Eselhöfe im Lavanttal, Gegendtal und rund um die Nockberge“), ein pauschales Mindestalter und „Kinder dürfen meist mitreiten“. Jetzt: fünf belegte Alpakahöfe (Techelsberg, Obermillstatt, Hühnersberg, St. Veit an der Glan, Griffen) mit Ablauf, Mindestalter und Hunde-Regeln; Lamaland Hermagor und Lamatour am Mirnock; bei den Eseln ehrlich nur die Saualpen-Eselwanderung (Juli, rund 5 h) und der Eselpark Maltatal – ein Eselhof bei Eberstein pausiert derzeit und fehlt deshalb. Alle drei ohne Preise, mit `planningMistakes` und `officialLinks`; die Familien-Tipps auf `/familienausfluege` und der Verweis in `woerthersee-mit-kindern` angepasst. Nach dem Deploy prüfen: die drei Artikel (Warnbox, „Offizielle Infos“ in der Seitenleiste, Link auf `/wassertemperatur/pressegger-see`), `/familienausfluege` (Gruppe „Tiere hautnah“), `/blog/woerthersee-mit-kindern`.

Ältere Einträge: `DAILY-ARCHIV.md` (nur per grep durchsuchen).
