---
name: ship-check
description: Pre-launch review of a website before it goes live. Use when the user asks "is this ready to ship", wants a launch checklist, a final review, or is about to deploy a site to production.
---

# Ship check

Run a final pre-launch review of the website in this project and report what would embarrass the owner if it went live today.

## How to work

1. Find the site's entry points: HTML files, the framework's pages or routes folder, and the build output folder if one exists. Read them. Do not guess from file names.
2. Check every item below against the actual files. Only report what you verified.
3. Fix nothing unless asked. This skill produces a report.

## Checklist

**Broken things**
- Internal links and asset paths that point to files that do not exist
- Images with missing files, or `src=""`
- Leftover placeholder text: "lorem ipsum", "TODO", "FIXME", "example.com", "Your Company"
- `console.log`, `debugger` and commented-out blocks in shipped scripts
- Forms with no `action`, no handler, or pointing at a test endpoint

**Secrets and private data**
- API keys, tokens, passwords or private URLs in client-side code or committed config
- `.env` files, backups or database dumps inside the published folder
- Source maps published by accident, if the owner would mind

**Every page needs**
- A unique `<title>` and meta description
- `<meta name="viewport" content="width=device-width, initial-scale=1">`
- `<html lang="...">`
- A favicon
- Open Graph title, description and image, so shared links look right

**Site-wide**
- A 404 page
- `robots.txt` that does not block the whole site by mistake (`Disallow: /` is a common staging leftover)
- `noindex` tags left over from staging
- HTTP links or assets on an HTTPS site (mixed content)
- Analytics or tracking snippets still set to a test ID

**Mobile**
- Fixed widths wider than a phone screen
- Tap targets smaller than about 44 by 44 pixels
- Text below 16px in form inputs (iOS zooms the page)

## Report format

Lead with a one-line verdict: **Ready**, **Ready after small fixes**, or **Not ready**.

Then list findings in three groups, most severe first:

- **Blockers**: would break the site or leak something
- **Should fix**: visible to visitors or search engines
- **Polish**: nice to have

For each finding give the file and line, what is wrong, and the fix in one sentence. End by offering to apply the fixes.
