import { PRODUCTS } from "@/lib/constants";
import { RemindPulseChat } from "./RemindPulseChat";

export function Products() {
  const flagship = PRODUCTS[0];
  return (
    <section id="products" className="relative border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Products
        </h2>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          Software we build and run — shipping in the real world.
        </p>

        {/* The live product leads with a concrete proof, not a generic card. */}
        <div
          data-reveal
          className="relative mt-10 overflow-hidden rounded-3xl border border-line bg-panel"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(30rem 24rem at 100% 0%, rgb(var(--glow-indigo) / 0.22), transparent 62%)",
            }}
          />
          <div className="relative grid items-center gap-10 p-8 sm:p-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                <span className="text-xs font-medium tracking-wide text-accent">
                  Live
                </span>
              </div>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-ink">
                {flagship.name}
              </h3>
              <p className="mt-4 max-w-md leading-relaxed text-muted">
                {flagship.blurb}
              </p>
              <a
                href={flagship.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-all hover:gap-2.5"
              >
                Visit {flagship.name}
                <ArrowIcon />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>

            <RemindPulseChat />
          </div>
        </div>

        <p className="mt-6 text-sm text-faint">
          More residents joining the address.
        </p>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}
