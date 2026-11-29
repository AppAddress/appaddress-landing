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
            "radial-gradient(42rem 34rem at 10% 115%, rgb(var(--glow-indigo) / 0.30), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(34rem 30rem at 94% -12%, rgb(var(--glow-accent) / 0.12), transparent 60%)",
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
              className="inline-flex items-center justify-center rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] transition hover:bg-indigo-strong active:scale-[0.98]"
            >
              See our work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition hover:border-accent hover:text-accent active:scale-[0.98]"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* The signature mark, lit — it rises and the glow settles on load,
            then breathes. */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[20rem] lg:max-w-[23rem]">
            <div
              aria-hidden
              className="breathe pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(58% 52% at 34% 76%, rgb(var(--glow-indigo) / 0.5), transparent 70%)",
              }}
            />
            <Monogram glow className="monogram-reveal relative w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
