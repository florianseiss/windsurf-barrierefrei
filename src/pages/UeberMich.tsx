export function UeberMich() {
  const bodyClass = "text-lg font-semibold leading-relaxed text-blue-primary";

  return (
    <article className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-content">
        <h1 className="text-3xl font-bold text-blue-primary sm:text-4xl">Über mich</h1>

        <div className="mt-8 max-w-3xl">
          <figure className="float-left mb-3 mr-4 mt-1 w-[7.25rem] border-2 border-blue-primary bg-white shadow-card sm:mb-4 sm:mr-5 sm:mt-2 sm:w-[8.25rem] md:w-[9.25rem]">
            <img
              src="/florian-seiss-portrait.png"
              alt="Porträtfoto von Florian Seiss mit Brille und dunkler Kleidung, freundlich in die Kamera blickend"
              width={512}
              height={640}
              className="aspect-[4/5] w-full object-cover"
              decoding="async"
            />
            <figcaption className="border-t-2 border-blue-primary px-2 py-1.5 text-left text-xs font-semibold leading-snug text-blue-primary">
              Florian Seiss
            </figcaption>
          </figure>

          <p className={bodyClass}>
            Ich bin Florian Seiss, Webentwickler aus Österreich. Als Mensch mit einer Sehbehinderung erlebe ich täglich
            selbst, wie wichtig ein zugängliches Internet ist – und wie oft es in der Praxis noch daran scheitert.
          </p>

          <div className="clear-both" />

          <section className="mt-8 space-y-6" aria-labelledby="ueber-mich-design-heading">
            <h2 id="ueber-mich-design-heading" className="text-2xl font-bold text-blue-primary sm:text-3xl">
              Vom klassischen Webdesign zur echten Barrierefreiheit
            </h2>
            <div className="space-y-6">
              <p className={bodyClass}>
                Ursprünglich komme ich aus dem klassischen Webdesign. Lange Zeit habe ich Standard-Websites gebaut, wie
                es fast jede Agentur tut. Doch mit der Zeit wurde mir immer bewusster: Wir bauen digitale Welten, die
                Millionen von Menschen systematisch ausschließen. Ein fehlerhafter Tastaturfokus oder fehlende Kontraste
                fallen dem durchschnittlichen Nutzer gar nicht auf – für Menschen mit Einschränkungen sind es jedoch
                unüberwindbare Barrieren.
              </p>
              <p className={bodyClass}>
                Irgendwann habe ich den bewussten Entschluss gefasst, das &quot;normale&quot; Webdesign hinter mir zu
                lassen. Ich wollte meine technischen Fähigkeiten nicht mehr nur für optisch schöne Layouts nutzen,
                sondern dafür, das Internet für Menschen mit Behinderung wirklich nutzbar zu machen. Deshalb habe ich
                mich zu 100&nbsp;% auf digitale Barrierefreiheit und Code-Optimierung spezialisiert.
              </p>
            </div>
          </section>

          <section className="mt-8 space-y-6" aria-labelledby="ueber-mich-perspektive-heading">
            <h2 id="ueber-mich-perspektive-heading" className="text-2xl font-bold text-blue-primary sm:text-3xl">
              Meine Perspektive – Ihr Vorteil
            </h2>
            <div className="space-y-6">
              <p className={bodyClass}>
                Ich arbeite nicht nur stumpf theoretische WCAG-Checklisten ab. Durch meine eigene Sehbehinderung weiß
                ich genau, wo die Praxis von der Theorie abweicht. Ich verbinde dieses Insider-Wissen mit tiefem
                technischen Verständnis für React, modernes HTML und CSS.
              </p>
              <p className={bodyClass}>
                Mein Ziel ist es, Unternehmern die Angst vor den strengen EAA-Gesetzen (die seit Juni 2025 aktiv sind) zu
                nehmen. Ich zeige Ihnen, dass Barrierefreiheit nicht bedeutet, dass Ihre Website hässlich wird oder ein
                komplettes Redesign braucht. Ich mache den Code unter der Haube sauber, rechtssicher und für alle
                Menschen zugänglich – während Ihr Design exakt so bleibt, wie Sie es lieben.
              </p>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
