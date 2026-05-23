export function EaaGesetz() {
  return (
    <article className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-content">
        <h1 className="text-3xl font-bold text-blue-primary sm:text-4xl">Das EAA Gesetz</h1>

        <section className="mt-12" aria-labelledby="eaa-was-heading">
          <h2 id="eaa-was-heading" className="text-2xl font-bold text-blue-primary">
            Was ist das European Accessibility Act?
          </h2>
          <p className="mt-6 max-w-3xl text-base font-semibold leading-relaxed text-blue-primary sm:text-lg">
            Das European Accessibility Act (EAA) ist seit 28. Juni 2025 in Österreich verpflichtend anwendbar. Ziel ist
            es, digitale Produkte und Dienstleistungen für Menschen mit Behinderungen zugänglicher zu machen. Für viele
            Websites und Online-Services bedeutet das konkret: technische Anforderungen an Bedienbarkeit,
            Wahrnehmbarkeit, Verständlichkeit und Robustheit – in der Praxis häufig anhand der international anerkannten
            Kriterien der WCAG 2.1 AA.
          </p>
        </section>

        <section className="mt-16" aria-labelledby="eaa-wer-heading">
          <h2 id="eaa-wer-heading" className="text-2xl font-bold text-blue-primary">
            Wer ist betroffen?
          </h2>
          <p className="mt-6 max-w-3xl text-base font-semibold leading-relaxed text-blue-primary sm:text-lg">
            Alle Unternehmen, die digitale Produkte oder Dienstleistungen an Endverbraucherinnen und Endverbraucher
            anbieten, können unter die Pflichten fallen – etwa Online-Shops, Buchungsportale, bestimmte Apps und
            begleitende Webangebote. Auch kleinere Betriebe sind grundsätzlich nicht automatisch ausgenommen; es gibt
            Ausnahmen und Übergangsregelungen, die aber eng zu prüfen sind. Entscheidend ist: Wenn Ihr Angebot in den
            Anwendungsbereich fällt, müssen die Barrierefreiheitsanforderungen im Ergebnis erfüllt werden.
          </p>
        </section>

        <section className="mt-16" aria-labelledby="eaa-strafe-heading">
          <h2 id="eaa-strafe-heading" className="text-2xl font-bold text-blue-primary">
            Was droht bei Verstoß?
          </h2>
          <p className="mt-6 max-w-3xl text-base font-semibold leading-relaxed text-blue-primary sm:text-lg">
            Strafen bis zu 80.000 € pro Verstoß sind im öffentlichen Diskurs als Obergrenze genannt worden – neben
            behördlichen Maßnahmen drohen zivilrechtliche Risiken wie Abmahnungen und Schadenersatzforderungen. Die
            konkrete Höhe hängt von Umständen des Einzelfalls ab. Praxisrelevant ist: Risiken steigen nach Inkrafttreten
            spürbar, wenn Angebote weiterhin systematisch nicht zugänglich sind.
          </p>
        </section>
      </div>
    </article>
  );
}
