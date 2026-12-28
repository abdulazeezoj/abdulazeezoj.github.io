---
draft: true
title: "Omdena PIND AI Service"
summary: "A knowledge assistant for the PIND Foundation that checks access before searching documents and cites its sources."
year: 2026
kind: case-study
category: professional
industry: "Development organisations"
status: "In development"
tags: ["Backend & data systems","Applied AI","Cloud & DevOps","Security & access control"]
stack: [Python, FastAPI, PostgreSQL, pgvector, LangGraph, OpenAI, Redis, AWS, Terraform, GitHub Actions]
role: AI engineer (Omdena)
featured: false
order: 5
diagram: pind-access-first
---

I work on the AI service for a knowledge portal that Omdena is building for the PIND Foundation. My role covers the backend and deployment on AWS.

## The problem

When someone loses access to a shared document, a search must respect that change even if the document is already indexed.

## My contribution

I built the FastAPI service to check permissions on the server before each search. Revoking a share blocks new retrieval from that source. I also worked through what should happen to saved answers when access changes. A citation alone can’t establish permission to read the source.

I put document processing in a background queue with retries. A failed job can be retried independently of the person’s search.

I used Terraform for the AWS infrastructure and GitHub Actions to automate delivery. The pipeline verifies each release and rolls back to the previous version if verification fails.

## Status

The project is in development. Document ingestion, search and chat with citations work with synthetic data.
