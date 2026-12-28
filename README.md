# abdulazeezoj.github.io

[![Deploy](https://github.com/abdulazeezoj/abdulazeezoj.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/abdulazeezoj/abdulazeezoj.github.io/actions/workflows/deploy.yml)

Portfolio and professional writing of Abdulazeez Jimoh. React Router (framework mode, prerendered to static HTML), Tailwind CSS v4 and shadcn/ui, hosted on GitHub Pages.

## Develop

Use Bun 1.5.0 and Node.js 22.22 or newer. Bun manages dependencies and runs the scripts. React Router uses Node.js for its CLI.

```bash
bun install
bun run dev        # http://localhost:5173
bun run typecheck
bun run build      # static site in build/client
bun run preview    # serve the built site locally
```

Use `bun install --frozen-lockfile` for a reproducible install from `bun.lock`. Commit dependency changes with the lockfile. For the production preview, build first and then run `bun run preview`.

See [AGENTS.md](AGENTS.md) for the project skills workflow.

## Add a project

Create `content/projects/<slug>.md`:

```md
---
title: "My project"
summary: "One sentence shown on cards and in link previews."
year: 2026
kind: public            # public source or case-study for a write-up
category: open-source   # professional, product, open-source, research or personal
industry: "Education"   # optional context, separate from capability filters
status: "Published on PyPI"
tags: [Developer tools, Backend & data systems]
stack: [Python, React]
role: Author
featured: true          # include in the four selected projects on the homepage
order: 1                # optional: portfolio order, lowest first within featured and other work
problem: "One sentence: what the client needed."     # used when featured
solution: "One sentence: what you built."            # used when featured
repo: https://github.com/you/repo   # optional
demo: https://example.com           # optional
demoLabel: "Documentation"          # optional, defaults to Live demo
draft: false            # true hides it from the production build
---

Describe the problem, constraints, your contribution, decisions, outcome and status.
```

## Add a screenshot to a project

Use only approved public images. Put the file in `public/screenshots/` (about 1600px wide, PNG or WebP; crop or blur anything confidential) and add two lines to the project's frontmatter:

```md
image: /screenshots/retrorehab.png
imageAlt: "RetroRehab's exercise screen tracking a patient's arm movement"
```

For a project without a screenshot, use `diagram: f13-isolation` or `diagram: sancopilot-flow` when the diagram accurately represents the work. Diagrams live in `app/components/diagrams.tsx` and have compact and full versions. A screenshot takes precedence. Selected projects without either visual display their problem statement.

`imageAlt` describes the picture for people using screen readers and is required. The build fails if the image file is missing.

## Add an article or short note

Create `content/blog/<slug>.md` with `title`, `summary`, `date` (YYYY-MM-DD), `tags` and optional `draft: true`.

For an article cover, set `cover.path` to a JPEG under `/blog/` and supply `cover.alt`. An optional `cover.mobile` WebP of the same image and aspect ratio serves smaller screens. The JPEG remains the social preview.

Use `format: note` for a short note. The default is `article`. Optional `linkedin` and `x` fields accept HTTPS links to individual public posts on those platforms. Confirm the destination and authorship before adding either link. The build checks URL format. Omit fields for unpublished posts.

Use the capability tags already on the Projects page. For projects, separate the industry and the type of work from technical capabilities. Write only about approved public work. Draft files in this public repository can still be read on GitHub.

Keep résumé-only experience in `content/resume.md` and its generated web and PDF representations. Obtain explicit owner approval before publishing it elsewhere. Check source, instructions, drafts, links, metadata, screenshots, build output and pull request notes for unintended references. Keep excluded work unnamed.

Always quote `title` and `summary` if they contain a colon. A bad or missing field fails the build with the file name.

## Publish once and distribute widely

**Website first**

1. Write a canonical article or note in `content/blog/`. Ask an agent to check the facts, links, dates and disclosure permissions, then run typecheck and build.
2. Review the change on a feature branch and publish through a pull request. The canonical address is `https://abdulazeezoj.github.io/blog/<slug>/`.
3. Prepare a LinkedIn version that explains the business decision and a short X post or thread that explains the technical insight. Link to the canonical page where useful.
4. After publishing manually, optionally add the verified discussion links to the Markdown and review the change as usual.

**Social first**

For a useful observation already published on LinkedIn or X, ask an agent to draft a standalone note with the context, decision and lesson. Set `format: note`, include the original public discussion URL and use the same review process. Keep private conversations and internal project material out of the repository.

## Edit the About page / résumé

The About page is `content/resume.md`. Contact details live in its frontmatter and the body is normal Markdown. The build checks the name, title, location and contact fields against `app/lib/site.ts`. A heading written as `### Company | Place ::: Mar 2026 – Present` shows the dates right-aligned.

`bun run build` also generates `build/client/Abdulazeez-Jimoh-Resume.pdf` from that same file with [pdfmake](https://pdfmake.github.io/docs/) (`scripts/make-pdf.mjs`). It uses EB Garamond on US Letter and the artifact check enforces a one-page résumé. To test the "Download résumé" button, run `bun run build` followed by `bun run preview`.

Inspect the output after every change. Aim for one readable page. The PDF script supports paragraphs, bullet lists, `**bold**`, `*italic*`, links and the two heading levels used in `resume.md`; anything else fails the build with a clear message rather than being dropped. If you change the page's look, the PDF layout is in that script and is styled separately.

Left out on purpose: phone number and GPA. Add them to `resume.md` if you want them on the public page and in the PDF.

## Deploy

Pull requests targeting `main` run `.github/workflows/validate.yml` with read-only repository access. It checks the frozen install, types, production build, Pages files, one-page PDF and historical RSS identities. Run `bun scripts/verify-build.mjs` after building to reproduce the artifact checks. Keep the original slashless RSS GUIDs even when canonical article links end in a slash.

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. The workflow installs Bun 1.5.0 and Node.js 22.22.0, uses the frozen lockfile, checks types, builds and uploads only `build/client`. The build and deployment jobs require the `main` branch, including on manual dispatch. One-time setup: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Analytics

The production portfolio uses a single GA4 Google tag, loaded only after a visitor opts in. Visitors can turn it off via **Analytics settings** in the footer. Preview hosts never load the tag. Keep the separate Google Tag Manager container off this site unless replacing this integration.

With consent, the site records an email action as `contact_click` with only the channel. Enable Enhanced Measurement for outbound web links and file downloads to count booking links, professional profiles and résumé downloads. Avoid custom duplicates. The site does not send manual page views. In the GA4 web stream, check **Enhanced measurement → Page views → Advanced settings → Page changes based on browser history events** for client-side navigation. After an approved production deployment, verify the following in a fresh browser profile with GA4 DebugView and the network panel.

1. Before choosing, confirm there are no Google tag or collection requests. Decline and reload to check that the choice persists.
2. Enable analytics from the footer. Check for one tag, one initial page view and one page view per in-site navigation.
3. Check that a résumé download and a booking or profile click each produce a single Enhanced Measurement event. Check that an email click sends only the channel in the custom event. Inspect for personal data.
4. Turn analytics off, navigate and reload. Confirm collection stops and the choice persists. Check that preview hosts stay silent even after opt-in.
