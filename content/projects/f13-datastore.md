---
title: "F13 Datastore"
summary: "A self-hostable data platform that lets applications search documents across multiple systems while keeping each organisation’s data separate."
year: 2026
kind: case-study
category: professional
industry: "Enterprise software"
status: "Self-hosted data platform"
tags: ["Backend & data systems","Security & access control"]
stack: [FastAPI, OpenSearch, RabbitMQ, Celery, RustFS, Keycloak]
role: Full-stack AI engineer (contract)
featured: true
order: 2
diagram: f13-isolation
problem: "Teams need to search across systems without exposing one customer’s records to another."
solution: "I built a data platform with modular ingestion, hybrid search and access checks at the API and search layers."
---

I built F13 Datastore for an enterprise software company. It lets teams connect several document sources and search them from one place. An internal search tool, a customer portal or an AI assistant can use the same platform.

## The problem

A retrieval pipeline is only as trustworthy as the store behind it. Enterprise customers have documents in many systems, many tenants share the same platform, and one leaked document across a tenant boundary is a serious incident. The platform has to ingest from external sources, make content searchable several ways, and enforce access control on every request, and it has to be something a customer can host themselves.

## What I built

- **A modular plugin architecture.** Connector, ingestion and retrieval plugins keep external-source synchronisation, custom document processing and search strategies separate and replaceable.
- **Flexible search.** Text, keyword, vector and hybrid search over OpenSearch, so retrieval can be tuned to the kind of content and question.
- **Asynchronous ingestion.** Synchronisation and processing run as background work through RabbitMQ and Celery, with RustFS for object storage.
- **Authorization-scoped access.** Every API and search operation runs within the caller's permissions.

## Tenant and document isolation

Isolation is enforced in layers rather than in one place:

- Keycloak issues identities; the API validates JWTs over OIDC.
- Role-based access control decides what a caller may do.
- Cross-tenant reference checks stop a request in one tenant from pointing at another tenant's data.
- Document-level access control lists decide which documents a caller may see.
- OpenSearch document-level security applies the same rules inside the search engine, so a query cannot return what the caller is not allowed to read.

## What the platform supports

Customers can host the platform themselves and add a connector without rewriting the search service. Checking permissions in both the API and the search engine reduces the risk that a mistake in one layer exposes a document.
