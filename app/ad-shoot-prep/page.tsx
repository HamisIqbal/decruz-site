import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Ad Shoot Prep",
  description:
    "Everything we need from you on-site to get the most out of your ad shoot and give your campaign the best chance of being profitable from day one.",
  // Discreet page — sent to clients as a direct link, so keep it out of search
  // results (matches /setting-expectations).
  robots: { index: false, follow: false },
};

const VIDEO_ID = "O4bAzqZAAsg";

type CheckItem = { n: string; title: string; text: string };

const checklist: CheckItem[] = [
  {
    n: "01",
    title: "Study and Remember Your Lines",
    text: "Take the most out of the ad shoot to increase your probability of success. You need to study and know your lines well.",
  },
  {
    n: "02",
    title: "Wear Standout Company Apparel",
    text: "We want your company apparel to stand out, not blend in — a black shirt in a dark room won't work. Go for a colored shirt, hat, or company gloves so you pop against the background.",
  },
  {
    n: "03",
    title: "Be Active in Scriptwriting",
    text: "Stay engaged and active during the scriptwriting process so the message aligns perfectly with your brand voice.",
  },
  {
    n: "04",
    title: "Speak with Conviction",
    text: "Be confident. Project your voice and speak with authority in front of the camera.",
  },
  {
    n: "05",
    title: "Physical Movement on Every Line",
    text: "Make sure you're moving within every single line. Move your arms, use hand gestures, and stay animated throughout.",
  },
  {
    n: "06",
    title: "Dynamic Camera/Subject Movement",
    text: "Every single line should have some sort of movement — either the camera moves, you move, or preferably both.",
  },
  {
    n: "07",
    title: "Capture Every Shot",
    text: "Make sure every single line and every single planned shot gets recorded on site.",
  },
];

export default function AdShootPrepPage() {
  return (
    <main className="bg-white text-ink">
      {/* ── Headline ─────────────────────────────────────────────── */}
      <section className="mx-auto flex max-w-[52rem] flex-col items-center gap-6 px-[var(--gutter)] pt-[calc(var(--nav-h)+clamp(16px,4vh,56px))] pb-[clamp(40px,7vh,72px)] text-center">
        <span className="eyebrow text-ink-muted">Client Ad Shoot Prep</span>

        <h1 className="font-display text-[1.4rem] font-semibold leading-[1.15] tracking-[-0.01em] text-balance sm:text-[1.85rem] md:text-[2.4rem] lg:text-[2.75rem]">
          Maximize your ad profitability
        </h1>

        <div aria-hidden="true" className="h-px w-16 origin-center bg-blush" />

        <p className="max-w-[46rem] text-[1.0625rem] leading-[1.6] text-ink-soft md:text-[1.1875rem]">
          To get the most out of your upcoming ad shoot and increase your
          probability of having a profitable ad campaign right off the rip,
          please review this guide and watch the SOP video before we begin.
        </p>

        <p className="font-display text-[1.25rem] font-semibold text-ink sm:text-[1.5rem]">
          The more you check off, the better your ads perform.
        </p>
      </section>

      {/* ── Video ────────────────────────────────────────────────── */}
      <section className="mx-auto flex max-w-[52rem] flex-col items-center gap-4 px-[var(--gutter)] pb-[clamp(56px,9vh,96px)]">
        <div className="aspect-video w-full overflow-hidden rounded-xl border border-line shadow-[0_8px_40px_rgba(0,0,0,0.08)]">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${VIDEO_ID}`}
            title="Client Ad Shoot Prep Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
          Please watch this video in full before your shoot.
        </p>
      </section>

      {/* ── On-site checklist ────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-[var(--gutter)] pb-[clamp(56px,9vh,96px)]">
        <div className="mb-10 flex flex-col items-center gap-3 text-center sm:mb-14">
          <span className="eyebrow text-ink-muted">Run This Before We Record</span>
          <h2 className="font-display text-[1.6rem] font-semibold tracking-[-0.02em] sm:text-[2.25rem]">
            Your on-site success checklist
          </h2>
          <p className="max-w-[46rem] text-[0.975rem] leading-[1.6] text-ink-soft">
            These are all the variables that can affect the results of your ads.
            Let&rsquo;s play everything to our advantage.
          </p>
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {checklist.map((item) => (
            <li
              key={item.n}
              className="flex flex-col gap-4 rounded-xl border border-line bg-paper-2 p-8 transition-shadow duration-[240ms] [transition-timing-function:var(--ease-out-soft)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] border border-line text-[0.7rem] leading-none text-rose"
                >
                  ✓
                </span>
                <span className="font-mono text-[0.8rem] font-medium tracking-[0.18em] text-rose">
                  {item.n}
                </span>
              </div>

              <h3 className="font-display text-[1.35rem] font-semibold tracking-[-0.01em] sm:text-[1.5rem]">
                {item.title}
              </h3>

              <p className="text-[0.975rem] leading-[1.6] text-ink-soft">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Final thoughts ───────────────────────────────────────── */}
      <section className="mx-auto max-w-[52rem] px-[var(--gutter)] pb-[clamp(80px,14vh,160px)]">
        <div className="flex flex-col items-center gap-3 rounded-md border border-line bg-blush-wash px-6 py-8 text-center">
          <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-ink">
            Final Thoughts
          </p>
          <p className="max-w-[46rem] text-[1.0625rem] leading-[1.6] text-ink-soft">
            These are the core things we need from you on-site to get the
            absolute most out of the shoot. The more items you check off this
            list, the better your ads will perform.
          </p>
        </div>
      </section>
    </main>
  );
}
