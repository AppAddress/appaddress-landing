import { COMPANY_NAME, NAV_LINKS } from "@/lib/constants";
import { Monogram } from "./Monogram";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <a href="#top" className="flex items-center gap-2.5 text-ink">
          <Monogram className="h-6 w-6" />
          <span className="text-[17px] font-semibold tracking-tight">
            {COMPANY_NAME}
          </span>
        </a>
        <ul className="flex items-center gap-7 text-sm text-muted">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                data-nav
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
