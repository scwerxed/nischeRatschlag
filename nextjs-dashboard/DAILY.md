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

- ⚠️ **Kein vollständiger lokaler Build** (kein pnpm, kein ESLint; `node_modules` ist auf dem Stand Juni 2026 mit
  Next 16.2.7 statt der gepinnten Version). Seit 2026-12-22 bekannt: **Node ist vorhanden**, also vor jedem Commit den
  Typecheck laufen lassen (~15 s): `node node_modules/typescript/bin/tsc --noEmit --incremental false`; Seiten lokal
  ansehen: `node node_modules/next/dist/bin/next dev -p 3987` (danach beenden). Nichts installieren. Trotzdem:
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
- ⚠️ **Teilen-Buttons reparieren (klein, als Nächstes):** In `app/ui/share-buttons.tsx` führt „Facebook“ nach dem Laden auf `#` (der Link wird beim Server-Rendern ohne `window` gebaut, React korrigiert ihn beim Hydrieren nicht) und „WhatsApp“ teilt nur den Titel ohne Adresse. Lösung: die kanonische URL (`BASE` + `/blog/{slug}`) als Prop von der Artikelseite übergeben, dann ist der Link auf Server und Client gleich.
- `graphify` ist auf dieser Maschine kaputt (Wrapper `~/bin/graphify` zeigt auf eine nicht mehr vorhandene Python-3.12-Installation) – bis zur Neuinstallation durch den Betreiber gezielt per grep suchen.
- `/baden-mit-hund` (seit 2026-12-06, nur Kärnten) ausbauen: (a) weitere Bundesländer erst mit einer ähnlich konkreten offiziellen Quelle (Landes-Tourismus, Gemeinden) – nichts aus Foren übernehmen; (b) Kärnten: Weissensee und Falkertsee stehen bei der Kärnten Werbung nur pauschal als „hundefreundlich“ – konkrete Stellen bei den Gemeinden nachlesen; (c) Koordinaten je Stelle + Link „Auf der Karte“ seit 2026-12-19 erledigt (Feld `lage`); **offen:** eigene Ebene „Baden mit Hund“ auf `/karte` (Daten liegen jetzt vor, Ebene müsste aber wie die Unterkünfte über eine schlanke Prop in `MapClient` kommen) und Koordinaten für den Strandbad-Zugang Friessner (die Quelle verlinkt nur den Afritzer See als Ganzes); (d) „Wandern mit Hund“ als Gegenstück (kaernten.at hat dazu eine eigene Seite).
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
- `/karte` weiter ausbauen (Artikel-Layer seit 2026-10-19, Gipfel ganz Österreich seit 2026-11-14, Startansicht Österreich + `?region=` seit 2026-11-19, Kategorie-Filter + `?kat=` + Ansicht in der URL seit 2026-11-21, Liste „Ausflugsziele im Kartenausschnitt“ seit 2026-11-26, „Übernachten im Kartenausschnitt“ seit 2026-12-02, Karten-Links mit `?kat=` von `/badeseen/[bundesland]`, `/wandern-baden` und `/zwei-ausfluege-an-einem-tag` seit 2026-12-06 über `karteHref()`, Abstand zum Deep-Link-Startpunkt in beiden Listen seit 2026-12-08): **offen** (e) bei `?region=` die Pins anderer Bundesländer abschwächen oder einen Umriss zeigen (heute nur Ausschnitt per Rechteck); (k) Ebenen per URL schaltbar (`?ebenen=` o. ä.) – z. B. nur Unterkünfte, damit `/unterkuenfte/*` direkt auf eine Unterkunfts-Karte verlinken kann (die Ebene ist heute schon standardmäßig an, es ginge also ums Ausblenden der Artikel-Pins). (l) „Umgebung auf der Karte“ aus dem Artikel-Block und von den Basislagern seit 2026-12-22 erledigt (`kartePunktHref()`).
- „Weitere Ziele im Umkreis“ (seit 2026-10-14) ist nur so gut wie die Koordinaten. Siehe Content-Punkt „grobe `startCoords` präzisieren“.
- Technisch: `any`-Typen in den Leaflet-Dateien durch `@types/leaflet` ersetzen
- **Ideen aus der Konkurrenzanalyse 2026-10-20** (wanderland.at, bergfex, wassertemperatur.at): (a) **Webcams** je See/Region – nur offizielle Einbettungen (Tourismusverband/Gemeinde), Lizenz prüfen; (b) **„Tour der Woche“** auf der Startseite (rotierend aus kuratierter Liste, wie „Tipp des Tages“); (c) **GPX-Download** für die wenigen Artikel mit echten `trails` (erst wenn mehr belegte Tracks da sind – keine erfundenen Wegverläufe); (d) Trend „seit etwa einem Tag“ seit 2026-11-24 erledigt (Kärnten + OÖ). **Offen:** Salzburg hat im Feed `data.json` keinen Verlauf – falls das Land eine Zeitreihen-Datei anbietet, dort nachziehen; denkbar auch eine kleine Verlaufsgrafik (Sparkline) auf den Steckbriefen aus denselben Zeitreihen; (e) Seen-Steckbriefe: für die 28 Live-Seen seit 2026-11-02, für 18 Seen nur mit AGES-Proben seit 2026-11-05 und für 16 weitere bekannte Badeseen mit einer EU-Badestelle seit 2026-12-17 erledigt (siehe Log). **Offen:** bei Bedarf weitere Proben-Seen in `PROBEN_SEEN` (`app/lib/seen-messstellen.ts`), Kandidaten mit eigener AGES-Badestelle: Kramsacher Seen Krummsee/Berglsteiner See/Reither See (neben dem Reintaler See), Stimmersee (Kufstein), Lauchsee (Fieberbrunn), Urisee (Reutte), Ödensee und Putterersee (Steiermark), Böndlsee (Goldegg). Der „Silbersee“ steht bei der AGES zweimal (Villach und Gralla) – nur mit Ort im `match`. `match` immer so wählen, dass er genau die Badestellen dieses Sees trifft (vorher gegen den AGES-Feed prüfen). Ein neuer Bade-Artikel an diesen Seen bekommt automatisch den Link „Alle Badestellen & Proben am See“.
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
- **Neue Bade-Artikel für Seen, die auf `/wassertemperatur` schon stehen, aber keinen Artikel haben** (seit 2026-10-11 unter den Live-Tabellen): Gleinkersee und Offensee seit 2026-10-12 erledigt. Offen z. B. Hintersee und Seewaldsee (Salzburg), Prebersee (Lungau), Ritzensee (Saalfelden), Goldegger See, Pichlinger See (Linz) – alle sechs haben seit 2026-12-17 einen Steckbrief, ein Artikel mit dem Seenamen im Titel und Startpunkt ≤ 8 km erscheint dort automatisch unter „Artikel zum See“. Stärkt nebenbei Salzburg; ein `Baden`-Artikel mit `startCoords` ≤ 2,5 km von der Badestelle bekommt automatisch die AGES-Karte **und** den Link in der Tabelle – am sichersten die AGES-Koordinaten der Badestelle als `startCoords` nehmen. Hinweise: Der Hintersee (eigene Gemeinde im Flachgau) wird leicht mit dem bekannteren Hintersee bei Ramsau (Bayern) verwechselt – im Titel klar „Salzburg“ dazuschreiben. Der Pleschinger See war bei der AGES 2024 und 2025 nur „mangelhaft“ – falls je ein Artikel, das ehrlich nennen. Titel/Excerpt neuer See-Artikel nicht mit dem Namen eines **anderen** Live-Messstellen-Sees bestücken (z. B. „Traunsee“ beim Offensee), sonst greift `seeMessstellenFuer()` evtl. den falschen See (Grenze 8 km).
- Weitere Kärnten-Seen mit **Live-Messstelle, aber ohne eigenen Artikel**: **Pressegger See** (Gailtal bei Hermagor, 55 ha, Schilf; laut Kärnten Werbung Hundebadezone am Schluga-Strand; bei den AGES-Proben 2026 bis knapp 28 °C) und **Turnersee** (bei St. Kanzian, 13 m tief, am Sablatnigmoor; Hunde dürfen dort laut Kärnten Werbung nicht ins Wasser). Beide stehen jetzt schon in `gailtaler-alpen-wandern-geheimtipp` bzw. `klopeiner-see-badeurlaub` im Text und haben seit 2026-11-02 einen Steckbrief (`/wassertemperatur/pressegger-see`, `/wassertemperatur/turnersee`) – ein Artikel würde dort automatisch unter „Artikel zum See“ erscheinen. Gleiches gilt für Afritzer See, Brennsee, Längsee, Rauschelesee, Grabensee, Obertrumer See, Wallersee und Irrsee (Steckbrief ohne eigenen Artikel). Titel/Excerpt nicht mit dem Namen des Nachbarsees bestücken (siehe Hinweis oben zu `seeMessstellenFuer()`).
- Gleinkersee/Offensee könnten später noch auf `/hitzefreundliche-ausfluege` (Gruppe Wasser) oder in `/beste-ausfluege/juli`/`august` – bewusst noch nicht, um die kuratierten Listen nicht mit zwei Seen derselben Region zu fluten.
- ⚠️⚠️ **Faktencheck der frühen Artikel (höchste Content-Priorität):** 154 der 198 Artikel stammen aus Mai/Juni 2026, also aus der Zeit vor der Regel „per Websuche faktengeprüft“. Beim Site-Audit am 2026-10-13 hatten zwei Kärnten-Artikel grobe Fehler (Rauschelesee als „Bergsee auf 1.027 m auf der Villacher Alpe“, Gösselsdorfer See im Keutschacher Tal, Silbersee in Spittal, Brennsee am Ossiacher See, nicht existierende „Lärchach-Teiche“, unbelegter „Almsee Flattnitz“) – beide sind korrigiert. Die übrigen frühen Kärnten-Artikel (44, am wenigsten nachgeprüft) systematisch durchgehen, je Lauf 3–4 Artikel: Orte/Höhen/Seegrößen gegen Wikipedia bzw. AGES/Messstellen-Koordinaten, Zahlen ohne Quelle entfernen oder vorsichtig formulieren. **Erledigt 2026-10-17:** `nockberge-biosphaerenpark-wandern`, `weissensee-kaernten-geheimtipp`, `millstaetter-see-wandern-und-schwimmen` und der Badeplatz Keutschacher See. **Erledigt 2026-10-20:** `gailtaler-alpen-wandern-geheimtipp`, `klopeiner-see-badeurlaub`, `faaker-see-badestellen` (siehe Log). **Erledigt 2026-10-21:** `ossiacher-see-badeurlaub`, `villacher-alpe-dobratsch-wanderung`, `nassfeld-skigebiet-hermagor` (siehe Log). **Erledigt 2026-11-04:** `weissensee-winter-schlittschuhlaufen`, `bad-kleinkirchheim-therme-ski`, `kaernten-top-10-sehenswuerdigkeiten` samt Kärnten-FAQ, Monatstipps und Regionstext (siehe Log). **Erledigt 2026-11-07:** `burg-hochosterwitz-ausflug`, `gurker-dom-romanik-kaernten`, `velden-am-woerthersee-urlaub`. **Erledigt 2026-11-13:** `drauradweg-klagenfurt-villach`, `klagenfurt-stadtfuehrung`, `karawanken-grenzwanderung-oesterreich-slowenien` (die Top-10-Liste könnte den Karawanken-Artikel jetzt wieder verlinken). **Erledigt 2026-11-15:** `die-10-besten-wanderwege-am-woerthersee`, `kaernten-kulinarik-kaesknodel-reindling`, `schloss-rosegg-tierpark-ausflug` samt Anfänger-FAQ. **Erledigt 2026-11-20:** `heiligenblut-grossglockner-dorf`, `woerthersee-schifffahrt`, `pyramidenkogel-woerthersee` samt zwei Tipps in `themen-picks.ts` (siehe Log). **Erledigt 2026-11-23:** `beste-badestellen-woerthersee`, `woerthersee-mit-kindern`, `woerthersee-radweg-komplett` samt Kärnten-FAQ „kostenlose Badestellen“, Badeplatz-Check und Seen-Vergleich (siehe Log). **Erledigt 2026-11-25:** `grossglockner-tagesausflug`, `minimundus-klagenfurt`, `kaernten-herbst-geheimtipps` samt Tipps in `themen-picks.ts`/`monatstipps.ts` (siehe Log). **Erledigt 2026-12-01:** `woerthersee-hotels-alle-budgets`, `glamping-kaernten-tipps`, `camping-kaernten-direkt-am-see` (siehe Log). **Erledigt 2026-12-04:** `alpaka-wanderung-kaernten`, `lama-trekking-kaernten`, `eselwanderung-kaernten` (siehe Log). **Erledigt 2026-12-07:** `greifvogelschau-adler-kaernten`, `husky-schlittenhunde-kaernten`, `reiten-pferdetrekking-kaernten`, `tiererlebnisse-kaernten-familien` (siehe Log; offen dort nur: konkrete Reiterhöfe mit Ausritten für Tagesgäste nachtragen, falls belegbar – die Kärnten Werbung zeigt Glocknerhof, Biobauernhof Auernig, Ferien am Talhof, ein Islandpferdehof am „Keltenberg“ steht im Magazin von Urlaub am Bauernhof; Husky: der in Berichten genannte Faubelhof bei Hohenthurn/Gailtal und eine Schlittenhundeschule in Stockenboi waren nicht bestätigbar). **Erledigt 2026-12-16:** `gratis-badestellen-kaernten-insider` und `keutschacher-seental-radtour` (siehe Log) – **damit sind alle frühen Kärnten-Artikel geprüft.** Als Nächstes die frühen Artikel der anderen Bundesländer (Salzburg und Steiermark zuerst, je Lauf 3–4). **Salzburg, erledigt 2026-12-18:** `zell-am-see-zeller-see`, `salzburger-seenland-baden`, `fuschlsee-baden` (siehe Log). **Salzburg, erledigt 2026-12-21:** `wolfgangsee-st-gilgen`, `kitzsteinhorn-kaprun` und (zweiter Lauf am selben Tag) `krimmler-wasserfaelle`. **Offen in Salzburg (13, alle vom Juni 2026):** `salzburg-stadt-altstadt`, `hohe-tauern-nationalpark-salzburg`, `eisriesenwelt-werfen`, `saalbach-hinterglemm`, `schloss-hellbrunn-salzburg`, `salzwelten-hallein-duerrnberg`, `bad-gastein-wasserfall`, `burg-hohenwerfen`, `grossarltal-tal-der-almen`, `untersberg-salzburg`, `liechtensteinklamm`, `filzmoos-bischofsmuetze`, `gaisberg-salzburg-aussicht` – als Nächstes am besten `eisriesenwelt-werfen`, `burg-hohenwerfen` und `liechtensteinklamm` (alle Pongau, viel besucht; Höhen/Saison/Führungsdauer beim Betreiber prüfen). Offen beim Kitzsteinhorn: das genaue Skisaison-Ende (Quellen widersprechen sich: Ende Mai vs. Juli) – im Text bewusst vage. Muster der frühen Artikel: frei erfundene Tourennamen („Innernock“, „Wasserwanderweg“), Ziele aus anderen Regionen (Lendspitz-Maiernigg stand beim Millstätter See, liegt aber am Wörthersee; Dobratsch „von der Nockalmstraße aus“) und „gratis“-Behauptungen ohne Beleg – genau darauf achten.
- Weitere Unterkünfte in `app/lib/unterkuenfte.ts` (mehr Affiliate-Fläche). Seit dem Faktencheck 2026-12-01 belegt und naheliegend: Pirkdorfer See/Petzen (Südkärnten, bisher ohne Eintrag) und Döbriach am Millstätter See (Camping).
- Neuer Artikel **Pirkdorfer See / Petzen** (Südkärnten): kleiner See mit Camping- und Glamping-Anlage unter der Petzen (Wander-/Skigebiet) – bisher nur im Glamping-Artikel erwähnt. Prüfen, ob es eine AGES-Badestelle gibt.
- Neuer Artikel **Maltatal: Malta-Hochalmstraße und Kölnbreinsperre** (Oberkärnten, bisher ohne eigenen Artikel; der Eselpark Maltatal steht seit 2026-12-04 im Esel-Artikel und könnte dann verlinkt werden). Maut, Saison und Höhen gegen Verbund/Wikipedia prüfen, `startCoords` am Parkplatz der Sperre.
- Neuer Artikel **„Gratis baden in Salzburg“** (Gegenstück zum Kärntner Gratis-Artikel): Quelle wäre der Preis-Check von SALZBURG24 vom 25.06.2026 (beruht auf einer AK-Erhebung) – ohne Eintritt u. a. Badewiese Sonnplatz am Wolfgangsee, Strandbad Seekirchen und Naturbadestrand Zell am Wallersee (nur Parken), Seepromenade, Erlberg und Maishofen am Zeller See, Ortskern und FKK-Strand am Fuschlsee, eine kleine Stelle in Obertrum. Keine Preise übernehmen, nur „Eintritt frei / Parken kostenpflichtig“, und jede Stelle möglichst noch bei Gemeinde oder Tourismusverband gegenprüfen. Würde auch einen eigenen Wallersee-Artikel vorbereiten (der Wallersee-Steckbrief hat bisher keinen Artikel, `seeMessstellenFuer()` ordnet den Seenland-Artikel dem Mattsee zu).
- **`/reiseinfos` faktenprüfen** (`app/reiseinfos/page.tsx`): Mautpreise und die September-Behauptung sind seit 2026-11-25 raus, offen sind noch der Block „Was kostet ein Österreich-Urlaub?“ (lauter „ab ~X €“-Preise – Preisregel), der Vignettenpreis und der verstümmelte Satz zur Digital-Vignette („gilt erst ab dem 18. Tag nach Kauf rückwirkend nicht“ – Regel bei ASFINAG nachlesen) sowie „Badeseen bis 28 °C“ (gegen AGES prüfen).

