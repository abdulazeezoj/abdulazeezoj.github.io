---
title: "Did the Transformer improve my traffic signal simulation?"
summary: "What a rules-only comparison taught me about evaluating MaHanya, a SUMO traffic signal simulation."
date: 2026-12-27
tags: [machine-learning, evaluation, sumo]
cover:
  path: "/blog/maihanya-transformer-vs-rules.jpg"
  mobile: "/blog/maihanya-transformer-vs-rules-small.webp"
  alt: "Illustration of a four-way junction with a few cars waiting at traffic lights."
---

My traffic signal simulation did better than a fixed timer in some comparisons. That was worth knowing, but it didn’t answer the question I cared about: did the selected Transformer model help, or would the rules have done just as well?

I built [MaHanya](https://github.com/abdulazeezoj/maihanya) for my Computer Science final-year project at Ahmadu Bello University. I used Sapon Under-bridge Junction in Abeokuta as the reference for a SUMO simulation. The traffic counts were synthetic. These are simulation results, not measurements from the road.

## The model suggests. The scheduler decides.

The Transformer reads a sequence of traffic states and recommends which approach should go next. It doesn’t control the signal directly. The scheduler applies constraints such as minimum green time and clearance between phases, and handles emergency-vehicle priority.

The controller also uses demand-aware rules. When an approach is clear and vehicles are waiting elsewhere, those rules can recommend giving the waiting traffic a turn. That matters because beating a fixed timer could come from responding to queues, whether or not there’s a model.

## Compare it with the system you’d build without the model

I compared the controller using the selected Transformer checkpoint with a demand-aware rules-only version on the same arrival schedules. In the reported peak runs, both recorded about **151.4 seconds of average waiting plus entry delay** and **71.1 seconds of average emergency journey time**. The results also matched on those measures off-peak: 14.9 seconds of average waiting plus entry delay and 29.2 seconds of average emergency journey time. The [control assessment](https://github.com/abdulazeezoj/maihanya/blob/main/docs/CONTROL_ASSESSMENT.md) includes the runs, the other baselines, and the limitations.

The comparison with fixed timing also needs some context. The 40-second fixed-time baseline had lower average delay on three of the four peak schedules. The demand-aware controller performed much better on the schedule with strongly uneven demand, which brought its overall peak average below that baseline.

That doesn’t mean a model couldn’t help. It means I didn’t measure an added benefit from the selected Transformer model in those runs. A comparison against only the fixed timer would have missed that distinction.

If I were choosing what to validate next, I’d start with the rules-only controller and better field observations, not a larger model. The next question is whether the advantage holds under traffic conditions closer to what actually happens at Sapon.
