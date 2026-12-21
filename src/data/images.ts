/**
 * Every content image on the site, with the alt text written under CLAUDE.md
 * D3. The live site describes only the logo (ISSUES.md #24). Every string is
 * listed in docs/alt-text-review.md for the client to sign off.
 *
 * Filenames are the originals from wp-content/uploads (CLAUDE.md rule 5).
 */
import avatarSarah from '../assets/images/avatar1.png';
import avatarMark from '../assets/images/avatar2.png';
import birds from '../assets/images/pexels-photo-1126384-NARROW.jpeg';
import emcc from '../assets/images/EMCC-accreditation-logo-EIA-colour-clear-background-SP.png';
import headshot from '../assets/images/B-W-headshot-square.jpg';
import johnTurner from '../assets/images/John-Turner-Testimonial-500x450px.jpg';
import mountains from '../assets/images/pexels-8moments-1323550.jpg';
import profile from '../assets/images/Profile.jpg';
import richardAgnew from '../assets/images/Richard-Agnew-Testimonial-500x450px.jpg';
import ruthHallam from '../assets/images/Ruth_Hallam-Testimonial-500x450px.jpg';
import solutionsAcademy from '../assets/images/SolutionsAcademyCertifiedCoachSupervisor.png';

/**
 * WebP quality for photographs; the flat-coloured logo and badges use 80. Set on
 * each image rather than in astro.config.mjs, because Astro's image cache does
 * not notice a change there.
 */
export const PHOTO_QUALITY = 75;
export const GRAPHIC_QUALITY = 80;

export const images = {
  headshot: {
    src: headshot,
    alt: 'Abi Boughton-Thomas, smiling, wearing glasses and a dark scarf, in a black and white photo.',
  },
  profile: {
    src: profile,
    alt: 'Abi Boughton-Thomas, smiling, sitting in a red armchair beside a full bookcase.',
  },
  solutionsAcademy: { src: solutionsAcademy, alt: 'Certified SolutionsAcademy Coach Supervisor' },
  emcc: { src: emcc, alt: 'EMCC Global Individual Accreditation, EIA Senior Practitioner' },
  richardAgnew: { src: richardAgnew, alt: 'Portrait of Richard Agnew' },
  johnTurner: { src: johnTurner, alt: 'Portrait of John Turner' },
  ruthHallam: { src: ruthHallam, alt: 'Portrait of Ruth Hallam' },

  /* Decorative: generic drawings beside the person's name, and the two photos
   * behind the hero titles. */
  avatarMark: { src: avatarMark, alt: '' },
  avatarSarah: { src: avatarSarah, alt: '' },
  birds: { src: birds, alt: '' },
  mountains: { src: mountains, alt: '' },
} as const;
