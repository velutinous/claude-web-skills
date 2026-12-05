---
name: a11y-audit
description: Audit a website's accessibility against WCAG 2.2 AA by reading its markup and styles. Use when the user asks about accessibility, a11y, screen readers, keyboard navigation, color contrast or WCAG.
---

# Accessibility audit

Review this site against WCAG 2.2 level AA and report the problems that stop real people from using it.

## How to work

1. Read the templates, components and stylesheets. Check the rendered structure, not just one file.
2. Compute color contrast from the actual color values in the CSS. Do not eyeball it. The thresholds are 4.5:1 for normal text and 3:1 for large text (24px, or 18.66px bold) and for interface components.
3. Say clearly that a source review catches many issues but does not replace testing with a keyboard and a screen reader.

## Checklist

**Structure**
- One `<h1>` per page, and heading levels that do not skip
- Landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`
- `<html lang>` set correctly
- A skip link to the main content

**Images and media**
- Every meaningful `<img>` has `alt` text that describes it. Decorative images use `alt=""`.
- Icon-only buttons and links have an accessible name (`aria-label` or visually hidden text)
- Video has captions. Nothing autoplays with sound.

**Keyboard**
- Everything clickable is a `<button>` or `<a>`, not a `<div>` with a click handler
- No `outline: none` without a visible replacement focus style
- No positive `tabindex` values
- Modals trap focus, close on Escape, and return focus to the trigger
- Focused elements are not hidden behind sticky headers

**Forms**
- Every input has a `<label>` tied to it. A placeholder is not a label.
- Errors are described in text, linked with `aria-describedby`, and not shown by color alone
- `autocomplete` attributes on name, email, address and password fields
- Related inputs grouped with `<fieldset>` and `<legend>`

**Color and motion**
- Text and interface contrast meets the thresholds above
- Information is never carried by color alone
- Animations respect `prefers-reduced-motion`
- The page works at 200% zoom and at 320px wide without horizontal scrolling

**Touch**
- Tap targets are at least 24 by 24 CSS pixels, and ideally 44 by 44

**ARIA**
- No ARIA where a native element would do
- No invalid roles, and no `aria-hidden="true"` on focusable elements
- Live regions for content that updates without a page load

## Report format

Open with a count of issues by severity. Then list each issue:

- **Severity**: Critical (blocks a task), Serious, or Minor
- **Where**: file and line
- **Who it affects**: for example keyboard users, or people with low vision
- **WCAG criterion**: number and name
- **Fix**: the corrected code

Finish with the three fixes that help the most people, and offer to apply them.
