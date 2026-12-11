import { COMPANY_NAME } from "@/lib/constants";

export function About() {
  return (
    <section id="about" className="border-t border-line">
      <div
        data-reveal
        className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16"
      >
        <h2 className="text-3xl font-semibold leading-snug tracking-tight text-ink sm:text-4xl lg:col-span-6">
          {/* COMPANY_NAME is the exact legal name — Meta verification anchor. */}
          {COMPANY_NAME} is the company behind RemindPulse.
        </h2>
        <div className="lg:col-span-6">
          <p className="text-lg leading-relaxed text-muted">
            We&rsquo;re an independent studio in MH (Maharashtra), India — building software
            with global ambition, focused on shipping effective, custom-made
            tools that last.
          </p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6 text-sm">
            <div>
              <dt className="text-faint">Based in</dt>
              <dd className="mt-1 text-ink">MH, India</dd>
            </div>
            <div>
              <dt className="text-faint">Model</dt>
              <dd className="mt-1 text-ink">Independent studio</dd>
            </div>
            <div>
              <dt className="text-faint">Flagship</dt>
              <dd className="mt-1 text-ink">RemindPulse</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
