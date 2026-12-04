---
title: "Omdena PIND AI Service"
summary: "A permission-aware knowledge assistant for the PIND portal that answers from approved documents and cites its sources. I build the AI service and run its AWS delivery, in progress with Omdena."
year: 2026
kind: case-study
tags: [AI, Security]
stack: [Python, FastAPI, PostgreSQL, pgvector, LangGraph, OpenAI, Redis, AWS, Terraform, GitHub Actions]
role: AI engineer and DevOps (Omdena)
featured: true
diagram: pind-access-first
problem: "Teams across two organisations keep their knowledge in documents and records, and an AI assistant must only ever answer from what each person is allowed to read."
solution: "A permission-aware assistant that checks access on the server before any search and answers only with cited sources, deployed on AWS with Terraform and GitHub Actions. In progress with Omdena."
---

The PIND AI Service is the AI backend for a knowledge portal that Omdena is building for the PIND Foundation. The pilot connects two partner organisations, each with its own working area and private knowledge, and an assistant embedded in both portals. It is a twelve-week pilot and the work is still in progress, so this page describes what the service is designed to do and what already works, not a finished product.

I'm the AI engineer on the project and I also own DevOps: I build the service, and I set up and run how it reaches AWS.

## The problem

Each organisation keeps its knowledge in documents, briefs and project records. People need answers from that material, but not everyone is allowed to see everything, and only approved items are shared with the other organisation. An assistant that retrieves across all of it would leak documents, so the access rules have to apply before anything is retrieved.

## What the service does

- **Answers with citations.** The assistant searches before it answers and only cites passages it found in that turn. If the evidence isn't there, it says so instead of guessing or substituting another reporting period.
- **Enforces access on the server.** Identity, organisation and membership are checked before any retrieval, and the database applies row-level security. A prompt instruction is never the access control. Revoking a share blocks new retrieval straight away, including sources in saved chats.
- **Keeps documents organised and reviewed.** Folders, uploads, sharing within an organisation, sharing approved versions with a named audience in the other one, reviewer approval, archiving and an audit view.
- **Ingests in the background.** A queue-driven pipeline parses documents (PDF, Word, PowerPoint, Excel, CSV, Markdown), chunks them, embeds them and indexes them with their permissions, with retries and clear queued, processing, ready and failed states.
- **Learns from gaps.** Questions it couldn't answer are logged, without the asker's identity, so knowledge owners can see what is missing.
- **Controls cost.** Per-user and monthly token limits, a usage report, and routing to a larger model only when needed.

## Design decisions

- **Fail closed.** Anything not yet implemented, such as project-based access, denies access rather than widening it.
- **Two identities on every request.** The portal's service token and the signed-in user's token must both validate before a business route answers.
- **A written contract with the platform.** The portal owns membership and records. The service is built against a documented contract and a local stand-in, so both teams can progress independently.

## Delivery on AWS

I wrote the infrastructure as Terraform: networking, PostgreSQL, Valkey, S3, Cognito, ECR, secrets, and ECS Fargate services behind an internal load balancer. A GitHub Actions pipeline does the rest:

- **Pull requests** run linting, type checks, unit tests held to 100% coverage, and integration and end-to-end checks against a temporary Docker Compose stack.
- **A push to `main`** builds and tests one image and publishes it to ECR by commit SHA.
- **The deploy job** runs the database migrations once as a one-off ECS task, then updates the API and worker by image digest only if the migrations succeed.
- **Verification** checks through AWS that every running task uses the new image and that the load balancer reports the API healthy. If verification fails, the previous task definitions are restored.

Because a rollback does not undo migrations, each migration has to work with the release already running: add first, remove in a later release. Terraform changes are applied before a release that needs new settings, since the pipeline never runs `terraform apply`.

## How the service is built

FastAPI and Pydantic on Python 3.13, PostgreSQL with `pgvector` for search, Taskiq on Redis for the ingestion queue, and LangGraph for the chat agent, with OpenAI for embeddings and answers.

## Status

The knowledge inventory, permission-filtered search, ingestion and cited chat with saved history work end to end, on a shared dev environment. Still to come: OCR for scanned files, project-records access once the platform provides it, the feedback review workflow, and staging and production environments.

Development uses synthetic data only. The client's code and documents stay private.
