---
draft: true
title: "Monovella"
summary: "A pre-launch women's health platform connecting cycle tracking, specialist consultations and laboratory results in one patient-owned care plan."
year: 2026
kind: case-study
tags: [Health, "Web", Security]
stack: [Python, FastAPI, TypeScript, React Router, PostgreSQL, Redis, Docker]
role: CTO
featured: true
order: 5
placeholder: false
problem: "Patients need continuity between everyday health tracking, specialist consultations and laboratory results instead of disconnected records."
solution: "A connected-care web application with a FastAPI backend, FHIR-aligned clinical records, verified providers and protected care workflows."
---

Monovella is a women's health product for Nigeria. As CTO, I led the technical development of its MVP, from product architecture and full-stack implementation to deployment and testing.

## The problem

Health tracking, consultations and laboratory testing often happen in separate systems. Monovella was designed to connect them, with the clinical context and resulting care plan kept together rather than relying on patients to carry information between providers.

## What I built

- **Patient experience.** A responsive web application for cycle and symptom tracking, finding and booking verified clinicians, and accessing consultation outcomes and lab results.
- **Clinical workflows.** Specialist scheduling, consultation notes, prescriptions, lab requests and results connected through a patient-owned care plan, using FHIR-aligned clinical data structures.
- **Laboratory workflows.** Test availability, bookings and result uploads, with notifications connecting the patient and requesting specialist.
- **Secure access.** Provider verification, role-based access, consent and auditability for sensitive health information.
- **Full-stack architecture.** A TypeScript and React Router web PWA, backed by FastAPI, PostgreSQL and Redis, with background processing and integrated payment flows.
- **Engineering delivery.** Docker-based local, test, staging and production environments, database migrations, automated checks and deployment workflows.

## Status

The MVP was built and deployed to staging and production for testing and launch preparation. Public launch and adoption had not been completed during my involvement.
