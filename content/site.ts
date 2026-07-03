/**
 * Real deCRUZ contact details + the single destination for every
 * "contact us / book / start" CTA. Edit here once; the whole site follows.
 */
export const FORM_LINK = "https://links.decruzmarketing.com/instagram_bio";

/**
 * Canonical, publicly-resolvable origin for the deployed site. Drives
 * metadataBase (OG/absolute URLs), robots.txt and sitemap.xml. Must resolve in
 * DNS or social crawlers report "fetch failed". Swap to the production domain
 * (GoDaddy) at deploy time — this is the single source of truth.
 */
export const SITE_URL = "https://decruz-site.vercel.app";

export const contact = {
  email: "Adan@decruzmarketing.com",
  phoneDisplay: "(661) 491-7726",
  phoneTel: "+16614917726",
} as const;

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/decruzmarketing/" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61583398140583",
  },
] as const;
