# abdulazeezoj.github.io

[![Deploy](https://github.com/abdulazeezoj/abdulazeezoj.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/abdulazeezoj/abdulazeezoj.github.io/actions/workflows/deploy.yml)

Portfolio and blog of Abdulazeez Jimoh. React Router (framework mode, prerendered to static HTML), Tailwind CSS v4 and shadcn/ui, hosted on GitHub Pages.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # static site in build/client
npm run preview    # serve the built site locally
```

## Add a project

Create `content/projects/<slug>.md`:

```md
---
title: "My project"
summary: "One sentence shown on cards and in link previews."
year: 2026
kind: public            # public (code on GitHub) or case-study (private work)
tags: [AI, Web]
stack: [Python, React]
role: Author
featured: true          # show under "Problems I've solved" on the home page
order: 1                # optional: position among featured projects (lowest first)
problem: "One sentence: what the client needed."     # used when featured
solution: "One sentence: what you built."            # used when featured
repo: https://github.com/you/repo   # optional
demo: https://example.com           # optional
draft: false            # true hides it from the production build
---

Write-up in markdown.
```

## Add a screenshot to a project

Featured projects show a "Screenshot coming soon" placeholder until they have an image. Put the file in `public/screenshots/` (about 1600px wide, PNG or WebP; crop or blur anything confidential) and add two lines to the project's frontmatter:

```md
image: /screenshots/retrorehab.png
imageAlt: "RetroRehab's exercise screen tracking a patient's arm movement"
```

Projects with no screenshot to show have two alternatives:

- `diagram: f13-isolation` (or `sancopilot-flow`) shows a hand-drawn SVG diagram instead. Diagrams live in `app/components/diagrams.tsx`, follow light and dark mode, and have a small version for the home page and a full one with a caption on the case study.
- `placeholder: false` hides the "Screenshot coming soon" box.

An `image` wins over a `diagram`, which wins over the placeholder.

`imageAlt` describes the picture for people using screen readers and is required. The build fails if the image file is missing.

## Add a blog post

Create `content/blog/<slug>.md` with `title`, `summary`, `date` (YYYY-MM-DD), `tags` and optional `draft: true`.

Always quote `title` and `summary` if they contain a colon. A bad or missing field fails the build with the file name.

## Edit the About page / résumé

The About page is `content/resume.md`. Contact details live in its frontmatter; the body is normal markdown. A heading written as `### Company | Place ::: Mar 2026 – Present` shows the dates right-aligned.

`npm run build` also generates `build/client/Abdulazeez-Jimoh-Resume.pdf` from that same file with [pdfmake](https://pdfmake.github.io/docs/) (`scripts/make-pdf.mjs`): pure JavaScript, no browser needed, EB Garamond, US Letter, one page. The "Download résumé" button links to it. In `npm run dev` the PDF doesn't exist, so the button only works on a built site (`npm run build && npm run preview`).

The PDF script supports paragraphs, bullet lists, `**bold**`, `*italic*`, links and the two heading levels used in `resume.md`; anything else fails the build with a clear message rather than being dropped. If you change the page's look, the PDF layout is in that script and is styled separately.

Left out on purpose: phone number and GPA. Add them to `resume.md` if you want them on the public page and in the PDF.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. One-time setup: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Analytics

The production portfolio uses a single GA4 Google tag, loaded only after a visitor opts in. Visitors can turn it off via **Analytics settings** in the footer. Preview hosts never load the tag. Keep the separate Google Tag Manager container off this site unless replacing this integration.

The site does not send manual page views. In the GA4 web stream, check **Enhanced measurement → Page views → Advanced settings → Page changes based on browser history events** for client-side navigation. Verify one initial page view and one per in-site navigation in DebugView; no collection before consent.
