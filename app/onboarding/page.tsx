import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Onboarding",
  description:
    "Everything we need from you to launch your campaigns and start making you new money as fast as possible.",
  robots: { index: true, follow: true },
};

const VIDEO_ID = "Cs3I2UbILKw";

type Step = {
  n: string;
  title: string;
  text: string;
  cta: { label: string; href: string };
  note?: string;
};

const steps: Step[] = [
  {
    n: "01",
    title: "Onboarding Survey",
    text: "Fill out this form so we can easily write your script and edit your ads.",
    cta: {
      label: "Link to Survey",
      href: "https://forms.decruzmarketing.com/widget/survey/3FbbZUBqKSdawcwrko5b",
    },
  },
  {
    n: "02",
    title: "Book Your Call",
    text: "Schedule your onboarding call here to get you set up on Facebook and Instagram.",
    cta: {
      label: "Link to Calendar",
      href: "https://forms.decruzmarketing.com/widget/bookings/decruz-onboarding-call",
    },
  },
  {
    n: "03",
    title: "Submit Ad Shoot Script Form",
    text: "Send us photos of projects you've completed in the past or are currently working on. Please provide three projects for us to choose from, each one already confirmed with the homeowner as approved for us to return and record on site.",
    cta: {
      label: "Link to Form",
      href: "https://forms.decruzmarketing.com/widget/form/NMr9jimh1APeyP6iSISg?notrack=true",
    },
  },
];

export default function OnboardingPage() {
  return (
    <main className="bg-white text-ink">
      {/* ── Headline ─────────────────────────────────────────────── */}
      <section className="mx-auto flex max-w-[52rem] flex-col items-center gap-6 px-[var(--gutter)] pt-[calc(var(--nav-h)+clamp(16px,4vh,56px))] pb-[clamp(40px,7vh,72px)] text-center">
        <span className="eyebrow text-ink-muted">Client Onboarding</span>

        <h1 className="font-display text-[1.4rem] font-semibold leading-[1.15] tracking-[-0.01em] text-balance sm:text-[1.85rem] md:text-[2.4rem] lg:text-[2.75rem]">
          <span className="block sm:whitespace-nowrap">
            Thank you for jumping on board
          </span>
          <span className="block sm:whitespace-nowrap">and joining the team!</span>
        </h1>

        <div
          aria-hidden="true"
          className="h-px w-16 origin-center bg-blush"
        />

        <p className="max-w-[46rem] text-[1.0625rem] leading-[1.6] text-ink-soft md:text-[1.1875rem]">
          Here is everything we need from you in order to get the most out of
          this service and start making you new money as fast as possible.
        </p>

        <p className="font-display text-[1.25rem] font-semibold text-ink sm:text-[1.5rem]">
          Remember: We only move as fast as you do.
        </p>
      </section>

      {/* ── Video ────────────────────────────────────────────────── */}
      <section className="mx-auto flex max-w-[52rem] flex-col items-center gap-4 px-[var(--gutter)] pb-[clamp(56px,9vh,96px)]">
        <div className="aspect-video w-full overflow-hidden rounded-xl border border-line shadow-[0_8px_40px_rgba(0,0,0,0.08)]">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${VIDEO_ID}`}
            title="Setting Expectations Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
          Please watch this video in full to get the most out of our service.
        </p>
      </section>

      {/* ── Action items ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-[var(--gutter)] pb-[clamp(80px,14vh,160px)]">
        <div className="mb-10 flex flex-col items-center gap-3 text-center sm:mb-14">
          <span className="eyebrow text-ink-muted">Three Quick Things</span>
          <h2 className="font-display text-[1.6rem] font-semibold tracking-[-0.02em] sm:text-[2.25rem]">
            Complete these to launch
          </h2>
        </div>

        <ol className="grid gap-6 lg:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.n}
              className="flex flex-col items-center gap-5 rounded-xl border border-line bg-paper-2 p-8 text-center transition-shadow duration-[240ms] [transition-timing-function:var(--ease-out-soft)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
            >
              <span className="font-mono text-[0.8rem] font-medium tracking-[0.18em] text-rose">
                STEP {step.n}
              </span>

              <h3 className="font-display text-[1.35rem] font-semibold tracking-[-0.01em] sm:text-[1.5rem]">
                {step.title}
              </h3>

              <p className="text-[0.975rem] leading-[1.6] text-ink-soft">
                {step.text}
              </p>

              <a
                href={step.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-black px-7 text-sm font-medium text-white transition-[box-shadow,transform] duration-[240ms] [transition-timing-function:var(--ease-out-soft)] hover:shadow-blush active:scale-[0.98]"
              >
                {step.cta.label}
              </a>

              {step.note && (
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-muted">
                  {step.note}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
