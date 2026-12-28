---
title_en: SUMO Agent Studio
title_fr: SUMO Agent Studio
url: /work/sumo-agent-studio
---
# SUMO Agent Studio (internal project at Autonomous Reply)
You describe the traffic you want in a sentence, and agents build, check and run the simulation in Eclipse SUMO, the open-source traffic simulator. Built with LangGraph, LangChain, FastAPI, Next.js and deck.gl. It is a working demonstrator.
- Separate stages for the network, the traffic, the sensors and the configuration. Asking for more traffic does not touch the network, so two runs stay comparable.
- A router instead of a supervisor. A supervisor that keeps calling agents in a loop is slow, expensive and hard to explain. Amine replaced it with a router that reads the message once and makes one plan. Without an AI key, keyword rules take over, so the demo works offline.
- SUMO has the last word. It loads every scenario and runs it for one second before anyone sees it. If that fails, the error goes back once to the stage that most likely caused it. This proves that SUMO can read the scenario, not that the traffic is realistic.
- Vehicles move on a live map in the browser, then the results name the roads that were queueing. Example: a 4 by 4 rush-hour grid over 900 simulated seconds gave 299 completed trips, an average travel time of 1 min 58 s, an average delay of 55 s and an average speed of 26 km/h.
Limit: calibration against real traffic counts is only a labelled demonstration in the studio. The calibration Amine automated at Nokia Bell Labs is not connected to it.