---

## Log (neueste zuerst)

<!-- Format: - YYYY-MM-DD — [Feature|Content] Kurzbeschreibung -->

- 2026-12-22 — [Feature] **„Umgebung auf der Karte“ von jedem Artikel und Basislager aus** (Backlog `/karte` (l)). Der Artikel-Block „Weitere Ziele im Umkreis“ zeigt höchstens 4 Ziele; darunter steht jetzt ein Link auf die herausgezoomte Karte mit Startpunkt-Marker, wo alle Ziele **und Unterkünfte** im Ausschnitt nach Abstand gelistet sind. Artikel mit Startpunkt, aber ohne Nachbarn im 15-km-Umkreis (z. B. Krimmler Wasserfälle) hatten gar keinen Block, sie bekommen „Was liegt in der Umgebung?“ mit demselben Link (eine Zoomstufe weiter). Auf `/unterkuenfte/basislager` hat jede Karte „Umgebung auf der Karte“. Dabei gefunden und behoben: `/karte` und `/routenplaner` erbten den Canonical `/` aus dem Root-Layout, galten für Google also als Kopie der Startseite – jetzt mit eigenem Canonical. Mit Typecheck und lokalem Dev-Server geprüft. Nach dem Deploy prüfen: Link unter `/blog/krimmler-wasserfaelle` und `/blog/weissensee-kaernten-geheimtipp`, `/unterkuenfte/basislager`; in der Search Console `/karte` und `/routenplaner` neu indexieren lassen.

