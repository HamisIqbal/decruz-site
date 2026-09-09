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

/**
 * Proof clips backing the deliverables strip above — real ads we ran and the
 * client testimonials that came out of them. Cloudinary sources, so the page
 * derives its own poster frame and playback transform from each `src`.
 */
export type DeckSample = { label: string; note: string; src: string };

const CLOUD = "https://res.cloudinary.com/dcsewsmhd/video/upload";

/** Plain "this is what lands in your hands" counts, shown above the clips. */
export const deckSampleSpecs: string[] = [
  "6–8 ad variations",
  "3 organic content pieces per shoot",
  "5 professional photos per shoot",
];

/** The deliverables themselves — what the work actually looks like. */
export const deckExamples: DeckSample[] = [
  {
    label: "Your Ads",
    note: "Here are some ads — this is what they look like. You get six to eight variations.",
    src: `${CLOUD}/v1786364941/MIM_-_ADU_Ad_-_V6_uu3rdn.mp4`,
  },
  {
    label: "Your Ads",
    note: "Another set from a different shoot, cut for a different service.",
    src: `${CLOUD}/v1786364985/Trujilo_ads_decruz_deck_mg61cc.mp4`,
  },
  {
    label: "Your Ads",
    note: "A client's second time on camera — the shoots get easier every round.",
    src: `${CLOUD}/v1786460845/CLIENTS_2nd_Time_On_Camera_dt2new.mp4`,
  },
];

/**
 * Cover photos from the five-per-shoot professional photo package — the client's
 * logo is placed on the cover shot. Local files, unlike the Cloudinary clips.
 */
export type DeckPhoto = {
  label: string;
  src: string;
  alt: string;
};

export const deckCoverPhotos: DeckPhoto[] = [
  {
    label: "Intrepid Plastering LLC",
    src: "/decruz-deck-images/Intrepid-plastering-llc-professional-photoshoot-for-marketing.jpg",
    alt: "Freshly plastered stucco home exterior under a clear blue sky, with the Intrepid Plastering LLC logo across the top.",
  },
  {
    label: "Whitestone Construction",
    src: "/decruz-deck-images/Whitestone-construction-cabinetry-professional-photoshoot-for-marketing.jpg",
    alt: "Contractor in a Whitestone Construction shirt standing in a finished white kitchen, with the Whitestone Construction & Cabinetry logo in the lower corner.",
  },
  {
    label: "Avila's Construction",
    src: "/decruz-deck-images/Avilas-construction-photoshoot-for-professional-marketing.webp",
    alt: "Finished kitchen remodel with deep navy cabinets, quartz waterfall counters and a marble backsplash, with the Avila's Construction logo in the lower left.",
  },
];

/** What those deliverables did for the clients running them. */
export const deckProof: DeckSample[] = [
  {
    label: "MIM Construction",
    note: "This client made $727,000 as of August 6th.",
    src: `${CLOUD}/v1786364442/Testimonial_-MIM_Construction_g2mg2q.mp4`,
  },
  {
    label: "Whitestone Construction",
    note: "This client's ad made him $200,000 in the last five months, as of August 6th.",
    src: `${CLOUD}/v1786364876/WHITE_STONE_TESTIMONIAL_nfen1g.mp4`,
  },
  {
    label: "Trujillo",
    note: "This client closed more than $300,000 in pool projects as of August 6th.",
    src: `${CLOUD}/v1786364413/Trujilo_decruz_deck_uzsamb.mp4`,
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

/**
 * Meta Glasses POV content system — the optional add-on pitched between the
 * cover photos and the sign-up bonuses.
 */
export const deckPov = {
  eyebrow: "Meta POV",
  heading: "The Seamless 80/20 POV Content System",
  recommendation:
    "Highly recommended for contractors on a time crunch. We exclusively recommend our Meta Glasses Content Package for contractors. In this industry, your unique winning angle relies on things you have to show, not just say.",
  anglesLead:
    "We identify and capitalize on the top five winning angles for organic contractor content:",
} as const;

/**
 * The POV example clip, shot on the glasses — same Cloudinary treatment as the
 * ad and testimonial clips above, so it hovers, plays and sounds identically.
 */
export const deckPovClip: DeckSample = {
  label: "Meta glasses POV",
  note: "What a standard POV post looks like — shot hands-free on the job, no crew on site.",
  src: `${CLOUD}/v1787680241/Plastering_the_brand_new_blocks_walls_at_the_new_Target_they_are_building_on_Gosford_construct_fps4yc.mp4`,
};

export const deckPovAngles: { title: string; description: string }[] = [
  {
    title: "Personality",
    description: "Letting people connect with who they are hiring.",
  },
  {
    title: "Face of the Business",
    description: "Building trust by putting a real face to the brand.",
  },
  {
    title: "Expertise",
    description: "Showing your process and the high quality of your work.",
  },
  {
    title: "Social Proof",
    description: "Capturing real-time testimonials and happy clients.",
  },
  {
    title: "Consistency",
    description: "Posting on a reliable schedule to stay top-of-mind.",
  },
];

export const deckPovWhy: string[] = [
  "Zero videographers getting in your way on your job sites.",
  "Zero paying outside camera crews to come out.",
  "Zero content plan strategy required on your end — we identify the winning angles from the raw footage you provide to us and do all the heavy lifting.",
];

export const deckPovBonus = {
  eyebrow: "🔥 Fast-action bonus",
  heading: "Move Forward Today",
  body: "While this content system is optional, it is highly recommended to maximize your trust and reach. If you decide to move forward with us today — alongside your done-for-you ads and free website build — we will include the first two weeks of our Tier 1 Content Plan absolutely FREE.",
  points: [
    {
      label: "What you get",
      text: "6 professionally edited, POV posts per week (post creative is 100% free of charge).",
    },
    {
      label: "What happens next",
      text: "After your two free weeks, the standard initial fee for the service begins.",
    },
  ],
} as const;

/**
 * Launch roadmap — the three stages between signing today and the first leads
 * landing, drawn as a connected timeline underneath the POV section.
 */
export const deckRoadmap = {
  eyebrow: "Roadmap",
  heading: "Say you start today.",
  intro:
    "Here is exactly how the first few weeks run, from the first shoot day to the first lead in your inbox.",
} as const;

export const deckRoadmapStages: {
  window: string;
  title: string;
  description: string;
  steps: string[];
}[] = [
  {
    window: "Days 1–10/14",
    title: "Onboarding → Script → Shoot → Edit → Launch",
    description:
      "We get you onboarded and set the backend up — CSM onboarding, your CRM, and the Meta ad account, pixel, and tracking. In parallel we script the ad, shoot the content, edit it, and get everything prepared and ready to launch.",
    steps: [
      "Onboarding",
      "CSM setup",
      "CRM build",
      "Meta account & pixel",
      "Script",
      "Shoot",
      "Edit",
      "Launch",
    ],
  },
  {
    window: "Within 10–14 Days",
    title: "Ads Go Live",
    description: "Your ads are launched and running.",
    steps: [],
  },
  {
    window: "Next 48–72 Hours",
    title: "First Leads",
    description:
      "You can expect to start receiving your first leads within 48–72 hours after launch.",
    steps: [],
  },
];
