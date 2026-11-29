import { PRODUCTS } from "@/lib/constants";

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
        <div className="relative mt-10 overflow-hidden rounded-3xl border border-line bg-panel">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(30rem 24rem at 100% 0%, rgba(67,56,202,0.22), transparent 62%)",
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

            <RemindPulsePreview />
          </div>
        </div>

        <p className="mt-6 text-sm text-faint">
          More residents joining the address.
        </p>
      </div>
    </section>
  );
}

// The product shown, not told: a sample reminder exactly as a patient receives
// it on WhatsApp, from a verified business. RemindPulse sends one-way reminders,
// so there are no in-chat actions to confirm or reschedule.
function RemindPulsePreview() {
  return (
    <figure className="w-full">
      <div className="overflow-hidden rounded-2xl border border-line">
        {/* Chat header — the verified business the patient is messaging with. */}
        <div className="flex items-center gap-3 bg-[#202C33] px-4 py-3">
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00A884] text-sm font-semibold text-white"
          >
            DS
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-sm font-medium text-[#E9EDEF]">
                Dr. Shah&rsquo;s Clinic
              </span>
              <VerifiedIcon />
            </div>
            <span className="text-xs text-[#8696A0]">Business account</span>
          </div>
        </div>

        {/* Chat body — WhatsApp dark wallpaper, one incoming reminder bubble. */}
        <div className="bg-[#0B141A] px-3 py-5">
          <div className="max-w-[86%] rounded-xl rounded-tl-sm bg-[#202C33] px-3 py-2 shadow-[0_1px_1px_rgba(0,0,0,0.3)]">
            <p className="text-[13px] leading-relaxed text-[#E9EDEF]">
              Hi Priya — this is a reminder of your appointment at{" "}
              <span className="font-medium">Dr. Shah&rsquo;s Clinic</span>{" "}
              tomorrow (Wed) at 4:30&nbsp;PM. Please arrive 10 minutes early.
            </p>
            <span className="mt-1 block text-right text-[11px] text-[#8696A0]">
              9:02 AM
            </span>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 px-1 text-xs leading-relaxed text-faint">
        A sample RemindPulse reminder — delivered over WhatsApp, nothing for
        patients to install.
      </figcaption>
    </figure>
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

// WhatsApp Business verified badge — green seal with a white check.
function VerifiedIcon() {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" className="shrink-0">
      <circle cx="12" cy="12" r="11" fill="#25D366" />
      <path
        d="M7 12.4l3.1 3.1L17 8.6"
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
