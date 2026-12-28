---
title_en: MicroDuck, a walking robot in simulation
title_fr: MicroDuck, un robot qui marche en simulation
url: /work/robot-walking
---
# MicroDuck, a walking robot (in progress)
MicroDuck is a small two-legged robot. Amine is running a walking policy on it in NVIDIA Isaac Sim, for a Physical AI project. The robot's maker is credited on the project page. Tools: Python, Isaac Sim, Isaac Lab, Newton, ONNX, and a GPU machine on AWS EC2.
- Amine started from an existing policy, trained by reinforcement learning, and did not train it. The work so far is running it and understanding what goes in and out.
- The loop: the policy receives the robot's state and a motion command and produces actions, the physics engine moves the robot, and the new state feeds the next step. A small input error can become a very different pose a few steps later.
- Amine then began experimenting with a standalone version of the policy in ONNX. The order of the inputs, how actions map to joints and how often the policy is called matter as much as the model file.
- Next question: navigation. A higher-level controller could choose the command, such as a turn, while the walking policy handles balance. Amine is exploring how a learned representation of the surroundings could inform that decision.
Limits: the robot has only walked in simulation. Running it on a physical robot is a future step. How it will decide where to go is still being explored, so no model can be named for that.
