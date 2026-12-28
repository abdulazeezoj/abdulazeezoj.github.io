---
title: "SLIMS"
summary: "A web application for recording and reviewing student internships, with supervisor feedback and printable logbooks."
year: 2026
kind: case-study
category: product
industry: "Education"
status: "Student logbook application"
tags: ["Full-stack engineering","Backend & data systems"]
stack: [Next.js, React, Prisma, Better Auth, BullMQ, Tailwind CSS, shadcn/ui]
role: Author
featured: false
order: 10
---

SIWES (the Students' Industrial Work Experience Scheme) requires 24 weeks of industrial training, recorded in a handwritten logbook that supervisors then sign. I built SLIMS to explore how students, supervisors and the SIWES unit could share a record of the work and its reviews.

## Intended workflow

- **Students** record daily activities, attach diagrams, and generate a print-ready physical logbook on demand.
- **Industry supervisors** give feedback through an email link, with no account to create.
- **School supervisors** follow progress remotely, and the application timestamps each review.
- **The SIWES unit** can search training records and trace the reviews behind each entry.

## Under the hood

I built the web interface in Next.js and React, used Prisma for data and Better Auth for sign-in, and moved document export and cleanup into BullMQ background jobs so the user can continue working. I documented the product idea, feature list, database schema and architecture.
