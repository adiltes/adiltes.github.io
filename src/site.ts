// One place to edit your name, tagline, section descriptions and links.

export const SITE = {
  name: 'Adil Sattarov', // shown only at the bottom of pages and in the browser tab
  tagline: 'Philosophy, poetry, photographs and other things I make.',
  email: '', // e.g. 'hello@sattar.uk' — leave empty to hide
};

// Your channels: shown at the bottom of every page
export const SOCIAL = [
  { label: 'Telegram', href: 'https://t.me/gogal_philosophy' },
  { label: 'YouTube', href: 'https://www.youtube.com/@adilsattarov' },
];

export const LANGS = {
  az: 'Azərbaycanca',
  ru: 'Русский',
  en: 'English',
} as const;

export type Lang = keyof typeof LANGS;

// Writing sections share one design (list page + reading page).
// "follow" adds a button under the section title.
export const WRITING = {
  philosophy: {
    title: 'Philosophy',
    blurb: 'Essays and questions.',
    follow: { label: 'Follow on Telegram →', href: 'https://t.me/gogal_philosophy' },
  },
  notes: {
    title: 'Notes',
    blurb: 'Ideas, music I love, stories and fairy tales.',
  },
  poetry: {
    title: 'Poetry',
    blurb: 'In Azerbaijani, Russian and English.',
  },
} as Record<string, { title: string; blurb: string; follow?: { label: string; href: string } }>;

export type WritingSection = 'philosophy' | 'notes' | 'poetry';

export const NAV = [
  { href: '/philosophy/', label: 'Philosophy' },
  { href: '/notes/', label: 'Notes' },
  { href: '/poetry/', label: 'Poetry' },
  { href: '/photos/', label: 'Photos' },
  { href: '/projects/', label: 'Projects' },
  { href: '/cv/', label: 'CV' },
];

export const HOME_SECTIONS = [
  { href: '/philosophy/', ...WRITING.philosophy },
  { href: '/notes/', ...WRITING.notes },
  { href: '/poetry/', ...WRITING.poetry },
  { href: '/photos/', title: 'Photos', blurb: 'Photographs I have taken.' },
  { href: '/projects/', title: 'Projects', blurb: 'Things I have built.' },
  { href: '/cv/', title: 'CV', blurb: 'Education and experience.' },
];
