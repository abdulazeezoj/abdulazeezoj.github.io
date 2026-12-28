# Portfolio and blog

Work on a feature or content branch. Pushes to `main` deploy to GitHub Pages.

## Development

Use Bun 1.5.0 for dependency management and scripts. React Router's CLI requires Node.js 22.22 or newer. Keep `bun.lock` with dependency changes.

- `bun install --frozen-lockfile` installs the locked dependencies.
- `bun run dev` starts the development server.
- `bun run typecheck` generates route types and checks TypeScript.
- `bun run build` prerenders the site and generates the 404 page and résumé PDF.
- `bun run preview` serves the built site. Check layout changes at phone and desktop widths.

Run typecheck, build and `bun scripts/verify-build.mjs` before handing off changes. Edit source files in `app/`, `content/` and `public/`. React Router prerenders the routes in `react-router.config.ts` for static hosting.

## Project skills

Use the [skills.sh](https://skills.sh/) CLI from the repository root. Target both agents so the CLI stores one copy in `.agents/skills/<name>` and creates a relative symlink in `.claude/skills/<name>`.

```bash
bunx skills@1.12.2 list
bunx skills@1.12.2 install --frozen-lockfile -a codex claude-code
bunx skills@1.12.2 add owner/repo --skill skill-name -a codex claude-code -y
```

Use the install command to restore locked skills. For changes, keep `skills-lock.json`, the shared skill files and the Claude symlinks together. Verify each link resolves to the matching directory in `.agents/skills/`.

## Content and privacy

- The existing RetroRehab and ReproGuide screenshots are cleared for public use. Keep owner-approved résumé-only experience in `content/resume.md` and its generated web and PDF representations. Any wider publication requires separate owner approval. Exclude these references from all other public material, including instructions, drafts, case studies, services, metadata, social links, screenshots and PR evidence. Only mention owner-approved public work. Keep excluded ventures unnamed across source, drafts, metadata, links, screenshots and review text.
- Follow the [README](README.md) for project and Writing frontmatter. Keep project claims grounded in the case studies and preserve draft status. Review all changes for public disclosure, including drafts. Verify social discussion URLs before adding them.
- Use `app/lib/services.ts` for services and FAQs and `app/lib/site.ts` for identity, contact and booking links. Keep the résumé frontmatter in sync.
- Preserve approved testimonial wording in `app/lib/testimonials.ts`. Add quotes only with written approval and use whole sentences for excerpts.
- Keep analytics opt-in and limited to the production host. Preserve the footer controls for changing consent. Use GA4 Enhanced Measurement for page views, outgoing web links and downloads.
