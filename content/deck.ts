/**
 * deCRUZ Deck — the pitch deck we walk prospects through. Copy lives here so
 * the page stays layout-only, matching the rest of the site's content/ split.
 * `icon` keys map to the lucide icons imported in app/decruz-deck/page.tsx.
 */

export type DeckItem = {
  icon: string;
  title: string;
  description: string;
};

export const deckIntro = {
  eyebrow: "deCRUZ Deck",
  heading:
    "Everything You Need to Get More Leads for Your Contracting Business",
  subheading:
    "We handle your ads, videos, CRM, follow-ups, and support so you can focus on booking jobs and growing your business without guessing or wasting money.",
} as const;

/**
 * Short pillar labels for the hero marquee. Condensed versions of the
 * `deckIncluded` titles — kept explicit so the ticker reads cleanly at speed
 * rather than wrapping full card headings.
 */
export const deckPillars: string[] = [
  "Ad Strategy",
  "Videography",
  "Ad Management",
  "CRM Software",
  "CRM Training",
  "Unlimited 1-on-1 Support",
  "Weekly Performance Reviews",
];

/** The core offer — six cards, three per row on desktop. */
export const deckIncluded: DeckItem[] = [
  {
    icon: "Headphones",
    title: "Unlimited 1-on-1 Support",
    description:
      "Talk to Adan and the team as often as you like, whether you're stuck, curious, or chasing better numbers.",
  },
  {
    icon: "Target",
    title: "Done-For-You Ad Strategy",
    description:
      "We map out the entire ad plan for you: the campaigns to run, the people to reach, and the path to more leads.",
  },
  {
    icon: "Video",
    title: "Videography for Your Ads",
    description:
      "Our crew shoots polished video ads for you, so you never have to guess what to put in front of the camera.",
  },
  {
    icon: "TrendingUp",
    title: "Full Ad Management & Optimization",
    description:
      "Every week we run, test, and sharpen your campaigns so the quality of your leads keeps climbing.",
  },
  {
    icon: "Database",
    title: "CRM Software Included",
    description:
      "Every lead lands in a single dashboard, so you can follow each one through to the appointments and sales we drive.",
  },
  {
    icon: "GraduationCap",
    title: "CRM Training Course",
    description:
      "Quick, plain-English videos walking you through the system and how to follow up with leads properly.",
  },
];

/** Compact deliverables strip — what lands per shoot and per week. */
export const deckDeliverables: DeckItem[] = [
  {
    icon: "Film",
    title: "3 Organic Content Pieces Per Shoot",
    description:
      "Three pieces of organic content from every shoot, ready to post.",
  },
  {
    icon: "Camera",
    title: "5 Professional Photos Per Shoot",
    description:
      "Five professional photos per shoot, with your logo on the cover photo.",
  },
  {
    icon: "CalendarCheck",
    title: "Weekly Performance Reviews",
    description:
      "A weekly video call to review results and set the next strategy to optimize your campaigns.",
  },
];

/** Sign-up-today bonuses — rendered on the dark band. */
export const deckBonusIntro = {
  eyebrow: "Sign-up bonus",
  heading: ["LIMITED — ONLY IF YOU", "SIGN UP TODAY"],
} as const;

export const deckBonuses: DeckItem[] = [
  {
    icon: "BookOpen",
    title: "Lead Management Course",
    description:
      "Learn how to handle new leads the right way so you book more jobs, using strategies proven by our top contractors.",
  },
  {
    icon: "Globe",
    title: "Website Support + Free Website If Needed",
    description:
      "We handle small website updates for you, and if you don't have a site, we'll build one for you for free.",
  },
  {
    icon: "BadgeCheck",
    title: "Social Media Branding Setup",
    description:
      "We help clean up and optimize your social profiles so your business looks professional and trustworthy.",
  },
  {
    icon: "CalendarRange",
    title: "Project Per Project Social Posting Plan",
    description:
      "We give you a clear, simple plan of what to post so homeowners trust you before they call.",
  },
];
