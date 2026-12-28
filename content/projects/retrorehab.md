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
imageAlt: "A still from RetroRehab’s Kangaroo game showing the player behind the game graphics, a kangaroo, a star, a timer and the score."
problem: "Tracking rehabilitation movement meant wearable sensors."
solution: "At Omdena, I worked on the browser interface and real-time movement tracking for RetroRehab."
demo: https://games.retrorehab.io
---

I worked on RetroRehab as an AI engineer at Omdena. My role covered the browser interface, movement tracking and deployment.

## The problem

The challenge was to make the game respond to movement in real time using an ordinary camera.

## My contribution

I used MediaPipe to track body movements from a camera and connected the tracking to the browser game. In the Kangaroo game, the player’s movement controls the kangaroo as it collects stars.

I deployed the application on AWS EC2 behind an Application Load Balancer.

## Reported results

The project reported latency below 100 ms and a 60% improvement in patient adherence. The available figures don’t specify the comparison group or measurement period.