- 2026-12-21 — [Content] **Faktencheck Krimmler Wasserfälle** (zweiter Lauf am selben Tag; ein paralleler Lauf hatte Wolfgangsee und Kitzsteinhorn schon erledigt, dessen Fassung bleibt unverändert). Geprüft gegen Gemeinde Krimml (Fallstufen, Gehzeiten, Saison, Wintersperre), Österreich Werbung, Wikipedia und OSM. Falsch war vor allem der Titel „Europas höchster Wasserfall“ (es sind die höchsten Österreichs), dazu „15 Minuten“/„30 Minuten“ bis zum unteren Fall (laut Gemeinde rund 20), „1,5 Stunden von Salzburg“ (gut zwei) und eine pauschale Wintersperre (der Weg ist bis Hanke’s Cafe offen, nur der obere Teil gesperrt). Jetzt mit den drei Fallstufen, offiziellen Gehzeiten als `routeVariants`, vier `planningMistakes`, `officialLinks` und Startpunkt am Parkplatz Burgwaldwiese; vier Krimml-Tipps in `themen-picks.ts`/`monatstipps.ts` angeglichen. Nach dem Deploy prüfen: `/blog/krimmler-wasserfaelle` (Varianten, Warnbox, „Offizielle Infos“, Startpunkt auf der Karte) und `/hitzefreundliche-ausfluege`.

