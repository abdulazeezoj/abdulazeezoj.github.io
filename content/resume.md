---
name: "Abdulazeez Jimoh"
headline: "Full-Stack AI Engineer"
location: "Abeokuta, Nigeria"
email: "abdulazeezojimoh@gmail.com"
linkedin: "linkedin.com/in/abdulazeez-oj"
github: "github.com/abdulazeezoj"
---

## Professional Summary

Full-Stack AI Engineer with 5+ years of experience building products end to end across financial services, health technology, agriculture, and enterprise SaaS. Experienced in Python, FastAPI, TypeScript, React, RAG, agent workflows, computer vision, multi-tenant systems, and production infrastructure on AWS, Azure, and GCP.

## Core Skills

**AI applications, RAG & agents:** OpenAI, Anthropic Claude, Amazon Bedrock, LangChain, LangGraph, RAG, agent workflows, OpenSearch, Qdrant, Azure AI Search

**Computer vision & ML:** PyTorch, TensorFlow, YOLOv8, YOLOv5, MediaPipe, OpenCV, ONNX, Roboflow, LabelImg

**Full-stack, cloud & delivery:** Python, TypeScript, FastAPI, React, Next.js, Node.js, PostgreSQL, pgvector, MongoDB, Redis, RabbitMQ, Celery, AWS, Azure, GCP, Terraform, Docker, GitHub Actions, GitLab, CI/CD, Keycloak, Cognito, RBAC

## Professional Experience

### Omdena | Remote, United States ::: Nov 2026 – Present

*AI Engineer and DevOps, Contract*

- Building the PIND AI Service, a permission-aware, source-grounded knowledge assistant for a client's programme portal, using FastAPI, PostgreSQL with pgvector, LangGraph, Taskiq/Redis, and OpenAI. Answers cite only passages found in the turn and say so when evidence is missing.
- Enforced access on the server before any retrieval, with two-token Cognito validation, membership lookup, organization and document-level permissions, and PostgreSQL row-level security; revoking a share blocks new retrieval immediately.
- Built the queue-driven ingestion pipeline (parsing, chunking, embedding, permission-tagged indexing) with retries and clear job states, plus per-user and monthly token limits and question analytics.
- Provisioned the AWS environment with Terraform (ECS Fargate, PostgreSQL, Valkey, S3, Cognito, ECR) and built the GitHub Actions pipeline: tests, image publishing by commit SHA, one-off migration task, digest-pinned deploys, and automatic rollback when verification fails.

### Vectuan.ai | Remote ::: Mar 2026 – Present

*Full-Stack AI Engineer, Contract*

- Built F13 Datastore, a self-hostable, multi-tenant document intelligence platform for enterprise RAG pipelines using FastAPI, OpenSearch, RabbitMQ/Celery, RustFS, and Keycloak.
- Developed modular connector, ingestion, and retrieval plugins for external-source synchronization, custom document processing, authorization-scoped access, and text, keyword, vector, and hybrid search.
- Implemented tenant and document isolation across API and search operations using Keycloak JWT/OIDC validation, RBAC, cross-tenant reference checks, document ACLs, and OpenSearch document-level security.

### Monovella | Nigeria ::: 2026

*Chief Technology Officer (CTO)*

- Led product architecture and full-stack development of a pre-launch women's health MVP, connecting cycle tracking, consultations, lab requests and results in patient-owned care plans.
- Built a React Router/TypeScript web PWA and FastAPI backend with PostgreSQL, Redis, FHIR-aligned records, consent, role-based access, payment integration and Docker-based deployments.

### Intermediate Data Systems | Remote, South Africa ::: May 2024 – Feb 2026

*Full-Stack AI Engineer, Contract*

- Built and deployed SanCopilot, an AWS Bedrock-based internal copilot used by more than 800 financial consultants for product questions, document-grounded workflows, and content drafting.
- Designed and implemented the supporting AWS infrastructure using ECS, RDS PostgreSQL, Bedrock Knowledge Bases, and persistent conversation state.
- Implemented input and output guardrails, RAG evaluation workflows, production monitoring, and integration with Microsoft Outlook.

### Omdena | Remote, United States ::: Jul 2021 – Apr 2024

*AI Engineer, Contract / Project-Based*

- ReproGuide, AgriTech: Built a citation-grounded RAG assistant for searching more than 500 pages of US Pork Center of Excellence manuals using React, FastAPI, Qdrant, Nginx, and GCP Compute Engine.
- RetroRehab, HealthTech: Built a browser-based rehabilitation platform with real-time MediaPipe body-movement tracking and deployed it on AWS EC2 behind an Application Load Balancer.
- Vegemi, FoodTech: Built a containerized FastAPI recommendation service for a live iOS and Android application, matching user preferences against daily RDA targets using the Fineli50 nutritional dataset.

## Education

### Ahmadu Bello University, Zaria, Nigeria ::: Sep 2022 to Nov 2026

*B.Sc. Computer Science (academic work completed; final results and transcript pending)*
