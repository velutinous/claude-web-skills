<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:7F5AF0,100:2CB67D&height=180&section=header&text=claude-web-skills%20%E2%9A%A1&fontSize=44&fontColor=ffffff&fontAlignY=38" alt="claude-web-skills" width="100%" />
</p>

<p align="center">
  <b>Five Claude Code skills that review your website like a senior web developer would.</b><br>
  Launch readiness, speed, accessibility, SEO and Cloudflare Pages config, each one command away.
</p>

<p align="center">
  <a href="https://github.com/velutinous/claude-web-skills/actions/workflows/test.yml"><img src="https://github.com/velutinous/claude-web-skills/actions/workflows/test.yml/badge.svg" alt="Tests" /></a>
  <img src="https://img.shields.io/badge/skills-5-2CB67D" alt="5 skills" />
  <img src="https://img.shields.io/badge/license-MIT-7F5AF0" alt="MIT license" />
  <a href="https://github.com/velutinous/claude-web-skills/stargazers"><img src="https://img.shields.io/github/stars/velutinous/claude-web-skills?color=7F5AF0" alt="Stars" /></a>
</p>

---

## The skills

| Command | What it does |
|---|---|
| `/ship-check` | A pre-launch review. Finds broken links, placeholder text, leaked secrets, missing meta tags and staging leftovers, then gives a verdict: ready or not. |
| `/perf-audit` | Finds what makes the site slow and ranks the fixes by impact, with measured file sizes as evidence. |
| `/a11y-audit` | Reviews markup and styles against WCAG 2.2 AA, including computed color contrast, and says who each issue affects. |
| `/seo-check` | Checks indexing, titles, descriptions, canonical URLs, social previews and structured data, page by page. |
| `/pages-deploy-check` | Reviews a Cloudflare Pages setup (`_headers`, `_redirects`, Functions, bindings, secrets) before you deploy. |

Every skill reads your actual files, reports only what it verified, cites the file and line, and offers to apply the fixes. None of them change anything on their own.

## Install

For your user account, so the skills work in every project:

```bash
curl -fsSL https://raw.githubusercontent.com/velutinous/claude-web-skills/main/install.sh | sh
```

For a single project, so your whole team gets them through the repo:

```bash
git clone https://github.com/velutinous/claude-web-skills
cd your-project
../claude-web-skills/install.sh --project
```

Or copy any folder from [`skills/`](skills) into `~/.claude/skills/` by hand. Each skill is one Markdown file, so read it before you install it.

## Use

Start Claude Code in your website's folder and run a command:

```
/ship-check
```

Claude also picks the right skill on its own when you ask in plain words, such as "is this site ready to launch?" or "why is my page slow?".

## Why skills instead of a prompt

A good review prompt is long, and you'd have to paste it every time. A skill loads only when it's relevant, so it costs nothing until you need it, and it gives the same structured report on every project.

## Contributing

Ideas for new skills and improvements to the checklists are welcome. Each skill lives in `skills/<name>/SKILL.md`. Run the checks with:

```bash
npm test
```

## License

[MIT](LICENSE). This is an unofficial community project and is not affiliated with or endorsed by Anthropic. If it saved you a review, a ⭐ helps other people find it.
