// Real per-page content dates used by the sitemap and by the visible
// "last updated" line on /privacy and /terms.
//
// Rule: a date here is the last change to the content a visitor or Google sees
// on that page, including the shared guarantee box and other shared blocks, and
// not just the page's own layout. Chrome changes (header, footer, navigation)
// do not count.
//
// Bump a page's date in the same batch that changes that page's content.
// Dates below were taken from git history per route, so none of them is a
// milestone constant.

export const SITE_LAUNCH_DATE = '2026-10-01T08:00:00.000Z';

export const CONTENT_DATES: Record<string, string> = {
  '/': '2026-12-11',
  '/services': '2026-12-11',
  '/pest-control-prices': '2026-12-11',
  '/faq': '2026-12-11',
  '/blog': '2026-12-04',
  '/reviews': '2026-12-04',
  '/coverage': '2026-12-08',
  '/cleaning-services': '2026-12-08',
  '/commercial/restaurants': '2026-12-04',
  '/about': '2026-12-08',
  '/contact': '2026-12-04',
  '/privacy': '2026-12-04',
  '/terms': '2026-11-29',

  '/services/cockroaches': '2026-12-11',
  '/services/bedbugs': '2026-12-11',
  '/services/termites': '2026-12-11',
  '/services/rodents': '2026-12-11',
  '/services/preventive-spraying': '2026-12-11',
  '/services/disinfection': '2026-12-11',
  '/services/gecko-control': '2026-12-11',

  '/cleaning-services/villas-apartments': '2026-12-04',
  '/cleaning-services/post-construction': '2026-12-04',
  '/cleaning-services/sofa-carpet-cleaning': '2026-12-04',
  '/cleaning-services/commercial-cleaning': '2026-12-04',

  '/coverage/capital': '2026-12-08',
  '/coverage/hawalli': '2026-12-08',
  '/coverage/farwaniya': '2026-12-08',
  '/coverage/mubarak-al-kabeer': '2026-12-08',
  '/coverage/ahmadi': '2026-12-08',
  '/coverage/jahra': '2026-12-08',

  '/coverage/capital/kaifan': '2026-12-08',
  '/coverage/mubarak-al-kabeer/qurain': '2026-12-08',
  '/coverage/hawalli/salmiya': '2026-12-08',
  '/coverage/hawalli/hawalli-city': '2026-12-08',
  '/coverage/hawalli/jabriya': '2026-12-08',
  '/coverage/farwaniya/khaitan': '2026-12-08',
  '/coverage/farwaniya/farwaniya-city': '2026-12-08',
  '/coverage/mubarak-al-kabeer/sabah-al-salem': '2026-12-08',
  '/coverage/ahmadi/fahaheel': '2026-12-08',
  '/coverage/jahra/jahra-city': '2026-12-08',
};

export function contentDate(path: string): string {
  return CONTENT_DATES[path] ?? SITE_LAUNCH_DATE;
}

export function hasContentDate(path: string): boolean {
  return Object.prototype.hasOwnProperty.call(CONTENT_DATES, path);
}
