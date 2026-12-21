// Badeplatz-Check: konkrete Badeplätze mit den Eigenschaften, nach denen
// wirklich gesucht wird (gratis, Schatten, flacher Einstieg, WC, Gastro,
// nach Wanderung erreichbar, Hundestrand in der Nähe).
// Angaben nach bestem Wissen – auf der Seite steht ein Ohne-Gewähr-Hinweis.

export const FEATURES = {
  gratis:   { label: 'Gratis',              icon: '✓' },
  schatten: { label: 'Schattenplätze',      icon: '🌳' },
  flach:    { label: 'Flacher Einstieg',    icon: '👶' },
  wc:       { label: 'WC vorhanden',        icon: '🚻' },
  gastro:   { label: 'Essen & Trinken',     icon: '🍽' },
  wandern:  { label: 'Nach Wanderung',      icon: '🥾' },
  hund:     { label: 'Hundestrand nahe',    icon: '🐕' },
} as const;

export type FeatureKey = keyof typeof FEATURES;

export type Badeplatz = {
  name: string;
  see: string;
  region: string;       // Anzeigename
  slug?: string;        // zugehöriger Artikel
  features: FeatureKey[];
  hinweis: string;
  agesId?: string;      // offizielle EU-Badestelle der AGES (BADEGEWAESSERID) → Badewasser-Qualität
};

/** Schlanke, serialisierbare AGES-Zusammenfassung für die Karten (serverseitig aus `gewaesser.ts` gebaut). */
export type BadeplatzQualitaet = {
  messstelle: string;
  einstufung?: { jahr: number; label: string; tone: 'gut' | 'mittel' | 'schlecht' };
  letzteProbe?: string;
  wasser: number | null;
  gesperrt: boolean;
  sperrgrund: string;
};

