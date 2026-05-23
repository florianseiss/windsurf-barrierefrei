import { Outlet, useLocation } from "react-router-dom";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

function UrgencyBanner() {
  return (
    <div className="bg-blue-primary py-3 text-center text-base font-semibold text-white sm:text-lg">
      <p className="mx-auto max-w-content px-4">
        EAA seit Juni 2025 aktiv – Jetzt handeln, Strafen vermeiden
      </p>
    </div>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  const showBanner = pathname === "/";

  return (
    <div className="flex min-h-screen flex-col bg-white text-blue-primary">
      <a
        href="#main-content"
        className="fixed left-4 top-0 z-[100] -translate-y-full rounded-sm bg-blue-primary px-4 py-2 text-base font-semibold text-white transition-transform focus:translate-y-4 focus:outline-none focus:ring-2 focus:ring-blue-primary focus:ring-offset-2 focus:ring-offset-white"
      >
        Zum Hauptinhalt springen
      </a>

      {showBanner ? <UrgencyBanner /> : null}

      <Navigation />

      <main id="main-content" className="flex-1" tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
