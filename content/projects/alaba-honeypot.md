---
title: "Honeypot"
summary: "A defensive monitoring experiment that visualises connection attempts against SSH and web decoys on authorised infrastructure."
year: 2026
kind: public
category: personal
industry: "Defensive security"
status: "Monitoring experiment"
tags: ["Security & access control","Backend & data systems"]
stack: [Python, Paramiko, Flask, SQLite, httpx, Chart.js, uv]
role: Author
featured: false
order: 16
repo: https://github.com/abdulazeezoj/alaba-honeypot
---

I built a honeypot to study connection attempts against decoy services in an authorised environment. The dashboard brings events from both services together so I can see patterns over time.

- **SSH and web decoys.** I used Paramiko and Flask to collect interaction events from simulated services.
- **Enrichment.** Source IPs are geolocated in the background so attempts can be mapped.
- **Dashboard.** A live Chart.js dashboard backed by SQLite and a small JSON API.

The project is for defensive research on infrastructure I own or have permission to monitor.
