export function Glossar() {
  return (
    <article className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-content">
        <h1 className="text-3xl font-bold text-blue-primary sm:text-4xl">Glossar</h1>

        <dl className="mt-12 space-y-10">
          <div className="rounded-sm border-2 border-blue-primary bg-white p-6 sm:p-8">
            <dt className="text-xl font-bold text-blue-primary">WCAG</dt>
            <dd className="mt-4 text-base font-semibold leading-relaxed text-blue-primary sm:text-lg">
              Web Content Accessibility Guidelines – internationaler Standard für barrierefreie Webinhalte. Stufen A, AA
              und AAA definieren steigende Anforderungen; in der Praxis ist AA häufig die relevante Zielmarke.
            </dd>
          </div>

          <div className="rounded-sm border-2 border-blue-primary bg-white p-6 sm:p-8">
            <dt className="text-xl font-bold text-blue-primary">EAA</dt>
            <dd className="mt-4 text-base font-semibold leading-relaxed text-blue-primary sm:text-lg">
              European Accessibility Act – EU-Rahmen für die Barrierefreiheit bestimmter Produkte und Dienstleistungen.
              In Österreich ist der Anwendungsbereich seit dem Stichtag 28. Juni 2025 besonders relevant für digitale
              Angebote im erfassten Umfang.
            </dd>
          </div>

          <div className="rounded-sm border-2 border-blue-primary bg-white p-6 sm:p-8">
            <dt className="text-xl font-bold text-blue-primary">ARIA</dt>
            <dd className="mt-4 text-base font-semibold leading-relaxed text-blue-primary sm:text-lg">
              Accessible Rich Internet Applications – ergänzende Attribute für dynamische Oberflächen, damit
              assistive Technologien Zustände und Rollen zuverlässig mitbekommen. ARIA ersetzt keine semantischen
              HTML-Elemente, sondern ergänzt sie gezielt.
            </dd>
          </div>

          <div className="rounded-sm border-2 border-blue-primary bg-white p-6 sm:p-8">
            <dt className="text-xl font-bold text-blue-primary">Screenreader</dt>
            <dd className="mt-4 text-base font-semibold leading-relaxed text-blue-primary sm:text-lg">
              Software, die Bildschirminhalte in Sprache oder Braille ausgibt. Viele Barrieren zeigen sich erst, wenn
              man die Seite linearisiert hört: fehlende Überschriften, leere Links, unbeschriftete Formulare oder
              unlogische Fokusreihenfolgen.
            </dd>
          </div>

          <div className="rounded-sm border-2 border-blue-primary bg-white p-6 sm:p-8">
            <dt className="text-xl font-bold text-blue-primary">Tastaturfokus</dt>
            <dd className="mt-4 text-base font-semibold leading-relaxed text-blue-primary sm:text-lg">
              Sichtbare Markierung des aktuell bedienbaren Elements bei Navigation per Tastatur. Ohne klaren Fokus ist
              eine Website für viele Nutzerinnen und Nutzer praktisch unbedienbar – auch wenn Mausbedienung optisch
              funktioniert.
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
