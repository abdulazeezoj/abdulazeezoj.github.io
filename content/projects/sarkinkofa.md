---
title: "SARKINkofa"
summary: "A command-line tool that detects vehicles and recognises number plates in images using YOLOv8 and OpenCV."
year: 2023
kind: public
category: open-source
industry: "Transport"
status: "Command-line tool"
tags: ["Applied AI","Computer vision","Developer tools"]
stack: [Python, YOLOv8, OpenCV, Poetry]
role: Author
featured: false
order: 13
repo: https://github.com/abdulazeezoj/sarkinkofa
---

*Sarkin kofa* is Hausa for "gatekeeper". I built the project to detect vehicles and recognise their number plates, with checkpoints, toll gates and parking lots in mind. I packaged the models as a CLI so someone can process a batch of images without opening a training notebook.

Point the `sarkinkofa-fs` command at a folder of images and it writes the recognised results to another, with a verbose mode and shell completion. It installs with `pip` or Poetry straight from the repository, and the repo includes demo material for both folder and stream input, plus the notebooks used to train the plate-detection and recognition models.
