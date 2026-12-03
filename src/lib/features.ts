// Pages that can be switched off temporarily at the client's request.
//
// CONTACT_PAGE_ENABLED: the /contact page (EN/AR/FR) was hidden on 3 December 2026 and brought
// back the same day, at the client's request. While false, the three contact routes return a
// real 404, and the header, footer, Locations call-to-action and sitemap leave the page out.
export const CONTACT_PAGE_ENABLED = true;

/** Leaves /contact out of a link list while the contact page is hidden. */
export const visibleLinks = <T extends { href: string }>(links: T[]): T[] =>
  CONTACT_PAGE_ENABLED ? links : links.filter((l) => l.href !== '/contact');
