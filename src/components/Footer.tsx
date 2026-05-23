import { Link } from "react-router-dom";
import { Linkedin, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-blue-primary bg-white text-blue-primary">
      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <section aria-labelledby="footer-nav-heading">
            <h2 id="footer-nav-heading" className="text-lg font-bold">
              Rechtliches
            </h2>
            <ul className="mt-4 space-y-3 text-base">
              <li>
                <Link to="/impressum" className="font-semibold underline-offset-4 hover:underline focus-visible:outline-none">
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  to="/datenschutz"
                  className="font-semibold underline-offset-4 hover:underline focus-visible:outline-none"
                >
                  Datenschutz
                </Link>
              </li>
              <li>
                <Link to="/kontakt" className="font-semibold underline-offset-4 hover:underline focus-visible:outline-none">
                  Kontakt
                </Link>
              </li>
            </ul>
          </section>

          <section aria-labelledby="footer-contact-heading">
            <h2 id="footer-contact-heading" className="text-lg font-bold">
              Kontakt
            </h2>
            <address className="mt-4 not-italic">
              <p className="text-base font-semibold">
                <a
                  href="mailto:office@barrierefrei-seiss.at"
                  className="underline-offset-4 hover:underline focus-visible:outline-none"
                >
                  office@barrierefrei-seiss.at
                </a>
              </p>
              <p className="mt-3 text-base font-semibold">
                <a href="tel:+436706042015" className="underline-offset-4 hover:underline focus-visible:outline-none">
                  +43 670 6042015
                </a>
              </p>
              <p className="mt-3 text-base font-semibold leading-relaxed">
                Florian Seiss
                <br />
                Österreich
              </p>
            </address>
          </section>

          <section aria-labelledby="footer-social-heading" className="lg:col-span-2">
            <h2 id="footer-social-heading" className="text-lg font-bold">
              Social Media
            </h2>
            <ul className="mt-4 flex flex-wrap gap-4">
              <li>
                <a
                  href="https://www.linkedin.com/in/florian-seiß-8173643b5"
                  className="inline-flex items-center gap-2 rounded-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-none"
                  aria-label="Florian Seiss auf LinkedIn (externer Link)"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Linkedin className="h-6 w-6 shrink-0" aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@florian.seiss-barrierefrei"
                  className="inline-flex items-center gap-2 rounded-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-none"
                  aria-label="Florian Seiss auf YouTube (externer Link)"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Youtube className="h-6 w-6 shrink-0" aria-hidden="true" />
                  YouTube
                </a>
              </li>
            </ul>
            <p className="mt-8 text-sm font-semibold leading-relaxed">
              Barrierefreies Webdesign und EAA-Konformität nach WCAG 2.1 AA – entwickelt mit gelebter Expertise.
            </p>
          </section>
        </div>

        <p className="mt-12 border-t-2 border-blue-primary pt-8 text-center text-sm font-semibold">
          © 2026 Florian Seiss
        </p>
      </div>
    </footer>
  );
}
