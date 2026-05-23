import { useEffect, useId, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems = [
  { to: "/ueber-mich", label: "Über mich" },
  { to: "/eaa-gesetz", label: "EAA Gesetz" },
  { to: "/glossar", label: "Glossar" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
] as const;

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "shrink-0 rounded-sm px-2 py-2 text-xs font-semibold transition-colors sm:px-2.5 sm:text-sm md:px-3 md:text-base",
    "focus-visible:outline-none",
    isActive ? "underline decoration-2 underline-offset-4" : "hover:underline hover:underline-offset-4",
  ].join(" ");

const ctaClass =
  "inline-flex shrink-0 items-center justify-center rounded-sm bg-blue-primary px-2.5 py-2 text-xs font-semibold text-white focus-visible:outline-none sm:px-3 sm:text-sm md:px-4 md:text-base";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-blue-primary bg-white">
      <div className="mx-auto grid max-w-content items-center gap-2 px-3 py-2.5 max-sm:grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-3 sm:px-4 sm:py-3 md:px-6 lg:gap-4 lg:px-8">
        <Link
          to="/"
          className="max-sm:col-start-1 max-sm:row-start-1 justify-self-start rounded-sm focus-visible:outline-none sm:col-start-1 sm:row-start-1"
          onClick={close}
        >
          <img
            src="/logo-barrierefrei-florian-seiss.png"
            alt="Barrierefrei Florian Seiss – Logo mit Schriftzug und Computer-Symbol"
            width={128}
            height={128}
            className="h-11 w-11 object-contain sm:h-12 sm:w-12 md:h-14 md:w-14"
            decoding="async"
          />
        </Link>

        <nav
          aria-label="Hauptnavigation"
          className="max-sm:hidden sm:col-start-2 sm:row-start-1 sm:flex sm:min-h-[2.75rem] sm:min-w-0 sm:items-center sm:justify-center sm:gap-x-0.5 sm:overflow-x-auto sm:overflow-y-visible sm:whitespace-nowrap sm:px-1 md:gap-x-1 lg:gap-x-2"
        >
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/kontakt"
          className={`${ctaClass} max-sm:hidden sm:col-start-3 sm:row-start-1 sm:justify-self-end`}
        >
          Gratis Check
        </Link>

        <div className="flex items-center justify-end gap-2 justify-self-end max-sm:col-start-2 max-sm:row-start-1 sm:hidden">
          <Link to="/kontakt" className={ctaClass} onClick={close}>
            Gratis Check
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-sm p-2 text-blue-primary focus-visible:outline-none"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-8 w-8" aria-hidden="true" /> : <Menu className="h-8 w-8" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id={menuId}
        className="border-t-2 border-blue-primary bg-white px-4 py-4 sm:hidden"
        hidden={!open}
      >
        <nav aria-label="Mobile Hauptnavigation" className="flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass} onClick={close}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
