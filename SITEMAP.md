# yadavnarayan.in

| Page | What it is |
| --- | --- |
| `/` | Hero, scroll story, line-up, brand film and work, stack, about, contact |
| `/work/[slug]` | One case page per project |
| `/work` | Every project, then every film grouped by type, plus short-form links |

## Adding things

- **A project:** add an entry to `lib/work.ts`. The homepage tile, case page, "next" link and sitemap follow from it. The homepage grid is two columns and starts with the brand film. Mark a project `archive: true` to show it only on `/work`. Both grids look best with an even number of tiles.
- **A video:** upload it to the Cloudflare R2 bucket `yadav-portfolio` and use its file name as `video`. Browsers keep videos for a year, so give a changed video a new name. Local originals are in `.media-backup/`, which git ignores.
- **The brand film tile:** `brandFilm` in `lib/films.ts`.
- **A reel:** add an entry to `reels` in `lib/films.ts` and save its 9:16 cover as `public/reels/<instagram id>.jpg`.
- **A film:** add an entry to `lib/films.ts` and save its thumbnail as `public/films/<youtube id>.jpg`.
- **The scroll story and line-up:** copy, colours and pictures for each era are in `lib/evolution.ts`; the figures are in `public/evolution/`.
- **A tool in the stack:** `lib/stack.ts`.
- **Email, socials, page titles:** `lib/site.ts`.

The design lives in `app/globals.css`. Colours are variables at the top, with a dark set that follows the visitor's system setting.
