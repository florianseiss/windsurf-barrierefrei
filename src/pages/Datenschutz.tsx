const p = "text-base font-semibold leading-relaxed text-slate-700 md:text-lg";
const h2 = "text-xl font-bold text-blue-primary sm:text-2xl";
const ul = "mt-4 list-disc space-y-2 pl-6 text-base font-semibold leading-relaxed text-slate-700 md:text-lg";
const linkClass =
  "font-bold text-blue-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-sm";

export function Datenschutz() {
  return (
    <article className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-content">
        <h1 className="text-3xl font-bold text-blue-primary sm:text-4xl">DATENSCHUTZERKLÄRUNG</h1>

        <div className="mt-10 max-w-3xl space-y-10">
          <section aria-labelledby="ds-1">
            <h2 id="ds-1" className={h2}>
              1. Verantwortlicher
            </h2>
            <address className={`mt-4 not-italic ${p}`}>
              Florian Seiss
              <br />
              Waldhangstraße 23
              <br />
              8063 Eggersdorf
              <br />
              Österreich
              <br />
              E-Mail:{" "}
              <a className={linkClass} href="mailto:office@barrierefrei-seiss.at">
                office@barrierefrei-seiss.at
              </a>
              <br />
              Telefon:{" "}
              <a className={linkClass} href="tel:+436706042015">
                +43 670 6042015
              </a>
            </address>
          </section>

          <section aria-labelledby="ds-2">
            <h2 id="ds-2" className={h2}>
              2. Welche Daten wir verarbeiten
            </h2>
            <p className={`mt-4 ${p}`}>
              <strong className="text-blue-primary">Kontaktformular:</strong> Wenn Sie unser Kontaktformular
              ausfüllen, verarbeiten wir folgende Daten:
            </p>
            <ul className={ul}>
              <li>Name</li>
              <li>E-Mail-Adresse</li>
              <li>Website URL</li>
              <li>Nachricht</li>
            </ul>
            <p className={`mt-6 ${p}`}>
              <strong className="text-blue-primary">Server-Logs:</strong> Beim Besuch unserer Website werden automatisch
              folgende Daten gespeichert:
            </p>
            <ul className={ul}>
              <li>IP-Adresse</li>
              <li>Browser und Betriebssystem</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>Aufgerufene Seiten</li>
            </ul>
          </section>

          <section aria-labelledby="ds-3">
            <h2 id="ds-3" className={h2}>
              3. Zweck und Rechtsgrundlage
            </h2>
            <p className={`mt-4 ${p}`}>
              <strong className="text-blue-primary">Kontaktformular:</strong>
              <br />
              Zweck: Bearbeitung Ihrer Anfrage
              <br />
              Rechtsgrundlage: Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)
            </p>
            <p className={`mt-4 ${p}`}>
              Sie können Ihre Einwilligung jederzeit widerrufen durch eine E-Mail an{" "}
              <a className={linkClass} href="mailto:office@barrierefrei-seiss.at">
                office@barrierefrei-seiss.at
              </a>
              . Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt unberührt.
            </p>
            <p className={`mt-6 ${p}`}>
              <strong className="text-blue-primary">Server-Logs:</strong>
              <br />
              Zweck: Technischer Betrieb der Website
              <br />
              Rechtsgrundlage: Berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO)
            </p>
          </section>

          <section aria-labelledby="ds-4">
            <h2 id="ds-4" className={h2}>
              4. Speicherdauer
            </h2>
            <p className={`mt-4 ${p}`}>
              Kontaktanfragen: 1 Jahr ab Eingang der Anfrage, danach werden die Daten gelöscht.
            </p>
            <p className={`mt-4 ${p}`}>Server-Logs: 7 Tage, danach automatische Löschung.</p>
          </section>

          <section aria-labelledby="ds-5">
            <h2 id="ds-5" className={h2}>
              5. Weitergabe an Dritte
            </h2>
            <p className={`mt-4 ${p}`}>
              Ihre Daten werden grundsätzlich nicht an Dritte weitergegeben. Ausnahme:
            </p>
            <p className={`mt-4 ${p}`}>
              Netlify Inc. (Hosting-Dienstleister)
              <br />
              44 Montgomery Street, Suite 300
              <br />
              San Francisco, CA 94104, USA
            </p>
            <p className={`mt-4 ${p}`}>
              Netlify verarbeitet Daten in den USA. Die Übermittlung erfolgt auf Basis der Standardvertragsklauseln der
              EU-Kommission (Art. 46 Abs. 2 lit. c DSGVO). Datenschutzerklärung Netlify:{" "}
              <a className={linkClass} href="https://www.netlify.com/privacy/" rel="noopener noreferrer" target="_blank">
                netlify.com/privacy
              </a>
            </p>
            <p className={`mt-4 ${p}`}>Es erfolgt keine weitere Weitergabe an Dritte.</p>
          </section>

          <section aria-labelledby="ds-6">
            <h2 id="ds-6" className={h2}>
              6. Ihre Rechte
            </h2>
            <p className={`mt-4 ${p}`}>Sie haben folgende Rechte bezüglich Ihrer Daten:</p>
            <ul className={ul}>
              <li>Auskunftsrecht (Art. 15 DSGVO)</li>
              <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
              <li>Recht auf Löschung (Art. 17 DSGVO)</li>
              <li>Recht auf Einschränkung (Art. 18 DSGVO)</li>
              <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>Widerspruchsrecht (Art. 21 DSGVO)</li>
            </ul>
            <p className={`mt-4 ${p}`}>
              Zur Ausübung Ihrer Rechte wenden Sie sich an:{" "}
              <a className={linkClass} href="mailto:office@barrierefrei-seiss.at">
                office@barrierefrei-seiss.at
              </a>
            </p>
          </section>

          <section aria-labelledby="ds-7">
            <h2 id="ds-7" className={h2}>
              7. Beschwerderecht
            </h2>
            <p className={`mt-4 ${p}`}>
              Sie haben das Recht, sich bei der österreichischen Datenschutzbehörde zu beschweren:
            </p>
            <p className={`mt-4 ${p}`}>
              Österreichische Datenschutzbehörde
              <br />
              Barichgasse 40-42
              <br />
              1030 Wien
              <br />
              <a className={linkClass} href="https://www.dsb.gv.at/" rel="noopener noreferrer" target="_blank">
                dsb.gv.at
              </a>
            </p>
          </section>

          <section aria-labelledby="ds-8">
            <h2 id="ds-8" className={h2}>
              8. Cookies
            </h2>
            <p className={`mt-4 ${p}`}>
              Diese Website verwendet keine Marketing-Cookies oder Tracking-Tools. Es werden ausschließlich technisch
              notwendige Cookies verwendet, die für den Betrieb der Website erforderlich sind. Ein Cookie-Banner ist
              daher nicht notwendig.
            </p>
          </section>

          <section aria-labelledby="ds-9">
            <h2 id="ds-9" className={h2}>
              9. Keine automatisierte Entscheidungsfindung
            </h2>
            <p className={`mt-4 ${p}`}>Es findet keine automatisierte Entscheidungsfindung oder Profiling statt.</p>
          </section>

          <section aria-labelledby="ds-10">
            <h2 id="ds-10" className={h2}>
              10. Aktualität
            </h2>
            <p className={`mt-4 ${p}`}>
              Diese Datenschutzerklärung ist aktuell gültig und hat den Stand Mai 2026.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
