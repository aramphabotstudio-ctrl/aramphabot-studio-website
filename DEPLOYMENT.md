# Aramphabot Studio: publishing and search

## Build locally

Use Node 22.12+ or Node 24 and npm. Run these commands in the repo root:

```sh
npm ci
npm run lint
npm run build
npm run check:geo
npm run preview
```

The Vite build renders the public pages as HTML, then React adds interactivity.
Preview the built output, not the development server, to inspect search metadata.
The preview server prints its local URL. English is at `/`, Thai at `/th`.
Existing `?lang=th` links redirect in JavaScript. Use the new paths when sharing.

## Vercel from GitHub

1. Import `aramphabotstudio-ctrl/aramphabot-studio-website` as **Vite**. Use the
   repository root, install with `npm ci`, build with `npm run build`, and serve
   **dist** only. Do not publish the build-time `.prerender` directory.
2. Connect the verified public domain. Set **VITE_SITE_URL** for Production only
   to its HTTPS origin, with no path, query or fragment. Without an override,
   a Vercel production build uses `VERCEL_PROJECT_PRODUCTION_URL` when available.
   Ensure Vercel system variables are exposed. Check that the selected host
   is the final one, not an alias that redirects. Rebuild after any domain change.
3. Review a Preview deployment, then approve production in your release flow.
   Vercel Previews and unconfigured local builds intentionally use **noindex**,
   omit absolute metadata and have no sitemap. This is not access control.
   Do not put private client materials into the repository or public folder.
4. For local production checks set `VITE_SITE_URL` in `.env.production.local`,
   rebuild, then run `npm run check:geo -- --production`. Remove the local
   override when done. Do not commit it.
5. Keep `cleanUrls` in `vercel.json`. Do not rewrite all paths to the home page.
   Verify that `/th/services`, `/projects/luca-beach-club-sichon` and
   `/th/projects/luca-beach-club-sichon` return their own HTML with JavaScript
   disabled. Nonexistent slugs should return HTTP 404.

## After launch

- Check the public HTML for the correct title, description, self-canonical,
  EN/TH alternate links, JSON-LD and no `noindex` in HTML or HTTP headers.
  Validate the Organization and project markup at https://validator.schema.org/.
- Verify `/robots.txt` and `/sitemap.xml` on the final host. Both are generated.
  Confirm the CDN and firewall allow legitimate search crawlers, including
  [OAI-SearchBot](https://developers.openai.com/api/docs/bots).
  Search and model training permissions are separate choices.
- Verify ownership in [Google Search Console](https://search.google.com/search-console)
  and [Bing Webmaster Tools](https://www.bing.com/webmasters/). Submit the
  sitemap and inspect a sample of project URLs in each language.
- Monthly, compare search queries, clicks and enquiries with the previous
  period. Review cited URLs and queries in Bing AI Performance where available.
  Indexing and citations are not guaranteed.

## Adding work

- Edit project facts, scope, stage, photography credits and paths in
  `src/data/projects.ts`; add Thai copy in `src/data/i18n.ts`. Use a stable
  lowercase slug. Keep drafts marked `placeholder: true`. Avoid putting any
  confidential content into client-side source, even when marked as a draft.
- The short description appears on the page and in the metadata. State the
  actual brief, place, design decision and studio role. Keep unbuilt work
  labelled as a concept. Do not infer a completion year from a design date.
- Place approved imagery in `public/images/`. Review links from
  `src/data/serviceQuestions.ts` and keep both language versions aligned.
  Other sources: `site.ts` for contacts, `services.ts`, `process.ts`,
  `journal.ts`, and `seo.ts` for main page metadata under `src/data/`.
- Confirm the studio inbox or Facebook contact workflow before inviting
  enquiries. The current form prepares a message; it is not a delivery service.
- Rebuild and run the checks above. Project pages and the production sitemap
  follow the published project list automatically. No manual XML edits.
