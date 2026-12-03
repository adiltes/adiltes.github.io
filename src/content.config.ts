import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writingBase = {
  title: z.string(),
  date: z.coerce.date(),
  lang: z.enum(['az', 'ru', 'en']).default('en'),
  description: z.string().optional(),
  draft: z.boolean().default(false),
};

// URL = file name without the date prefix: 2026-12-01-my-poem.md → /poetry/my-poem/
const md = (folder: string) =>
  glob({
    pattern: '**/*.md',
    base: `./src/content/${folder}`,
    generateId: ({ entry }) =>
      entry.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '').toLowerCase(),
  });

const philosophy = defineCollection({
  loader: md('philosophy'),
  schema: z.object(writingBase),
});

const thoughts = defineCollection({
  loader: md('thoughts'),
  schema: z.object({
    ...writingBase,
    kind: z.enum(['idea', 'music', 'note']).default('note'),
    link: z.string().optional(), // e.g. a Spotify or YouTube link for music
  }),
});

const poetry = defineCollection({
  loader: md('poetry'),
  schema: z.object({
    ...writingBase,
    // Give translations of the same poem the same key to link them together.
    translation_key: z.string().optional(),
  }),
});

const stories = defineCollection({
  loader: md('stories'),
  schema: z.object({
    ...writingBase,
    kind: z.enum(['story', 'fairy tale']).default('story'),
  }),
});

const projects = defineCollection({
  loader: md('projects'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    cover: z.string().optional(),
    link: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const photos = defineCollection({
  loader: md('photos'),
  schema: z.object({
    title: z.string(),
    image: z.string(),
    date: z.coerce.date(),
    place: z.string().optional(),
    caption: z.string().optional(),
  }),
});

export const collections = { philosophy, thoughts, poetry, stories, projects, photos };
