"use client";

import { useEffect, useRef, useState } from "react";

/** Pointer must come within this many px of the right edge to reveal the rail. */
const REVEAL_ZONE = 28;
/** Thumb never shrinks below this, however long the page gets. */
const MIN_THUMB = 44;
/** Rail width (hit area); the thumb is inset inside it. */
const RAIL = 12;

/**
 * Overlay scrollbar. Native scrollbars are switched off globally in
 * `globals.css` (they reserve a gutter that paints the page background, which
 * showed as a permanent pale line beside dark pages). This draws the thumb
 * itself, floating over the content so it costs no layout width, and keeps it
 * at opacity 0 until the pointer reaches the right edge.
 *
 * Geometry is written straight to the node inside a rAF tick — scrolling never
 * triggers a React render. Touch/coarse pointers get nothing at all: those
 * platforms already overlay their own transient bar.
 */
export function ScrollbarOverlay() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const railEl = useRef<HTMLDivElement>(null);
  const thumbEl = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  // Live track metrics, refreshed each tick and reused by the drag handler.
  const geom = useRef({ maxScroll: 0, trackH: 0, thumbH: MIN_THUMB });
  const drag = useRef<{ startY: number; startScroll: number } | null>(null);

  // ---- Capability gate (fine pointer only), reactive to changes ----
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const evaluate = () => setEnabled(fine.matches);
    evaluate();
    fine.addEventListener("change", evaluate);
    return () => fine.removeEventListener("change", evaluate);
  }, []);

  // ---- Thumb geometry loop ----
  useEffect(() => {
    if (!enabled) return;

    const tick = () => {
      const doc = document.documentElement;
      const trackH = window.innerHeight;
      const maxScroll = doc.scrollHeight - trackH;
      const thumb = thumbEl.current;

      if (thumb) {
        if (maxScroll > 1) {
          const thumbH = Math.max(
            MIN_THUMB,
            (trackH / doc.scrollHeight) * trackH,
          );
          const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
          const y = progress * (trackH - thumbH);

          geom.current = { maxScroll, trackH, thumbH };
          thumb.style.height = `${thumbH}px`;
          thumb.style.transform = `translate3d(0, ${y}px, 0)`;
          thumb.style.display = "";
        } else {
          // Page fits the viewport — nothing to indicate.
          geom.current = { maxScroll: 0, trackH, thumbH: MIN_THUMB };
          thumb.style.display = "none";
        }
      }

      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [enabled]);

  // ---- Reveal on edge proximity ----
  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      if (drag.current) return; // stay up for the whole drag
      setVisible(e.clientX >= window.innerWidth - REVEAL_ZONE);
    };
    const onLeave = () => {
      if (!drag.current) setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  // ---- Drag the thumb ----
  useEffect(() => {
    if (!enabled) return;

    const doc = document.documentElement;

    const onPointerMove = (e: PointerEvent) => {
      if (!drag.current) return;
      const { maxScroll, trackH, thumbH } = geom.current;
      const travel = trackH - thumbH;
      if (travel <= 0 || maxScroll <= 0) return;
      const delta = ((e.clientY - drag.current.startY) / travel) * maxScroll;
      window.scrollTo(0, drag.current.startScroll + delta);
    };

    const onPointerUp = () => {
      if (!drag.current) return;
      drag.current = null;
      doc.style.scrollBehavior = "";
      setVisible(false);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      doc.style.scrollBehavior = "";
    };
  }, [enabled]);

  if (!enabled) return null;

  const startDrag = (e: React.PointerEvent) => {
    e.preventDefault();
    drag.current = { startY: e.clientY, startScroll: window.scrollY };
    // `scroll-behavior: smooth` would make the thumb lag the pointer.
    document.documentElement.style.scrollBehavior = "auto";
    setVisible(true);
  };

  // Clicking the empty rail jumps so the thumb centres on the click.
  const jumpTo = (e: React.PointerEvent) => {
    const { maxScroll, trackH, thumbH } = geom.current;
    const travel = trackH - thumbH;
    if (travel <= 0 || maxScroll <= 0) return;
    const target = ((e.clientY - thumbH / 2) / travel) * maxScroll;
    window.scrollTo({ top: Math.min(maxScroll, Math.max(0, target)) });
  };

  return (
    <div
      ref={railEl}
      aria-hidden="true"
      onPointerDown={jumpTo}
      className="fixed inset-y-0 right-0 z-[55] transition-opacity duration-200 [transition-timing-function:var(--ease-out-soft)]"
      style={{
        width: RAIL,
        opacity: visible ? 1 : 0,
        // Never swallow clicks on content while it is invisible.
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div
        ref={thumbEl}
        onPointerDown={(e) => {
          e.stopPropagation();
          startDrag(e);
        }}
        className="absolute right-[2px] top-0 w-[6px] rounded-pill bg-blush/60 transition-colors duration-200 will-change-transform hover:bg-blush/85"
      />
    </div>
  );
}
