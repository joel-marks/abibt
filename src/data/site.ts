/**
 * Site-wide content: the chrome's copy and links.
 *
 * Every string here is verbatim from reference/html/ (CLAUDE.md rule 1), apart
 * from the copyright line, which is new (D14, D27, D38, D47).
 */
import LinkedinLogo from '../assets/icons/linkedin-logo-fill.svg';
import type { NavItem } from '../components/chrome/PrimaryNav.astro';

/** For metadata, the logo's alt text and the copyright line (CLAUDE.md D5). */
export const SITE_NAME = 'Abi Boughton-Thomas';
export const SITE_LOCALE = 'en-GB';

/** The "Let’s Talk" section. Also the one nav item kept in the bar on small screens (D16, D21). */
export const CONTACT_PATH = '/#contact';

/** Linked only in the footer (D47). */
export const PRIVACY_PATH = '/privacy/';

/** The live site has two forms of this address (ISSUES.md #5); both are kept. */
export const LINKEDIN_NAV_URL = 'https://www.linkedin.com/in/abiboughtonthomas/';
export const LINKEDIN_CONTACT_URL = 'https://linkedin.com/in/abiboughtonthomas/';

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Training', href: '/training/' },
  { label: 'Contact', href: CONTACT_PATH },
  { label: 'LinkedIn', href: LINKEDIN_NAV_URL, icon: LinkedinLogo },
];

/** Accessible names; not visible text. */
export const MENU_LABEL = 'Menu';
export const TOP_LABEL = 'Back to top';

/** The year is derived at build time (D14). The credit links to Joel (D38), and the line ends with the privacy page (D47). */
export const copyright = {
  lead: `© ${new Date().getFullYear()} ${SITE_NAME} | web services `,
  credit: { text: 'Joel Marks', href: 'https://www.linkedin.com/in/joelbmarks/' },
  privacy: { text: 'Privacy', href: PRIVACY_PATH },
};