- 2026-12-21 — [Content] **Faktencheck Wolfgangsee/St. Gilgen und Kitzsteinhorn** (Salzburg), geprüft gegen Salzkammergut Tourismus, SALZBURG24-Preis-Check (Juni 2026), Zwölferhorn-Seilbahn, WolfgangseeSchifffahrt/5 Schätze, Mozarthaus und die Betreiberseiten/Presse-Basistexte des Kitzsteinhorns. Falsch war u. a.: Wolfgangsee „an der Grenze zum Salzkammergut“, Schafbergbahn „startet in St. Gilgen“ (fährt in St. Wolfgang ab), Strandbad ohne Hinweis auf freien Eintritt, Kitzsteinhorn „Schnee das ganze Jahr“/„ganzjähriger Skibetrieb“, Startpunkt am Gipfel statt an der Talstation. Jetzt mit Gratis-Badeplätzen, Zwölferhorn-Daten, Mozart-Fakten, ICE ARENA, Wegen je Höhenstufe, Bus 660, `planningMistakes`, `officialLinks` und neuen Startpunkten (Strandbad St. Gilgen, Talstation Kesselfallstraße); dazu Badeplatz-Check (St. Gilgen „gratis“), ein Monatstipp und der Zeller-See-Artikel angeglichen. Nach dem Deploy prüfen: `/blog/wolfgangsee-st-gilgen` und `/blog/kitzsteinhorn-kaprun` (Warnbox, „Offizielle Infos“, Startpunkt-Karte) und `/badeplaetze` mit Filter „gratis“.

