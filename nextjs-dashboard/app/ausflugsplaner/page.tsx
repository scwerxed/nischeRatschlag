import Link from 'next/link';
import type { Metadata } from 'next';
import { BASE, breadcrumbSchema } from '@/app/lib/seo';

export const metadata: Metadata = {
  title: 'Ausflugsplaner – alle Themenseiten auf einen Blick',
  description: 'Der schnellste Weg zum passenden Ausflugsziel: nach Wetter, Zeitfenster, Monat, Anreise oder Badesee sortiert. Alle Themenseiten des Bergseen Guide an einem Ort.',
  keywords: ['Ausflugsziele Österreich finden', 'Ausflugsplaner', 'Tagesausflug Österreich Ideen', 'Ausflug nach Wetter', 'Ausflug nach Zeit'],
  alternates: { canonical: '/ausflugsplaner' },
};

type Item = { href: string; title: string; desc: string };
type Group = { title: string; note: string; items: Item[] };

const GROUPS: Group[] = [
  {
    title: 'Nach Wetter',
    note: 'Erst das Wetter checken, dann das Ziel wählen.',
    items: [
      { href: '/regentaugliche-ausfluege', title: 'Ausflüge bei Regen', desc: 'Thermen, Höhlen, Burgen & Städte für den Schlechtwetter-Tag.' },
      { href: '/hitzefreundliche-ausfluege', title: 'Kühle Ausflüge bei Hitze', desc: 'Klammen, Höhlenkühle und Höhenluft für Tage über 30 Grad.' },
      { href: '/aussicht-ohne-anstrengung', title: 'Aussicht ohne Anstrengung', desc: 'Bergbahnen, Panoramastraßen & Aussichtstürme ohne langen Aufstieg.' },
    ],
  },
  {
    title: 'Nach Zeit',
    note: 'Wie viel Zeit steht wirklich zur Verfügung?',
    items: [
      { href: '/ausfluege-nach-dauer', title: 'Ausflüge nach Dauer', desc: 'Unter 2 Stunden, halber Tag, ganzer Tag oder Wochenende.' },
      { href: '/zwei-ausfluege-an-einem-tag', title: 'Zwei Ausflüge an einem Tag', desc: 'Zwei nah beieinander liegende Halbtags-Ziele für Vormittag & Nachmittag kombiniert.' },
      { href: '/feierabend-ausfluege', title: 'Feierabend-Ausflüge', desc: 'Ab Wien, Graz & Salzburg – abendtauglich, unter 45 Minuten Anfahrt.' },
      { href: '/sonnenuntergang-spots', title: 'Sonnenuntergang-Spots', desc: 'Berge, Seen & Türme mit dem besten Blick zur Golden Hour – inkl. Rückweg-Hinweisen.' },
      { href: '/wochenendtrip', title: 'Wochenendtrips', desc: 'Kurztrips ab Wien, Graz, Salzburg, Linz, Innsbruck & Klagenfurt, nach Fahrzeit sortiert.' },
      { href: '/unterkuenfte/basislager', title: 'Basislager', desc: 'Urlaubsorte mit den meisten Ausflugszielen im Umkreis – einmal einchecken, jeden Tag ein neues Ziel.' },
    ],
  },
  {
    title: 'Baden & Seen',
    note: 'Für alle, bei denen der See das Ziel ist – nicht nur die Zugabe.',
    items: [
      { href: '/seen-vergleich', title: 'Seen-Vergleich', desc: 'Wassertemperatur, Größe & Charakter der beliebtesten Seen im direkten Vergleich.' },
      { href: '/badeplaetze', title: 'Badeplatz-Check', desc: 'Konkrete Badeplätze, filterbar nach gratis, Schatten, flach, WC, Hund.' },
      { href: '/baden-mit-hund', title: 'Baden mit Hund in Kärnten', desc: 'Hundestrände, Naturbadeplätze und Flusszugänge, an denen der Hund ins Wasser darf – und die Seen mit Hundebadeverbot.' },
      { href: '/wassertemperatur', title: 'Wassertemperatur live', desc: 'Aktuelle Messwerte von 33 offiziellen Messstellen an 28 Seen in Kärnten, Salzburg & OÖ, jeder See mit eigenem Steckbrief (Badestellen, Badewasser-Qualität, Artikel) – für alle übrigen EU-Badestellen Österreichs die Wassertemperatur der letzten offiziellen Probe, dazu Steckbriefe für 18 bekannte Seen ohne Live-Messstelle vom Achensee bis zum Neusiedler See.' },
      { href: '/badeseen', title: 'Badeseen nach Bundesland', desc: 'Alle offiziellen EU-Badestellen je Bundesland, nach See geordnet – mit amtlicher Wasserqualität, letzter Probe und Sperren.' },
      { href: '/wandern-baden', title: 'Wandern + Baden', desc: 'Wanderung und Badesee kombiniert – erst der Gipfel, dann die Abkühlung.' },
      { href: '/unterkuenfte/am-see', title: 'Unterkünfte am See', desc: 'Hotels, Ferienwohnungen & Camping direkt am Wasser – nach Bundesland sortiert.' },
    ],
  },
  {
    title: 'Mit Kindern',
    note: 'Ziele, bei denen Kinder nicht nur mitkommen, sondern Spaß haben.',
    items: [
      { href: '/familienausfluege', title: 'Familienausflüge', desc: 'Tiere, Erlebniswelten, Badeseen mit flachem Einstieg & kurze Naturwege – mit Tipp je Ziel.' },
    ],
  },
  {
    title: 'Nach Monat',
    note: 'Nicht jedes Ziel passt zu jeder Jahreszeit.',
    items: [
      { href: '/beste-ausfluege', title: 'Beste Ausflüge im Monat', desc: 'Kuratierte Tipps von Juli bis Dezember – mit Begründung, warum genau jetzt.' },
    ],
  },
  {
    title: 'Ohne Auto & mit Karte',
    note: 'Für die Anreise- und Routenplanung.',
    items: [
      { href: '/bahnhofsausfluege', title: 'Ausflüge ab Bahnhof', desc: 'Ziele direkt an der Bahnstrecke oder mit Schiff-/Bus-Anschluss – ohne Auto.' },
      { href: '/karte', title: 'Wanderkarte', desc: 'Interaktive Karte mit den Ausflugszielen aus dem Magazin, Wanderwegen, Gipfeln und Unterkünften.' },
      { href: '/routenplaner', title: 'Routenplaner', desc: 'Eigene Wanderroute planen, mit Höhenprofil und Schwierigkeitseinschätzung.' },
    ],
  },
];

