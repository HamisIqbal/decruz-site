import { navItems } from "./nav";
import { contact as siteContact, socials, FORM_LINK } from "./site";

/** Footer content. Reuses nav + the shared site contact data. */
export const footer = {
  tagline: "Construction marketing that builds demand, not just buildings.",
  columns: [
    {
      title: "Navigate",
      links: [
        ...navItems,
        // Discreet entries — sit among the nav links so they aren't conspicuous.
        { label: "deCRUZ Deck", href: "/decruz-deck" },
        { label: "Setting Expectations Video", href: "/setting-expectations" },
        { label: "Client Onboarding", href: "/onboarding" },
        { label: "Client Ad Shoot Prep", href: "/ad-shoot-prep" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Brand & Identity", href: FORM_LINK },
        { label: "Websites", href: FORM_LINK },
        { label: "Lead Generation", href: FORM_LINK },
        { label: "Content & Video", href: FORM_LINK },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms" },
      ],
    },
  ],
  contact: {
    email: siteContact.email,
    phone: siteContact.phoneDisplay,
    phoneTel: siteContact.phoneTel,
  },
  socials,
  legal: {
    studio: "Construction Marketing",
    est: "EST. 2025",
    place: "California",
  },
} as const;
