"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import type { DeckSample } from "@/content/deck";

/**
 * Cloudinary transforms, inserted after `/upload/` — same trick the testimonial
 * gallery uses. `f_auto,q_auto` lets Cloudinary pick the codec and bitrate;
 * `so_0` pulls the first frame for the poster, which is far cheaper for
 * Cloudinary to generate than its default mid-clip frame, so posters paint fast.
 */
const cld = (src: string, transform: string) =>
  src.replace("/upload/", `/upload/${transform}/`);

const VIDEO_TF = "f_auto,q_auto,w_720,c_limit";
const POSTER_TF = "f_auto,q_auto,w_540,c_limit,so_0";

/**
 * One proof clip on the deck page. Hovering (or focusing) starts a silent
 * preview; clicking turns the sound on and restarts from the top, so the copy
 * under the card and the audio tell the same story. A single Cloudinary source
 * serves both states — swapping sources on click would reset playback.
 */
export function DeckSampleCard({ sample }: { sample: DeckSample }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const [posterLoaded, setPosterLoaded] = useState(false);

  // React does not reliably set the `muted` DOM *property* from the attribute,
  // which makes the browser treat hover-autoplay as "unmuted" and block it.
  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = true;
  }, []);

  // Pause + reset whenever the card scrolls out of view, so no clip keeps
  // talking off-screen.
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          videoRef.current?.pause();
          setPlaying(false);
          setSound(false);
        }
      },
      { threshold: 0.25 },
    );
    io.observe(card);
    return () => io.disconnect();
  }, []);

  const preview = () => {
    const v = videoRef.current;
    if (!v || sound) return; // don't hijack a clip the visitor turned sound on for
    v.muted = true;
    setPlaying(true);
    v.play().catch(() => {
      /* network/codec hiccup — the poster stays put */
    });
  };

  const stopPreview = () => {
    if (sound) return;
    videoRef.current?.pause();
    setPlaying(false);
  };

  // Click is the audio toggle: on → restart from the top with sound.
  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    if (sound) {
      v.muted = true;
      setSound(false);
      return;
    }
    v.muted = false;
    v.currentTime = 0;
    setSound(true);
    setPlaying(true);
    v.play().catch(() => setSound(false));
  };

  return (
    <li className="flex flex-col gap-3">
      <button
        ref={cardRef}
        type="button"
        data-cursor="video"
        aria-label={
          sound
            ? `Mute clip: ${sample.label}`
            : `Play with sound: ${sample.label}`
        }
        onClick={toggleSound}
        onPointerEnter={preview}
        onPointerLeave={stopPreview}
        onFocus={preview}
        onBlur={stopPreview}
        className="group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl border border-blush/20 bg-black text-left text-white transition-[border-color,box-shadow] duration-[280ms] [transition-timing-function:var(--ease-out-soft)] hover:border-blush/40 hover:shadow-[0_18px_50px_rgba(250,210,227,0.10)] focus-visible:outline-none"
      >
        {/* Poster as a real <img>: lazy-loaded and faded in, so an off-screen
            card never sits as a bare black box waiting on the video element. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cld(sample.src, POSTER_TF).replace(/\.mp4$/, ".jpg")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          onLoad={() => setPosterLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            posterLoaded ? "opacity-100" : "opacity-0"
          }`}
        />

        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          onEnded={() => setSound(false)}
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] [transition-timing-function:var(--ease-out-soft)] ${
            playing ? "scale-[1.04]" : "scale-100"
          }`}
        >
          <source src={cld(sample.src, VIDEO_TF)} />
        </video>

        {/* Legibility gradient behind the label */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"
        />

        {/* Play affordance — only while the clip is idle */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            playing ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-pill border border-blush/70 bg-black/40 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
            <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-blush" />
          </span>
        </span>

        {/* Audio state — doubles as the "click me" hint */}
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 flex items-center gap-1.5 rounded-pill border border-blush/30 bg-black/60 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-blush backdrop-blur-sm"
        >
          {sound ? (
            <Volume2 className="h-3 w-3" strokeWidth={1.8} />
          ) : (
            <VolumeX className="h-3 w-3" strokeWidth={1.8} />
          )}
          {sound ? "Sound on" : "Tap for sound"}
        </span>

        <span className="absolute inset-x-0 bottom-0 p-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-paper-muted">
          {sample.label}
        </span>
      </button>

      <p className="text-[0.9rem] leading-[1.55] text-paper-soft">
        {sample.note}
      </p>
    </li>
  );
}
