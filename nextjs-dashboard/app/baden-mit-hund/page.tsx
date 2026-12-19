import Link from 'next/link';
import type { Metadata } from 'next';
import { getPostBySlug } from '@/app/lib/posts';
import { BASE, breadcrumbSchema } from '@/app/lib/seo';
import { steckbriefFuer } from '@/app/lib/seen-messstellen';
import {
  HUNDE_GROUPS as GROUPS,
  HUNDE_VERBOTE,
  HUNDE_ART,
  type HundeArt,
  type HundePlatz,
} from '@/app/lib/themen-picks';

// Alle Regeln stammen aus der Übersicht der Kärnten Werbung (siehe themen-picks.ts).
const QUELLE = 'https://www.kaernten.at/urlaub-mit-hund/baden-mit-hund-an-kaerntner-seen';

export const metadata: Metadata = {
  title: 'Baden mit Hund in Kärnten – Hundestrände, freie Zugänge & Verbote',
  description: 'Wo dein Hund in Kärnten ins Wasser darf: Hundestrände am Wörthersee, Keutschacher See, Ossiacher See und Pressegger See, Naturbadeplätze an Teichen und Flüssen – und an welchen Seen Hunde nicht baden dürfen.',
  keywords: ['Baden mit Hund Kärnten', 'Hundestrand Kärnten', 'Hundestrand Wörthersee', 'Hundebadeplatz Kärnten', 'Urlaub mit Hund Kärnten', 'Hund baden See Kärnten'],
  alternates: { canonical: '/baden-mit-hund' },
};

const ART_STYLE: Record<HundeArt, string> = {
  hundestrand: 'border-sky-400 text-sky-800 bg-sky-50',
  baden:       'border-green-600 text-green-800 bg-green-50',
  natur:       'border-amber-500 text-amber-800 bg-amber-50',
  abkuehlung:  'border-hairline text-ink-muted bg-paper',
};

function ArtBadge({ art }: { art: HundeArt }) {
  return (
    <span className={`inline-block border px-1.5 py-0.5 rounded-sm font-mono uppercase text-[11px] tracking-wide ${ART_STYLE[art]}`}>
      {HUNDE_ART[art].label}
    </span>
  );
}

/** Deep-Links auf /karte (Startpunkt-Marker + Listen mit Abstand), ein Link je Punkt aus `lage`. */
function karteLinks(p: HundePlatz): { href: string; label: string }[] {
  return (p.lage ?? []).map((l) => ({
    href: `/karte?lat=${l.coords[0]}&lng=${l.coords[1]}&zoom=15&name=${encodeURIComponent(l.name ?? p.name)}`,
    label: l.name ? `${l.name} auf der Karte` : 'Auf der Karte',
  }));
}

/** `geo` fürs JSON-LD nur, wenn der Punkt die Stelle selbst ist (siehe Kommentar in themen-picks.ts). */
function geoFuer(p: HundePlatz) {
  const l = p.lage && p.lage.length === 1 && !p.lage[0].name ? p.lage[0] : undefined;
  return l ? { '@type': 'GeoCoordinates', latitude: l.coords[0], longitude: l.coords[1] } : undefined;
}

/** Links unter einem Eintrag: Karte, Artikel und Seen-Steckbrief (jeweils falls vorhanden). */
function Weiter({ slug, see, karte = [] }: { slug?: string; see?: string; karte?: { href: string; label: string }[] }) {
  const post = slug ? getPostBySlug(slug) : undefined;
  const steckbrief = see ? steckbriefFuer(see) : undefined;
  if (!post && !steckbrief && karte.length === 0) return null;
  return (
    <div className="mt-3 flex flex-col gap-1 text-fine">
      {karte.map((k) => (
        <Link key={k.href} href={k.href} className="text-ink underline decoration-signal decoration-1 underline-offset-[3px] hover:text-signal-dark">
          {k.label}
        </Link>
      ))}
      {post && (
        <Link href={`/blog/${post.slug}`} className="text-ink underline decoration-signal decoration-1 underline-offset-[3px] hover:text-signal-dark">
          Artikel: {post.title}
        </Link>
      )}
      {steckbrief && (
        <Link href={`/wassertemperatur/${steckbrief.slug}`} className="text-ink underline decoration-signal decoration-1 underline-offset-[3px] hover:text-signal-dark">
          {see}: {steckbrief.live ? 'Wassertemperatur live' : 'Wassertemperatur'} &amp; Badestellen
        </Link>
      )}
    </div>
  );
}

