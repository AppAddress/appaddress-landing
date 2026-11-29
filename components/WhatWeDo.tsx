const VALUES = [
  {
    title: "Effective",
    body: "Products that deliver measurable outcomes, not features for their own sake.",
  },
  {
    title: "Custom-made",
    body: "Purpose-built for a real need, never a generic template.",
  },
  {
    title: "Built to last",
    body: "Reliable, maintained, and designed to grow with the people who use it.",
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="border-t border-line">
      <div data-reveal className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <h2 className="max-w-2xl text-3xl font-semibold leading-snug tracking-tight text-ink sm:text-4xl">
          A product house that builds its own software, end to end.
        </h2>

        {/* One spec-sheet divided by hairlines — the gap-px + base trick draws the
            dividers, so these read as a set, not three floating cards. */}
        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {VALUES.map((value) => (
            <div key={value.title} className="bg-base p-8">
              <dt className="text-lg font-medium text-ink">{value.title}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{value.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
