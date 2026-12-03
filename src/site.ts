// One place to edit your name, tagline and section descriptions.

export const SITE = {
  name: 'Adil Sattarov',
  tagline: 'Philosophy, poetry, photographs and other things I make.',
  email: '', // e.g. 'hello@sattar.uk' — leave empty to hide
};

export const LANGS = {
  az: 'Azərbaycanca',
  ru: 'Русский',
  en: 'English',
} as const;

export type Lang = keyof typeof LANGS;

// Writing sections share one design (list page + reading page).
export const WRITING = {
  philosophy: { title: 'Philosophy', blurb: 'Essays and questions.' },
  thoughts: { title: 'Thoughts', blurb: 'Ideas, music I love, fragments.' },
  poetry: { title: 'Poetry', blurb: 'In Azerbaijani, Russian and English.' },
  stories: { title: 'Stories', blurb: 'Stories and fairy tales.' },
} as const;

export type WritingSection = keyof typeof WRITING;

export const NAV = [
  { href: '/philosophy/', label: 'Philosophy' },
  { href: '/thoughts/', label: 'Thoughts' },
  { href: '/poetry/', label: 'Poetry' },
  { href: '/stories/', label: 'Stories' },
  { href: '/photos/', label: 'Photos' },
  { href: '/projects/', label: 'Projects' },
  { href: '/cv/', label: 'CV' },
];

export const HOME_SECTIONS = [
  { href: '/philosophy/', ...WRITING.philosophy },
  { href: '/thoughts/', ...WRITING.thoughts },
  { href: '/poetry/', ...WRITING.poetry },
  { href: '/stories/', ...WRITING.stories },
  { href: '/photos/', title: 'Photos', blurb: 'Photographs I have taken.' },
  { href: '/projects/', title: 'Projects', blurb: 'Things I have built.' },
  { href: '/cv/', title: 'CV', blurb: 'Education and experience.' },
];
