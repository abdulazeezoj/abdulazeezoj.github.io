---
title: "Vegemi"
summary: "A recommendation API for an existing iOS and Android app that matches food preferences with daily nutrition targets."
kind: case-study
category: professional
industry: "FoodTech"
status: "Mobile app integration"
tags: ["Backend & data systems","Applied AI"]
stack: [Python, FastAPI, Docker]
role: AI engineer (Omdena)
featured: false
order: 7
---

I built Vegemi’s recommendation service at Omdena. The existing mobile app needed a way to suggest foods that matched a user’s preferences and nutritional goals.

## The idea

Eating well is easier when suggestions fit both your tastes and your nutritional needs. The app needed a backend that could take a user's preferences and recommend foods that also help them reach their daily recommended dietary allowances (RDA).

## What I built

- **A recommendation service.** It matches each user's preferences against daily RDA targets, using the Fineli50 nutritional dataset as the source of nutrient data.
- **A FastAPI backend, packaged in containers.** The mobile apps call it over HTTP, and Docker makes it straightforward to run the same way in development and in production.
- **Integration.** Both mobile clients use the same API. Keeping the matching logic on the server lets the two apps use the same recommendations.
