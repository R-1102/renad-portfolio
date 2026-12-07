import { CredentialId, EvidenceId, ProjectSlug, SkillTier } from './types';

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  PROFILE — the single place for language-neutral facts and settings.
 *  Edit this file (and en.ts / ar.ts for wording) to update the site.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const PROFILE = {
  name: 'Renad Alhazmi',
  nameAr: 'ريناد الحازمي',

  /** Used by the contact section, command palette and links. */
  email: 'renadalhazmi29@gmail.com',

  github: 'https://github.com/R-1102',
  githubHandle: 'R-1102',
  linkedin: 'https://www.linkedin.com/in/renad-alhazmi-764b49321/',

  /** Shown in the live clock. */
  timeZone: 'Asia/Riyadh',
} as const;

/** Language-neutral project facts. */
export const PROJECT_META: Record<
  ProjectSlug,
  {
    stack: string[];
    github?: string;
    appStore?: string;
    /** Optional official logo/app icon in public/, shown on the project card's tag. */
    logo?: string;
    /** Real screenshots: drop files in public/projects/<slug>/ and list them here. */
    screenshots: { src: string; alt: string }[];
  }
> = {
  nusuk: {
    stack: ['Kotlin', 'Android', 'State management', 'Navigation', 'Clean Architecture'],
    appStore: 'https://apps.apple.com/app/id6469515422',
    screenshots: [],
  },
  nts: {
    stack: ['Android', 'Kotlin', 'Flutter', 'Dart', 'REST APIs', 'Pagination', 'Notifications'],
    screenshots: [],
  },
  sawa: {
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'Clean Architecture',
      'MVVM',
      'Hilt',
      'Firebase Auth',
      'Cloud Firestore',
      'Cloud Storage',
      'Coroutines & Flow',
      'OneSignal',
    ],
    github: 'https://github.com/R-1102/SawaApplication',
    screenshots: [],
  },
  fitness: {
    stack: ['Python', 'MediaPipe', 'OpenCV', 'Keras', 'Kivy', 'Firebase Realtime DB', 'Firebase Auth', 'Google Colab'],
    screenshots: [],
  },
};

/**
 * Capability map. Each technology has a tier and the evidence that backs it.
 *  production — used professionally in shipped work
 *  applied    — used in substantial projects
 *  growing    — actively developing proficiency
 * Adjust tiers and evidence freely; the visualisation updates itself.
 */
export const SKILLS: { id: string; category: number; tier: SkillTier; evidence: EvidenceId[] }[] = [
  // 0 · Mobile
  { id: 'Kotlin', category: 0, tier: 'production', evidence: ['ntg', 'nusuk', 'nts', 'sawa'] },
  { id: 'Android', category: 0, tier: 'production', evidence: ['ntg', 'nusuk', 'nts', 'sawa'] },
  { id: 'MVVM', category: 0, tier: 'production', evidence: ['ntg', 'sawa'] },
  { id: 'MVI', category: 0, tier: 'production', evidence: ['ntg', 'nusuk', 'nts'] },
  { id: 'Kotlin Multiplatform', category: 0, tier: 'production', evidence: ['ntg', 'nusuk'] },
  { id: 'Flutter', category: 0, tier: 'production', evidence: ['ntg', 'nts'] },
  { id: 'Dart', category: 0, tier: 'production', evidence: ['ntg', 'nts'] },
  // 1 · Backend
  { id: 'C#', category: 1, tier: 'growing', evidence: ['msft'] },
  { id: '.NET', category: 1, tier: 'growing', evidence: ['msft'] },
  { id: 'ASP.NET Core', category: 1, tier: 'growing', evidence: ['msft'] },
  { id: 'REST APIs', category: 1, tier: 'production', evidence: ['ntg', 'nts', 'msft', 'nusuk'] },
  // 2 · Frontend
  { id: 'Angular', category: 2, tier: 'growing', evidence: ['site'] },
  { id: 'TypeScript', category: 2, tier: 'growing', evidence: ['site'] },
  { id: 'HTML', category: 2, tier: 'growing', evidence: ['site', 'msft'] },
  { id: 'CSS', category: 2, tier: 'growing', evidence: ['site', 'msft'] },
  // 3 · Architecture & engineering
  { id: 'Clean Architecture', category: 3, tier: 'production', evidence: ['ntg', 'nusuk', 'sawa', 'nts'] },
  { id: 'SOLID', category: 3, tier: 'production', evidence: ['ntg', 'sawa', 'nusuk', 'nts'] },
  { id: 'OOP', category: 3, tier: 'production', evidence: ['ntg', 'sawa', 'fitness', 'msft', 'nusuk', 'nts'] },
  { id: 'State management', category: 3, tier: 'production', evidence: ['ntg', 'nusuk', 'sawa', 'nts'] },
  { id: 'Software design', category: 3, tier: 'production', evidence: ['ntg', 'nusuk', 'sawa', 'site', 'nts'] },
  // 4 · Tools
  { id: 'Git', category: 4, tier: 'production', evidence: ['ntg', 'sawa', 'site', 'nusuk', 'nts'] },
  { id: 'Firebase', category: 4, tier: 'production', evidence: ['sawa', 'fitness', 'nts'] },
  { id: 'Kivy', category: 4, tier: 'applied', evidence: ['fitness'] },
  { id: 'Android Studio', category: 4, tier: 'production', evidence: ['ntg', 'sawa', 'nusuk', 'nts'] },
  { id: 'Azure DevOps', category: 4, tier: 'production', evidence: ['ntg', 'nusuk'] },
  { id: 'Docker', category: 4, tier: 'growing', evidence: [] },
  { id: 'VS Code', category: 4, tier: 'applied', evidence: ['site', 'fitness'] },
  // 5 · AI
  { id: 'Python', category: 5, tier: 'applied', evidence: ['fitness'] },
  { id: 'OpenCV', category: 5, tier: 'applied', evidence: ['fitness'] },
  { id: 'MediaPipe', category: 5, tier: 'applied', evidence: ['fitness'] },
  { id: 'CNNs', category: 5, tier: 'applied', evidence: ['fitness'] },
];

