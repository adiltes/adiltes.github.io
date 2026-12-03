# sattar.uk

Personal site built with [Astro](https://astro.build), hosted on Cloudflare.

## Adding things
Go to **sattar.uk/admin** (opens Pages CMS) → log in with GitHub → pick a section → **+ Add entry**.
Publishing saves a file here, and Cloudflare rebuilds the site in about a minute.

## Where things live
| What | Where |
|---|---|
| Your name, tagline, section descriptions | `src/site.ts` |
| Writing (philosophy, thoughts, poetry, stories) | `src/content/<section>/` — one `.md` file each |
| Photos & images | `public/media/` + one `.md` file each in `src/content/photos/` |
| Projects | `src/content/projects/` |
| CV | `public/cv.pdf` (compile your LaTeX, upload, replace) |
| Colours, fonts, spacing | `src/styles/global.css` |
| "+ New" forms | `.pages.yml` |

## Poems
Write them with normal line breaks: each line stays where you put it. Empty line = new stanza.
To link translations, give each version the same **translation key** (e.g. `autumn`).

## Photos
Export before uploading: long edge ~2400 px, JPEG quality ~80 (Lightroom: *Resize to fit → Long edge*).
Turn off location data in the export metadata settings if you don't want it public.

## Cloudflare build settings
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
