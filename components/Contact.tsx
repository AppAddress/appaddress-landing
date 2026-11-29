import { CONTACT_EMAIL } from "@/lib/constants";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(38rem 26rem at 50% 120%, rgb(var(--glow-indigo) / 0.22), transparent 60%)",
        }}
      />
      <div
        data-reveal
        className="relative mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:py-28 lg:grid-cols-12 lg:items-end lg:gap-16"
      >
        <div className="lg:col-span-6">
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Let&rsquo;s talk.
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            Open to the right collaborations — a product to build, or one to put
            your name next to. The fastest way to reach us:
          </p>
        </div>

        <div className="lg:col-span-6">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-panel px-6 py-5 transition-colors hover:border-accent"
          >
            <span className="text-lg font-medium text-ink sm:text-xl">
              {CONTACT_EMAIL}
            </span>
            <span
              aria-hidden
              className="text-accent transition-transform group-hover:translate-x-1"
            >
              <ArrowIcon />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}
