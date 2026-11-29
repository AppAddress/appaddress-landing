"use client";

import { useEffect, useRef, useState } from "react";

type Phase = "idle" | "typing" | "done";

// Timing for one loop of the demo.
const TYPING_MS = 1800; // "typing…" indicator before the message lands
const HOLD_MS = 3000; // how long the delivered message stays before replaying

// The RemindPulse proof, shown as a live WhatsApp exchange that loops like a GIF
// so a late viewer still catches it: "typing…" → the reminder arrives → it holds
// for a few seconds → it replays. The loop only runs while the card is on screen,
// and reduced motion jumps straight to the delivered message with no animation.
export function RemindPulseChat() {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }
    const el = ref.current;
    if (!el) return;

    let inView = false;
    const timers: number[] = [];
    const clear = () => {
      timers.forEach((t) => clearTimeout(t));
      timers.length = 0;
    };

    // One loop: typing → hold on the delivered message → repeat while in view.
    const cycle = () => {
      setPhase("typing");
      timers.push(
        window.setTimeout(() => {
          setPhase("done");
          timers.push(
            window.setTimeout(() => {
              if (inView) cycle();
            }, HOLD_MS),
          );
        }, TYPING_MS),
      );
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible && !inView) {
          inView = true;
          clear();
          cycle();
        } else if (!visible && inView) {
          inView = false;
          clear();
          setPhase("done"); // rest on the message while off-screen
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);

    // Safety net: if it's never scrolled into view, still show the message.
    const failsafe = window.setTimeout(() => {
      if (!inView) setPhase((p) => (p === "idle" ? "done" : p));
    }, 6000);

    return () => {
      io.disconnect();
      clear();
      clearTimeout(failsafe);
    };
  }, []);

  return (
    <figure ref={ref} className="w-full">
      <div className="overflow-hidden rounded-2xl border border-line">
        {/* Chat header — the verified business the patient is messaging with. */}
        <div className="flex items-center gap-3 bg-[#202C33] px-4 py-3">
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#008069] text-sm font-semibold text-white"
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
            <span className="text-xs text-[#8696A0]">
              {phase === "typing" ? "typing…" : "Business account"}
            </span>
          </div>
        </div>

        {/* Chat body — WhatsApp dark wallpaper. min-height reserves space so the
            typing → message swap doesn't shift layout. */}
        <div className="flex min-h-[150px] flex-col justify-end bg-[#0B141A] px-3 py-5">
          {phase === "typing" && <TypingBubble />}
          {phase === "done" && (
            <div className="message-in max-w-[86%] rounded-xl rounded-tl-sm bg-[#202C33] px-3 py-2 shadow-[0_1px_1px_rgba(0,0,0,0.3)]">
              <p className="text-[13px] leading-relaxed text-[#E9EDEF]">
                Hi Priya — this is a reminder of your appointment at{" "}
                <span className="font-medium">Dr. Shah&rsquo;s Clinic</span>{" "}
                tomorrow (Wed) at 4:30&nbsp;PM. Please arrive 10 minutes early.
              </p>
              <span className="mt-1 block text-right text-[11px] text-[#8696A0]">
                9:02 AM
              </span>
            </div>
          )}
        </div>
      </div>
      <figcaption className="mt-3 px-1 text-xs leading-relaxed text-faint">
        A sample RemindPulse reminder — delivered over WhatsApp, nothing for
        patients to install.
      </figcaption>
    </figure>
  );
}

function TypingBubble() {
  return (
    <div className="inline-flex w-fit items-center gap-1 rounded-xl rounded-tl-sm bg-[#202C33] px-3.5 py-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden
          className="typing-dot h-1.5 w-1.5 rounded-full bg-[#8696A0]"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
      <span className="sr-only">Dr. Shah&rsquo;s Clinic is typing</span>
    </div>
  );
}

// WhatsApp Business verified badge — green seal with a white check.
function VerifiedIcon() {
  return (
    <svg
      aria-hidden
      width="14"
      height="14"
      viewBox="0 0 24 24"
      className="shrink-0"
    >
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
