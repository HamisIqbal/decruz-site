"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import { deckIntro, deckPillars } from "@/content/deck";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/* Orchestrated load: eyebrow → headline words → rule → subheading → ticker. */
const stage: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } },
};
const rise: Variants = {
  hidden: { y: 16, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};
const words: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035 } },
};
const maskUp: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 0.7, ease: EASE_OUT } },
};
const rule: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.7, ease: EASE_OUT } },
};

/** Words rendered in blush inside the headline. */
const ACCENT = new Set(["More", "Leads"]);

export function DeckHero() {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  // Cursor-follow spotlight. Motion values + springs so pointer movement never
  // triggers a React re-render; parked off-panel until the pointer arrives.
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const glow = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 26, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 140, damping: 26, mass: 0.6 });
  const sGlow = useSpring(glow, { stiffness: 120, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${sx}px ${sy}px, rgba(250,210,227,0.16), transparent 70%)`;

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = panelRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
    glow.set(1);
  }

  return (
    <section className="px-[var(--gutter)] pt-[calc(var(--nav-h)+clamp(16px,4vh,56px))] pb-[clamp(48px,8vh,88px)]">
      <div
        ref={panelRef}
        onPointerMove={handleMove}
        onPointerLeave={() => glow.set(0)}
        /* The page behind this panel is black too, so a blush hairline is what
           keeps the panel readable as its own surface. */
        className="relative isolate overflow-hidden rounded-xl border border-blush/20 bg-black pt-[clamp(48px,8vh,88px)] text-white"
      >
        {/* ── Ambient layers (all decorative) ───────────────────── */}

        {/* Two slow blush auroras drifting behind the copy — the only colour
            in the panel, kept faint so the headline stays the focal point.
            Only x/y/opacity animate: a 120px blur is rasterised once and then
            composited, whereas animating scale would re-rasterise it every
            frame. Keeps the panel cheap on mobile GPUs. */}
        {!reduce && (
          <>
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[15%] -top-[35%] h-[36rem] w-[36rem] rounded-pill bg-blush blur-[120px]"
              animate={{ x: [0, 90, -30, 0], y: [0, 60, 110, 0], opacity: [0.12, 0.16, 0.1, 0.12] }}
              transition={{ duration: 26, ease: "easeInOut", repeat: Infinity }}
            />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[45%] -right-[10%] h-[32rem] w-[32rem] rounded-pill bg-blush blur-[120px]"
              animate={{ x: [0, -80, 30, 0], y: [0, -70, -20, 0], opacity: [0.11, 0.07, 0.13, 0.11] }}
              transition={{ duration: 32, ease: "easeInOut", repeat: Infinity, delay: 1.5 }}
            />
          </>
        )}

        {/* Blueprint grid — same signature as the footer, drifting one cell
            diagonally on a long loop so the panel never sits perfectly still.
            The mask + clip live on the wrapper and the oversized inner layer
            moves by transform; animating `background-position` instead would
            repaint a panel-sized layer on every frame. Travelling exactly one
            72px cell makes the loop seamless. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.07] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_75%)]"
        >
          <motion.div
            className="absolute -inset-[80px] [background-image:linear-gradient(var(--color-white)_1px,transparent_1px),linear-gradient(90deg,var(--color-white)_1px,transparent_1px)] [background-size:72px_72px]"
            animate={reduce ? undefined : { x: [0, 72], y: [0, 72] }}
            transition={{ duration: 24, ease: "linear", repeat: Infinity }}
          />
        </div>

        {/* Cursor spotlight (fine pointers only — never armed on touch). */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight, opacity: sGlow }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Spec-sheet corner ticks. Top corners only — bottom ones would sit
            on top of the pillar ticker. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 bottom-auto hidden h-5 sm:block"
        >
          <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-blush/30" />
          <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-blush/30" />
        </div>

        {/* ── Copy ──────────────────────────────────────────────── */}
        <motion.div
          variants={stage}
          initial={reduce ? false : "hidden"}
          animate="visible"
          className="relative mx-auto flex max-w-[52rem] flex-col items-center gap-6 px-6 text-center sm:px-10"
        >
          <motion.span
            variants={rise}
            className="inline-flex items-center gap-2 rounded-pill border border-blush/40 px-4 py-1.5 font-mono text-[0.65rem] font-medium uppercase tracking-[0.16em] text-blush"
          >
            <motion.span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-pill bg-blush"
              animate={reduce ? undefined : { opacity: [1, 0.25, 1], scale: [1, 0.8, 1] }}
              transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
            />
            {deckIntro.eyebrow}
          </motion.span>

          <motion.h1
            variants={words}
            className="font-display text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.02em] text-balance text-white sm:text-[2.4rem] md:text-[2.9rem] lg:text-[3.25rem]"
          >
            {deckIntro.heading.split(" ").map((word, i) => (
              // The padding gives descenders (y, g) room inside the clip box;
              // the matching negative margin keeps it from inflating the line
              // height, so the mask costs nothing in layout.
              <span
                key={`${word}-${i}`}
                className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] align-bottom"
              >
                <motion.span
                  variants={maskUp}
                  className={`inline-block ${ACCENT.has(word) ? "text-blush" : ""}`}
                >
                  {word}
                </motion.span>
                <span className="inline-block">&nbsp;</span>
              </span>
            ))}
          </motion.h1>

          <motion.div
            aria-hidden="true"
            variants={rule}
            className="h-px w-16 origin-center bg-blush"
          />

          <motion.p
            variants={rise}
            className="max-w-[46rem] text-[1.0625rem] leading-[1.6] text-paper-soft md:text-[1.1875rem]"
          >
            {deckIntro.subheading}
          </motion.p>
        </motion.div>

        {/* ── Pillar ticker ─────────────────────────────────────── */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6, ease: EASE_OUT }}
          className="marquee-hover-pause relative mt-[clamp(40px,6vh,64px)] overflow-hidden border-t border-line-inverse py-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
        >
          <div className="marquee [--marquee-duration:38s]">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {deckPillars.map((pillar) => (
                  <span
                    key={`${copy}-${pillar}`}
                    className="flex shrink-0 items-center gap-6 whitespace-nowrap px-6 font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-paper-muted"
                  >
                    {pillar}
                    <span aria-hidden="true" className="h-1 w-1 rounded-pill bg-blush/70" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
