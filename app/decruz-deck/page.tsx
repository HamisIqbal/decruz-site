import type { Metadata } from "next";
import Image from "next/image";
import {
  BadgeCheck,
  BookOpen,
  CalendarCheck,
  CalendarRange,
  Camera,
  CircleSlash,
  Database,
  Film,
  Globe,
  GraduationCap,
  Headphones,
  Target,
  TrendingUp,
  Video,
  type LucideIcon,
} from "lucide-react";
import {
  deckBonuses,
  deckBonusIntro,
  deckCoverPhotos,
  deckDeliverables,
  deckExamples,
  deckIncluded,
  deckPov,
  deckPovAngles,
  deckPovClip,
  deckPovBonus,
  deckPovWhy,
  deckProof,
  deckRoadmap,
  deckRoadmapStages,
  deckSampleSpecs,
} from "@/content/deck";
import { DeckHero } from "@/components/sections/DeckHero";
import { DeckSampleCard } from "@/components/sections/DeckSampleCard";
import { Button } from "@/components/ui/Button";
import { FORM_LINK } from "@/content/site";

export const metadata: Metadata = {
  title: "deCRUZ Deck",
  description:
    "Everything included when you work with deCRUZ — ad strategy, videography, ad management, CRM, training, and unlimited 1-on-1 support.",
  // Discreet page — walked through on calls and sent as a direct link, so keep
  // it out of search results (matches /ad-shoot-prep).
  robots: { index: false, follow: false },
};

const icons: Record<string, LucideIcon> = {
  BadgeCheck,
  BookOpen,
  CalendarCheck,
  CalendarRange,
  Camera,
  Database,
  Film,
  Globe,
  GraduationCap,
  Headphones,
  Target,
  TrendingUp,
  Video,
};