export const BADEPLAETZE: Badeplatz[] = [
  // Kärnten
  { name: 'Freie Seezugänge Reifnitz', see: 'Wörthersee', region: 'Kärnten', slug: 'beste-badestellen-woerthersee', features: ['gratis', 'schatten'], agesId: 'AT2110001300120020', hinweis: 'Zwei kostenlose Zugänge an der Süduferstraße zwischen Sekirn und Reifnitz mit großen Liegewiesen, aber nur kleinen Parkstreifen – früh kommen. An einem der beiden geht es über eine steile Böschung ins Wasser.' },
  { name: 'Strandbad Klagenfurt', see: 'Wörthersee', region: 'Kärnten', slug: 'beste-badestellen-woerthersee', features: ['flach', 'wc', 'gastro', 'schatten', 'hund'], agesId: 'AT2110000100120040', hinweis: 'Eines der größten Strandbäder Europas – Kinderbereich mit flachem Wasser. Daneben liegt die Hundewiese, einer der wenigen offiziellen Badeplätze für Hunde am Wörthersee.' },
  { name: 'Unterburg am Klopeiner See', see: 'Klopeiner See', region: 'Kärnten', slug: 'klopeiner-see-badeurlaub', features: ['wc', 'gastro', 'wandern'], agesId: 'AT2130003100050010', hinweis: 'Einer der wärmsten Badeseen Österreichs, die Promenade führt rund um den See. Viele Strandbäder sind privat, die Gemeindestrände kosten Eintritt; Hunde dürfen teils an der Leine mit, aber nicht ins Wasser.' },
  { name: 'Uferwege Techendorf', see: 'Weissensee', region: 'Kärnten', slug: 'weissensee-kaernten-geheimtipp', features: ['gratis', 'schatten', 'wandern'], agesId: 'AT2120003600110020', hinweis: 'Freie Einstiege entlang der Uferwege – ideal nach einer Runde am See.' },
  { name: 'Strandbad Faak', see: 'Faaker See', region: 'Kärnten', slug: 'faaker-see-badestellen', features: ['wc', 'gastro'], agesId: 'AT2110002900020020', hinweis: 'Strandbad der Gemeinde Finkenstein am türkisen See. Der See ist in Privatbesitz, freie Uferplätze sind rar – und für Hunde gilt ein Badeverbot.' },
  { name: 'Seebad Bodensdorf', see: 'Ossiacher See', region: 'Kärnten', slug: 'ossiacher-see-badeurlaub', features: ['gratis', 'gastro'], agesId: 'AT2122100900080050', hinweis: 'Strandbad der Gemeinde Steindorf, laut Region Villach der größte kostenfreie Seezugang am See; Parken kostenpflichtig, Abenteuer-Spielplatz und Seeterrasse.' },
  { name: 'Uferpromenade Millstatt', see: 'Millstätter See', region: 'Kärnten', slug: 'millstaetter-see-wandern-und-schwimmen', features: ['gratis', 'wandern', 'schatten'], agesId: 'AT2120002200070030', hinweis: 'Freie Zugänge entlang der Promenade – nach der Saison angenehm leer.' },
  { name: 'Badestelle Keutschach', see: 'Keutschacher See', region: 'Kärnten', slug: 'keutschacher-seental-radtour', features: ['wandern', 'hund'], agesId: 'AT2110000700040020', hinweis: 'Offizielle Badestelle beim Ort Keutschach; Eintritt in den Strandbädern am See vorab prüfen. Ruhigere Alternative zum Wörthersee gleich nebenan, gut mit der Seental-Radtour kombinierbar. Für Hunde gibt es beim Strandcamping Süd eine öffentlich zugängliche Hundebucht.' },
  // Steiermark
  { name: 'Ostufer Grundlsee', see: 'Grundlsee', region: 'Steiermark', slug: 'grundlsee-steirisches-meer', features: ['gratis', 'wandern', 'schatten'], agesId: 'AT2220001500230040', hinweis: 'Das „steirische Meer" – ruhige Uferabschnitte, gut mit der Wanderung zum Toplitzsee kombinierbar.' },
  { name: 'Seeuferweg Altaussee', see: 'Altausseer See', region: 'Steiermark', slug: 'altausseer-see-baden', features: ['gratis', 'wandern'], agesId: 'AT2220000400010010', hinweis: 'Flacher Rundweg mit freien Einstiegen; Motorboote sind am See verboten.' },
  { name: 'Strandbad Stubenberg', see: 'Stubenbergsee', region: 'Steiermark', slug: 'stubenbergsee-baden', features: ['flach', 'wc', 'gastro'], agesId: 'AT2240011200340010', hinweis: 'Einer der wärmsten Badeseen der Oststeiermark – beliebtes Ziel ab Graz.' },
  // Salzburg
  { name: 'Badeplätze am Fuschlsee', see: 'Fuschlsee', region: 'Salzburg', slug: 'fuschlsee-baden', features: ['gratis', 'schatten', 'wandern'], agesId: 'AT3230002600100010', hinweis: 'Gratis am öffentlichen Strand im Ortskern von Fuschl, die Bäder rundum kosten Eintritt. Dazu passt der Seerundweg (11 km, ca. 3 Std.).' },
  { name: 'Strandbad Zell am See', see: 'Zeller See', region: 'Salzburg', slug: 'zell-am-see-zeller-see', features: ['flach', 'wc', 'gastro'], agesId: 'AT3220005300250050', hinweis: 'Baden mit Blick auf die Hohen Tauern.' },
  { name: 'Strandbad St. Gilgen', see: 'Wolfgangsee', region: 'Salzburg', slug: 'wolfgangsee-st-gilgen', features: ['gratis', 'flach', 'wc', 'gastro', 'schatten'], agesId: 'AT3230004400240030', hinweis: 'Großes Strandbad im Ort mit Kinderbereich, Steganlage mit Sprungbrett und Restaurant; Eintritt laut Salzkammergut Tourismus frei, Parken kostenpflichtig.' },
  // Oberösterreich
  { name: 'Freie Einstiege Attersee-Ostufer', see: 'Attersee', region: 'Oberösterreich', slug: 'attersee-baden', features: ['gratis', 'wandern'], agesId: 'AT3150006900010070', hinweis: 'Glasklares Wasser; wenige Parkplätze – Rad oder Bus nutzen.' },
  { name: 'Strandbad Gmunden', see: 'Traunsee', region: 'Oberösterreich', slug: 'traunsee-gmunden', features: ['wc', 'gastro', 'schatten'], agesId: 'AT3150000500270040', hinweis: 'Kühles, tiefes Wasser unterm Traunstein.' },
  { name: 'Badestege am Nordufer', see: 'Gleinkersee', region: 'Oberösterreich', slug: 'gleinkersee-baden', features: ['gratis', 'gastro', 'wandern'], agesId: 'AT3140001900150010', hinweis: 'Kleiner Bergsee unterm Seespitz – Ufer frei, die Liegewiese beim Seebauer kostet in der Saison Eintritt.' },
  { name: 'Liegewiese an der Seeau', see: 'Offensee', region: 'Oberösterreich', slug: 'offensee-baden-ebensee', features: ['gratis', 'gastro', 'wandern'], agesId: 'AT3150000400240010', hinweis: 'Naturschutzgebiet: im Sommer kein SUP, Kajak oder Luftmatratze; vom Parkplatz rund 15–20 Min. zu Fuß.' },
  // Tirol
  { name: 'Uferzonen Pertisau', see: 'Achensee', region: 'Tirol', slug: 'achensee-tirol', features: ['gratis', 'wandern', 'wc'], agesId: 'AT3350005600010030', hinweis: 'Alpin-frisch – nach einer Karwendel-Wanderung genau richtig.' },
  { name: 'Badeplätze am Plansee', see: 'Plansee', region: 'Tirol', slug: 'plansee-tirol-baden', features: ['gratis', 'schatten'], agesId: 'AT3310002800190010', hinweis: 'Ruhig und naturbelassen – der Fjord Tirols.' },
  { name: 'Strandbad Walchsee', see: 'Walchsee', region: 'Tirol', slug: 'walchsee-kaiserwinkl', features: ['flach', 'wc', 'gastro'], agesId: 'AT3350004800280030', hinweis: 'Warmer Familiensee im Kaiserwinkl.' },
  // Wien
  { name: 'Gänsehäufel', see: 'Alte Donau', region: 'Wien', slug: 'alte-donau-baden-wien', features: ['flach', 'wc', 'gastro', 'schatten'], agesId: 'AT1300002200010020', hinweis: 'Wiens Klassiker – Strandbad-Insel mit altem Baumbestand.' },
  { name: 'Donauinsel', see: 'Neue Donau', region: 'Wien', slug: 'donauinsel-wien', features: ['gratis', 'wc', 'gastro'], agesId: 'AT1300002200020100', hinweis: 'Kilometerlange freie Badezonen, mit der U-Bahn erreichbar.' },
  // Burgenland
  { name: 'Strandbad Podersdorf', see: 'Neusiedler See', region: 'Burgenland', slug: 'podersdorf-am-see', features: ['flach', 'wc', 'gastro'], agesId: 'AT1120006100060010', hinweis: 'Sehr flach und warm – der Klassiker am Ostufer.' },
  { name: 'Illmitz Ostufer', see: 'Neusiedler See', region: 'Burgenland', slug: 'neusiedler-see-baden-segeln', features: ['flach', 'wc', 'gastro'], agesId: 'AT1120005200060010', hinweis: 'Sehr flach und windexponiert – Warmwasser-Klassiker mit Segel- und Surfspots.' },
  // Niederösterreich
  { name: 'Strandbad Lunz', see: 'Lunzer See', region: 'Niederösterreich', slug: 'lunzer-see-baden', features: ['wc', 'gastro', 'wandern', 'schatten'], agesId: 'AT1210008000350010', hinweis: 'Wärmster Gebirgssee der Region; Uferwege direkt ab Bad.' },
  { name: 'Naturbuchten Stausee Ottenstein', see: 'Stausee Ottenstein', region: 'Niederösterreich', slug: 'stausee-ottenstein-waldviertel', features: ['gratis', 'wandern'], agesId: 'AT1240011100320010', hinweis: 'Fjordartige Buchten im Waldviertel – ruhiger als die bekannten Seen im Osten, dafür kühler.' },
  // Vorarlberg
  { name: 'Strandbad Bregenz', see: 'Bodensee', region: 'Vorarlberg', slug: 'bregenz-bodensee', features: ['flach', 'wc', 'gastro', 'schatten'], agesId: 'AT3420000300030050', hinweis: 'Baden mit Blick über den Bodensee – abends Festspiel-Kulisse.' },
];
