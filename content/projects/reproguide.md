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
featured: true
order: 3
problem: "Farmers needed to find a specific answer across hundreds of pages of manuals."
solution: "I built the web interface and API for an assistant that links each answer to the relevant page."
image: /screenshots/reproguide.webp
imageAlt: "The ReproGuide chat screen: past chats on the left, and in the main panel an answer with numbered source documents listed under it, followed by a new question about the causes of abortion in pigs"
---

I worked on ReproGuide at Omdena. The project, developed under the name FarrPro, helps pig farmers find relevant passages in swine reproduction manuals.

## The problem

A farmer with a specific question might have to search hundreds of pages for an answer. The assistant links to the page where the farmer can read the original guidance.

## My contribution

I built the React interface and FastAPI backend. I worked on sign-in, conversation history and the retrieval workflow that links answers to pages in the manuals.

I used Qdrant to retrieve relevant passages and PostgreSQL to keep conversation history. This lets a farmer ask a follow-up question and check the source of the answer. The team deployed the application on Google Cloud.

## Result

The project reported roughly 90% retrieval accuracy in its evaluation of passage search across about 500 pages of manuals. That figure describes retrieval of relevant passages.