export default function BadenMitHundPage() {
  const allPicks = GROUPS.flatMap((g) => g.picks);
  const straende = allPicks.filter((p) => p.art === 'hundestrand').length;

  const jsonLd = [
    breadcrumbSchema([
      { name: 'Startseite', url: BASE },
      { name: 'Baden mit Hund in Kärnten', url: `${BASE}/baden-mit-hund` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Badeplätze für Hunde in Kärnten',
      numberOfItems: allPicks.length,
      itemListElement: allPicks.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Place',
          name: p.see && !p.name.includes(p.see) ? `${p.name} (${p.see})` : p.name,
          description: p.regel,
          geo: geoFuer(p),
          containedInPlace: { '@type': 'AdministrativeArea', name: 'Kärnten' },
        },
      })),
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-14 md:py-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <p className="eyebrow mb-2">Mit Hund unterwegs</p>
      <h1 className="font-serif text-display font-extrabold mb-3 text-ink">Baden mit Hund in Kärnten</h1>
      <p className="text-ink-soft max-w-2xl mb-4 leading-relaxed">
        Ausgerechnet an den bekanntesten Seen dürfen Hunde meist nicht ins Wasser: Am Wörthersee gilt in
        den öffentlichen Strandbädern grundsätzlich ein Badeverbot für Hunde, am Faaker See, Klopeiner See
        und Turnersee dürfen sie ebenfalls nicht baden. Hier stehen {allPicks.length} Stellen,
        an denen der Hund ins Wasser darf – {straende} davon mit eigenem Hundestrand –, nach Gegend sortiert
        und mit den Regeln, die dort gelten.
      </p>
      <p className="text-fine text-ink-soft max-w-2xl mb-10">
        Die Seite deckt vorerst nur Kärnten ab. Grundlage ist die Übersicht der{' '}
        <a href={QUELLE} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-signal decoration-1 underline-offset-[3px] hover:text-signal-dark">
          Kärnten Werbung
        </a>{' '}
        (abgerufen im Dezember 2026). Regeln können sich von Saison zu Saison ändern – vor Ort gilt die Beschilderung.
        Jede Stelle lässt sich auf unserer Karte öffnen, und zwar dort, wohin auch die Quelle verlinkt (bei einigen ist
        das der Parkplatz oder Ausgangspunkt). Unter der Karte stehen dann Ausflugsziele und Unterkünfte
        in der Nähe, sortiert nach Luftlinie.
      </p>

      {/* Begriffe */}
      <div className="border-l-4 border-sky-400 bg-sky-50 px-5 py-4 mb-14 max-w-2xl">
        <p className="eyebrow mb-2">„Hund erlaubt“ heißt nicht „Hund darf baden“</p>
        <p className="text-caption text-ink-muted mb-3">
          Viele Strandbäder lassen Hunde an der Leine aufs Gelände, aber nicht ins Wasser. Auf dieser Seite
          stehen nur Plätze, an denen der Hund wirklich ins Wasser darf:
        </p>
        <ul className="space-y-2 text-caption text-ink-muted">
          {(Object.keys(HUNDE_ART) as HundeArt[]).map((art) => (
            <li key={art} className="flex items-start gap-2.5">
              <span className="shrink-0 mt-0.5"><ArtBadge art={art} /></span>
              <span>{HUNDE_ART[art].text}</span>
            </li>
          ))}
        </ul>
      </div>

      {GROUPS.map((g) => (
        <section key={g.title} className="mb-16 md:mb-20">
          <h2 className="font-serif text-lead font-bold mb-1 text-ink">{g.title}</h2>
          <p className="text-caption text-ink-soft mb-5 max-w-2xl">{g.note}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {g.picks.map((p) => (
              <div key={p.name} className="surface-card p-4 flex flex-col">
                <div><ArtBadge art={p.art} /></div>
                <h3 className="font-semibold text-ink leading-snug mt-2">{p.name}</h3>
                <p className="text-fine text-ink-soft mt-0.5">{p.ort}</p>
                <p className="mt-2 text-caption text-ink-muted">{p.regel}</p>
                {p.tipp && (
                  <p className="mt-2 text-caption text-ink-muted border-l-2 border-sky-300 pl-2.5">
                    <span className="label-mono mr-1.5">Tipp</span>{p.tipp}
                  </p>
                )}
                <Weiter slug={p.slug} see={p.see} karte={karteLinks(p)} />
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Verbote */}
      <section className="mb-16 md:mb-20 max-w-3xl">
        <h2 className="font-serif text-lead font-bold mb-1 text-ink">Hier dürfen Hunde nicht ins Wasser</h2>
        <p className="text-caption text-ink-soft mb-5 max-w-2xl">
          An diesen Seen sind Hunde höchstens an der Leine auf dem Gelände erlaubt – baden dürfen sie nicht.
        </p>
        <ul className="border-t-2 border-t-ink border-b border-b-hairline divide-y divide-hairline">
          {HUNDE_VERBOTE.map((v) => (
            <li key={v.see} className="py-4 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6">
              <p className="font-semibold text-ink">{v.see}</p>
              <div>
                <p className="text-caption text-ink-muted mt-1 sm:mt-0">{v.regel}</p>
                <Weiter slug={v.slug} see={v.see} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Badetag-Check */}
      <div className="border-l-4 border-sky-400 bg-sky-50 px-5 py-4 mb-12 max-w-2xl">
        <p className="eyebrow mb-2">Badetag mit Hund: kurz gecheckt</p>
        <ul className="space-y-1.5 text-caption text-ink-muted">
          <li className="flex items-start gap-2.5"><span className="shrink-0 mt-1.5 w-3 h-px bg-sky-500 inline-block" />Leinenpflicht gilt vielerorts auf Liegewiesen und Wegen, manchmal sogar im Wasser (Stausee Soboth) – Leine und Kotbeutel immer dabei</li>
          <li className="flex items-start gap-2.5"><span className="shrink-0 mt-1.5 w-3 h-px bg-sky-500 inline-block" />Schilfgürtel und abgesperrte Uferzonen sind Brutplätze für Vögel – dort hat der Hund nichts zu suchen</li>
          <li className="flex items-start gap-2.5"><span className="shrink-0 mt-1.5 w-3 h-px bg-sky-500 inline-block" />Frisches Trinkwasser mitnehmen und Schatten einplanen; Parkplätze und Promenaden werden im Sommer heiß für die Pfoten</li>
          <li className="flex items-start gap-2.5"><span className="shrink-0 mt-1.5 w-3 h-px bg-sky-500 inline-block" />In der Hochsaison früh kommen – dann ist es ruhiger und kühler. Für unsichere oder junge Hunde sind Naturplätze oft besser als volle Strandbäder</li>
          <li className="flex items-start gap-2.5"><span className="shrink-0 mt-1.5 w-3 h-px bg-sky-500 inline-block" />Mit Bus und Bahn dürfen Hunde mit, in der Regel an der Leine und mit Maulkorb; ob ein eigenes Ticket nötig ist, hängt von Größe und Verkehrsunternehmen ab</li>
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/badeplaetze" className="inline-block bg-ink text-white text-caption font-semibold px-5 py-2.5 hover:bg-green-700 transition-colors rounded-sm">
          Badeplatz-Check
        </Link>
        <Link href="/badeseen/kaernten" className="btn btn-secondary btn-sm">
          Alle Badeseen in Kärnten
        </Link>
        <Link href="/wassertemperatur" className="btn btn-secondary btn-sm">
          Wassertemperatur live
        </Link>
        <Link href="/regionen/kaernten" className="btn btn-secondary btn-sm">
          Kärnten entdecken
        </Link>
        <Link href="/ausflugsplaner" className="btn btn-quiet btn-sm">
          Alle Themenseiten
        </Link>
      </div>
    </div>
  );
}