- 2026-12-19 — [Feature] **„Baden mit Hund“: jede Stelle auf der Karte** (Backlog `/baden-mit-hund` (c)). Die 25 Stellen haben jetzt ein Feld `lage` mit den Punkten, die die Quelle (Kärnten Werbung) selbst per Google-Maps-Link angibt – Kurzlinks aufgelöst, nichts geschätzt. Jede Karte auf `/baden-mit-hund` hat dadurch „Auf der Karte“ (Deep-Link `/karte?lat=&lng=&zoom=15&name=`), wo seit dem 2026-12-08 Ausflugsziele und Unterkünfte in der Nähe nach Abstand stehen; wo die Quelle nur Parkplatz, Ausgangspunkt oder den See als Ganzes verlinkt, sagt der Linktext das („Parkplatz Forstsee auf der Karte“, bei Klammen/Wasserfällen zwei Links). Punkte, die die Stelle selbst sind, gehen zusätzlich als `geo` ins `ItemList`-JSON-LD. Nach dem Deploy prüfen: `/baden-mit-hund` (Links unter den Karten), z. B. „Hundewiese beim Strandbad Klagenfurt“ → Karte mit grünem Pin und Listen mit km, und im Quelltext `GeoCoordinates`.

Ältere Einträge: `DAILY-ARCHIV.md` (nur per grep durchsuchen).
