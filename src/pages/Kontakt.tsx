import { FormEvent } from "react";
import { Link } from "react-router-dom";

export function Kontakt() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const fieldClass =
    "mt-2 w-full rounded-sm border-2 border-blue-primary bg-white px-3 py-3 text-base font-semibold text-blue-primary focus-visible:outline-none";

  return (
    <article className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-content">
        <h1 className="text-3xl font-bold text-blue-primary sm:text-4xl">Kontakt</h1>
        <p className="mt-6 max-w-3xl text-base font-semibold leading-relaxed text-blue-primary sm:text-lg">
          Schicken Sie mir kurz Ihre Website und Ihr Ziel – ich melde mich mit einem pragmatischen nächsten Schritt.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <section aria-labelledby="kontakt-form-heading">
            <h2 id="kontakt-form-heading" className="text-2xl font-bold text-blue-primary">
              Gratis Schnellcheck anfragen
            </h2>
            <form className="mt-8 space-y-6" onSubmit={onSubmit}>
              <div>
                <label htmlFor="name" className="text-base font-bold text-blue-primary">
                  Name
                </label>
                <input id="name" name="name" type="text" autoComplete="name" className={fieldClass} required />
              </div>

              <div>
                <label htmlFor="email" className="text-base font-bold text-blue-primary">
                  E-Mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={fieldClass}
                  required
                  inputMode="email"
                />
              </div>

              <div>
                <label htmlFor="website" className="text-base font-bold text-blue-primary">
                  Website-URL
                </label>
                <input
                  id="website"
                  name="website"
                  type="url"
                  autoComplete="url"
                  className={fieldClass}
                  required
                  inputMode="url"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-base font-bold text-blue-primary">
                  Nachricht
                </label>
                <textarea id="message" name="message" rows={6} className={fieldClass} required />
              </div>

              <button
                type="submit"
                className="w-full rounded-sm bg-blue-primary px-6 py-3 text-base font-bold text-white focus-visible:outline-none sm:w-auto"
              >
                Jetzt Schnellcheck anfragen
              </button>
            </form>
            <p className="mt-6 max-w-xl text-sm font-semibold leading-relaxed text-blue-primary sm:text-base">
              Mit dem Absenden des Formulars stimmen Sie der Verarbeitung Ihrer Daten gemäß unserer{" "}
              <Link
                to="/datenschutz"
                className="rounded-sm font-bold text-blue-primary underline underline-offset-4 outline-none hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                Datenschutzerklärung
              </Link>{" "}
              zu.
            </p>
          </section>

          <section aria-labelledby="kontakt-details-heading">
            <h2 id="kontakt-details-heading" className="text-2xl font-bold text-blue-primary">
              Kontaktdaten
            </h2>
            <address className="mt-8 not-italic">
              <p className="text-base font-bold text-blue-primary">E-Mail</p>
              <p className="mt-2 text-base font-semibold">
                <a
                  className="underline-offset-4 hover:underline focus-visible:outline-none"
                  href="mailto:office@barrierefrei-seiss.at"
                >
                  office@barrierefrei-seiss.at
                </a>
              </p>

              <p className="mt-8 text-base font-bold text-blue-primary">Telefon</p>
              <p className="mt-2 text-base font-semibold">
                <a className="underline-offset-4 hover:underline focus-visible:outline-none" href="tel:+436706042015">
                  +43 670 6042015
                </a>
              </p>

              <p className="mt-8 text-base font-bold text-blue-primary">Adresse</p>
              <p className="mt-2 text-base font-semibold leading-relaxed">
                Florian Seiss
                <br />
                Waldhangstraße 23
                <br />
                8063 Eggersdorf
                <br />
                Österreich
              </p>
            </address>

            <p className="mt-10 text-base font-semibold leading-relaxed text-blue-primary">
              Hinweis: Dieses Formular ist eine Demo-Oberfläche. Für produktive Nutzung wird eine serverseitige
              Verarbeitung oder ein Formular-Dienst benötigt.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
