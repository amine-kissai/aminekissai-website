const reply = "https://www.reply.com/autonomous-reply/fr/";
const post = "https://www.linkedin.com/feed/update/urn:li:activity:";

export const en = {
  meta: {
    title: "Amine Kissai, senior AI engineer",
    description:
      "I build AI agents and machine learning for the physical world. See my work, or ask AImine, my digital twin.",
  },
  nav: {
    label: "Main",
    work: "Work",
    about: "About",
    ask: "Ask AImine",
    contact: "Contact",
    privacy: "Privacy",
    other: "FR",
    otherLabel: "Voir le site en français",
    skip: "Skip to the content",
  },
  home: {
    title: "I'm a senior AI engineer. I build agents and machine learning for the physical world.",
    intro:
      "My first models predicted who takes the car and who takes the train. Today I'm a senior consultant at Autonomous Reply France, working on virtual sensors and AI agents that test cars.",
    cv: "Download CV",
    portrait: "Amine, smiling with arms crossed, in a black blazer",
    projects: [
      {
        slug: "virtual-sensors",
        name: "Virtual sensors for vehicles",
        text: "I trained models that estimate what a car can't easily measure, from the signals it already has, then tested them on simulated drives.",
        tools: "PyTorch, XGBoost, Temporal Fusion Transformer, CARLA",
      },
      {
        slug: "system-validation-assistant",
        name: "System Validation Assistant",
        text: "AI agents that take a vehicle requirement, write the test, run the simulation and give a verdict.",
        tools: "LangGraph, IPG CarMaker, Simulink",
      },
      {
        slug: "this-website",
        name: "This website, and AImine",
        text: "A portfolio you can ask questions. My digital twin answers from my documents, and its answers are checked before you read them.",
        tools: "Next.js, FastAPI, LangGraph, Claude Code",
      },
      {
        slug: "multi-agent-v-cycle",
        name: "Multi-agent V-cycle",
        text: "Agents that support safety-critical engineering from requirements to validation, with engineers in control.",
        tools: "Multi-agent system, human oversight",
      },
      {
        slug: "sumo-agent-studio",
        name: "SUMO Agent Studio",
        text: "Describe a rush hour in a sentence. Agents build the traffic simulation, and SUMO checks it before you see it.",
        tools: "LangGraph, FastAPI, Next.js, SUMO",
      },
      {
        slug: "robot-walking",
        name: "MicroDuck, a walking robot",
        text: "I'm getting a small two-legged robot to walk in NVIDIA Isaac Sim, before teaching it where to go.",
        tools: "Isaac Sim, Isaac Lab, ONNX, AWS",
      },
      {
        slug: "traffic-simulation-copilot",
        name: "Traffic simulation copilot",
        text: "An assistant that looks things up in the SUMO manual before answering, with a local language model.",
        tools: "LangChain, Chroma, Ollama",
      },
      {
        slug: "hermes-agents",
        name: "Alfred and Kamogawa",
        text: "My two assistants on Telegram. One follows my commitments, the other my training. The hard part is when to act.",
        tools: "Hermes Agent, Gmail, Google Calendar, Notion",
      },
      {
        slug: "overtime",
        name: "Overtime, a coffee commercial",
        text: "45 seconds, one exhausted employee and a joke about Copilot. Written by me, filmed by AI.",
        tools: "Higgsfield, Kling, C#, FFmpeg",
      },
      {
        slug: "vehicle-counting",
        name: "Counting cars from a video",
        text: "Draw a line across the road, and a small Python tool counts what drives over it, by type of vehicle.",
        tools: "YOLOv8, OpenCV, Python",
      },
      {
        slug: "terminal-chat",
        name: "A chat client for the terminal",
        text: "A small Python tool, and what it taught me about what a model should forget.",
        tools: "Python, Hugging Face",
      },
      {
        slug: "travel-mode-choice",
        name: "Car, coach, train or plane?",
        text: "My 2021 degree project, and my first machine learning models: predicting how 21,390 people travel.",
        tools: "scikit-learn, pandas",
      },
    ],
    more: "Read the article",
    allProjects: "All twelve projects",
    pause: "Pause the background",
    play: "Play the background",
    personal: {
      title: "On my own time",
      intro: "Two assistants, a coffee commercial and a car counter.",
      remotion: "I'm also working on AI skills for making videos with Remotion.",
    },
    start: {
      title: "It started with a traffic survey",
      text: "For my engineering degree in 2021, I asked if machine learning could predict how people travel. That is how I got here.",
      link: "Read my path",
    },
    robot: {
      status: "In progress",
      title: "First walk, then decide where to go",
      text: "MicroDuck walks in NVIDIA Isaac Sim. The next question is how it decides where to go.",
      link: "See where it stands",
      credit: "Concept image: Reply. Robot: Pollen Robotics.",
      alt: "A small two-legged robot looks at a traffic cone, with a dashed path curving around it to a flag",
    },
    linkedin: {
      title: "From my LinkedIn",
      all: "See all posts",
      posts: [
        {
          title: "On the jury at CentraleSupélec for a student challenge on AI agents",
          date: "December 2026",
          url: `${post}7538917471110529024/`, photo: "/images/talk-student-clash.webp", alt: "Amine speaking into a microphone at the Reply Student Tech Clash",
        },
        {
          title: "Speaking at Tech Show Paris on Physical AI and virtual sensors",
          date: "November 2026",
          url: `${post}7530680020332118017/`, photo: "/images/talk-tech-show.webp", alt: "Amine on stage at Tech Show Paris, pointing at a chart",
        },
        {
          title: "From chatbots to deep agents: my webinar on LangChain's DeepAgents",
          date: "May 2026",
          url: `${post}7455244049852219393/`, photo: "/images/talk-webinar.webp", alt: "Amine presenting next to a whiteboard and a laptop",
        },
      ],
      certified:
        "Certified by Anthropic (Claude Certified Architect, Foundations) and Google Cloud (Generative AI Leader).",
    },
  },
  chat: {
    label: "Chat with AImine",
    tagline: "Amine's AI digital twin",
    hello: "Hi, I'm Amine's AI digital twin. Ask me about my projects, my career or anything on my CV.",
    questions: [
      "What do you do?",
      "What is the System Validation Assistant?",
      "Do you know knowledge graphs?",
      "How can I contact you?",
    ],
    open: "Open the chat with AImine",
    close: "Close the chat",
    you: "You",
    input: "Ask AImine a question",
    placeholder: "Or type your own question",
    send: "Ask",
    steps: {
      reading: "Looking through my documents…",
      matching: "Comparing the job with what I've done…",
      checking: "Checking my answer…",
      rewriting: "Correcting my answer…",
    },
    source: "Checked against",
    notice: "Amine gets a copy of this chat by email. An outside AI provider writes the answers.",
    noticeLink: "Privacy",
    resting: "I'm resting for now. You can still write to the real Amine here.",
    busy: "Too many people are talking to me right now. Try again in a minute, or write to me here.",
    tooMany: "That's a lot of questions. Take a short break, or write to me here.",
    bot: "The check that you're not a bot didn't work. Try again, or reload the page.",
    offline: "The connection dropped. Please ask again.",
    cards: {
      article: "Read the article",
      job: "Match a job description",
      jobIntro: "Paste the job description below and I'll compare it with what I've done.",
      jobLabel: "Job description",
      jobHint: "Leave out names and contact details.",
      jobSend: "Compare",
      jobQuestion: "Compare this job description with what you've done.",
      status: { shown: "Shown", partly: "Partly shown", not_shown: "Not shown" },
    },
  },
  form: {
    page: "Contact Amine",
    intro: "Write your message here. Amine will reply by email.",
    email: "Your email",
    emailPlaceholder: "you@company.com",
    message: "Message",
    messagePlaceholder: "What would you like to talk about?",
    send: "Send to Amine",
    sending: "Sending…",
    sent: "Thank you, your message has been sent to Amine.",
    error: "That didn't send. Your message is still here, so try again in a moment.",
    tooMany: "You've already sent several messages. Please try again in an hour.",
    bot: "The check that you're not a bot didn't work. Please try again.",
    fallback: "You can also reach me on",
  },
  sensors: {
    title: "Virtual sensors: measuring what a car can't",
    description: "How I train models that estimate what a car can't easily measure.",
    intro:
      "Some of the most useful quantities in a moving car are hard or expensive to measure. I train models that estimate them from signals the car already has.",
    tools: "PyTorch, XGBoost, GRU and LSTM, Temporal Fusion Transformer, CARLA",
    photo: "A single-seater race car seen from behind, driving through a simulated town",
    caption: "The demonstrator, driven by hand in the CARLA simulator.",
    missing: {
      title: "The missing measurement",
      text: [
        "Side-slip is the angle between where a car points and where it actually goes. It tells you when a car starts to slide, but measuring it directly takes specialised, costly equipment.",
        "A virtual sensor is software that estimates it instead, using yaw rate, acceleration, steering, speed and the four wheel speeds.",
      ],
    },
    pipeline: {
      title: "From raw signals to an estimate",
      steps: [
        ["Clean the signals", "Raw vehicle data is messy and recorded at different rates. I remove unusable signals and bring the rest to one clock."],
        ["Keep what matters", "I reduce redundancy and choose inputs that make physical sense, such as yaw rate, acceleration, steering and wheel speeds."],
        ["Put it on one scale", "Consistent scaling keeps training stable, so no signal dominates only because its numbers are bigger."],
        ["Learn from history", "The model reads the recent past as well as the current instant, then estimates the missing quantity."],
      ],
    },
    models: {
      title: "Choosing the model",
      text: "I compared several families of model, because each one fails differently.",
      head: ["Approach", "What it does well", "Where it struggles"],
      rows: [
        ["Physics observers", "Very light, and easy to explain", "Lose accuracy when the car slides"],
        ["Boosted trees (XGBoost)", "Strong and light, so a good baseline", "See history only through hand-made time windows"],
        ["Recurrent networks (GRU, LSTM)", "Read a sequence step by step", "Tend to smooth out sudden events"],
        ["Temporal Fusion Transformer", "Goes straight to the past moments that matter", "Heavy, so it needs compressing for a car"],
      ],
    },
    lessons: [
      {
        title: "What happens at the first sample?",
        text: [
          "A model that reads the last few moments of a drive has an awkward first prediction: there is no history yet. I ran into this while moving an estimator from Python to Simulink. The training code could represent a missing value, but I wanted an explicit rule that works the same in both. So I filled the start of the history, and compared three ways of training with it.",
          "History also has to stop at the edge of each recording. If two drives are glued together, the first turn of one inherits measurements from the end of the other.",
        ],
      },
      {
        title: "Which signals will the car really have?",
        text: [
          "One version of the estimator used earlier values of side-slip itself. On recorded data, I had them. In a real car, the very reason to build a virtual sensor is that you may not. Feeding the model its own predictions changes the problem, because one error can influence the next.",
          "That led me to explore both: models that reuse their predictions, and models that rely on the sensors alone.",
        ],
      },
    ],
    test: {
      title: "Testing it on a simulated drive",
      text: "In simulation, the true side-slip angle is known at every instant, so each estimate can be checked. The car was driven by hand with XGBoost estimating live, then the transformer ran on the same recording.",
      chart:
        "Line chart of side-slip angle from 15 to 26.5 seconds. The transformer follows the true value more closely than XGBoost in the two outlined moments.",
      figures: [
        ["1.01°", "Error (RMSE), transformer"],
        ["1.35°", "Error (RMSE), XGBoost"],
      ],
      withFigures:
        "The transformer's error was about 25% lower on this drive. Most of the gap comes from fast changes, where XGBoost overshoots. This is one recorded run in simulation, not proof that a transformer always wins.",
      withoutFigures:
        "The transformer followed the true angle more closely on this drive. Most of the gap comes from fast changes, where XGBoost overshoots. This is one recorded run in simulation, not proof that a transformer always wins.",
    },
    timing: "A question I like to ask when reading a curve is whether the estimate peaks at the right moment in a turn. An average error can look reasonable even when the response arrives late.",
    wheel: {
      title: "The same idea for wheel forces",
      text: "I applied the approach to the forces acting on a wheel, which normally need special instrumented wheels. Boosted trees gave the best overall results there. A physics model was less precise, but it kept the estimates mechanically plausible.",
      link: "Read the article on reply.com, in French",
      url: `${reply}capteurs-virtuels-forces-roue`,
    },
    fit: {
      title: "The hard part: putting it in a car",
      text: "The transformer was the most accurate model on that drive, and also the hardest to put in a car. A model that answers too late is no use, however good it is. Three things get in the way:",
      limits: [
        ["Memory.", "A car's computer has little of it, and a large model doesn't fit."],
        ["Time.", "It has a few milliseconds to answer, every time."],
        ["Portability.", "Some operations that run in Python aren't supported once the model moves to C++."],
      ],
      shrink: "So the model has to shrink first. Three techniques help:",
      items: [
        ["Pruning", "removes connections that barely contribute."],
        ["Quantisation", "stores numbers in 8 bits to save memory."],
        ["Distillation", "trains a small model to imitate a large one."],
      ],
      end: "At that point it stops being only a machine learning problem and becomes a systems engineering one. My demonstrator runs in simulation, so this step is still ahead of it.",
    },
    stage: "Amine on stage at Tech Show Paris, pointing at the chart that compares the models",
    part: {
      title: "My part",
      text: "I prepared the data, engineered the features, trained and compared the models, and built the simulation demonstrator. I also co-presented it at Tech Show Paris in November 2026.",
      link: "See the post about the talk",
      url: `${post}7530680020332118017/`,
    },
  },
  work: {
    title: "Work",
    description: "Everything I've built that I can show, from traffic models to AI agents.",
    intro: "Everything I can show, from the most recent job back to the first model I ever trained.",
    groups: [
      { title: "Autonomous Reply", when: "Since 2025", slugs: ["virtual-sensors", "system-validation-assistant", "sumo-agent-studio", "multi-agent-v-cycle"] },
      { title: "Personal projects", when: "", slugs: ["robot-walking", "hermes-agents", "overtime", "this-website", "vehicle-counting", "terminal-chat"] },
      { title: "Nokia Bell Labs", when: "2023 to 2024", slugs: ["traffic-simulation-copilot"] },
      { title: "JESA", when: "2021", slugs: ["travel-mode-choice"] },
    ],
  },
  about: {
    title: "From roads to agents",
    description: "My path from engineering studies to AI agents, with talks, juries and hobbies.",
    intro: "I'm an engineer. My first models predicted how people travel. Now I work on virtual sensors for cars, and on agents that test them.",
    photo: "Amine giving a talk next to a laptop",
    path: [
      {
        when: "2018 to 2021",
        title: "Engineering degree, École Hassania des Travaux Publics",
        text: "Engineering studies in Casablanca. I was also in the Olympiades EHTP student club. In my final report, I thanked them as my second family.",
      },
      {
        when: "2021",
        title: "Final-year project, JESA",
        text: "I compared machine learning with the classical way of predicting how people travel. The best of my five models was right for 83% of new travellers.",
        slug: "travel-mode-choice",
      },
      {
        when: "2021 to 2023",
        title: "Transportation engineer and mobility consultant, JESA and MobiConseil",
        text: "Traffic modelling and simulation, feasibility studies for electric mobility, and demand forecasting.",
      },
      {
        when: "2023 to 2024",
        title: "Specialised master in Smart Mobility, Télécom Paris and École des Ponts ParisTech",
        text: "At the same time, I was an AI apprentice at Nokia Bell Labs. That is where I started working with language models: a copilot for a traffic simulator, then my first LangGraph agents.",
        slug: "traffic-simulation-copilot",
      },
      {
        when: "Since February 2025",
        title: "Senior AI consultant, Autonomous Reply France",
        text: "Virtual sensors for cars, and agents that go from a requirement to a tested result.",
        slug: "system-validation-assistant",
      },
    ],
    read: "Read about this project",
    talks: {
      title: "Talks and juries",
      items: [
        ["December 2026", "Jury member at CentraleSupélec for the Reply Student Clash, on AI agents that help students.", `${post}7538917471110529024/`],
        ["November 2026", "Tech Show Paris, “Physical AI in practice: from physical signals to virtual sensors”", `${post}7530680020332118017/`],
        ["May 2026", "Webinar, “From Chatbots to Deep Agents”. What changes when an agent has to work for a long time: planning, sub-agents, memory and context. I showed it with a competitive analysis agent built with LangChain's DeepAgents.", `${post}7455244049852219393/`],
        ["November 2025", "Jury member at CentraleSupélec for the Reply Student Clash, on AI agents for healthcare. Students had a few hours to go from an idea to a prototype.", "https://lnkd.in/p/eYvn_ZFN"],
      ],
      link: "See the post",
    },
    hobbies: {
      title: "When I'm not working",
      items: [
        ["Boxing", "The one sport on this list I do rather than watch."],
        ["Guitar", "I have two, one acoustic and one electric."],
        ["Photography", "I have a professional camera, and I like using it."],
        ["Football and F1", "I watch a lot of sport."],
        ["Anything fantastic", "Marvel, anime, The Lord of the Rings, Star Wars, Harry Potter."],
      ],
    },
    more: {
      title: "Also",
      items: [
        "I speak English, French and Arabic.",
        "Certified by Anthropic (Claude Certified Architect, Foundations) and Google Cloud (Generative AI Leader).",
      ],
    },
  },
  privacy: {
    title: "Privacy",
    sections: [
      ["AImine", "AImine is an AI, not a person, and it can be wrong. To answer, it sends your question, the recent messages in the conversation and any job description you paste to a language model through Vercel AI Gateway, with an instruction to use only providers that don't train on them. I receive a copy of the conversation by email, sent through Resend, to see what visitors ask and improve the answers. It includes any job description you paste, but not your name or address unless you write them. The site itself doesn't store conversations. Write to me with the contact form if you want a copy deleted. Please don't share anything private or sensitive with it."],
      ["Contact form", "Your email address and message are sent to my inbox through Resend, an email service. I use them only to reply to you. Write to me with the form if you want them deleted."],
      ["Bots and abuse", "When you ask AImine a question or send the form, Cloudflare Turnstile may check that you're not a bot. The server also keeps your IP address in memory for a short time to limit repeated requests."],
      ["Cookies and statistics", "This site sets no advertising or analytics cookies."],
      ["Hosting", "This site is published by Amine Kissai and hosted by Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, United States."],
    ],
  },
  notFound: { title: "This page doesn't exist", link: "Go to the homepage" },
};

export type Text = typeof en;
