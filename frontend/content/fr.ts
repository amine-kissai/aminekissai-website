import type { Text } from "./en";

const reply = "https://www.reply.com/autonomous-reply/fr/";
const post = "https://www.linkedin.com/feed/update/urn:li:activity:";

export const fr: Text = {
  meta: {
    title: "Amine Kissai, senior AI engineer",
    description:
      "Je crée des agents IA et des modèles de machine learning pour le monde physique. Découvrez mes projets ou interrogez AImine, mon jumeau numérique.",
  },
  nav: {
    label: "Navigation principale",
    work: "Projets",
    about: "Parcours",
    ask: "Demander à AImine",
    contact: "Contact",
    privacy: "Confidentialité",
    other: "EN",
    otherLabel: "View the site in English",
    skip: "Aller au contenu",
  },
  home: {
    title: "Senior AI engineer, je crée des agents et des modèles de machine learning pour le monde physique.",
    intro:
      "Mes premiers modèles prédisaient qui prend la voiture et qui prend le train. Aujourd'hui, je travaille comme consultant senior chez Autonomous Reply France, sur des capteurs virtuels et des agents IA qui testent des voitures.",
    cv: "Télécharger le CV",
    portrait: "Amine, bras croisés et grand sourire, en blazer noir",
    projects: [
      {
        slug: "virtual-sensors",
        name: "Capteurs virtuels pour véhicules",
        text: "J'ai entraîné des modèles qui estiment ce qu'une voiture mesure difficilement, à partir des signaux dont elle dispose, puis je les ai testés sur des trajets simulés.",
        tools: "PyTorch, XGBoost, Temporal Fusion Transformer, CARLA",
      },
      {
        slug: "system-validation-assistant",
        name: "System Validation Assistant",
        text: "Des agents IA qui partent d'une exigence véhicule, écrivent le test, lancent la simulation et rendent un verdict.",
        tools: "LangGraph, IPG CarMaker, Simulink",
      },
      {
        slug: "this-website",
        name: "Ce site, et AImine",
        text: "Un portfolio à qui poser des questions. Mon jumeau numérique répond à partir de mes documents, et ses réponses sont vérifiées avant que vous les lisiez.",
        tools: "Next.js, FastAPI, LangGraph, Claude Code",
      },
      {
        slug: "multi-agent-v-cycle",
        name: "Cycle en V multi-agent",
        text: "Des agents qui accompagnent l'ingénierie critique, des exigences à la validation, avec des ingénieurs aux commandes.",
        tools: "Système multi-agent, supervision humaine",
      },
      {
        slug: "sumo-agent-studio",
        name: "SUMO Agent Studio",
        text: "Décrivez une heure de pointe en une phrase. Des agents construisent la simulation, et SUMO la vérifie avant vous.",
        tools: "LangGraph, FastAPI, Next.js, SUMO",
      },
      {
        slug: "robot-walking",
        name: "MicroDuck, un robot qui marche",
        text: "Je fais marcher un petit robot à deux jambes dans NVIDIA Isaac Sim, avant de lui apprendre où aller.",
        tools: "Isaac Sim, Isaac Lab, ONNX, AWS",
      },
      {
        slug: "traffic-simulation-copilot",
        name: "Copilote de simulation de trafic",
        text: "Un assistant qui consulte le manuel de SUMO avant de répondre, avec un modèle de langage local.",
        tools: "LangChain, Chroma, Ollama",
      },
      {
        slug: "hermes-agents",
        name: "Alfred et Kamogawa",
        text: "Mes deux assistants sur Telegram. L'un suit mes engagements, l'autre mon entraînement. Le plus dur : savoir quand agir.",
        tools: "Hermes Agent, Gmail, Google Calendar, Notion",
      },
      {
        slug: "overtime",
        name: "Overtime, une pub pour le café",
        text: "45 secondes, un employé épuisé et une blague sur Copilot. Écrite par moi, filmée par l'IA.",
        tools: "Higgsfield, Kling, C#, FFmpeg",
      },
      {
        slug: "vehicle-counting",
        name: "Compter les voitures dans une vidéo",
        text: "On trace une ligne sur la route, et un petit outil Python compte ce qui la franchit, par type de véhicule.",
        tools: "YOLOv8, OpenCV, Python",
      },
      {
        slug: "terminal-chat",
        name: "Un chat dans le terminal",
        text: "Un petit outil Python, et ce qu'il m'a appris sur ce qu'un modèle doit oublier.",
        tools: "Python, Hugging Face",
      },
      {
        slug: "travel-mode-choice",
        name: "Voiture, car, train ou avion ?",
        text: "Mon projet de fin d'études en 2021, et mes premiers modèles de machine learning : prédire comment voyagent 21 390 personnes.",
        tools: "scikit-learn, pandas",
      },
    ],
    more: "Lire l'article",
    allProjects: "Les douze projets",
    pause: "Mettre l'arrière-plan en pause",
    play: "Relancer l'arrière-plan",
    personal: {
      title: "Sur mon temps libre",
      intro: "Deux assistants, une pub pour le café et un compteur de voitures.",
      remotion: "Je travaille aussi sur des skills IA pour créer des vidéos avec Remotion.",
    },
    start: {
      title: "Tout a commencé par une enquête de trafic",
      text: "En 2021, mon projet de fin d'études d'ingénieur demandait si le machine learning pouvait prédire comment les gens voyagent. C'est comme ça que j'en suis là.",
      link: "Lire mon parcours",
    },
    robot: {
      status: "En cours",
      title: "D'abord marcher, ensuite choisir où aller",
      text: "MicroDuck marche dans NVIDIA Isaac Sim. La question suivante : comment il décide où aller.",
      link: "Voir où il en est",
      credit: "Image conceptuelle : Reply. Robot : Pollen Robotics.",
      alt: "Un petit robot à deux jambes observe un cône de chantier, avec un trajet en pointillés qui le contourne jusqu'à un drapeau",
    },
    linkedin: {
      title: "Sur mon LinkedIn",
      all: "Voir tous les posts",
      posts: [
        { title: "Membre du jury à CentraleSupélec pour un challenge étudiant sur les agents IA", date: "Décembre 2026", url: `${post}7538917471110529024/`, photo: "/images/talk-student-clash.webp", alt: "Amine parle au micro au Reply Student Tech Clash" },
        { title: "Intervention à Tech Show Paris sur la Physical AI et les capteurs virtuels", date: "Novembre 2026", url: `${post}7530680020332118017/`, photo: "/images/talk-tech-show.webp", alt: "Amine sur scène à Tech Show Paris, le doigt pointé vers une courbe" },
        { title: "Des chatbots aux deep agents : mon webinaire sur DeepAgents, de LangChain", date: "Mai 2026", url: `${post}7455244049852219393/`, photo: "/images/talk-webinar.webp", alt: "Amine présente à côté d'un tableau blanc et d'un ordinateur" },
      ],
      certified:
        "Certifications : Claude Certified Architect, Foundations (Anthropic) et Generative AI Leader (Google Cloud).",
    },
  },
  chat: {
    label: "Discuter avec AImine",
    tagline: "Le jumeau numérique IA d'Amine",
    hello: "Bonjour, je suis le jumeau numérique IA d'Amine. Parlons de mes projets, de mon parcours ou de mon CV.",
    questions: [
      "Que faites-vous ?",
      "Qu'est-ce que le System Validation Assistant ?",
      "Vous connaissez les knowledge graphs ?",
      "Comment vous contacter ?",
    ],
    open: "Ouvrir la discussion avec AImine",
    close: "Fermer la discussion",
    you: "Vous",
    input: "Poser une question à AImine",
    placeholder: "Ou posez votre propre question",
    send: "Envoyer",
    steps: {
      reading: "Je parcours mes documents…",
      matching: "Je compare l'offre avec ce que j'ai fait…",
      checking: "Je vérifie ma réponse…",
      rewriting: "Je corrige ma réponse…",
    },
    source: "Vérifié avec ",
    notice: "Amine reçoit une copie de cette discussion par email. Un fournisseur d'IA externe rédige les réponses.",
    noticeLink: "Confidentialité",
    resting: "Je me repose pour l'instant. Vous pouvez quand même écrire au vrai Amine ici.",
    busy: "Trop de monde me parle en ce moment. Réessayez dans une minute, ou écrivez-moi ici.",
    tooMany: "Cela fait beaucoup de questions. Faites une petite pause, ou écrivez-moi ici.",
    bot: "La vérification anti-robot n'a pas fonctionné. Réessayez ou rechargez la page.",
    offline: "La connexion a été interrompue. Reposez votre question.",
    cards: {
      article: "Lire l'article",
      job: "Comparer une offre d'emploi",
      jobIntro: "Collez l'offre ci-dessous et je la compare à ce que j'ai fait.",
      jobLabel: "Offre d'emploi",
      jobHint: "Retirez les noms et les coordonnées.",
      jobSend: "Comparer",
      jobQuestion: "Comparez cette offre avec ce que vous avez fait.",
      status: { shown: "Montré", partly: "Montré en partie", not_shown: "Non montré" },
    },
  },
  form: {
    page: "Contacter Amine",
    intro: "Écrivez votre message ici. Amine vous répondra par email.",
    email: "Votre email",
    emailPlaceholder: "vous@entreprise.com",
    message: "Message",
    messagePlaceholder: "De quoi souhaitez-vous parler ?",
    send: "Envoyer à Amine",
    sending: "Envoi en cours…",
    sent: "Merci, votre message a été envoyé à Amine.",
    error: "L'envoi n'a pas fonctionné. Votre message est toujours là, réessayez dans un instant.",
    tooMany: "Vous avez déjà envoyé plusieurs messages. Réessayez dans une heure.",
    bot: "La vérification anti-robot n'a pas fonctionné. Réessayez.",
    fallback: "Vous pouvez aussi me joindre sur",
  },
  sensors: {
    title: "Capteurs virtuels : mesurer ce qu'une voiture ne peut pas mesurer",
    description: "Comment j'entraîne des modèles qui estiment ce qu'une voiture mesure difficilement.",
    intro:
      "Certaines grandeurs très utiles d'une voiture en mouvement sont difficiles ou coûteuses à mesurer. J'entraîne des modèles qui les estiment à partir des signaux dont la voiture dispose déjà.",
    tools: "PyTorch, XGBoost, GRU et LSTM, Temporal Fusion Transformer, CARLA",
    photo: "Une monoplace vue de derrière, qui roule dans une ville simulée",
    caption: "Le démonstrateur, conduit à la main dans le simulateur CARLA.",
    missing: {
      title: "La mesure manquante",
      text: [
        "L'angle de dérive est l'écart entre la direction où pointe la voiture et celle où elle va réellement. Il indique quand la voiture commence à glisser, mais le mesurer directement demande un équipement spécialisé et coûteux.",
        "Un capteur virtuel est un logiciel qui l'estime, à partir de la vitesse de lacet, de l'accélération, du volant, de la vitesse et de la rotation des quatre roues.",
      ],
    },
    pipeline: {
      title: "Des signaux bruts à l'estimation",
      steps: [
        ["Nettoyer les signaux", "Les données brutes sont désordonnées et enregistrées à des rythmes différents. Je retire les signaux inutilisables et j'aligne les autres sur une même horloge."],
        ["Garder l'essentiel", "Je réduis la redondance et je choisis des entrées qui ont un sens physique, comme la vitesse de lacet, l'accélération, le volant et la vitesse des roues."],
        ["Mettre à la même échelle", "Une échelle cohérente stabilise l'entraînement : aucun signal ne domine parce que ses valeurs sont plus grandes."],
        ["Apprendre du passé", "Le modèle lit le passé récent autant que l'instant présent, puis estime la grandeur manquante."],
      ],
    },
    models: {
      title: "Choisir le modèle",
      text: "J'ai comparé plusieurs familles de modèles, car chacune échoue différemment.",
      head: ["Approche", "Ses points forts", "Ses limites"],
      rows: [
        ["Observateurs physiques", "Très légers et faciles à expliquer", "Moins précis quand la voiture glisse"],
        ["Arbres boostés (XGBoost)", "Solides et légers, une bonne référence", "Ne voient le passé que par des fenêtres définies à la main"],
        ["Réseaux récurrents (GRU, LSTM)", "Lisent une séquence pas à pas", "Tendent à lisser les événements soudains"],
        ["Temporal Fusion Transformer", "Va droit aux moments passés qui comptent", "Lourd, il faut le compresser pour une voiture"],
      ],
    },
    lessons: [
      {
        title: "Que se passe-t-il à la première mesure ?",
        text: [
          "Un modèle qui lit les derniers instants d'un trajet a une première prédiction délicate : il n'y a pas encore de passé. J'ai rencontré ce problème en portant un estimateur de Python vers Simulink. Le code d'entraînement savait représenter une valeur manquante, mais je voulais une règle explicite, identique des deux côtés. J'ai donc rempli le début de l'historique, et comparé trois façons d'entraîner le modèle avec.",
          "Le passé doit aussi s'arrêter au bord de chaque enregistrement. Si l'on colle deux trajets, le premier virage de l'un hérite des mesures de la fin de l'autre.",
        ],
      },
      {
        title: "De quels signaux la voiture disposera-t-elle vraiment ?",
        text: [
          "Une version de l'estimateur utilisait les valeurs précédentes de la dérive elle-même. Sur des données enregistrées, je les avais. Dans une vraie voiture, on construit justement un capteur virtuel parce qu'elles peuvent manquer. Redonner au modèle ses propres prédictions change le problème, car une erreur peut influencer la suivante.",
          "J'ai donc exploré les deux : des modèles qui réutilisent leurs prédictions, et d'autres qui s'appuient seulement sur les capteurs.",
        ],
      },
    ],
    test: {
      title: "Le test sur un trajet simulé",
      text: "En simulation, le véritable angle de dérive est connu à chaque instant, ce qui permet de vérifier chaque estimation. La voiture était conduite à la main, avec XGBoost en direct, puis le transformer a traité le même enregistrement.",
      chart:
        "Courbe de l'angle de dérive de 15 à 26,5 secondes. Le transformer suit la valeur réelle de plus près que XGBoost dans les deux moments encadrés.",
      figures: [
        ["1,01°", "Erreur (RMSE), transformer"],
        ["1,35°", "Erreur (RMSE), XGBoost"],
      ],
      withFigures:
        "Sur ce trajet, l'erreur du transformer était inférieure d'environ 25 %. L'écart vient surtout des changements rapides, où XGBoost va trop loin. Il s'agit d'un seul enregistrement en simulation, pas d'une preuve qu'un transformer gagne toujours.",
      withoutFigures:
        "Sur ce trajet, le transformer a suivi le véritable angle de plus près. L'écart vient surtout des changements rapides, où XGBoost va trop loin. Il s'agit d'un seul enregistrement en simulation, pas d'une preuve qu'un transformer gagne toujours.",
    },
    timing: "Devant une courbe, j'aime me demander si l'estimation atteint son pic au bon moment du virage. Une erreur moyenne peut sembler raisonnable alors que la réponse arrive en retard.",
    wheel: {
      title: "La même idée pour les forces de roue",
      text: "J'ai appliqué l'approche aux forces qui s'exercent sur une roue, qui demandent normalement des roues instrumentées. Les arbres boostés ont donné les meilleurs résultats d'ensemble. Un modèle physique était moins précis, mais gardait des estimations mécaniquement plausibles.",
      link: "Lire l'article sur reply.com",
      url: `${reply}capteurs-virtuels-forces-roue`,
    },
    fit: {
      title: "Le plus dur : le mettre dans une voiture",
      text: "Le transformer était le modèle le plus précis sur ce trajet, et aussi le plus difficile à mettre dans une voiture. Un modèle qui répond trop tard ne sert à rien, aussi bon soit-il. Trois choses bloquent :",
      limits: [
        ["La mémoire.", "L'ordinateur d'une voiture en a peu, et un grand modèle n'y tient pas."],
        ["Le temps.", "Il a quelques millisecondes pour répondre, à chaque fois."],
        ["La portabilité.", "Certaines opérations qui marchent en Python ne sont pas prises en charge quand le modèle passe en C++."],
      ],
      shrink: "Le modèle doit donc d'abord rétrécir. Trois techniques aident :",
      items: [
        ["L'élagage", "retire les connexions qui comptent peu."],
        ["La quantification", "stocke les nombres sur 8 bits pour économiser la mémoire."],
        ["La distillation", "entraîne un petit modèle à imiter un grand."],
      ],
      end: "À partir de là, ce n'est plus seulement un problème de machine learning, mais d'ingénierie système. Mon démonstrateur tourne en simulation, donc cette étape reste devant lui.",
    },
    stage: "Amine sur scène à Tech Show Paris, le doigt pointé vers la courbe qui compare les modèles",
    part: {
      title: "Mon rôle",
      text: "J'ai préparé les données, choisi les variables, entraîné et comparé les modèles, et construit le démonstrateur en simulation. J'ai aussi coprésenté le projet à Tech Show Paris en novembre 2026.",
      link: "Voir le post sur la conférence",
      url: `${post}7530680020332118017/`,
    },
  },
  work: {
    title: "Projets",
    description: "Tout ce que j'ai construit et que je peux montrer, des modèles de trafic aux agents IA.",
    intro: "Tout ce que je peux montrer, du poste le plus récent au tout premier modèle que j'ai entraîné.",
    groups: [
      { title: "Autonomous Reply", when: "Depuis 2025", slugs: ["virtual-sensors", "system-validation-assistant", "sumo-agent-studio", "multi-agent-v-cycle"] },
      { title: "Projets personnels", when: "", slugs: ["robot-walking", "hermes-agents", "overtime", "this-website", "vehicle-counting", "terminal-chat"] },
      { title: "Nokia Bell Labs", when: "2023 à 2024", slugs: ["traffic-simulation-copilot"] },
      { title: "JESA", when: "2021", slugs: ["travel-mode-choice"] },
    ],
  },
  about: {
    title: "Des routes aux agents",
    description: "Mon parcours, des études d'ingénieur aux agents IA, avec mes conférences, mes jurys et mes loisirs.",
    intro: "J'ai fait des études d'ingénieur. Mes premiers modèles prédisaient comment les gens voyagent. Aujourd'hui, je travaille sur des capteurs virtuels pour les voitures, et sur des agents qui les testent.",
    photo: "Amine donne une présentation à côté d'un ordinateur portable",
    path: [
      {
        when: "2018 à 2021",
        title: "Diplôme d'ingénieur, École Hassania des Travaux Publics",
        text: "Études d'ingénieur à Casablanca. J'étais aussi au club Olympiades EHTP. Dans mon rapport de fin d'études, je l'ai remercié comme ma seconde famille.",
      },
      {
        when: "2021",
        title: "Projet de fin d'études, JESA",
        text: "J'ai comparé le machine learning à la méthode classique pour prédire comment les gens voyagent. Le meilleur de mes cinq modèles avait raison pour 83 % des nouveaux voyageurs.",
        slug: "travel-mode-choice",
      },
      {
        when: "2021 à 2023",
        title: "Ingénierie des transports et conseil en mobilité, JESA et MobiConseil",
        text: "Modélisation et simulation de trafic, études de faisabilité pour la mobilité électrique et prévision de la demande.",
      },
      {
        when: "2023 à 2024",
        title: "Mastère spécialisé Smart Mobility, Télécom Paris et École des Ponts ParisTech",
        text: "En parallèle, j'étais en alternance en IA chez Nokia Bell Labs. C'est là que j'ai commencé à travailler avec des modèles de langage : un copilote pour un simulateur de trafic, puis mes premiers agents LangGraph.",
        slug: "traffic-simulation-copilot",
      },
      {
        when: "Depuis février 2025",
        title: "Consultant senior en IA, Autonomous Reply France",
        text: "Des capteurs virtuels pour les voitures, et des agents qui vont d'une exigence à un résultat testé.",
        slug: "system-validation-assistant",
      },
    ],
    read: "Lire l'article sur ce projet",
    talks: {
      title: "Conférences et jurys",
      items: [
        ["Décembre 2026", "Membre du jury à CentraleSupélec pour le Reply Student Clash, sur des agents IA au service des étudiants.", `${post}7538917471110529024/`],
        ["Novembre 2026", "Tech Show Paris, « Physical AI en pratique : des signaux physiques aux capteurs virtuels »", `${post}7530680020332118017/`],
        ["Mai 2026", "Webinaire « From Chatbots to Deep Agents ». Ce qui change quand un agent doit travailler longtemps : planification, sous-agents, mémoire et contexte. Je l'ai montré avec un agent d'analyse concurrentielle construit avec DeepAgents, de LangChain.", `${post}7455244049852219393/`],
        ["Novembre 2025", "Membre du jury à CentraleSupélec pour le Reply Student Clash, sur des agents IA pour la santé. Les étudiants avaient quelques heures pour passer d'une idée à un prototype.", "https://lnkd.in/p/eYvn_ZFN"],
      ],
      link: "Voir le post",
    },
    hobbies: {
      title: "En dehors du travail",
      items: [
        ["Boxe", "Le seul sport de cette liste que je pratique au lieu de le regarder."],
        ["Guitare", "J'en ai deux, une acoustique et une électrique."],
        ["Photo", "J'ai un appareil professionnel, et j'aime m'en servir."],
        ["Football et F1", "Je regarde beaucoup de sport."],
        ["Tout ce qui est fantastique", "Marvel, les animes, Le Seigneur des anneaux, Star Wars, Harry Potter."],
      ],
    },
    more: {
      title: "Et aussi",
      items: [
        "Je parle français, anglais et arabe.",
        "Certifications : Claude Certified Architect, Foundations (Anthropic) et Generative AI Leader (Google Cloud).",
      ],
    },
  },
  privacy: {
    title: "Confidentialité",
    sections: [
      ["AImine", "AImine est une IA, pas une personne, et peut se tromper. Pour répondre, le site transmet votre question, les derniers messages de la conversation et l'offre d'emploi que vous collez à un modèle de langage via Vercel AI Gateway, avec pour consigne de n'utiliser que des fournisseurs qui ne s'en servent pas pour l'entraînement. Je reçois une copie de la conversation par email, envoyée via Resend, pour voir ce que demandent les visiteurs et améliorer les réponses. Elle contient l'offre d'emploi que vous collez, mais ni votre nom ni votre adresse, sauf si vous les écrivez. Le site lui-même ne conserve pas les conversations. Écrivez-moi avec le formulaire de contact si vous souhaitez la suppression d'une copie. Merci de n'y partager aucune information privée ou sensible."],
      ["Formulaire de contact", "Votre adresse email et votre message arrivent dans ma boîte de réception via Resend, un service d'envoi d'emails. Je les utilise uniquement pour vous répondre. Écrivez-moi avec le formulaire si vous souhaitez leur suppression."],
      ["Robots et abus", "Quand vous posez une question à AImine ou envoyez le formulaire, Cloudflare Turnstile peut vérifier que vous n'êtes pas un robot. Le serveur garde aussi votre adresse IP en mémoire pendant une courte durée pour limiter les demandes répétées."],
      ["Cookies et statistiques", "Ce site ne dépose aucun cookie publicitaire ou de mesure d'audience."],
      ["Hébergement", "Ce site est publié par Amine Kissai et hébergé par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis."],
    ],
  },
  notFound: { title: "Cette page n'existe pas", link: "Aller à l'accueil" },
};
