"use client";

import { useEffect, useState } from "react";

// Progressive-enhancement layer: scroll-reveals, active-section nav (scrollspy),
// a scroll-progress bar, and a back-to-top button. Everything degrades to the
// fully-visible static page when JS is off or motion is reduced.
export function ClientEnhancements() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Scroll reveals — only hide-then-reveal when motion is allowed.
    let revealObserver: IntersectionObserver | null = null;
    let revealFailsafe = 0;
    if (!reduce) {
      document.documentElement.classList.add("reveal-ready");
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("revealed");
              revealObserver?.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.1 },
      );
      document
        .querySelectorAll("[data-reveal]")
        .forEach((el) => revealObserver!.observe(el));

      // Safety net: never let hidden content get stuck invisible if the
      // observer is bypassed (e.g. a headless capture that doesn't scroll).
      revealFailsafe = window.setTimeout(() => {
        document
          .querySelectorAll("[data-reveal]:not(.revealed)")
          .forEach((el) => el.classList.add("revealed"));
      }, 3500);
    }

    // Scrollspy — brighten the nav link for the section in view.
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("[data-nav]"),
    );
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.getAttribute("id");
            navLinks.forEach((a) =>
              a.classList.toggle(
                "nav-active",
                a.getAttribute("href") === `#${id}`,
              ),
            );
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document
      .querySelectorAll<HTMLElement>("main section[id]")
      .forEach((s) => spy.observe(s));

    // Scroll progress + back-to-top (rAF-throttled).
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);
        setShowTop(doc.scrollTop > 600);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      revealObserver?.disconnect();
      spy.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      if (revealFailsafe) clearTimeout(revealFailsafe);
    };
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
        aria-hidden
      />
      <button
        type="button"
        className={`back-to-top${showTop ? " is-visible" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M12 19V5" />
          <path d="M5 12l7-7 7 7" />
        </svg>
      </button>
    </>
  );
}
