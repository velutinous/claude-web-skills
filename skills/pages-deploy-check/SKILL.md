---
name: pages-deploy-check
description: Review a Cloudflare Pages project's configuration before deploying. Use when the user is deploying to Cloudflare Pages, debugging a failed or broken Pages deployment, or asks about _headers, _redirects, Pages Functions or wrangler config.
---

# Cloudflare Pages deploy check

Review how this project is set up for Cloudflare Pages and catch the problems that only show up after deploying.

Cloudflare changes limits and behavior over time. Where a finding depends on a specific limit or default, check the current Cloudflare Pages documentation before stating it as fact.

## How to work

1. Find the build output folder and the config: `wrangler.toml` or `wrangler.jsonc`, `package.json` scripts, `_headers`, `_redirects`, `_routes.json`, and the `functions/` folder.
2. Read each file. Check that what the config expects matches what the build produces.
3. Do not deploy, and do not change dashboard settings. Report what you found.

## Checklist

**Build**
- The build command and output folder match what the framework actually produces
- `_headers`, `_redirects` and `_routes.json` end up inside the output folder, not only in the source
- The Node version is pinned, with `.nvmrc`, `.node-version` or `NODE_VERSION`
- The lockfile is committed and matches the package manager in use

**`_redirects`**
- Syntax is `source destination [status]`, one rule per line
- Specific rules come before wildcard rules, because the first match wins
- No rule redirects a path to itself
- A single-page app has a fallback so deep links work
- Redirects do not try to match paths that Functions handle

**`_headers`**
- Path patterns match real paths
- Security headers are set: `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Content-Security-Policy` or at least `frame-ancestors`, and `Permissions-Policy`
- Hashed assets get `Cache-Control: public, max-age=31536000, immutable`
- HTML is not cached for a long time
- Preview deployments carry `X-Robots-Tag: noindex` so `*.pages.dev` is not indexed

**Functions**
- Files sit under `functions/` and export `onRequest` or a method handler such as `onRequestPost`
- Each handler returns a `Response` on every code path
- A `_middleware.js` calls `next()` or returns a response
- No Node-only APIs unless the `nodejs_compat` flag is set
- `_routes.json` limits Functions to the routes that need them, so static assets are not billed as Function requests

**Secrets and bindings**
- No secrets in `wrangler.toml`, in client code or in the repository. Secrets belong in the dashboard or `wrangler pages secret put`.
- `.dev.vars` is in `.gitignore`
- Every binding the code uses (KV, D1, R2, environment variables) is declared, for both production and preview
- Code handles a missing binding instead of crashing

**Domain**
- `www` and the root domain resolve to one preferred version
- Nothing hard-codes the `*.pages.dev` address

## Report format

Open with one line: **Safe to deploy** or **Fix before deploying**.

Then list findings grouped as **Will break the deploy**, **Will break in production**, and **Worth improving**. Give the file, the problem and the corrected lines for each. End by offering to apply the fixes.
