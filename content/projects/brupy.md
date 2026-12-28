---
title: "brupy"
summary: "A Python CLI that generates FastAPI and Flask projects with consistent conventions for databases, migrations, background jobs and testing."
year: 2026
kind: public
category: open-source
industry: "Developer experience"
status: "Published on PyPI"
tags: ["Developer tools","Backend & data systems"]
stack: [Python, uv, FastAPI, Flask, Jinja2, HTMX]
role: Author
featured: false
order: 8
repo: https://github.com/abdulazeezoj/brupy
demo: https://abdulazeezoj.github.io/brupy/
demoLabel: "Documentation"
---

I built `brupy` because I kept making the same decisions whenever I started a Python web project. Where should the database connection live? How should I run migrations and background jobs? I wanted a consistent starting point that I could use interactively or reproduce in CI.

```bash
uvx brupy
```

## What you can choose

- **Framework:** FastAPI or Flask.
- **Template:** a Hello World starter, a REST API, or a full-stack app rendered on the server with Jinja2 and HTMX (optionally styled with Tailwind CSS).
- **Extras for the richer templates:** a database, an ORM, Alembic migrations, a background worker and Redis.
- **Project hygiene:** optional Dockerfile, git initialisation and dependency install with `uv`.

Every prompt has a matching flag, so the same command runs non-interactively in scripts and CI. It also remembers your last choices as the next defaults.

## Details I care about

- **One opinionated layout.** Fixed entrypoints, one file per resource, shared infrastructure under `core/`, borrowed from Next.js, so every generated project looks familiar.
- **Ready for AI coding agents.** Generated projects include `AGENTS.md` and a catalogue of library-specific agent skills for exactly the stack that was chosen, and a `brupy` skill that teaches an agent to drive the CLI.
- **Tested and documented.** The project has automated tests, CI, a documentation site and a changelog. I published the CLI on [PyPI](https://pypi.org/project/brupy/).

I wrote about [designing brupy for humans and coding agents](/blog/designing-brupy/) and why I made those choices.
