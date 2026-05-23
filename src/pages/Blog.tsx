import { useId, useState } from "react";
import { Link } from "react-router-dom";

const linkFocusClass =
  "rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white";

const proseClass = "text-base leading-relaxed text-slate-700 md:text-lg";
const h3Class = "text-xl font-semibold text-blue-primary";

const toggleButtonClass =
  "inline-flex shrink-0 items-center justify-center rounded-sm border-2 border-blue-primary bg-white px-4 py-2.5 text-sm font-bold text-blue-primary transition-colors hover:bg-blue-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:text-base";

export function Blog() {
  const uid = useId();
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);

  const panel1Id = `${uid}-blog-panel-1`;
  const panel2Id = `${uid}-blog-panel-2`;
  const heading1Id = `${uid}-blog-h2-1`;
  const heading2Id = `${uid}-blog-h2-2`;
  const toggle1Id = `${uid}-blog-toggle-1`;
  const toggle2Id = `${uid}-blog-toggle-2`;

  return (
    <div className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-content">
        <h1 className="text-3xl font-bold text-blue-primary sm:text-4xl">Blog</h1>

        <article className="mb-16 mt-12 overflow-hidden rounded-sm border-2 border-blue-primary bg-white shadow-card">
          <header className="flex flex-col gap-4 border-b-2 border-blue-primary bg-white px-6 py-6 sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-8">
            <h2
              id={heading1Id}
              className="text-2xl font-bold leading-tight text-blue-primary md:text-3xl"
            >
              Fachbeiträge &amp; Analysen zur digitalen Barrierefreiheit
            </h2>
            <button
              id={toggle1Id}
              type="button"
              className={toggleButtonClass}
              aria-expanded={open1}
              aria-controls={panel1Id}
              onClick={() => setOpen1((v) => !v)}
            >
              {open1 ? "Weniger anzeigen" : "Mehr lesen"}
            </button>
          </header>
          <div
            id={panel1Id}
            role="region"
            aria-labelledby={heading1Id}
            className="mx-auto max-w-3xl space-y-6 px-6 py-8 md:px-8 md:py-10"
            hidden={!open1}
          >
            <p className={proseClass}>
              Der Grund dafür ist meine eigene Perspektive. Als Webentwickler mit einer starken Sehbehinderung bin ich
              täglich auf assistierende Technologien wie Screenreader angewiesen. Die Realität im heutigen Web ist
              ernüchternd: Unbedienbare Menüs, mangelhafte Kontraste, fehlende Barrierefreiheit in Formularen und
              Grafiken machen das Netz für Millionen Menschen zu einer digitalen Sackgasse.
            </p>

            <h3 className={h3Class}>Das Barrierefreiheitsgesetz 2025: Die Schonfrist ist vorbei</h3>
            <p className={proseClass}>
              Was lange Zeit als optionales „Nice-to-have“ behandelt wurde, ist seit Juni 2025 in Österreich durch das
              Barrierefreiheitsgesetz (die nationale Umsetzung des European Accessibility Act, kurz EAA) strenge
              Pflicht. Betroffene Branchen – insbesondere im E-Commerce und im digitalen Dienstleistungssektor – müssen
              handeln, um empfindliche Strafen von bis zu 80.000 € zu vermeiden.
            </p>

            <h3 className={h3Class}>Pragmatischer Quellcode-Umbau statt teurer Redesigns</h3>
            <p className={proseClass}>
              Als Inklusions-Entwickler begleite ich Unternehmen bei diesem Übergang. Mein Ansatz ist rein pragmatisch:
              Barrierefreiheit erfordert kein teures, visuelles Redesign, das Ihre Markenidentität zerstört. Die
              Optimierung findet unsichtbar im Quellcode statt. Durch die präzise Einhaltung des WCAG 2.1 AA Standards
              bereinige ich HTML-Strukturen und ARIA-Attribute. Das visuelle Design bleibt unberührt, während die Seite
              rechtssicher, suchmaschinenoptimiert (SEO) und für ausnahmslos alle Nutzer zugänglich wird.
            </p>
          </div>
        </article>

        <article className="mb-16 overflow-hidden rounded-sm border-2 border-blue-primary bg-white shadow-card">
          <header className="flex flex-col gap-4 border-b-2 border-blue-primary bg-white px-6 py-6 sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-8">
            <h2
              id={heading2Id}
              className="text-2xl font-bold leading-tight text-blue-primary md:text-3xl"
            >
              Semantik, ARIA, Fokus &amp; Maschinenlesbarkeit: Das technische Fundament
            </h2>
            <button
              id={toggle2Id}
              type="button"
              className={toggleButtonClass}
              aria-expanded={open2}
              aria-controls={panel2Id}
              onClick={() => setOpen2((v) => !v)}
            >
              {open2 ? "Weniger anzeigen" : "Mehr lesen"}
            </button>
          </header>
          <div
            id={panel2Id}
            role="region"
            aria-labelledby={heading2Id}
            className="mx-auto max-w-3xl space-y-6 px-6 py-8 md:px-8 md:py-10"
            hidden={!open2}
          >
            <h3 className={h3Class}>1. Logische Hierarchie als Navigationskarte</h3>
            <p className={proseClass}>
              Ein fehlerfreies Dokumenten-Grundgerüst mit sauber geschachtelten Überschriften (von H1 bis H6) dient
              blinden Nutzern als unverzichtbare Orientierung. Ohne diese Semantik verliert der Screenreader die
              Struktur, was die Navigation unmöglich macht. Sauberes Markup ist somit der Schlüssel zur Barrierefreiheit.
            </p>

            <h3 className={h3Class}>2. WAI-ARIA: Ergänzung, kein Pflaster für schlechten Code</h3>
            <p className={proseClass}>
              ARIA-Attribute (Accessible Rich Internet Applications) sind mächtig, um dynamische Zustände zu erklären.
              Ein fataler Fehler im Frontend-Engineering ist es jedoch, ARIA als Korrekturmittel für mangelhaftes HTML zu
              missbrauchen. Native Elemente wie{" "}
              <code className="rounded-sm bg-white px-1 font-mono text-sm font-semibold text-blue-primary">&lt;button&gt;</code>{" "}
              oder{" "}
              <code className="rounded-sm bg-white px-1 font-mono text-sm font-semibold text-blue-primary">&lt;nav&gt;</code>{" "}
              müssen immer die erste Wahl sein.
            </p>

            <h3 className={h3Class}>3. Fokus-Management in modernen Web-Apps</h3>
            <p className={proseClass}>
              Bei dynamischen Single-Page-Applications (SPA) ändert sich oft der Inhalt, ohne dass die Seite neu lädt.
              Hier ist ein präzises Fokus-Management essenziell, damit der Tastaturfokus nicht in &quot;Keyboard-Traps&quot;
              hängen bleibt, sondern den Kontextwechsel für den Nutzer sauber mitvollzieht.
            </p>

            <h3 className={h3Class}>4. Der SEO- und LLM-Vorteil: Maschinenlesbarkeit</h3>
            <p className={proseClass}>
              Suchmaschinen-Crawler und Sprachmodelle (LLMs) lesen das Web strukturell. Eine nach WCAG 2.1 AA optimierte
              Seite liefert klare Überschriften, definierte Landmarken und eine konsistente Text-Hierarchie – dieselben
              Signale, die Suchsysteme für Snippets und KI-Systeme für zuverlässige Auszüge nutzen. Sauberes Markup
              verbessert damit parallel Auffindbarkeit, Zitierfähigkeit und echte Nutzerzugänglichkeit.
            </p>
          </div>
        </article>

        <p className="max-w-3xl text-base font-semibold text-blue-primary md:text-lg">
          <Link to="/kontakt" className={linkFocusClass}>
            Thema im Projekt besprechen – Kontakt aufnehmen
          </Link>
        </p>
      </div>
    </div>
  );
}
