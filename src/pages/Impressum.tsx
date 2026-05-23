import { Link } from "react-router-dom";

export function Impressum() {
  return (
    <article className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-content">
        <h1 className="text-3xl font-bold text-blue-primary sm:text-4xl">Impressum</h1>
        <p className="mt-8 max-w-3xl text-base font-semibold leading-relaxed text-blue-primary sm:text-lg">
          Die vollständigen Impressumsangaben werden ergänzt. Bis dahin erreichen Sie mich über die{" "}
          <Link className="font-bold underline-offset-4 hover:underline focus-visible:outline-none" to="/kontakt">
            Kontaktseite
          </Link>
          .
        </p>
      </div>
    </article>
  );
}
