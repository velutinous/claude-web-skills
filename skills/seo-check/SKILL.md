---
name: seo-check
description: Check a website's technical SEO and how its links look when shared. Use when the user asks about SEO, search ranking, meta tags, Open Graph, social previews, sitemaps, structured data or why a site is not showing up on Google.
---

# SEO check

Check that search engines can find, understand and present this site well, and that shared links look good.

## How to work

1. List every page or route. Read the `<head>` of each one, or the layout that generates it.
2. Check `robots.txt`, the sitemap, redirects and headers files.
3. Report on technical SEO only. Do not promise rankings, and do not invent keyword advice without data.

## Checklist

**Can it be indexed?**
- `robots.txt` exists and does not block pages that should rank
- No stray `<meta name="robots" content="noindex">`
- `sitemap.xml` exists, lists the real URLs, and is referenced in `robots.txt`
- Each page has a `<link rel="canonical">` pointing to its own preferred URL
- One version of the site wins: www or non-www, with or without a trailing slash, with redirects for the rest

**Every page**
- A unique `<title>` of about 50 to 60 characters, with the important words first
- A unique meta description of about 120 to 160 characters that reads like an invitation, not a keyword list
- Exactly one `<h1>` that matches what the page is about
- Descriptive link text instead of "click here"
- Descriptive `alt` text on images

**Sharing previews**
- `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- `og:image` is an absolute URL, about 1200 by 630 pixels, and the file exists
- `twitter:card` set to `summary_large_image`

**Structured data**
- JSON-LD that fits the site: `Organization` or `LocalBusiness`, `Event` for events, `Product`, `Article`, `BreadcrumbList`
- The JSON parses, and required fields are present
- It describes content that is actually visible on the page

**Technical**
- Clean, readable URLs
- No broken internal links, and no redirect chains
- A real 404 page that returns a 404 status
- `hreflang` tags if the site has several languages
- Content is in the HTML, not only rendered by client-side JavaScript
- Mobile viewport tag present

## Report format

Start with a table with one row per page:

| Page | Title | Description | H1 | Canonical | Social preview |
|---|---|---|---|---|---|

Mark each cell as good, missing or needs work. Then list site-wide issues in priority order with the exact fix. Where a tag is missing, write the tag. End by offering to apply the fixes.
