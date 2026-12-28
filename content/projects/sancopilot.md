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
solution: "I worked on the web app, API, AWS infrastructure and Outlook integration for a financial services team."
---

SanCopilot is an AI assistant for consultants at a financial-services company. It answers questions against the firm's own documents and helps draft client-facing content.

## The problem

Consultants spent a large share of their time searching internal material and rewriting it for clients. In a regulated industry the answers also have to be traceable and the assistant has to stay inside the rules: who can see which documents, and what it may and may not say.

## My role on the team

I worked on SanCopilot as a full-stack AI engineer at Intermediate Data Systems. I built the React interface and API, worked on the AWS infrastructure and integrated the assistant with Outlook. I used feedback from the project team to refine how the assistant handled requests.

## Engineering decisions

A consultant needs to know where an answer came from. I worked on retrieval, source citations and access controls so the assistant could answer from documents the consultant was allowed to read.

I implemented input and output guardrails and evaluated retrieval to check whether the assistant found relevant material. I also monitored the service in production. The Outlook add-in let consultants use the assistant while drafting a message.

## Reported results

The project served more than 800 financial consultants. The reported reduction in research time was 75%, with operating costs about 30% lower. The figures cover the whole project. The baseline and measurement period are unspecified.
