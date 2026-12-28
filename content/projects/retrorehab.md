---
title: "RetroRehab"
summary: "A browser-based rehabilitation platform that uses a camera to track movement and control games in real time."
kind: case-study
category: professional
industry: "HealthTech"
status: "Deployed on AWS"
tags: ["Full-stack engineering","Applied AI","Computer vision","Cloud & DevOps"]
stack: [MediaPipe, AWS EC2, Application Load Balancer]
role: AI engineer (Omdena)
results:
  - { value: "<100 ms", label: "latency (reported)" }
  - { value: "60%", label: "better patient adherence (reported)" }
featured: true
order: 4
image: /screenshots/retrorehab.webp
imageAlt: "RetroRehab's Kangaroo game: the player's webcam image with a kangaroo that follows their movement, a star to collect, and a timer and star score at the top"
problem: "Tracking rehabilitation movement meant wearable sensors."
solution: "I built the browser interface and real-time tracking so patients can control rehabilitation games with an ordinary camera."
demo: https://games.retrorehab.io
---

RetroRehab is a browser-based rehabilitation platform built during my time at Omdena. Patients move, a camera watches, and the game responds. You can try the product at [games.retrorehab.io](https://games.retrorehab.io).

## The problem

Rehabilitation depends on patients repeating exercises correctly and consistently. Measuring movement usually means wearable sensors, which cost around $300 per patient, and exercises that feel like chores are the ones people stop doing.

## What I built

- **Body tracking from a normal camera.** Real-time pose tracking with MediaPipe replaces the wearable sensors entirely.
- **Real-time interaction.** I designed the tracking-to-game loop so the game responds as the patient moves.
- **Games as the interface.** I built the browser front end as well as the tracking, so the tracked movement drives the game and the exercise is the play.
- **Deployment.** I deployed the platform on AWS EC2 behind an Application Load Balancer.

## Results

The project reported latency below 100 ms and a 60% improvement in patient adherence. The measurement period and comparison group are unavailable here.
