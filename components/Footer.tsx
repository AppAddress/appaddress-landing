import Link from "next/link";
import { COMPANY_NAME, CONTACT_EMAIL, COPYRIGHT_YEAR } from "@/lib/constants";
import { Monogram } from "./Monogram";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2.5">
          <Monogram className="h-5 w-5" />
          <span>
            &copy; {COPYRIGHT_YEAR} {COMPANY_NAME}
          </span>
        </p>
        <nav aria-label="Legal" className="flex items-center gap-6">
          <Link href="/privacy" className="transition-colors hover:text-ink">
            Privacy Policy
          </Link>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="transition-colors hover:text-ink"
          >
            {CONTACT_EMAIL}
          </a>
        </nav>
      </div>
    </footer>
  );
}
