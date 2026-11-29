// ─────────────────────────────────────────────────────────────
//  The one file to edit first. Everything personal lives here.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  // Your name as it should appear on the site and in Google.
  name: 'Marco',
  // Name of the publication (the "notebook" itself).
  publication: 'marcotolosano.it',
  title: 'marcotolosano.it',
  description:
    'Essays, notes and company analyses by Marco, an economics and finance student in Turin who is trying to understand a little bit of everything.',
  lang: 'en',
  locale: 'en_GB',
  location: 'Turin, Italy',

  // Links. Leave a value empty ('') to hide it.
  email: '',
  linkedin: 'https://www.linkedin.com/',
  github: '',
  x: '',

  // Path of your CV inside /public (e.g. '/cv.pdf'). Leave '' to hide the button.
  cv: '',

  // ── Money & audience ─────────────────────────────────────────
  // Buttondown username (free up to 100 subscribers): https://buttondown.com
  // Leave '' and the signup box shows a "coming soon" state.
  buttondown: '',
  // Ko-fi page name (0% fee on tips): https://ko-fi.com
  kofi: '',
  // Amazon Associates tag for book links in the Library, e.g. 'marco-21'.
  amazonTag: '',
  amazonDomain: 'amazon.com',

  // ── Analytics (free, cookieless) ─────────────────────────────
  // GoatCounter code, e.g. 'marco' for marco.goatcounter.com. Leave '' to disable.
  goatcounter: '',
};

export const NAV = [
  { href: '/writing/', label: 'Writing' },
  { href: '/topics/', label: 'Index' },
  { href: '/library/', label: 'Library' },
  { href: '/now/', label: 'Now' },
  { href: '/about/', label: 'About' },
];
