---
title: "F13 Datastore"
summary: "A self-hostable data platform that lets applications search documents across multiple systems while keeping each organisation’s data separate."
year: 2026
kind: case-study
category: professional
industry: "Enterprise software"
status: "Self-hostable data platform"
tags: ["Backend & data systems","Security & access control"]
stack: [FastAPI, OpenSearch, RabbitMQ, Celery, RustFS, Keycloak]
role: Full-stack AI engineer (contract)
featured: true
order: 2
diagram: f13-isolation
problem: "Teams need to search across systems without exposing one customer’s records to another."
solution: "At Vectuan.ai, I worked on document ingestion, hybrid search and access control across the API and search engine."
---

I worked on F13 Datastore at Vectuan.ai as a full-stack AI engineer. It’s a self-hostable platform for searching documents across different systems.

## The problem

Two people can search for the same thing and be entitled to different results. A search service needs to account for both the organisation a person belongs to and which documents they can read.

## My contribution

I separated connectors, ingestion and retrieval into plugins. A team can add a document source without rewriting search, or change how it ranks results without rebuilding the connector.

I implemented access checks in the API and in OpenSearch. The API checks the caller’s organisation and permissions. The search engine applies document-level restrictions again, so a query that misses a filter still has a second check.

The platform supports hybrid search across multiple sources. Each organisation can host it and use it for internal search or as the document layer behind an assistant.
