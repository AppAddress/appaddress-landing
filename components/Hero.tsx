import {
  HERO_LINE_A,
  HERO_LINE_B,
  HERO_SUPPORTING,
} from "@/lib/constants";
import { Monogram } from "./Monogram";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Indigo glow from the lower-left — the brand's own light source, echoing
          the monogram. A periwinkle whisper answers it from the upper-right. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(42rem 34rem at 10% 115%, rgba(67,56,202,0.30), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(34rem 30rem at 94% -12%, rgba(139,133,245,0.12), transparent 60%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 sm:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h1 className="rise text-5xl font-semibold leading-[1.04] tracking-tight text-ink sm:text-7xl">
            {HERO_LINE_A}
            <span className="block">{HERO_LINE_B}</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
            {HERO_SUPPORTING}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink shadow-[0_14px_40px_-12px_rgba(67,56,202,0.8)] transition-colors hover:bg-indigo-strong"
            >
              See our work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* The signature mark, lit. */}
        <div className="relative lg:col-span-5">
          <Monogram
            glow
            className="glow-in mx-auto w-full max-w-[20rem] lg:max-w-[23rem]"
          />
        </div>
      </div>
    </section>
  );
}
