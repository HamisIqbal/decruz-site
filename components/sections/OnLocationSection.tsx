"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import {
  onLocation,
  onLocationClips,
  type OnLocationClip,
} from "@/content/onLocation";

/**
 * "Flown out by national builders" social-proof band: editorial story on the
 * left, the client pull quote on the right, then one row of behind-the-scenes
 * clips (2-up on mobile, 4-up from `sm`).
 *
 * Clips are muted, looping, width-capped 8s previews from Cloudinary, each
 * starting at its own `start` second so the loop skips camera setup. A clip
 * only loads and plays while it's on screen (IntersectionObserver), so four
 * videos never compete for bandwidth. Reduced-motion shows the poster frame
 * as a still instead of playing.
 */

const LOOP_SECONDS = 8;

function clipUrl(clip: OnLocationClip, kind: "video" | "poster"): string {
  const base = "f_auto,q_auto,w_540,c_limit";
  const rotate = clip.flip ? ",a_180" : "";
  const transform =
    kind === "video"
      ? `${base}${rotate},so_${clip.start},du_${LOOP_SECONDS}`
      : `${base}${rotate},so_${clip.start}`;
  const url = clip.videoSrc.replace("/upload/", `/upload/${transform}/`);
  return kind === "poster" ? url.replace(/\.mp4$/, ".jpg") : url;
}

export function OnLocationSection() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="on-location-heading"
      className="bg-paper-2 py-[clamp(80px,11vh,160px)] text-ink"
    >
      <div className="mx-auto max-w-[88rem] px-[var(--gutter)]">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <span className="eyebrow">{onLocation.eyebrow}</span>
            <h2
              id="on-location-heading"
              className="text-balance font-display text-[1.9rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[2.4rem] lg:text-[3rem]"
            >
              {onLocation.heading}
            </h2>
            {onLocation.story.map((p) => (
              <p
                key={p}
                className="max-w-[40rem] text-[1.0625rem] leading-[1.65] text-ink-soft sm:text-[1.1875rem]"
              >
                {p}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <figure className="border-l-4 border-blush pl-5 sm:pl-6">
              <blockquote className="font-display text-[1.6rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[2rem]">
                &ldquo;{onLocation.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-muted">
                {onLocation.attribution}
              </figcaption>
            </figure>
            <p className="text-[1.0625rem] leading-[1.65] text-ink-soft sm:text-[1.1875rem]">
              {onLocation.closer}
            </p>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:mt-16">
          {onLocationClips.map((clip) => (
            <li key={clip.id}>
              <ClipCard clip={clip} reduce={!!reduce} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ClipCard({ clip, reduce }: { clip: OnLocationClip; reduce: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = clipUrl(clip, "video");
          video.play().catch(() => {
            /* autoplay refused — poster stays visible */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [clip, reduce]);

  return (
    <figure className="overflow-hidden rounded-md border border-line bg-black shadow-xs">
      <div className="relative aspect-[9/16]">
        <video
          ref={videoRef}
          poster={clipUrl(clip, "poster")}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${clip.label}: footage from an on-location client shoot`}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <figcaption className="bg-white px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink-muted">
        {clip.label}
      </figcaption>
    </figure>
  );
}
