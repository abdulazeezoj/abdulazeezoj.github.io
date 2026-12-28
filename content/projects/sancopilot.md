---
title: "SanCopilot"
summary: "An enterprise assistant for financial consultants that searches internal documents, cites sources and helps draft client communications in Outlook."
year: 2025
kind: case-study
category: professional
industry: "Financial services"
status: "Deployed for financial consultants"
tags: ["Full-stack engineering","Applied AI","Cloud & DevOps","Security & access control"]
stack: [Python, FastAPI, React, TypeScript, PostgreSQL, AWS Bedrock, ECS, Terraform]
role: Full-stack AI engineer (contract)
results:
  - { value: "800+", label: "financial consultants served" }
  - { value: "75%", label: "less research time (reported)" }
  - { value: "~30%", label: "lower operating costs (reported)" }
featured: true
order: 1
diagram: sancopilot-flow
problem: "A financial-services firm needed its consultants to get answers from internal documents and draft content."
solution: "I built the web app, API and AWS infrastructure for a financial assistant with source citations and an Outlook add-in."
---

SanCopilot is an AI assistant for consultants at a financial-services company. It answers questions against the firm's own documents and helps draft client-facing content.

## The problem

Consultants spent a large share of their time searching internal material and rewriting it for clients. In a regulated industry the answers also have to be traceable and the assistant has to stay inside the rules: who can see which documents, and what it may and may not say.

## My role on the team

I worked as a full-stack AI engineer with the project team. I translated feedback from the business into changes to the assistant and worked across the interface, backend and infrastructure.

## Engineering decisions

- **One workflow across the stack.** I built the React and TypeScript web app as well as the API behind it, so streaming answers, source citations and permissions were designed together instead of handed between teams.
- **Chat with retrieval.** Claude models served through AWS Bedrock, grounded with Bedrock Knowledge Bases so answers come from the firm's documents rather than the model's memory.
- **Agentic orchestration.** A ReAct-style loop in the API decides when to search, read or draft, with streaming responses (Server-Sent Events) so answers appear as they are written.
- **Access control and guardrails.** Fine-grained role-based permissions across documents and features, input and output guardrails around regulated content, and RAG evaluation workflows with production monitoring.
- **Document handling.** Multi-format uploads stored in S3 and indexed for search.
- **Outlook add-in.** The assistant is also available inside Microsoft Outlook, where the consultants already work.
- **Infrastructure.** Terraform-managed AWS: containers on ECS behind a load balancer, PostgreSQL on RDS with Alembic migrations, separate dev, pre-production and production environments.

## Results

The project served more than 800 financial consultants. The team reported a 75% reduction in research time and about 30% lower operating costs. These are results for the product as a whole. The published figures do not specify the baseline or measurement period.
