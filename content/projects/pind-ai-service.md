---
draft: true
title: "Omdena PIND AI Service"
summary: "A permission-aware knowledge assistant for the PIND portal that answers from approved documents and cites its sources. I build the AI service and run its AWS delivery, in progress with Omdena."
year: 2026
kind: case-study
tags: [AI, Security]
stack: [Python, FastAPI, PostgreSQL, pgvector, LangGraph, OpenAI, Redis, AWS, Terraform, GitHub Actions]
role: AI engineer (Omdena)
featured: true
order: 4
diagram: pind-access-first
problem: "Teams across two organisations keep their knowledge in documents and records, and an AI assistant must only ever answer from what each person is allowed to read."
solution: "A permission-aware assistant that checks access on the server before any search and answers only with cited sources, deployed on AWS with Terraform and GitHub Actions. In progress with Omdena."
---

The PIND AI Service is the AI backend for a knowledge portal that Omdena is building for the PIND Foundation. The pilot connects two partner organisations, each with its own private knowledge, and an assistant embedded in both portals. The work is still in progress, so this page describes what the service is designed to do and what already works.

I'm the AI engineer on the project, working as a contractor through Omdena, and I also own DevOps: I build the service and run how it reaches AWS.

## The problem

Each organisation keeps its knowledge in documents, briefs and project records, and only approved items are shared with the other. An assistant that searched across all of it would leak documents, so access rules have to apply before anything is retrieved.

## What I built

- **Answers that cite their sources.** The assistant searches before it answers, cites only passages found in that turn, and says so when the evidence isn't there.
- **Access enforced on the server.** Identity, organisation and membership are checked before any retrieval, with row-level security in the database. A prompt instruction is never the access control, and revoking a share blocks new retrieval straight away.
- **A background ingestion pipeline.** Documents are parsed, chunked, embedded and indexed with their permissions, with retries and clear job states.
- **Cost and quality controls.** Per-user and monthly token limits, a usage report, and logging of unanswered questions without the asker's identity.

## Delivery on AWS

I wrote the infrastructure as Terraform (ECS Fargate, PostgreSQL, Valkey, S3, Cognito, ECR) and built the GitHub Actions pipeline. Pull requests run linting, type checks and tests. A push to `main` publishes one image by commit SHA, runs database migrations as a one-off task, deploys by image digest, verifies the release through AWS, and restores the previous version automatically if verification fails.

## Status

Search, ingestion and cited chat with saved history work end to end. Still to come: OCR for scanned files, project-records access once the platform provides it, and the feedback review workflow.

Built with FastAPI, PostgreSQL with `pgvector`, Taskiq on Redis, LangGraph and OpenAI. Development uses synthetic data only, and the client's code and documents stay private.
