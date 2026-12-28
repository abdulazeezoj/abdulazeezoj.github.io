---
title: "GridScope (SurplusMap)"
summary: "An Omdena project that detects power infrastructure in satellite imagery and serves predictions through a serverless API."
year: 2022
kind: public
category: open-source
industry: "Energy"
status: "Omdena challenge"
tags: ["Applied AI","Computer vision","Cloud & DevOps"]
stack: [Python, YOLOv5, AWS Lambda, ECR, SAM, GitHub Actions, Streamlit]
role: Contributor (Omdena challenge)
featured: false
order: 12
repo: https://github.com/abdulazeezoj/gridscope
---

Mapping a country's power grid by hand is slow. I contributed to this Omdena challenge to identify grid infrastructure in India from satellite imagery. The training and deployment work below describes the team’s project.

## Data

Locations scraped from OpenStreetMap and Wikipedia were used to download satellite tiles at several zoom levels. The tiles were split into 768 and 1024 pixel images, stripped of georeferencing, and labelled with three classes: pylon, substation and power station.

## Model evaluation

YOLOv5 object detection, trained from pretrained large and extra-large checkpoints. The larger model reached about 74% mAP at IoU 0.5, with roughly 73% precision and 73% recall.

## Serverless demo

The trained models are served by a serverless API: the model is packaged in a Docker image on AWS ECR, run on AWS Lambda, described as infrastructure-as-code with AWS SAM, and built, tested and deployed by GitHub Actions. A client posts a base64 image, picks a model and a confidence threshold, and receives bounding boxes, confidences and labels. The team built a small Streamlit demo. The reported metrics describe model evaluation on the project dataset.
