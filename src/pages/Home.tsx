import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    title: "Über mich",
    description: "Sehbehinderter Entwickler mit gelebter Expertise für barrierefreie Oberflächen.",
    to: "/ueber-mich",
  },
  {
    title: "EAA Gesetz",
    description: "Was seit Juni 2025 Gesetz ist und welche Pflichten für digitale Angebote gelten.",
    to: "/eaa-gesetz",
  },
  {
    title: "Glossar",
    description: "ARIA, WCAG 2.1 AA, Screenreader und weitere zentrale Begriffe verständlich erklärt.",
    to: "/glossar",
  },
  {
    title: "FAQ",
    description: "Antworten zu Pflicht, Kosten, Zeitaufwand und typischen Einwänden von Unternehmen.",
    to: "/faq",
  },
  {
    title: "Blog",
    description: "Artikel rund um Barrierefreiheit, Praxisbeispiele und gesetzliche Anforderungen.",
    to: "/blog",
  },
  {
    title: "Gratis Check",
    description: "Jetzt kostenlos prüfen lassen – pragmatischer Schnellcheck mit klaren nächsten Schritten.",
    to: "/kontakt",
  },
] as const;

export function Home() {
  return (
    <article>
        <section className="border-b-2 border-blue-primary bg-white px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-content">
            <h1 className="text-3xl font-bold leading-tight text-blue-primary sm:text-4xl lg:text-4xl">
              Gesetzeskonform nach WCAG 2.1 AA. Ohne Redesign.
            </h1>
            <div className="mt-6">
              <figure className="float-left mb-3 mr-4 w-[7.25rem] border-2 border-blue-primary bg-white shadow-card sm:mb-4 sm:mr-5 sm:w-[8.25rem] md:w-[9.25rem]">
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
              <p className="text-lg font-semibold leading-relaxed text-blue-primary sm:text-xl">
                Entwickelt von einem sehbehinderten Programmierer – echte, gelebte Barrierefreiheit im Code statt nur
                theoretische Checklisten.
              </p>
              <p className="mt-6 text-base font-semibold leading-relaxed text-blue-primary sm:text-lg">
                Das European Accessibility Act (EAA) ist seit 28. Juni 2025 verpflichtend in Kraft. Die Frist ist
                abgelaufen – nicht-konforme Websites riskieren ab sofort Abmahnungen und Strafen bis zu 80.000 € pro
                Verstoß. Ich mache den Code Ihrer bestehenden Website rechtssicher – pragmatisch und optisch unverändert.
              </p>
              <div className="clear-both" />
            </div>
            <div className="mt-8 flex flex-col gap-4 pt-2 sm:flex-row sm:flex-wrap">
              <Link
                to="/kontakt"
                className="inline-flex items-center justify-center rounded-sm bg-blue-primary px-6 py-3 text-center text-base font-bold text-white focus-visible:outline-none sm:min-w-[16rem]"
              >
                Gratis EAA-Schnellcheck
              </Link>
              <Link
                to="/eaa-gesetz"
                className="inline-flex items-center justify-center rounded-sm border-2 border-blue-primary bg-white px-6 py-3 text-center text-base font-bold text-blue-primary focus-visible:outline-none sm:min-w-[16rem]"
              >
                Mehr zum EAA
              </Link>
            </div>
          </div>
        </section>

        <section className="px-4 py-24 sm:px-6 lg:px-8" aria-labelledby="home-cards-heading">
          <div className="mx-auto max-w-content">
            <h2 id="home-cards-heading" className="text-2xl font-bold text-blue-primary sm:text-3xl">
              Alles, was du zur EAA-Konformität brauchst.
            </h2>
            <ul className="mt-12 grid list-none gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((card) => (
                <li key={card.to}>
                  <Link
                    to={card.to}
                    className="group flex h-full flex-col rounded-sm border-2 border-blue-primary bg-white p-6 shadow-card focus-visible:outline-none"
                  >
                    <h3 className="text-xl font-bold text-blue-primary">{card.title}</h3>
                    <p className="mt-4 flex-1 text-base font-semibold leading-relaxed text-blue-primary">
                      {card.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-base font-bold text-blue-primary">
                      Weiterlesen
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
  );
}