export default function AusflugsplanerPage() {
  const jsonLd = [
    breadcrumbSchema([
      { name: 'Startseite', url: BASE },
      { name: 'Ausflugsplaner', url: `${BASE}/ausflugsplaner` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Themenseiten des Bergseen Guide',
      numberOfItems: GROUPS.flatMap((g) => g.items).length,
      itemListElement: GROUPS.flatMap((g) => g.items).map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${BASE}${item.href}`,
        name: item.title,
      })),
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-14 md:py-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <p className="eyebrow mb-2">Übersicht</p>
      <h1 className="font-serif text-display font-extrabold mb-3 text-ink">Der Ausflugsplaner</h1>
      <p className="text-ink-soft max-w-2xl mb-12 leading-relaxed">
        Statt durch alle Artikel zu scrollen: Hier sind alle Themenseiten des Bergseen Guide an
        einem Ort – sortiert nach Wetter, Zeitfenster, Monat, Anreise oder Badesee. Einfach das
        passende Kriterium wählen und direkt zu den kuratierten Zielen springen.
      </p>

      {GROUPS.map((g) => (
        <section key={g.title} className="mb-12">
          <h2 className="font-serif text-lead font-bold mb-1 text-ink">{g.title}</h2>
          <p className="text-caption text-ink-soft mb-5 max-w-2xl">{g.note}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {g.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group block border border-hairline p-5 hover:border-ink transition rounded-lg"
              >
                <h3 className="font-serif text-tagline font-bold text-ink group-hover:underline decoration-signal decoration-2 underline-offset-4">{item.title}</h3>
                <p className="text-caption text-ink-muted mt-1.5 leading-relaxed">{item.desc}</p>
                <span className="mt-3 inline-block text-caption font-semibold text-ink underline decoration-signal underline-offset-[3px]">Ansehen →</span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <div className="mt-4 flex flex-wrap gap-3">
        <Link href="/blog" className="inline-block bg-ink text-white text-caption font-semibold px-5 py-2.5 hover:bg-green-700 transition-colors rounded-sm">
          Alle Artikel im Magazin
        </Link>
        <Link href="/#regionen" className="btn btn-secondary btn-sm">
          Nach Bundesland stöbern
        </Link>
      </div>
    </div>
  );
}
