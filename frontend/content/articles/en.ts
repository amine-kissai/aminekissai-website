import type { Article } from "./types";

const reply = "https://www.reply.com/autonomous-reply/fr/";

export const en: Record<string, Article> = {
  "system-validation-assistant": {
    title: "Turning requirements into simulation tests",
    description: "How AI agents take a vehicle requirement, run it in simulation and give a verdict.",
    context: "Autonomous Reply",
    intro:
      "A language model can easily write a convincing description of a test. But when does the clock start? What counts as a response? How long is too long? Those questions shaped the System Validation Assistant.",
    tools: "Python, LangGraph, IPG CarMaker, MATLAB, Simulink",
    alt: "A desk screen showing a workflow of connected steps, in front of a workshop with a small mobile robot",
    sections: [
      {
        title: "One supervisor, four specialists",
        text: [
          "The engineer describes what to check in a conversation. A supervisor agent hands each part of the work to the right specialist.",
        ],
        steps: [
          ["Find the requirement", "The first agent looks up the requirement the engineer is asking about."],
          ["Write the scenario", "The second turns it into a test scenario."],
          ["Run the simulation", "The third runs that scenario in IPG CarMaker."],
          ["Give a verdict", "The fourth reads the result and says whether it passed or failed."],
        ],
      },
      {
        title: "An example: braking on ice",
        text: [
          "Take a requirement that says the car must stop within 50 metres. The assistant tested it at 60 km/h on ice, with a grip of only 0.2. The verdict was a fail, and it can be traced back to the requirement it came from.",
        ],
      },
      {
        title: "A finished run isn't an answer",
        text: [
          "Each stage answers a different question. Can the scenario be built? Did the simulation finish? Does the recorded behaviour meet the condition?",
          "The simulator might finish normally while the signal needed to judge the car is missing. Calling that a failure would send an engineer looking in the wrong place. Telling an execution problem from a failed check is one of the most useful lessons I took from this work.",
        ],
      },
      {
        title: "When the requirement leaves something out",
        text: [
          "In a related project, I used language models to turn software requirements into MATLAB and Simulink test cases. I think of a test as initial conditions, an input to apply, and an observation that can settle the question.",
          "If the requirement doesn't give the allowed delay, a number made up by the model would quietly become a new engineering requirement. The useful output there is a draft test, with the missing decision made visible.",
        ],
      },
      {
        title: "What was hard",
        text: [
          "The tools were hard to make. An agent only acts through the tools it's given, so the whole chain depends on them.",
          "The small language model that ran locally was the other difficulty. Sometimes it just didn't work correctly.",
        ],
      },
    ],
    reply: { label: "Read the article on reply.com, in French", url: `${reply}system-validation-assistant` },
  },
  "multi-agent-v-cycle": {
    title: "Multi-agent V-cycle: AI support, with engineers in control",
    description: "How AI agents can support safety-critical engineering, from requirements to validation.",
    context: "Autonomous Reply",
    intro:
      "The V-cycle is the path a safety-critical system follows, from requirements to design, then testing and validation. I built agents that support each step while engineers keep the decisions.",
    tools: "Multi-agent system, human oversight",
    alt: "A robotic arm placing a brass part, with a workflow diagram on a screen behind it",
    sections: [
      {
        title: "What slows the V-cycle down",
        steps: [
          ["Long cycles", "It takes a long time to get from a requirement to a validated system."],
          ["Heavy documentation", "Every step produces documents to write, read and keep up to date."],
          ["Weak traceability", "It is hard to follow one requirement all the way to its test."],
          ["Late feedback", "Problems often appear at the end, when they are harder to fix."],
        ],
      },
      {
        title: "Where the agents come in",
        text: [
          "Agents support each step of the cycle, from requirements to design, testing and validation. The platform isn't tied to a single tool vendor.",
          "In safety-critical work, an AI shouldn't have the last word. Engineers are involved at every step, and the decisions stay with them.",
        ],
      },
    ],
    reply: {
      label: "Read the article on reply.com",
      url: `${reply}multi-agent-v-cycle-human-centric-safety-critical-engineering`,
    },
  },
  "sumo-agent-studio": {
    title: "From a sentence to a running traffic simulation",
    description: "SUMO Agent Studio builds, checks and runs a traffic simulation from a description.",
    context: "Autonomous Reply, internal project",
    intro:
      "Eclipse SUMO is the standard open-source tool for simulating traffic, vehicle by vehicle. It is also a stack of XML files that all have to agree. In SUMO Agent Studio, you describe the traffic you want and agents write the files.",
    tools: "LangGraph, LangChain, FastAPI, Next.js, Eclipse SUMO, deck.gl",
    alt: "Drawing of city streets seen from above at night, with small cars and one route highlighted in gold",
    sections: [
      {
        title: "A small edit can change the experiment",
        text: [
          "Take a four-way junction and increase the traffic arriving from the east. That sounds like one change. Rebuild the whole junction in response and you risk changing the geometry too, and the two runs are no longer comparable.",
          "So the network, the traffic, the sensors and the configuration are separate stages. If you only ask for more traffic, the network isn't touched.",
        ],
      },
      {
        title: "One decision, not a debate",
        text: [
          "The first version of this kind of system tends to grow a supervisor: an agent that keeps calling other agents until it decides it is done. That loop is slow, expensive, and hard to explain when it picks the wrong worker twice.",
          "I replaced it with a router that reads the message once and decides what to do. “Build a 4×4 grid with 800 vehicles per hour, then run it and show the results” becomes one plan. With no AI key at all, simple keyword rules take over, so the demo still works offline.",
        ],
      },
      {
        title: "SUMO has the last word",
        text: [
          "A route can look perfectly plausible in XML and still use a road that doesn't exist. So SUMO loads every scenario and runs it for one second before anyone sees it. If that fails, the error goes back once to the stage that most likely caused it.",
          "Passing that check proves that SUMO can read the scenario. Whether the traffic is realistic is a separate question.",
        ],
      },
      {
        title: "Then the numbers",
        text: [
          "Vehicles move on a live map in the browser. When the run ends, the results appear even if nobody asked. One rush-hour grid, four streets by four, run for 900 simulated seconds, came back like this:",
        ],
        table: {
          head: ["Measure", "Result"],
          rows: [
            ["Completed trips", "299"],
            ["Average travel time", "1 min 58 s"],
            ["Average delay", "55 s"],
            ["Average speed", "26 km/h"],
          ],
        },
        after: [
          "A table then names the roads that were actually queueing. That is the moment the demo stops being a chatbot and becomes a traffic model you can argue with.",
        ],
      },
      {
        title: "What isn't done",
        text: [
          "It is a working demonstrator. Calibration, which tunes the simulation to match real traffic counts, is only a labelled demonstration there. I did automate that kind of calibration in Python at Nokia Bell Labs, but it isn't connected to the studio.",
        ],
      },
    ],
  },
  "traffic-simulation-copilot": {
    title: "Giving a local language model a SUMO manual",
    description: "An assistant that looks up the SUMO documentation before answering, with a local language model.",
    context: "Nokia Bell Labs, 2023 to 2024",
    intro:
      "Imagine asking how to count the cars on a road. Do you want the cars there right now, or the ones that passed in the last minute? Both sound like traffic counts, and they lead to different parts of the manual.",
    tools: "Python, LangChain, Chroma, Ollama, Eclipse SUMO",
    alt: "Drawing of a road seen from above. A bracket counts the cars on it now, and a dashed line counts those that cross it",
    caption: "Two ways to count cars, and two different answers.",
    sections: [
      {
        title: "Asking without knowing the right word",
        text: [
          "That ambiguity made SUMO, an open-source traffic simulator, an interesting place for a documentation assistant. I wanted to ask questions in the language of a traffic problem, even when I didn't know the exact name of the feature I needed.",
        ],
      },
      {
        title: "How it answers",
        steps: [
          ["Index", "The documentation is split into passages, stored by meaning in Chroma."],
          ["Search", "The copilot finds the passages closest to the question, even when the words differ."],
          ["Answer", "A language model running locally with Ollama answers from those passages."],
        ],
        after: ["The documentation sits in its own index, so it can change without training a new model."],
      },
      {
        title: "When the answer is wrong",
        text: [
          "I first read what the search returned. If every passage describes cars present on a road, the model has little to say about cars crossing a point. Then I look at how the question was phrased, and whether the right section survived the split.",
          "If the right passage is already there, the problem is how the model used it. That separation is what I value most about the design. I can inspect the evidence before deciding which part needs work.",
        ],
      },
      {
        title: "Beyond questions",
        text: [
          "I also built LangGraph agents that generate traffic scenarios with local models, and automated the calibration of traffic models in Python.",
        ],
      },
    ],
  },
  "robot-walking": {
    title: "Getting MicroDuck to walk in simulation",
    description: "Running a walking policy on a small two-legged robot in NVIDIA Isaac Sim.",
    context: "In progress",
    intro:
      "MicroDuck is a small two-legged robot. The first challenge was getting the policy, the robot and the physics engine to agree on what a step means.",
    tools: "Python, NVIDIA Isaac Sim, Isaac Lab, Newton, ONNX, AWS EC2",
    alt: "A small two-legged robot looks at a traffic cone, with a dashed path curving around it to a flag",
    caption: "Concept image: Reply. Robot: Pollen Robotics.",
    sections: [
      {
        title: "Starting with walking",
        text: [
          "I wanted a robot I could use to study how a machine decides where to go. Before navigation, I needed a way to make it move. So I started from an existing policy, trained by reinforcement learning, and concentrated on running it and understanding what goes in and out.",
          "The simulator runs on a GPU machine on AWS. I started in the Isaac Sim interface, then moved to Python to control the simulation and the robot.",
        ],
      },
      {
        title: "One step through the loop",
        text: [
          "The policy receives the state of the robot and a motion command. It produces actions, the physics engine moves the robot, and the new state feeds the next step. A small error at the input can come back as a very different pose a few steps later.",
          "I then began experimenting with a standalone version of the policy, in ONNX. The model file is only one part of it. I also need to know the order of the inputs, how actions map to joints and how often the policy is called.",
        ],
      },
      {
        title: "Where walking ends and navigation begins",
        text: [
          "The next question is how to choose the command. If an obstacle appears, a higher-level controller could ask for a turn while the walking policy handles balance. I'm exploring how a learned representation of the surroundings could inform that decision.",
          "All of this is in simulation so far. Running it on a physical robot is a future step.",
        ],
      },
    ],
  },
  "hermes-agents": {
    title: "When should an AI assistant act?",
    description: "Two personal assistants on Telegram, and the rules that decide when they may act.",
    context: "Personal project, working prototype",
    intro:
      "I built two assistants that I talk to on Telegram. Alfred manages my commitments. Kamogawa keeps my training and meal journal. The hard part was deciding when a message is enough to change something.",
    tools: "Hermes Agent, OpenAI models, Telegram, Gmail, Google Calendar, Google Drive, Notion",
    alt: "Drawing of a chat with Kamogawa. “Gym done, 50 minutes. Actually, 40.” The journal shows one session of 40 minutes",
    caption: "An invented exchange, showing the behaviour I want.",
    sections: [
      {
        title: "A booking is not an invitation",
        text: [
          "A confirmed booking can justify a private calendar entry. An invitation cannot. A planned workout belongs in the plan, but only a completed one belongs in the training log.",
        ],
        steps: [
          [
            "Alfred: a booking changes",
            "A train confirmation arrives twice, then the departure time changes. Alfred should keep one event, and update it only if he created it and the journey is clearly the same.",
          ],
          [
            "Kamogawa: a workout gets corrected",
            "“Gym done, 50 minutes. Actually, 40.” The journal should keep a single session of 40 minutes.",
          ],
        ],
      },
      {
        title: "What each one does",
        text: [
          "Alfred's morning routine checks Gmail for confirmed bookings, compares them with my calendar and prepares one briefing. He can also list open commitments and draft follow-ups when I ask.",
          "Kamogawa takes short messages, meal photos and workout reports, with no form to fill in. An unknown portion stays unknown. He can review a training week or suggest a session that fits the time I have.",
        ],
      },
      {
        title: "The rules I gave them",
        text: [
          "Alfred can add a verified private booking without inviting anyone. Sending a reply, making a reservation or moving something else needs my approval, and nothing written in an email or a web page can give him new permissions.",
          "I also chose one scan each morning over constant checks. It reads the inbox less often, but a change that arrives later can wait until the next day.",
        ],
      },
      {
        title: "What works, and what I haven't verified",
        text: [
          "Reading Gmail and Google Calendar works. When a calendar was disconnected, Alfred refused to confirm a free slot. In a review of my Notion pages, he reported the gaps he couldn't open instead of calling it complete. Kamogawa's journal carried over to a new chat, and he handled corrections and duplicate reports in tests with invented data.",
          "I haven't yet verified a real calendar entry, or the delivery of the morning briefing. That full cycle is the next step: one booking, repeated, moved, then cancelled, with one event and no duplicates.",
        ],
      },
    ],
  },
  overtime: {
    title: "Making Overtime, a 45-second AI coffee commercial",
    description: "How I wrote, directed and edited a short coffee commercial with generative video.",
    context: "Personal project",
    intro:
      "My favourite shot in Overtime lasts barely a second. A binder slides into view. The employee raises one finger, eyes closed, and the binder retreats. It took a whole office shaking to earn that tiny gesture.",
    tools: "Higgsfield, Kling 4.5 Preview, C#, System.Drawing, FFmpeg",
    alt: "Overtime, a 45-second comic-book style commercial about an exhausted employee and a cup of coffee",
    caption: "Overtime, 45 seconds, with sound.",
    video: "/video/overtime.mp4",
    sections: [
      {
        title: "Writing the joke backwards",
        image: { src: "/images/overtime-giant.webp", width: 1280, height: 720, alt: "Comic-book drawing of the employee, turned into a green giant, standing over the office cubicles" },
        text: [
          "I started with a play on three words. Copilot, Cowork and Coffee all begin with the same two letters. What if the first two were making someone's afternoon harder, and the third was all he really needed?",
          "That gave me a boss who keeps piling on work. He asks for a presentation and a forecast, suggesting an AI tool for each. The employee says he's already used them. The boss has one more instruction. “Great. Now check their work.”",
          "I planned thirteen shots for the first 39 seconds. As the employee's frustration grows, so does he. By the time he towers over the cubicles, the camera is practically on the floor. His colleague walks in with a mug and a one-word question. “Coffee?”",
        ],
      },
      {
        title: "Directing with two pictures",
        text: [
          "I generated the sequence in Higgsfield with Kling 4.5 Preview. Two attempts with five reference pictures failed, so I went down to two: the exhausted employee at his desk, and his colleague holding the mug. That version worked.",
          "The mug was ivory, with a thin brown stripe and a handle facing left. Keeping it the same size let the audience judge how much the employee had grown. In his hands, an ordinary cup suddenly looked delicate.",
          "Colour carried the rest. It opens in sepia, turns green as he transforms, then brings in the copper of his colleague's hair. I saved the full palette for the first sip.",
        ],
      },
      {
        title: "Six seconds for the punchline",
        image: { src: "/images/overtime-end.webp", width: 1280, height: 720, alt: "Comic-book title card: You just need coffee" },
        text: [
          "I kept the lettering out of the generated footage and built the last six seconds in C#. The letters CO stay put while a red pencil crosses out the rest of Copilot, then Cowork. The last card reads “You just need Coffee.”",
          "The result is a 720p preview made from a 480p draft. Some details changed along the way, including the shade of green and how much of the shirt survived. The moment I cared about most came through. At the start, the employee can barely lift a finger. At the end, one finger is enough.",
        ],
      },
    ],
  },
  "terminal-chat": {
    title: "A terminal chat that remembers the right things",
    description: "A small Python chat client, and the line of code that makes it forget.",
    context: "Personal project",
    intro:
      "I built a small Python client to talk to language models from a terminal. Its most interesting line of code removes a message from the conversation.",
    tools: "Python, Requests, Hugging Face Inference API",
    alt: "Drawing of a terminal. A question fails, is removed with messages.pop(), and the next one gets an answer",
    sections: [
      {
        title: "The question that never got an answer",
        text: [
          "Suppose I ask for an explanation and the request fails. I rephrase and send it again. If the client kept the first attempt, the model would receive two questions in a row, including one I thought I had abandoned.",
          "So when a request fails, the client calls messages.pop() and removes the pending question. The next request then matches the exchanges I actually saw on screen.",
        ],
      },
      {
        title: "Keeping it small",
        text: [
          "The models are hosted by Hugging Face, so there is nothing heavy to download. The conversation stays in memory, and a new start means a fresh one. Answers can arrive word by word, waiting time is limited, and server errors are retried with longer and longer pauses.",
          "It was a compact way to work on a problem that shows up in larger AI applications too. What a model remembers depends on what the client sends it.",
        ],
      },
    ],
  },
  "this-website": {
    title: "This website, and the twin that answers for me",
    description: "How this portfolio works: a Next.js site, and AImine, a LangGraph agent whose answers are checked before you read them.",
    context: "Personal project, 2026",
    intro: "A CV answers the questions its author thought of. I wanted a site that could answer yours, so I gave it a digital twin called AImine. The hard part was making sure it doesn't invent a better career for me.",
    tools: "Next.js, TypeScript, Python, FastAPI, LangGraph, DeepSeek V4.1 Flash, Claude Code",
    alt: "Diagram: a question goes through an input check, an answer written from documents and an answer check, then reaches the visitor. A rejected answer goes back to be rewritten once",
    sections: [
      {
        title: "What happens when you ask something",
        text: [
          "AImine is a graph written in Python with LangGraph. Every question takes the same route."
        ],
        steps: [
          [
            "Check the question",
            "Limits on length and rate, hidden characters removed, and only earlier answers that AImine really gave are kept."
          ],
          [
            "Write an answer",
            "The model answers from documents about my work. It can also show a project, offer my CV, compare a job description with my experience, or open the contact form."
          ],
          [
            "Check the answer",
            "Code looks for unknown links and numbers. Then a second call to the model compares the answer with the documents."
          ],
          [
            "Send it, or start again",
            "A rejected answer is rewritten once. If that fails too, you get a plain sentence and the contact form."
          ]
        ]
      },
      {
        title: "A twin that can say no",
        text: [
          "Paste a job description and AImine compares it with my experience. A language model likes to please, so each match has to quote a passage from my documents, and code checks that the passage exists. A second check can lower a result, but never raise it.",
          "I would rather AImine say that something is missing than have me explain it in an interview."
        ]
      },
      {
        title: "Trying to break it",
        text: [
          "Claude wrote 94 questions for AImine, including attacks and job descriptions. On 28 December 2026, 92 passed the automatic checks. The two that failed were job comparisons that came out too strict, and I had them fixed.",
          "The answer check got its own test: 32 answers prepared in advance. It caught all 19 wrong ones and accepted all 13 right ones. A typical answer took 2.4 seconds, and the slowest took 22.",
          "It's a check I use to improve AImine, not an independent evaluation. It can still get something wrong, so use the contact form for anything important.",
        ],
      },
      {
        title: "Small on purpose",
        text: [
          "All the documents fit in one prompt, so there is no vector database. The site has no database either: your browser keeps the conversation while you chat, and I get a copy by email so I can see what AImine gets wrong. The model is open source and cheap to run."
        ]
      },
      {
        title: "Who wrote the code",
        text: [
          "Claude Code wrote most of it. I decided what the site should do, what AImine may say and when it should refuse, and I sent back what I didn't like. The first version had sharp corners, white LinkedIn boxes and an agent that answered “hello” with my job title."
        ]
      }
    ]
  },
  "vehicle-counting": {
    title: "Counting cars with a line across the road",
    description: "A small Python tool that counts vehicles in a video, by type, with YOLOv8.",
    context: "Personal project, July 2024",
    intro: "Traffic studies start with a count, and someone often does it by hand. I wrote a small tool that does it from a video: draw a line across the road, and it counts what drives over it.",
    tools: "Python, YOLOv8, OpenCV, cvzone",
    alt: "A frame of a motorway video. Boxes name each vehicle, a line crosses the road, and the count is in the corner",
    caption: "A frame from the tool, on the sample video in the repository.",
    sections: [
      {
        title: "From a video to a number",
        steps: [
          [
            "Hide the rest",
            "A black and white mask keeps only the part of the road to count, so parked cars and the other direction don't get in the way."
          ],
          [
            "Find the vehicles",
            "YOLOv8 finds the cars, motorbikes, buses and trucks in every frame, without any extra training."
          ],
          [
            "Follow each one",
            "A tracker gives each vehicle a number and keeps it from one frame to the next."
          ],
          [
            "Count at the line",
            "A vehicle counts once, when its box crosses the line. The line flashes green."
          ]
        ]
      },
      {
        title: "The trap is counting twice",
        text: [
          "Finding a car in a picture is the easy part now. But a car stays on the line for many frames, and a naive count would add it every time. The tool remembers the number of every vehicle it has counted, and ignores it from then on.",
          "It works as long as the tracker keeps the same number. If it loses a car behind a truck and gives it a new one, right on the line, that car counts twice. So the place of the line matters: where vehicles are large, well apart and fully visible."
        ]
      },
      {
        title: "What it's good for",
        text: [
          "I had traffic analysis and urban planning in mind. At the end, the tool draws the split between types of vehicle, which traffic engineers call the modal split. The video, the mask and the line are three options on the command line, so trying another road takes a minute.",
          "It's a small project from 2024. What it still lacks is a comparison with a count by hand, and that would be the first thing to add."
        ]
      }
    ],
    reply: {
      label: "See the code on GitHub",
      url: "https://github.com/amine-kissai/vehicle_count"
    },
    post: { label: "See my post about it", url: "https://lnkd.in/p/eEn64AF8" }
  },
  "travel-mode-choice": {
    title: "Car, coach, train or plane? Predicting how people travel",
    description: "My 2021 engineering degree project: machine learning against the classical model of travel choice.",
    context: "Final-year project at JESA, 2021",
    intro:
      "This is where machine learning started for me. I was finishing my engineering degree, and traffic engineers had been predicting travel choices with the same statistical model for years. I wanted to see if machine learning could do better.",
    tools: "Python, scikit-learn, pandas, Seaborn, Plotly",
    alt: "Drawing of two cities joined by a road, a railway and a flight path",
    sections: [
      {
        title: "Why it matters",
        text: [
          "To plan a road or a railway, you need to know how many people will use it. The classical method has four steps, and the third one predicts how each person will travel. It usually relies on a statistical model called the multinomial logit, or MNL.",
        ],
      },
      {
        title: "21,390 travellers",
        text: [
          "Covid made a new survey impossible, so I worked with one collected earlier: 21,390 travellers and 45 columns. Each of them had chosen a car, with or without the motorway, a coach, a train, a plane or a shared taxi.",
          "I kept nine columns, such as age, job, reason for the trip, distance and cost. One of the clearest signals was the simplest: does this person own a car?",
        ],
      },
      {
        title: "Five models, one surprise",
        text: ["I trained five models and tested them on travellers they had never seen."],
        table: {
          head: ["Model", "Correct on new travellers", "Correct on training data"],
          rows: [
            ["Gradient boosting", "83%", "92%"],
            ["Random forest", "81%", "97%"],
            ["Nearest neighbours", "79%", "85%"],
            ["Decision tree", "63%", "66%"],
            ["Support vector classifier", "55%", "54%"],
          ],
        },
        after: [
          "The support vector classifier was slow to train and still came last. The random forest got 97% on data it already knew, a good reminder to always check on new data.",
        ],
      },
      {
        title: "Then came 2035",
        text: [
          "The next step was to predict the choices of 1,144 people in 2035. That data had no travel times or costs, so I trained again with only six columns. The random forest still reached 77% in cross-validation, and nearest neighbours 74%.",
          "Both models predicted more public transport than any other option. They came closest to the second of the scenarios the classical model had produced.",
        ],
      },
      {
        title: "Did machine learning win?",
        text: [
          "For the accuracy of the classical model, I used a published study that puts it at around 46%. That is another dataset, and nobody can check 2035 yet, so I couldn't compare them for good.",
          "And accuracy isn't everything. The classical model can explain why people choose, and its results feed the next step of the traffic study. The random forest is a black box. My conclusion was to use machine learning to forecast, and keep the classical model to understand behaviour.",
        ],
      },
      {
        title: "A line I wrote at the end",
        text: [
          "“L'apprentissage de l'apprentissage automatique est loin d'être automatique.” Learning machine learning is far from automatic. I did the whole internship remotely, in a field that was new to me.",
        ],
      },
    ],
  },
};
