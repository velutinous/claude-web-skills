---
name: perf-audit
description: Find what makes a website slow by reading its source, and rank fixes by impact. Use when the user says a site is slow, asks about page speed, Core Web Vitals, Lighthouse scores, load time or bundle size.
---

# Performance audit

Find the changes that would make this site load noticeably faster, ranked by how much they help.

## How to work

1. Read the HTML entry points, the `<head>` of each layout, and the build config.
2. Measure what you can instead of estimating. Use `ls -la` or `du -h` for asset sizes and `wc -c` for scripts and stylesheets. If a build exists, look at the output folder, not the source.
3. If the site is running locally or deployed and a Lighthouse or browser tool is available, run it and use real numbers. Say which numbers are measured and which are read from source.

## What to look for

**Largest Contentful Paint (how fast the main content appears)**
- The hero image: is it oversized, in an old format (PNG or JPEG where WebP or AVIF would do), or lazy-loaded when it should load first? It should have `fetchpriority="high"` and never `loading="lazy"`.
- Render-blocking `<script>` tags in `<head>` without `defer` or `async`
- Large CSS files loaded before first paint, and `@import` chains inside CSS
- Web fonts with no `font-display: swap`, or more font weights than the design uses
- No `<link rel="preconnect">` for third-party origins used above the fold

**Cumulative Layout Shift (content jumping around)**
- `<img>` and `<video>` without `width` and `height` attributes
- Ads, embeds or banners injected with no reserved space
- Fonts that swap to a very different size

**Interaction to Next Paint (responsiveness)**
- Heavy JavaScript running on load: big frameworks for a mostly static page, unused libraries, analytics bundles
- Third-party scripts loaded synchronously
- Long loops or layout thrashing in scroll and input handlers

**Weight**
- Images over 200 KB, and any image served larger than it is displayed
- Images below the fold without `loading="lazy"`
- JavaScript and CSS that are not minified
- Whole icon libraries loaded for a few icons
- Videos that autoplay or preload

**Caching and delivery**
- Static assets without long cache headers or hashed file names
- No compression (Brotli or gzip)
- On Cloudflare Pages: check `_headers` for `Cache-Control` on asset paths

## Report format

Start with a three-line summary: the biggest problem, the total page weight you measured, and the expected result of the top three fixes.

Then a table, highest impact first:

| Fix | Affects | Effort | Evidence |
|---|---|---|---|

"Evidence" must be a file and a number, such as `hero.png is 2.4 MB, displayed at 800px wide`. Leave out anything you could not verify. End by offering to apply the top fixes.