export default function DecruzDeckPage() {
  return (
    <main className="bg-black text-white">
      {/* ── Offer statement ──────────────────────────────────────── */}
      <DeckHero />

      {/* ── What's included ──────────────────────────────────────── */}
      <section
        aria-labelledby="deck-included-heading"
        className="mx-auto max-w-6xl px-[var(--gutter)] pb-[clamp(56px,9vh,96px)]"
      >
        <div className="mb-10 flex flex-col items-center gap-3 text-center sm:mb-12">
          <span className="eyebrow text-blush/70">What You Get</span>
          <h2
            id="deck-included-heading"
            className="font-display text-[1.6rem] font-semibold tracking-[-0.02em] text-white sm:text-[2.25rem]"
          >
            Everything is handled for you
          </h2>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deckIncluded.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li
                key={item.title}
                className="group relative isolate flex flex-col gap-4 overflow-hidden rounded-xl border border-blush/15 bg-black p-7 transition-[transform,box-shadow,border-color] duration-[280ms] [transition-timing-function:var(--ease-out-soft)] hover:-translate-y-1.5 hover:border-blush/35 hover:shadow-[0_18px_50px_rgba(250,210,227,0.10)] sm:p-8"
              >
                {/* Blush hue washing up behind the copy — the only colour on
                    the card, so the tile and text stay pure black-on-black. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_12%_0%,rgba(250,210,227,0.15),transparent_62%)] opacity-80 transition-opacity duration-[280ms] [transition-timing-function:var(--ease-out-soft)] group-hover:opacity-100"
                />

                <span className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-blush/25 bg-black text-blush transition-[border-color,transform] duration-[280ms] [transition-timing-function:var(--ease-out-soft)] group-hover:rotate-3 group-hover:border-blush/50">
                  <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>

                <h3 className="font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.01em] text-white sm:text-[1.35rem]">
                  {item.title}
                </h3>

                <p className="text-[0.975rem] leading-[1.6] text-paper-soft">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ── Per-shoot + weekly deliverables ──────────────────────── */}
      <section
        aria-labelledby="deck-deliverables-heading"
        className="mx-auto max-w-6xl px-[var(--gutter)] pb-[clamp(72px,11vh,128px)]"
      >
        <h2 id="deck-deliverables-heading" className="sr-only">
          Included with every shoot and every week
        </h2>

        <ul className="grid gap-4 sm:grid-cols-3">
          {deckDeliverables.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li
                key={item.title}
                className="relative isolate flex items-start gap-4 overflow-hidden rounded-xl border border-blush/20 bg-black px-6 py-5"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(130%_100%_at_0%_50%,rgba(250,210,227,0.14),transparent_65%)]"
                />
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-blush"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-[1.0625rem] font-semibold leading-tight tracking-[-0.01em] text-white">
                    {item.title}
                  </h3>
                  <p className="text-[0.9rem] leading-[1.55] text-paper-soft">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* What the money actually buys: the deliverables themselves, then
            what they earned the clients running them. */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-6 flex flex-col items-center gap-3 text-center">
            <span className="eyebrow text-blush/70">See The Work</span>
            <h3 className="font-display text-[1.35rem] font-semibold tracking-[-0.01em] text-white sm:text-[1.6rem]">
              Here&rsquo;s what you get for your money
            </h3>
            <ul className="flex flex-wrap items-center justify-center gap-2">
              {deckSampleSpecs.map((spec) => (
                <li
                  key={spec}
                  className="rounded-pill border border-blush/25 px-3.5 py-1.5 font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em] text-blush"
                >
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {deckExamples.map((sample) => (
              <DeckSampleCard key={sample.src} sample={sample} />
            ))}
          </ul>

          <h3 className="mb-6 mt-12 text-center font-display text-[1.35rem] font-semibold tracking-[-0.01em] text-white sm:text-[1.6rem]">
            Here&rsquo;s one of the three pieces of organic content we did for
            them
          </h3>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {deckProof.map((sample) => (
              <DeckSampleCard key={sample.src} sample={sample} />
            ))}
          </ul>
        </div>
      </section>

      {/* ── Cover photos ─────────────────────────────────────────── */}
      <section
        aria-labelledby="deck-photos-heading"
        className="mx-auto max-w-6xl px-[var(--gutter)] pb-[clamp(72px,11vh,128px)]"
      >
        <div className="mb-10 flex flex-col items-center gap-3 text-center">
          <span className="eyebrow text-blush/70">Photoshoots</span>
          <h2
            id="deck-photos-heading"
            className="font-display text-[1.35rem] font-semibold tracking-[-0.01em] text-white sm:text-[1.6rem]"
          >
            Here are cover photo examples of professional photos
          </h2>
        </div>

        {/* Deliberately not the clip treatment: these read as physical prints
            — a mat around the image, caption set inside the mat, and the
            middle plate dropped down the page so the row isn't the flat grid
            the video rows above use. The mat is black like the page, so a
            blush edge and glow are what separate the print from the ground. */}
        <ul className="mx-auto grid max-w-[64rem] gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">
          {deckCoverPhotos.map((photo, i) => (
            <li
              key={photo.src}
              className={`group ${i % 2 === 1 ? "sm:mt-16" : ""}`}
            >
              <figure className="relative isolate overflow-hidden rounded-sm border-2 border-blush/60 bg-black p-3 pb-0 shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_34px_-6px_rgba(250,210,227,0.45)] transition-[transform,border-color,box-shadow] duration-[420ms] [transition-timing-function:var(--ease-out-soft)] group-hover:-translate-y-2 group-hover:border-blush/90 group-hover:shadow-[0_28px_70px_rgba(0,0,0,0.6),0_0_52px_-4px_rgba(250,210,227,0.65)] sm:p-4 sm:pb-0">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_100%,rgba(250,210,227,0.16),transparent_65%)]"
                />

                <div className="overflow-hidden bg-black">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={1080}
                    height={1350}
                    sizes="(min-width: 1024px) 20rem, (min-width: 640px) 28rem, 100vw"
                    className="h-auto w-full transition-transform duration-[900ms] [transition-timing-function:var(--ease-out-soft)] group-hover:scale-[1.04]"
                  />
                </div>

                <figcaption className="flex flex-col gap-1 px-1 py-4 text-white sm:py-5">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-blush/70">
                    Cover photo · {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[1.05rem] font-semibold leading-tight tracking-[-0.01em]">
                    {photo.label}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Meta Glasses POV content system (optional add-on) ────── */}
      <section
        aria-labelledby="deck-pov-heading"
        className="mx-auto max-w-6xl px-[var(--gutter)] pb-[clamp(72px,11vh,128px)]"
      >
        {/* Split screen: copy carries the offer, the reel on the right shows
            what one of these posts actually looks like in the feed. */}
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-14">
          {/* ── Left: the copy ── */}
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-3">
              <span className="eyebrow text-blush/70">{deckPov.eyebrow}</span>
              <h2
                id="deck-pov-heading"
                className="font-display text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-[2.1rem]"
              >
                {deckPov.heading}
              </h2>
              <p className="text-[0.975rem] leading-[1.65] text-paper-soft">
                {deckPov.recommendation}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-[0.975rem] leading-[1.65] text-paper-soft">
                {deckPov.anglesLead}
              </p>

              {/* Five angles, so a plain 2-column grid would leave a dead
                  sixth cell. Instead the first angle runs the full width as a
                  lead card and the remaining four pair off beneath it — an
                  asymmetric composition that fills exactly five slots. */}
              <ul className="grid grid-cols-1 auto-rows-fr gap-px overflow-hidden rounded-xl border border-blush/20 bg-blush/20 sm:auto-rows-auto sm:grid-cols-6">
                {deckPovAngles.map((angle, i) => {
                  const lead = i === 0;
                  return (
                    <li
                      key={angle.title}
                      className={`relative isolate flex items-start gap-3 bg-black ${
                        lead
                          ? "sm:col-span-6 px-5 py-4 sm:px-6 sm:py-6"
                          : "sm:col-span-3 px-5 py-4"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 -z-10 ${
                          lead
                            ? "bg-[radial-gradient(120%_100%_at_0%_0%,rgba(250,210,227,0.2),transparent_68%)]"
                            : "bg-[radial-gradient(120%_90%_at_0%_0%,rgba(250,210,227,0.12),transparent_62%)]"
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 font-mono text-[0.7rem] font-medium tracking-[0.18em] ${
                          lead ? "text-blush" : "text-blush/70"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3
                          className={`font-display font-semibold leading-tight tracking-[-0.01em] text-white ${
                            lead
                              ? "text-[1.0625rem] sm:text-[1.35rem]"
                              : "text-[1.0625rem]"
                          }`}
                        >
                          {angle.title}
                        </h3>
                        <p
                          className={`leading-[1.55] text-paper-soft ${
                            lead
                              ? "text-[0.9rem] sm:text-[0.95rem] sm:max-w-[46ch]"
                              : "text-[0.9rem]"
                          }`}
                        >
                          {angle.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.16em] text-blush">
                Why it works
              </h3>
              <ul className="flex flex-col gap-2.5">
                {deckPovWhy.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 text-[0.925rem] leading-[1.6] text-paper-soft"
                  >
                    <CircleSlash
                      className="mt-1 h-4 w-4 shrink-0 text-blush"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            {/* The limited-time offer — the one block on this section that gets
                a full blush edge, so it reads as the thing to act on. */}
            <div className="relative isolate flex flex-col gap-4 overflow-hidden rounded-xl border border-blush/50 bg-black p-6 shadow-[0_0_40px_-10px_rgba(250,210,227,0.35)] sm:p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(110%_100%_at_0%_0%,rgba(250,210,227,0.18),transparent_65%)]"
              />

              <div className="flex flex-col gap-2">
                <span className="inline-flex w-fit items-center gap-2 rounded-pill border border-blush/40 px-3.5 py-1.5 font-mono text-[0.65rem] font-medium uppercase tracking-[0.16em] text-blush">
                  {deckPovBonus.eyebrow}
                </span>
                <h3 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.01em] text-white sm:text-[1.6rem]">
                  {deckPovBonus.heading}
                </h3>
              </div>

              <p className="text-[0.95rem] leading-[1.65] text-paper-soft">
                {deckPovBonus.body}
              </p>

              <ul className="flex flex-col gap-3 border-t border-blush/20 pt-4">
                {deckPovBonus.points.map((point) => (
                  <li key={point.label} className="flex flex-col gap-1">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-blush/70">
                      {point.label}
                    </span>
                    <span className="text-[0.925rem] leading-[1.55] text-white">
                      {point.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Right: the POV clip ── */}
          <ul className="mx-auto w-full max-w-[22rem] lg:sticky lg:top-24">
            <DeckSampleCard sample={deckPovClip} />
          </ul>
        </div>
      </section>

      {/* ── Launch roadmap ─────────────────────────────── */}
      <section
        aria-labelledby="deck-roadmap-heading"
        className="mx-auto max-w-6xl px-[var(--gutter)] pb-[clamp(72px,11vh,128px)]"
      >
        <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-14">
          <span className="eyebrow text-blush/70">{deckRoadmap.eyebrow}</span>
          <h2
            id="deck-roadmap-heading"
            className="font-display text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.02em] text-white sm:text-[2.4rem]"
          >
            {deckRoadmap.heading}
          </h2>
          <p className="max-w-[52ch] text-[0.975rem] leading-[1.65] text-paper-soft">
            {deckRoadmap.intro}
          </p>
        </div>

        {/* One connected line, two orientations: a left rail on small screens,
            a horizontal track threaded through the node row from lg up. The
            node discs sit on solid black so they punch a hole in the rail. */}
        <ol className="relative grid gap-0 lg:grid-cols-3 lg:gap-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[1.4375rem] top-4 bottom-14 w-px bg-[linear-gradient(to_bottom,rgba(250,210,227,0.55),rgba(250,210,227,0.22)_60%,rgba(250,210,227,0.06))] lg:hidden"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[8%] right-[8%] top-[1.4375rem] hidden h-px bg-[linear-gradient(to_right,rgba(250,210,227,0.55),rgba(250,210,227,0.28)_60%,rgba(250,210,227,0.08))] lg:block"
          />

          {deckRoadmapStages.map((stage, i) => {
            const last = i === deckRoadmapStages.length - 1;
            return (
              <li
                key={stage.title}
                className="relative flex gap-5 pb-10 last:pb-0 sm:gap-6 lg:flex-col lg:gap-7 lg:pb-0"
              >
                {/* Step marker — number on top, day window read underneath it
                    on wide screens so the track stays a single clean line. */}
                <span
                  aria-hidden="true"
                  className={`relative z-10 flex h-[2.875rem] w-[2.875rem] shrink-0 items-center justify-center rounded-pill border bg-black font-mono text-[0.75rem] font-medium tracking-[0.14em] ${
                    last
                      ? "border-blush/60 text-blush shadow-[0_0_32px_-8px_rgba(250,210,227,0.5)]"
                      : "border-blush/30 text-blush/80"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  className={`relative isolate flex flex-1 flex-col gap-3 overflow-hidden rounded-xl border bg-black p-5 sm:p-6 ${
                    last ? "border-blush/45" : "border-blush/15"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 -z-10 ${
                      last
                        ? "bg-[radial-gradient(120%_100%_at_0%_0%,rgba(250,210,227,0.18),transparent_66%)]"
                        : "bg-[radial-gradient(120%_90%_at_0%_0%,rgba(250,210,227,0.10),transparent_62%)]"
                    }`}
                  />

                  <span className="w-fit rounded-pill border border-blush/25 px-3 py-1 font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] text-blush">
                    {stage.window}
                  </span>

                  <h3 className="font-display text-[1.15rem] font-semibold leading-tight tracking-[-0.01em] text-white sm:text-[1.35rem]">
                    {stage.title}
                  </h3>

                  <p className="text-[0.925rem] leading-[1.6] text-paper-soft">
                    {stage.description}
                  </p>

                  {stage.steps.length > 0 && (
                    <ul className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-blush/15 pt-4">
                      {stage.steps.map((step, s) => (
                        <li key={step} className="flex items-center gap-2">
                          <span className="rounded-pill border border-blush/20 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white">
                            {step}
                          </span>
                          {s < stage.steps.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="font-mono text-[0.7rem] text-blush/50"
                            >
                              →
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ── Sign-up-today bonuses (dark band) ────────────────────── */}
      <section
        aria-labelledby="deck-bonus-heading"
        className="relative isolate overflow-hidden bg-black text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(var(--color-white)_1px,transparent_1px),linear-gradient(90deg,var(--color-white)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_50%_50%,black,transparent_78%)]"
        />

        <div className="relative mx-auto max-w-6xl px-[var(--gutter)] py-[clamp(72px,11vh,144px)]">
          <div className="mb-12 flex flex-col items-center gap-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-pill border border-blush/40 px-4 py-1.5 font-mono text-[0.65rem] font-medium uppercase tracking-[0.16em] text-blush">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-pill bg-blush"
              />
              {deckBonusIntro.eyebrow}
            </span>

            <h2
              id="deck-bonus-heading"
              className="font-display text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.02em] text-white sm:text-[2.4rem] lg:text-[3rem]"
            >
              {deckBonusIntro.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-xl border border-blush/20 bg-blush/20 sm:grid-cols-2 lg:grid-cols-4">
            {deckBonuses.map((item, i) => {
              const Icon = icons[item.icon];
              return (
                <li
                  key={item.title}
                  className="group relative isolate flex flex-col gap-4 bg-black p-7 transition-colors duration-[280ms] [transition-timing-function:var(--ease-out-soft)] hover:bg-blush/[0.05] sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_12%_0%,rgba(250,210,227,0.13),transparent_62%)]"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-blush/25 bg-black text-blush transition-[border-color,transform] duration-[280ms] [transition-timing-function:var(--ease-out-soft)] group-hover:-rotate-3 group-hover:border-blush/50">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-[0.7rem] font-medium tracking-[0.18em] text-blush/70"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-display text-[1.15rem] font-semibold leading-tight tracking-[-0.01em] text-white">
                    {item.title}
                  </h3>

                  <p className="text-[0.925rem] leading-[1.6] text-paper-soft">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Close ────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-[52rem] px-[var(--gutter)] py-[clamp(72px,11vh,144px)]">
        <div className="relative isolate flex flex-col items-center gap-5 overflow-hidden rounded-xl border border-blush/20 bg-black px-6 py-10 text-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_120%_at_50%_0%,rgba(250,210,227,0.16),transparent_65%)]"
          />
          <span className="eyebrow text-blush/70">Book Your Onboarding Call</span>
          <p className="max-w-[42rem] font-display text-[1.35rem] font-semibold leading-[1.2] tracking-[-0.01em] text-white sm:text-[1.75rem]">
            Let&rsquo;s get your ads running and your calendar full.
          </p>
          <Button
            href={FORM_LINK}
            variant="inverse"
            size="lg"
            data-cursor="cta"
            target="_blank"
            rel="noreferrer"
          >
            Book Your Onboarding Call
          </Button>
          <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-paper-muted">
            No contracts · No obligation · 30 minutes
          </p>
        </div>
      </section>
    </main>
  );
}
