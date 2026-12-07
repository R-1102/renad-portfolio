/**
 * Content model for the portfolio.
 * Every visible string lives in `en.ts` / `ar.ts`; language-neutral facts
 * (links, stacks, contact details) live in `profile.ts`.
 */
export type Lang = 'en' | 'ar';
export type ProjectSlug = 'nusuk' | 'nts' | 'sawa' | 'fitness';
/** Projects that open a full case study. Nusuk and NTS are shown as apps (interface + description). */
export type CaseSlug = Exclude<ProjectSlug, 'nusuk' | 'nts'>;
export const APP_SLUGS: ProjectSlug[] = ['nusuk', 'nts'];
export type SkillTier = 'production' | 'applied' | 'growing';
export type EvidenceId = 'ntg' | 'nusuk' | 'nts' | 'sawa' | 'fitness' | 'msft' | 'site';
export type Exercise = 'pushup' | 'squat' | 'hammer' | 'barbell';
export type FitnessScreenKind = 'welcome' | 'home' | 'workout' | 'live' | 'report' | 'profile';
export type SectionId = 'top' | 'about' | 'work' | 'experience' | 'skills' | 'education' | 'credentials' | 'contact';
export type CredentialId = 'nusuk-award' | 'taibah-honors' | 'msft-fullstack' | 'sce' | 'ntg-mobile' | 'emdad-scrum' | 'elm-bootcamp' | 'sdaia-ai';

export interface TitledText {
  title: string;
  body: string;
}

export interface Outcome {
  value: string;
  label: string;
  /** product = achievement of the whole product, project = team-level, personal = mine */
  scope: 'product' | 'project' | 'personal';
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  tagline: string;
  kind: string;
  period?: string;
  summary: string;
  highlights: string[];
  overview: string;
  problem: string;
  contributions: { mine: string[]; team?: string };
  challenges: TitledText[];
  decisions: TitledText[];
  outcomes: Outcome[];
  visualNote: string;
  /** Overrides the "What I built" label, e.g. for team projects. */
  mineLabel?: string;
}

export interface SawaContent {
  journeyTitle: string;
  journeyIntro: string;
  journey: { title: string; body: string; screen: 'onboarding' | 'explore' | 'feed' | 'chat' | 'event' | 'badges' }[];
  archTitle: string;
  archIntro: string;
  layers: { id: 'ui' | 'domain' | 'data' | 'firebase'; name: string; body: string; items: string[] }[];
  traceTitle: string;
  traceIntro: string;
  tracePlay: string;
  traceReplay: string;
  trace: { layer: 'ui' | 'domain' | 'data' | 'firebase'; code: string; caption: string }[];
  chatDemo: { memberA: string; memberB: string; messages: { from: 'a' | 'b'; text: string }[]; live: string };
  localeTitle: string;
  localeIntro: string;
  localeNote: string;
  strings: Record<
    'en' | 'ar',
    {
      myCommunities: string;
      explore: string;
      chats: string;
      upcoming: string;
      join: string;
      members: string;
      home: string;
      events: string;
      posts: string;
      search: string;
      typeMessage: string;
      onboarding: string;
      badges: string;
      explorer: string;
      risingStar: string;
      legend: string;
      editProfile: string;
      appName: string;
    }
  >;
  light: string;
  dark: string;
}

