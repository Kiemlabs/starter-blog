# Loose Leaf

A static personal blog with three essays and zero browser JavaScript.

Use Node.js 22.18 or newer with npm. From a GitHub template or a clone, run

```sh
npm ci
npm run dev
```

Run `npm test` for static route, link, SEO, production build and output checks.
Use `npm run preview` to serve the latest build. Before publishing, replace
the example origin in `kiem.config.json`. Deploy only `dist/client/` at the
root of a site with directory indexes.

## Publish a note

1. Write trusted Markdown in `src/content/my-note.md`.
2. Add its slug, title, UTC date, category and description in `src/posts.mjs`.
   Set `draft: true` to omit a note from routes, lists and the feed.
3. Draw a 640 × 410 cover at `public/my-note.svg`. The newest note leads the homepage.
4. Run `npm test`. Check the article, canonical URL, sitemap and RSS feed.

The feed generator replaces `public/feed.xml` before dev, check and build.
Restart dev after editing metadata to refresh RSS. If you import only the
starter files with a generator that resets package scripts, run `node feed.mjs`
manually. Use a clone to keep the scripts. SVG covers double as example
Open Graph images. Supply raster share cards for clients without SVG support.

This starter pins [Kiem](https://kiem.build/) 0.0.1-alpha.8. The text and
illustrations are original examples. MIT licensed.
