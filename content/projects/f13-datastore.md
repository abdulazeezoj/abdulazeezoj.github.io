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

I designed plugins for document ingestion, background processing and search. Keeping those parts separate makes it easier to add another source without rewriting the search service.

For hybrid search in OpenSearch, I implemented access checks in both the API and the search engine. The API checks who is making the request. The search engine filters results using the caller’s permissions.

That gives applications such as internal search tools and AI assistants a common way to retrieve documents within the user’s access rights.
