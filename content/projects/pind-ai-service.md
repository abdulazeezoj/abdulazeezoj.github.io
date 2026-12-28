---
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

A citation tells you where an answer came from. What happens when someone opens a saved answer after losing access to its source?

Access can change after a document has been indexed or a question has been answered.

## My contribution

I built the FastAPI service and the background pipeline for processing documents. The service checks access before searching and cites the passages it uses to answer a question. When it can’t find enough evidence, it says so.

I also wrote the infrastructure configuration in Terraform and automated testing and deployment with GitHub Actions.

## Status

The project is in development. Document ingestion, search and chat with citations work with synthetic data.
