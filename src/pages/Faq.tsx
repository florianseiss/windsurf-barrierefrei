import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

type FaqEntry = {
  question: string;
  answer: string;
};

type FaqCategory = {
  slug: string;
  title: string;
  items: FaqEntry[];
};

const faqCategories: FaqCategory[] = [
  {
    slug: "eaa-allgemein",
    title: "Allgemeine Pflichten & EAA Gesetz (Österreich)",
    items: [
      {
        question: "Wer ist in Österreich seit Juni 2025 vom EAA (European Accessibility Act) betroffen?",
        answer:
          'Das EAA (in Österreich im "Barrierefreiheitsgesetz" umgesetzt) betrifft fast alle Unternehmen, die digitale Produkte oder Dienstleistungen für Endverbraucher (B2C) anbieten. Dazu gehören insbesondere Online-Shops, Bankdienstleistungen, E-Books, Transportdienste sowie Websites und Apps im elektronischen Geschäftsverkehr. Ausgenommen sind lediglich Kleinstunternehmen mit weniger als 10 Mitarbeitern UND einem Jahresumsatz bzw. einer Bilanzsumme von unter 2 Millionen Euro.',
      },
      {
        question: "Gibt es Ausnahmen für Kleinstunternehmen bei der Barrierefreiheit?",
        answer:
          "Ja, reine Dienstleistungs-Kleinstunternehmen (unter 10 Mitarbeiter, unter 2 Mio. € Umsatz) sind von den strengen Pflichten ausgenommen. Aber Vorsicht: Größe allein ist kein Freibrief. Sobald Sie Produkte herstellen oder importieren, die unter das Gesetz fallen, oder Dienstleistungen vermitteln (z. B. Buchungsplattformen), greifen die Ausnahmen oft nicht. Es handelt sich immer um eine Einzelfallprüfung – eine frühzeitige rechtssichere Einordnung spart später teure Risiken.",
      },
      {
        question: "Welche Strafen drohen bei Verstößen gegen das Barrierefreiheitsgesetz in Österreich?",
        answer:
          "Bei Missachtung der gesetzlichen Vorgaben drohen empfindliche Strafen von bis zu 80.000 € pro Verstoß. Zudem können Behörden den Betrieb der Website oder den Verkauf von Produkten im Online-Shop temporär untersagen. Neben den staatlichen Strafen besteht ein akutes Risiko von kostspieligen Abmahnwellen durch Mitbewerber oder Konsumentenschutzverbände.",
      },
    ],
  },
  {
    slug: "umsetzung-technik",
    title: "Umsetzung, Design & Technik",
    items: [
      {
        question: "Muss ich meine bestehende Website für die EAA-Konformität komplett neu gestalten?",
        answer:
          "Nein. In den allermeisten Fällen ist ein teures und zeitaufwendiges visuelles Redesign absolut nicht notwendig. Barrierefreiheit entscheidet sich primär im unsichtbaren Fundament der Website – dem Programmcode. Durch ein gezieltes Code-Refactoring optimiere ich das semantische HTML, bereinige das Tastatur-Routing und füge präzise ARIA-Attribute hinzu. Das visuelle Design Ihrer Website bleibt zu 100 % unverändert, während der Code rechtssicher wird.",
      },
      {
        question: "Was ist der Unterschied zwischen einer automatischen KI-Overlay-Lösung und echtem barrierefreiem Code?",
        answer:
          'Sogenannte "Barrierefreiheits-Widgets" oder "Overlays" (Klick-Tools, die sich über die Website legen) versprechen Barrierefreiheit mit einem Klick. Das ist ein gefährlicher Trugschluss. Diese Tools reparieren den zugrundeliegenden Code nicht. Screenreader stürzen oft ab, und Gerichte in der EU und den USA haben bereits bestätigt, dass Overlays keinen rechtlichen Schutz bieten. Echte EAA-Konformität erreicht man nur durch sauberen, standardkonformen Code direkt in der Anwendung.',
      },
    ],
  },
  {
    slug: "ablauf-kosten",
    title: "Ablauf, Kosten & Dauer",
    items: [
      {
        question: "Wie lange dauert eine Prüfung (Audit) und die Behebung der Barrieren?",
        answer:
          "Ein erster digitaler Schnellcheck ist extrem zügig erledigt und dauert in der Regel nur 24 bis 48 Stunden. Ein vollständiges, detailliertes WCAG 2.1 AA Audit für eine durchschnittliche Unternehmenswebsite nimmt etwa 3 bis 14 Werktage in Anspruch. Die anschließende technische Behebung der Fehler im Code ist stark vom Zustand der Seite abhängig, lässt sich aber meist innerhalb weniger Wochen pragmatisch umsetzen.",
      },
      {
        question: "Was kostet ein professionelles WCAG 2.1 AA Audit für eine Website?",
        answer:
          "Die Kosten für ein Audit hängen stark von der Größe, der Anzahl der unterschiedlichen Seitenlayouts und der Komplexität (z. B. Buchungssysteme, Shop-Checkouts) Ihrer Website ab. Da mir Pragmatismus wichtig ist, biete ich den ersten EAA-Schnellcheck komplett kostenlos an. Darauf basierend erhalten Sie einen transparenten Fixpreis für die Optimierung – ohne versteckte Kosten.",
      },
    ],
  },
];

const buttonFocusClass =
  "focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export function Faq() {
  const reactId = useId();
  const [openKeys, setOpenKeys] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => {
    setOpenKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <article className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-content">
        <h1 className="text-3xl font-bold text-blue-primary sm:text-4xl">Häufige Fragen</h1>

        <div className="mt-10 space-y-12">
          {faqCategories.map((category) => (
            <section key={category.slug} aria-labelledby={`${reactId}-h2-${category.slug}`}>
              <h2
                id={`${reactId}-h2-${category.slug}`}
                className="text-xl font-bold text-blue-primary sm:text-2xl md:text-3xl"
              >
                {category.title}
              </h2>
              <div className="mt-4 space-y-4">
                {category.items.map((item, index) => {
                  const key = `${category.slug}-${index}`;
                  const panelId = `${reactId}-panel-${category.slug}-${index}`;
                  const buttonId = `${reactId}-button-${category.slug}-${index}`;
                  const expanded = Boolean(openKeys[key]);

                  return (
                    <div
                      key={key}
                      className="rounded-sm border-2 border-blue-primary bg-white"
                    >
                      <h3 className="text-base font-bold text-blue-primary md:text-lg">
                        <button
                          id={buttonId}
                          type="button"
                          className={`flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5 sm:py-4 md:px-6 md:py-5 ${buttonFocusClass}`}
                          aria-expanded={expanded}
                          aria-controls={panelId}
                          onClick={() => toggle(key)}
                        >
                          <span className="font-bold">{item.question}</span>
                          <ChevronDown
                            className={[
                              "h-6 w-6 shrink-0 text-blue-primary transition-transform",
                              expanded ? "rotate-180" : "rotate-0",
                            ].join(" ")}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="border-t-2 border-blue-primary px-4 pb-5 pt-4 sm:px-5 sm:pb-5 md:px-6 md:pb-6"
                        hidden={!expanded}
                      >
                        <p className="text-base leading-relaxed text-slate-700 md:text-lg">{item.answer}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
