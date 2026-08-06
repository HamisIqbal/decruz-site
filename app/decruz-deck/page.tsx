import type { Metadata } from "next";
import {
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
  type LucideIcon,
} from "lucide-react";
import {
  deckBonuses,
  deckBonusIntro,
  deckDeliverables,
  deckIncluded,
  deckIntro,
} from "@/content/deck";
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
    <main className="bg-white text-ink">
      {/* ── Offer statement ──────────────────────────────────────── */}
      <section className="px-[var(--gutter)] pt-[calc(var(--nav-h)+clamp(16px,4vh,56px))] pb-[clamp(48px,8vh,88px)]">
        <div className="relative isolate overflow-hidden rounded-xl bg-black px-6 py-[clamp(48px,8vh,88px)] text-white sm:px-10">
          {/* Faint blueprint grid — same signature as the footer. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--color-white)_1px,transparent_1px),linear-gradient(90deg,var(--color-white)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_75%)]"
          />

          <div className="relative mx-auto flex max-w-[52rem] flex-col items-center gap-6 text-center">
            <span className="eyebrow [color:var(--color-paper-muted)]">
              {deckIntro.eyebrow}
            </span>

            <h1 className="font-display text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.02em] text-balance text-white sm:text-[2.4rem] md:text-[2.9rem] lg:text-[3.25rem]">
              {deckIntro.heading}
            </h1>

            <div aria-hidden="true" className="h-px w-16 bg-blush" />

            <p className="max-w-[46rem] text-[1.0625rem] leading-[1.6] text-paper-soft md:text-[1.1875rem]">
              {deckIntro.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* ── What's included ──────────────────────────────────────── */}
      <section
        aria-labelledby="deck-included-heading"
        className="mx-auto max-w-6xl px-[var(--gutter)] pb-[clamp(56px,9vh,96px)]"
      >
        <div className="mb-10 flex flex-col items-center gap-3 text-center sm:mb-12">
          <span className="eyebrow text-ink-muted">What You Get</span>
          <h2
            id="deck-included-heading"
            className="font-display text-[1.6rem] font-semibold tracking-[-0.02em] sm:text-[2.25rem]"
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
                className="group flex flex-col gap-4 rounded-xl border border-line bg-paper-2 p-7 transition-[transform,box-shadow,border-color] duration-[280ms] [transition-timing-function:var(--ease-out-soft)] hover:-translate-y-1.5 hover:border-black/25 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] sm:p-8"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-line bg-white text-ink transition-[background-color,transform] duration-[280ms] [transition-timing-function:var(--ease-out-soft)] group-hover:rotate-3 group-hover:bg-blush-wash">
                  <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>

                <h3 className="font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.01em] sm:text-[1.35rem]">
                  {item.title}
                </h3>

                <p className="text-[0.975rem] leading-[1.6] text-ink-soft">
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
                className="flex items-start gap-4 rounded-xl border border-line bg-blush-wash px-6 py-5"
              >
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-rose"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-[1.0625rem] font-semibold leading-tight tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="text-[0.9rem] leading-[1.55] text-ink-soft">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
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

          <ul className="grid gap-px overflow-hidden rounded-xl border border-line-inverse bg-white/[0.14] sm:grid-cols-2 lg:grid-cols-4">
            {deckBonuses.map((item, i) => {
              const Icon = icons[item.icon];
              return (
                <li
                  key={item.title}
                  className="group flex flex-col gap-4 bg-black p-7 transition-colors duration-[280ms] [transition-timing-function:var(--ease-out-soft)] hover:bg-white/[0.04] sm:p-8"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-blush text-black transition-transform duration-[280ms] [transition-timing-function:var(--ease-out-soft)] group-hover:-rotate-3">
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
        <div className="flex flex-col items-center gap-5 rounded-xl border border-line bg-paper-2 px-6 py-10 text-center">
          <span className="eyebrow text-ink-muted">Next Step</span>
          <p className="max-w-[42rem] font-display text-[1.35rem] font-semibold leading-[1.2] tracking-[-0.01em] sm:text-[1.75rem]">
            Let&rsquo;s get your ads running and your calendar full.
          </p>
          <Button
            href={FORM_LINK}
            variant="primary"
            size="lg"
            data-cursor="cta"
            target="_blank"
            rel="noreferrer"
          >
            Book Your Free Strategy Session
          </Button>
          <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            No contracts · No obligation · 30 minutes
          </p>
        </div>
      </section>
    </main>
  );
}