/**
 * Logos shown in the Experience timeline (files in public/logos/).
 * Leave a value empty to show a neat initial tile instead.
 */
export const EXPERIENCE_LOGOS: Record<string, { src: string; initial: string; bg?: string }> = {
  ntg: { src: 'logos/ntg.png', initial: 'N' },
  elm: { src: 'logos/elm.png', initial: 'E' },
  taibah: { src: 'logos/taibah.svg', initial: 'T' },
};

export const EVIDENCE_ORDER: EvidenceId[] = ['ntg', 'nusuk', 'nts', 'sawa', 'fitness', 'msft', 'site'];

/**
 * Honors and certificates (wording lives in en.ts / ar.ts under `credentials.items`).
 *  logo — issuer logo in public/logos/ (fill: the logo already has its own tile)
 *  cert — certificate image in public/certs/ (a smaller copy in public/certs/thumb/
 *         is used on the card; the full image opens on click)
 *  date / expires — 'YYYY-MM'
 */
export const CREDENTIALS: {
  id: CredentialId;
  kind: 'honor' | 'license';
  logo: string;
  fill?: boolean;
  cert?: string;
  date: string;
  expires?: string;
  credentialId?: string;
  /** Public verification link. */
  url?: string;
}[] = [
  { id: 'nusuk-award', kind: 'honor', logo: 'logos/elm.png', cert: 'certs/nusuk.jpg', date: '2026-09' },
  { id: 'taibah-honors', kind: 'honor', logo: 'logos/taibah.svg', cert: 'certs/taibah.jpg', date: '2024-06' },
  { id: 'msft-fullstack', kind: 'license', logo: 'logos/microsoft.svg', cert: 'certs/msft.jpg', date: '2026-11', credentialId: 'GEC7JMH47NET', url: 'https://coursera.org/verify/GEC7JMH47NET' },
  { id: 'sce', kind: 'license', logo: 'logos/sce.png', cert: 'certs/sce.jpg', date: '2026-02', expires: '2027-02' },
  { id: 'ntg-mobile', kind: 'license', logo: 'logos/ntg.png', cert: 'certs/ntg.jpg', date: '2025-09' },
  { id: 'emdad-scrum', kind: 'license', logo: 'logos/emdad.png', fill: true, cert: 'certs/emdad.jpg', date: '2025-09', credentialId: '0055' },
  { id: 'elm-bootcamp', kind: 'license', logo: 'logos/elm.png', cert: 'certs/elm.jpg', date: '2025-05' },
  { id: 'sdaia-ai', kind: 'license', logo: 'logos/sdaia.png', fill: true, cert: 'certs/sdaia.jpg', date: '2024-11' },
];
