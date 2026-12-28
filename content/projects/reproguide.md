---
title: "ReproGuide"
summary: "A conversational assistant that helps pig farmers find answers in swine reproduction manuals, with page-level citations."
year: 2024
kind: case-study
category: professional
industry: "AgriTech"
status: "Evaluated assistant"
tags: ["Full-stack engineering","Applied AI","Cloud & DevOps"]
stack: [Python, FastAPI, LangChain, Qdrant, React, Vite, PostgreSQL, Docker, GCP]
role: AI engineer (Omdena)
results:
  - { value: "~500", label: "pages of USDA manuals searched" }
  - { value: "~90%", label: "retrieval accuracy in evaluation" }
featured: false
order: 6
image: /screenshots/reproguide.webp
imageAlt: "The ReproGuide chat screen: past chats on the left, and in the main panel an answer with numbered source documents listed under it, followed by a new question about the causes of abortion in pigs"
---

ReproGuide (built under the name FarrPro) is a chatbot for pig farmers. It lets them ask questions in plain language and get answers with pointers to the exact place in the source documentation.

## The problem

Good guidance on swine reproduction exists, but it is buried in long manuals. A farmer with a question in the middle of the day will not read hundreds of pages, and a vague answer with no source is not good enough when animal health is at stake.

## My contribution

- **Retrieval-augmented generation.** The manuals are split, embedded and stored in a Qdrant vector database. A question retrieves the most similar passages, and the language model answers from those passages only, with citations back to the document.
- **Conversation memory.** Follow-up questions keep their context.
- **The application.** I built the React interface and FastAPI backend. Farmers can sign in, return to previous conversations and follow citations back to the source. The backend authenticates requests with JWTs and stores application data in PostgreSQL.

## Deployment

Four services (nginx, API, web, chatbot) run under Docker Compose on a Google Cloud Compute Engine instance, with nginx handling TLS, Cloud SQL for PostgreSQL and a managed Qdrant for vectors. A GitHub Actions workflow handles deploys.

## Result

The assistant searches more than 500 pages of manuals. The project reported roughly 90% retrieval accuracy in its evaluation. That figure measures passage retrieval.