export interface Content {
  meta: { title: string; description: string };
  a11y: { skip: string; openMenu: string; closeMenu: string; toggleTheme: string; switchLang: string; openPalette: string };
  nav: Record<Exclude<SectionId, 'top'>, string> & { home: string; langLabel: string };
  hero: {
    status: string;
    firstName: string;
    lastName: string;
    role: string;
    headline: [string, string];
    intro: string;
    ctaWork: string;
    ctaContact: string;
    scroll: string;
    facts: { label: string; value: string; note?: string }[];
    localTime: string;
    stackCaption: string;
    layers: { name: string; detail: string }[];
  };
  about: {
    kicker: string;
    title: string;
    titleEm: string;
    lede: string;
    chapters: { marker: string; title: string; body: string }[];
    principlesTitle: string;
    principles: TitledText[];
  };
  work: {
    kicker: string;
    title: string;
    titleEm: string;
    intro: string;
    explore: string;
    github: string;
    appStore: string;
    myRole: string;
    projects: Project[];
  };
  caseStudy: {
    close: string;
    next: string;
    prev: string;
    caseStudy: string;
    overview: string;
    problem: string;
    contributions: string;
    mine: string;
    team: string;
    challenges: string;
    decisions: string;
    stack: string;
    outcomes: string;
    scope: Record<Outcome['scope'], string>;
    illustrative: string;
    viewSource: string;
    noOutcomes: string;
  };
  sawa: SawaContent;
  fitness: FitnessContent;
  nusuk: {
    wallet: string;
    visit: string;
    visitTime: string;
    confirmed: string;
    hijri: string;
    prayer: string;
    prayerTime: string;
    nextPrayer: string;
    services: string[];
    quran: string;
    permit: string;
    qibla: string;
    aligned: string;
  };
  experience: {
    kicker: string;
    title: string;
    titleEm: string;
    intro: string;
    expand: string;
    collapse: string;
    responsibilities: string;
    tech: string;
    items: {
      id: string;
      org: string;
      role: string;
      period: string;
      type: string;
      summary: string;
      points: string[];
      tech: string[];
    }[];
  };
  skills: {
    kicker: string;
    title: string;
    titleEm: string;
    intro: string;
    hint: string;
    hintTouch: string;
    evidenceTitle: string;
    usedIn: string;
    noEvidence: string;
    tiers: Record<SkillTier, { name: string; body: string }>;
    categories: { name: string; items: string[] }[];
    evidence: Record<EvidenceId, string>;
  };
  education: {
    kicker: string;
    title: string;
    titleEm: string;
    degree: string;
    school: string;
    gpaLabel: string;
    honors: string;
    period: string;
    gradProject: string;
    certTitle: string;
    certIssuer: string;
    certStatus: string;
    certBody: string;
    exploringTitle: string;
    exploring: string[];
    note: string;
  };
  credentials: {
    kicker: string;
    title: string;
    titleEm: string;
    intro: string;
    honorsTitle: string;
    licensesTitle: string;
    issued: string;
    expires: string;
    credentialId: string;
    associated: string;
    certAlt: string;
    view: string;
    showCredential: string;
    items: Record<CredentialId, { title: string; issuer: string; body?: string; associated?: string; skills?: string[] }>;
  };
  contact: {
    kicker: string;
    title: string;
    titleEm: string;
    intro: string;
    channels: { email: string; linkedin: string; github: string };
    copy: string;
    copied: string;
    location: string;
  };
  palette: {
    placeholder: string;
    empty: string;
    groups: { navigate: string; projects: string; actions: string; links: string };
    actions: {
      theme: string;
      lang: string;
      copyEmail: string;
      github: string;
      linkedin: string;
      sawaSource: string;
      openCase: string;
    };
    hints: { navigate: string; select: string; close: string };
  };
  footer: { built: string; rights: string; top: string; shortcuts: string };
}

export interface FitnessContent {
  appName: string;
  liveTitle: string;
  liveIntro: string;
  correct: string;
  wrong: string;
  showCorrect: string;
  showWrong: string;
  exercises: Record<Exercise, { name: string; mistake: string; rule: string; method: string }>;
  ui: {
    welcome: string;
    welcomeSub: string;
    start: string;
    login: string;
    hello: string;
    programs: string;
    upper: string;
    lower: string;
    search: string;
    level: string;
    levels: [string, string, string];
    reps: string;
    sets: string;
    wrongReps: string;
    stage: string;
    up: string;
    down: string;
    set: string;
    of: string;
    report: string;
    calories: string;
    time: string;
    startWorkout: string;
    profile: string;
    weight: string;
    height: string;
    age: string;
    breakMsg: string;
  };
  levelsTitle: string;
  levelsIntro: string;
  levels: { name: string; reps: number; sets: number }[];
  levelsNote: string;
  screensTitle: string;
  screensIntro: string;
  screens: { kind: FitnessScreenKind; label: string }[];
}

