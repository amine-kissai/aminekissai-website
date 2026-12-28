import type { Article } from "./types";

const reply = "https://www.reply.com/autonomous-reply/fr/";

export const fr: Record<string, Article> = {
  "system-validation-assistant": {
    title: "Transformer des exigences en tests de simulation",
    description: "Comment des agents IA partent d'une exigence véhicule, la simulent et rendent un verdict.",
    context: "Autonomous Reply",
    intro:
      "Un modèle de langage décrit facilement un test convaincant. Mais quand démarre le chrono ? Qu'est-ce qui compte comme une réponse ? Combien de temps, c'est trop long ? Ces questions ont façonné le System Validation Assistant.",
    tools: "Python, LangGraph, IPG CarMaker, MATLAB, Simulink",
    alt: "Un écran de bureau affiche un enchaînement d'étapes, devant un atelier où circule un petit robot mobile",
    sections: [
      {
        title: "Un superviseur, quatre spécialistes",
        text: [
          "L'ingénieur décrit ce qu'il veut vérifier dans une conversation. Un agent superviseur confie chaque partie du travail au bon spécialiste.",
        ],
        steps: [
          ["Trouver l'exigence", "Le premier agent recherche l'exigence dont parle l'ingénieur."],
          ["Écrire le scénario", "Le deuxième la transforme en scénario de test."],
          ["Lancer la simulation", "Le troisième exécute ce scénario dans IPG CarMaker."],
          ["Rendre un verdict", "Le quatrième lit le résultat et indique si le test est réussi ou non."],
        ],
      },
      {
        title: "Un exemple : freiner sur la glace",
        text: [
          "Prenons une exigence : la voiture doit s'arrêter en moins de 50 mètres. L'assistant l'a testée à 60 km/h sur la glace, avec une adhérence de 0,2 seulement. Verdict : échec, avec un lien direct vers l'exigence de départ.",
        ],
      },
      {
        title: "Une simulation terminée n'est pas une réponse",
        text: [
          "Chaque étape répond à une question différente. Peut-on construire le scénario ? La simulation est-elle allée au bout ? Le comportement enregistré respecte-t-il la condition ?",
          "Le simulateur peut très bien se terminer normalement alors que le signal nécessaire pour juger la voiture manque. Parler d'échec enverrait l'ingénieur chercher au mauvais endroit. Distinguer un problème d'exécution d'un test raté est l'une des leçons les plus utiles que j'ai tirées de ce travail.",
        ],
      },
      {
        title: "Quand l'exigence oublie quelque chose",
        text: [
          "Dans un projet voisin, j'ai utilisé des modèles de langage pour transformer des exigences logicielles en cas de test MATLAB et Simulink. Pour moi, un test, c'est un état de départ, une entrée à appliquer et une observation qui tranche la question.",
          "Si l'exigence ne donne pas le délai autorisé, un chiffre inventé par le modèle deviendrait discrètement une nouvelle exigence. Dans ce cas, le bon résultat est un brouillon de test, où la décision manquante est bien visible.",
        ],
      },
      {
        title: "Ce qui a été difficile",
        text: [
          "Les outils ont été difficiles à construire. Un agent n'agit qu'à travers ceux qu'on lui donne, donc toute la chaîne en dépend.",
          "L'autre difficulté, c'était le petit modèle de langage qui tournait en local. Parfois, il ne fonctionnait tout simplement pas correctement.",
        ],
      },
    ],
    reply: { label: "Lire l'article sur reply.com", url: `${reply}system-validation-assistant` },
  },
  "multi-agent-v-cycle": {
    title: "Cycle en V multi-agent : l'IA assiste, l'ingénieur décide",
    description: "Comment des agents IA accompagnent l'ingénierie critique, des exigences à la validation.",
    context: "Autonomous Reply",
    intro:
      "Le cycle en V est le parcours d'un système critique, des exigences à la conception, puis aux tests et à la validation. J'ai créé des agents qui accompagnent chaque étape, tandis que les ingénieurs gardent les décisions.",
    tools: "Système multi-agent, supervision humaine",
    alt: "Un bras robotisé pose une pièce en laiton, avec un schéma d'étapes sur un écran à l'arrière",
    sections: [
      {
        title: "Ce qui ralentit le cycle en V",
        steps: [
          ["Des cycles longs", "Il faut beaucoup de temps pour passer d'une exigence à un système validé."],
          ["Une documentation lourde", "Chaque étape produit des documents à écrire, à lire et à tenir à jour."],
          ["Une traçabilité faible", "Il est difficile de suivre une exigence jusqu'à son test."],
          ["Des retours tardifs", "Les problèmes apparaissent souvent à la fin, quand ils sont plus difficiles à corriger."],
        ],
      },
      {
        title: "Le rôle des agents",
        text: [
          "Des agents accompagnent chaque étape du cycle : exigences, conception, tests et validation. La plateforme ne dépend pas d'un seul éditeur d'outils.",
          "Dans un domaine critique, une IA ne doit pas avoir le dernier mot. Les ingénieurs interviennent à chaque étape et prennent les décisions.",
        ],
      },
    ],
    reply: {
      label: "Lire l'article sur reply.com, en anglais",
      url: `${reply}multi-agent-v-cycle-human-centric-safety-critical-engineering`,
    },
  },
  "sumo-agent-studio": {
    title: "D'une phrase à une simulation de trafic",
    description: "SUMO Agent Studio construit, vérifie et lance une simulation de trafic à partir d'une description.",
    context: "Autonomous Reply, projet interne",
    intro:
      "Eclipse SUMO est l'outil open source de référence pour simuler le trafic, véhicule par véhicule. C'est aussi une pile de fichiers XML qui doivent tous être d'accord. Dans SUMO Agent Studio, vous décrivez le trafic voulu et des agents écrivent les fichiers.",
    tools: "LangGraph, LangChain, FastAPI, Next.js, Eclipse SUMO, deck.gl",
    alt: "Dessin de rues vues de haut la nuit, avec de petites voitures et un trajet tracé en doré",
    sections: [
      {
        title: "Un petit changement peut fausser l'expérience",
        text: [
          "Prenez un carrefour à quatre branches et augmentez le trafic qui arrive de l'est. On dirait un seul changement. Si l'on reconstruit tout le carrefour, on risque de modifier aussi sa géométrie, et les deux simulations ne sont plus comparables.",
          "Le réseau, le trafic, les capteurs et la configuration sont donc des étapes séparées. Si vous demandez seulement plus de trafic, le réseau ne bouge pas.",
        ],
      },
      {
        title: "Une décision, pas un débat",
        text: [
          "La première version de ce genre de système finit souvent avec un superviseur : un agent qui appelle les autres jusqu'à ce qu'il décide que c'est fini. Cette boucle est lente, chère, et difficile à expliquer quand elle se trompe deux fois d'agent.",
          "Je l'ai remplacée par un routeur qui lit le message une seule fois et décide quoi faire. « Construis une grille 4×4 avec 800 véhicules par heure, puis lance-la et montre les résultats » devient un seul plan. Sans aucune clé d'IA, de simples règles de mots-clés prennent le relais, et la démo marche hors ligne.",
        ],
      },
      {
        title: "SUMO a le dernier mot",
        text: [
          "Un trajet peut sembler parfaitement plausible en XML et passer par une route qui n'existe pas. SUMO charge donc chaque scénario et le fait tourner une seconde avant que quiconque le voie. En cas d'échec, l'erreur repart une fois vers l'étape qui l'a probablement causée.",
          "Ce contrôle prouve que SUMO sait lire le scénario. Savoir si le trafic est réaliste est une autre question.",
        ],
      },
      {
        title: "Ensuite, les chiffres",
        text: [
          "Les véhicules se déplacent en direct sur une carte, dans le navigateur. À la fin, les résultats s'affichent même si personne ne les a demandés. Une grille de quatre rues sur quatre à l'heure de pointe, simulée pendant 900 secondes, a donné ceci :",
        ],
        table: {
          head: ["Mesure", "Résultat"],
          rows: [
            ["Trajets terminés", "299"],
            ["Temps de trajet moyen", "1 min 58 s"],
            ["Retard moyen", "55 s"],
            ["Vitesse moyenne", "26 km/h"],
          ],
        },
        after: [
          "Un tableau nomme ensuite les routes réellement embouteillées. C'est le moment où la démo cesse d'être un chatbot et devient un modèle de trafic avec lequel on peut discuter.",
        ],
      },
      {
        title: "Ce qui n'est pas fait",
        text: [
          "C'est un démonstrateur qui fonctionne. Le calage, qui ajuste la simulation à de vrais comptages, n'y est qu'une démonstration, signalée comme telle. J'ai bien automatisé ce type de calage en Python chez Nokia Bell Labs, mais il n'est pas relié au studio.",
        ],
      },
    ],
  },
  "traffic-simulation-copilot": {
    title: "Donner le manuel de SUMO à un modèle de langage local",
    description: "Un assistant qui consulte la documentation de SUMO avant de répondre, avec un modèle local.",
    context: "Nokia Bell Labs, 2023 à 2024",
    intro:
      "Imaginez que vous demandez comment compter les voitures sur une route. Voulez-vous celles qui y sont maintenant, ou celles qui sont passées dans la dernière minute ? Les deux ressemblent à un comptage, et renvoient à des pages différentes du manuel.",
    tools: "Python, LangChain, Chroma, Ollama, Eclipse SUMO",
    alt: "Dessin d'une route vue de haut. Une accolade compte les voitures présentes, une ligne pointillée compte celles qui la franchissent",
    caption: "Deux façons de compter les voitures, et deux réponses différentes.",
    sections: [
      {
        title: "Demander sans connaître le bon mot",
        text: [
          "Cette ambiguïté faisait de SUMO, un simulateur de trafic open source, un terrain intéressant pour un assistant documentaire. Je voulais poser mes questions avec les mots d'un problème de trafic, même sans connaître le nom exact de la fonction.",
        ],
      },
      {
        title: "Comment il répond",
        steps: [
          ["Indexer", "La documentation est découpée en passages, rangés selon leur sens dans Chroma."],
          ["Chercher", "Le copilote retrouve les passages les plus proches de la question, même avec d'autres mots."],
          ["Répondre", "Un modèle de langage qui tourne en local avec Ollama répond à partir de ces passages."],
        ],
        after: ["La documentation a son propre index : elle peut changer sans entraîner un nouveau modèle."],
      },
      {
        title: "Quand la réponse est fausse",
        text: [
          "Je lis d'abord ce que la recherche a trouvé. Si tous les passages parlent des voitures présentes sur une route, le modèle n'a pas grand-chose à dire sur celles qui franchissent un point. Je regarde alors comment la question était formulée, et si la bonne section a survécu au découpage.",
          "Si le bon passage est déjà là, le problème vient de la façon dont le modèle l'a utilisé. Cette séparation est ce que j'apprécie le plus : je peux examiner les preuves avant de décider quoi corriger.",
        ],
      },
      {
        title: "Au-delà des questions",
        text: [
          "J'ai aussi créé des agents LangGraph qui génèrent des scénarios de trafic avec des modèles locaux, et automatisé le calage de modèles de trafic en Python.",
        ],
      },
    ],
  },
  "robot-walking": {
    title: "Faire marcher MicroDuck en simulation",
    description: "Faire tourner une politique de marche sur un petit robot à deux jambes dans NVIDIA Isaac Sim.",
    context: "En cours",
    intro:
      "MicroDuck est un petit robot à deux jambes. Le premier défi : que la politique de marche, le robot et le moteur physique soient d'accord sur ce qu'est un pas.",
    tools: "Python, NVIDIA Isaac Sim, Isaac Lab, Newton, ONNX, AWS EC2",
    alt: "Un petit robot à deux jambes observe un cône de chantier, avec un trajet en pointillés qui le contourne jusqu'à un drapeau",
    caption: "Image conceptuelle : Reply. Robot : Pollen Robotics.",
    sections: [
      {
        title: "Commencer par la marche",
        text: [
          "Je voulais un robot pour étudier comment une machine décide où aller. Avant la navigation, il fallait le faire bouger. J'ai donc pris une politique existante, entraînée par renforcement, pour me concentrer sur son fonctionnement, ses entrées et ses sorties.",
          "Le simulateur tourne sur une machine GPU chez AWS. J'ai commencé dans l'interface d'Isaac Sim, puis j'ai utilisé Python pour piloter la simulation et le robot.",
        ],
      },
      {
        title: "Un pas dans la boucle",
        text: [
          "La politique reçoit l'état du robot et une consigne de mouvement. Elle produit des actions, le moteur physique fait avancer le robot, et le nouvel état alimente le pas suivant. Une petite erreur en entrée peut donner une posture très différente quelques pas plus tard.",
          "J'ai ensuite commencé à tester une version autonome de la politique, en ONNX. Le fichier du modèle n'est qu'une partie du travail. Il faut aussi connaître l'ordre des entrées, le lien entre actions et articulations, et la fréquence des appels.",
        ],
      },
      {
        title: "Où s'arrête la marche, où commence la navigation",
        text: [
          "La question suivante est de choisir la consigne. Si un obstacle apparaît, un contrôleur de plus haut niveau pourrait demander de tourner pendant que la politique de marche gère l'équilibre. J'explore comment une représentation apprise de l'environnement pourrait guider cette décision.",
          "Pour l'instant, tout se passe en simulation. Le robot physique viendra plus tard.",
        ],
      },
    ],
  },
  "hermes-agents": {
    title: "Quand un assistant IA doit-il agir ?",
    description: "Deux assistants personnels sur Telegram, et les règles qui décident quand ils peuvent agir.",
    context: "Projet personnel, prototype fonctionnel",
    intro:
      "J'ai créé deux assistants à qui je parle sur Telegram. Alfred gère mes engagements. Kamogawa tient mon journal d'entraînement et de repas. Le plus difficile : décider quand un message suffit pour changer quelque chose.",
    tools: "Hermes Agent, modèles OpenAI, Telegram, Gmail, Google Calendar, Google Drive, Notion",
    alt: "Dessin d'une conversation avec Kamogawa, en anglais : une séance de 50 minutes corrigée à 40. Le journal n'en garde qu'une, de 40 minutes",
    caption: "Un échange inventé, qui montre le comportement voulu.",
    sections: [
      {
        title: "Une réservation n'est pas une invitation",
        text: [
          "Une réservation confirmée peut justifier un événement privé dans l'agenda. Une invitation, non. Une séance prévue va dans le programme, mais seule une séance terminée va dans le journal.",
        ],
        steps: [
          [
            "Alfred : une réservation change",
            "Une confirmation de train arrive deux fois, puis l'horaire change. Alfred doit garder un seul événement, et ne le modifier que s'il l'a créé et qu'il s'agit clairement du même trajet.",
          ],
          [
            "Kamogawa : une séance est corrigée",
            "« Salle faite, 50 minutes. En fait, 40. » Le journal doit garder une seule séance, de 40 minutes.",
          ],
        ],
      },
      {
        title: "Ce que fait chacun",
        text: [
          "Chaque matin, la routine d'Alfred cherche les réservations confirmées dans Gmail, les compare à mon agenda et prépare un seul résumé. Il peut aussi lister mes engagements en cours et rédiger des relances quand je le demande.",
          "Kamogawa accepte des messages courts, des photos de repas et des comptes rendus de séance, sans formulaire. Une portion inconnue reste inconnue. Il peut faire le bilan d'une semaine ou proposer une séance adaptée au temps que j'ai.",
        ],
      },
      {
        title: "Les règles que je leur ai données",
        text: [
          "Alfred peut ajouter une réservation privée vérifiée, sans inviter personne. Envoyer une réponse, réserver ou déplacer autre chose demande mon accord, et rien de ce qui est écrit dans un email ou une page web ne peut lui donner de nouveaux droits.",
          "J'ai aussi préféré une lecture par matin à des vérifications permanentes. La boîte mail est lue moins souvent, mais un changement arrivé plus tard peut attendre le lendemain.",
        ],
      },
      {
        title: "Ce qui marche, et ce que je n'ai pas vérifié",
        text: [
          "La lecture de Gmail et de Google Calendar fonctionne. Quand un agenda était déconnecté, Alfred a refusé de confirmer un créneau libre. Lors d'une revue de mes pages Notion, il a signalé celles qu'il ne pouvait pas ouvrir au lieu de la dire complète. Le journal de Kamogawa a bien suivi dans une nouvelle conversation, et il a géré corrections et doublons dans des tests avec des données inventées.",
          "Je n'ai pas encore vérifié un véritable ajout à l'agenda, ni l'envoi du résumé du matin. Ce cycle complet est la prochaine étape : une réservation répétée, déplacée, puis annulée, avec un seul événement et aucun doublon.",
        ],
      },
    ],
  },
  overtime: {
    title: "Overtime, une pub pour le café de 45 secondes, faite avec l'IA",
    description: "Comment j'ai écrit, réalisé et monté une courte publicité pour le café avec de la vidéo générative.",
    context: "Projet personnel",
    intro:
      "Mon plan préféré dans Overtime dure à peine une seconde. Un classeur glisse dans le cadre. L'employé lève un doigt, les yeux fermés, et le classeur recule. Il a fallu faire trembler tout un bureau pour mériter ce petit geste.",
    tools: "Higgsfield, Kling 4.5 Preview, C#, System.Drawing, FFmpeg",
    alt: "Overtime, une publicité de 45 secondes façon bande dessinée, sur un employé épuisé et une tasse de café",
    caption: "Overtime, 45 secondes, avec le son.",
    video: "/video/overtime.mp4",
    sections: [
      {
        title: "Écrire la blague à l'envers",
        image: { src: "/images/overtime-giant.webp", width: 1280, height: 720, alt: "Dessin façon bande dessinée : l'employé, devenu un géant vert, domine les cloisons du bureau" },
        text: [
          "Au départ, il y avait un jeu sur trois mots. Copilot, Cowork et Coffee commencent par les deux mêmes lettres. Et si les deux premiers compliquaient l'après-midi de quelqu'un, et que le troisième était tout ce dont il avait besoin ?",
          "J'avais donc un patron qui empile le travail. Il demande une présentation et une prévision, en suggérant un outil d'IA pour chacune. L'employé répond qu'il les a déjà utilisés. Le patron a une dernière consigne : « Parfait. Maintenant, vérifie leur travail. »",
          "J'ai prévu treize plans pour les 39 premières secondes. Plus l'employé s'énerve, plus il grandit. Quand il dépasse les cloisons, la caméra est presque au sol. Sa collègue arrive avec une tasse et un seul mot : « Coffee ? »",
        ],
      },
      {
        title: "Diriger avec deux images",
        text: [
          "J'ai généré la séquence dans Higgsfield avec Kling 4.5 Preview. Deux essais avec cinq images de référence ont échoué. J'en ai donc gardé deux : l'employé épuisé à son bureau, et sa collègue avec la tasse. Cette version a marché.",
          "La tasse était ivoire, avec une fine bande marron et l'anse à gauche. En gardant sa taille, le public pouvait mesurer combien l'employé avait grandi. Dans ses mains, une tasse ordinaire devenait soudain délicate.",
          "La couleur raconte le reste. Le film s'ouvre en sépia, vire au vert quand il se transforme, puis fait entrer le cuivre des cheveux de sa collègue. J'ai gardé toute la palette pour la première gorgée.",
        ],
      },
      {
        title: "Six secondes pour la chute",
        image: { src: "/images/overtime-end.webp", width: 1280, height: 720, alt: "Carton de fin façon bande dessinée : You just need coffee" },
        text: [
          "J'ai gardé les lettres hors de la vidéo générée, et construit les six dernières secondes en C#. Les lettres CO restent en place pendant qu'un crayon rouge barre la fin de Copilot, puis de Cowork. Le dernier carton dit « You just need Coffee. »",
          "Le résultat est un aperçu en 720p, tiré d'un brouillon en 480p. Des détails ont changé en route, comme la nuance de vert et ce qu'il reste de la chemise. Le moment qui comptait le plus pour moi est bien là. Au début, l'employé peut à peine lever le petit doigt. À la fin, un doigt suffit.",
        ],
      },
    ],
  },
  "terminal-chat": {
    title: "Un chat dans le terminal qui se souvient des bonnes choses",
    description: "Un petit client de chat en Python, et la ligne de code qui le fait oublier.",
    context: "Projet personnel",
    intro:
      "J'ai créé un petit client Python pour parler à des modèles de langage depuis un terminal. Sa ligne de code la plus intéressante supprime un message de la conversation.",
    tools: "Python, Requests, Hugging Face Inference API",
    alt: "Dessin d'un terminal, en anglais. Une question échoue, messages.pop() la retire, et la suivante obtient une réponse",
    sections: [
      {
        title: "La question restée sans réponse",
        text: [
          "Imaginons que je demande une explication et que la requête échoue. Je reformule et je renvoie. Si le client gardait le premier essai, le modèle recevrait deux questions de suite, dont une que je croyais abandonnée.",
          "Quand une requête échoue, le client appelle donc messages.pop() et retire la question en attente. La requête suivante correspond alors aux échanges que j'ai vraiment vus à l'écran.",
        ],
      },
      {
        title: "Rester petit",
        text: [
          "Les modèles sont hébergés par Hugging Face, donc rien de lourd à télécharger. La conversation reste en mémoire, et un nouveau lancement repart de zéro. Les réponses peuvent arriver mot par mot, l'attente est limitée, et les erreurs du serveur sont retentées avec des pauses de plus en plus longues.",
          "C'était une façon compacte de travailler un problème qu'on retrouve dans de plus grandes applications d'IA. Ce dont un modèle se souvient dépend de ce que le client lui envoie.",
        ],
      },
    ],
  },
  "this-website": {
    title: "Ce site, et le jumeau qui répond pour moi",
    description: "Comment marche ce portfolio : un site Next.js, et AImine, un agent LangGraph dont les réponses sont vérifiées avant que vous les lisiez.",
    context: "Projet personnel, 2026",
    intro: "Un CV répond aux questions auxquelles on a pensé en l'écrivant. Je voulais un site qui réponde aux vôtres, alors je lui ai donné un jumeau numérique, AImine. Le plus dur : s'assurer qu'il ne m'invente pas une plus belle carrière.",
    tools: "Next.js, TypeScript, Python, FastAPI, LangGraph, DeepSeek V4.1 Flash, Claude Code",
    alt: "Schéma : une question passe par un contrôle, une réponse écrite à partir de documents et une vérification, puis arrive au visiteur. Une réponse rejetée est réécrite une fois",
    sections: [
      {
        title: "Ce qui se passe quand vous posez une question",
        text: [
          "AImine est un graphe écrit en Python avec LangGraph. Chaque question suit le même chemin."
        ],
        steps: [
          [
            "Contrôler la question",
            "Des limites de longueur et de fréquence, les caractères cachés retirés, et seules les réponses qu'AImine a vraiment données sont gardées."
          ],
          [
            "Écrire une réponse",
            "Le modèle répond à partir de documents sur mon travail. Il peut aussi montrer un projet, proposer mon CV, comparer une offre d'emploi à mon expérience ou ouvrir le formulaire de contact."
          ],
          [
            "Vérifier la réponse",
            "Du code cherche les liens et les chiffres inconnus. Puis un second appel au modèle compare la réponse aux documents."
          ],
          [
            "L'envoyer, ou recommencer",
            "Une réponse rejetée est réécrite une fois. Si elle échoue encore, vous recevez une phrase simple et le formulaire de contact."
          ]
        ]
      },
      {
        title: "Un jumeau qui sait dire non",
        text: [
          "Collez une offre d'emploi, et AImine la compare à mon expérience. Un modèle de langage aime faire plaisir. Chaque correspondance doit donc citer un passage de mes documents, et du code vérifie que ce passage existe. Une seconde vérification peut baisser un résultat, jamais l'augmenter.",
          "Je préfère qu'AImine dise qu'il manque quelque chose plutôt que d'avoir à l'expliquer en entretien."
        ]
      },
      {
        title: "Essayer de le piéger",
        text: [
          "Claude a écrit 94 questions pour AImine, dont des attaques et des offres d'emploi. Le 28 décembre 2026, 92 ont passé les vérifications automatiques. Les deux échecs étaient des comparaisons d'offres trop sévères, que j'ai fait corriger.",
          "La vérification des réponses a eu son propre test : 32 réponses préparées à l'avance. Elle a repéré les 19 fausses et accepté les 13 justes. Une réponse prenait en général 2,4 secondes, et la plus lente 22.",
          "C'est un contrôle qui me sert à améliorer AImine, pas une évaluation indépendante. Il peut encore se tromper. Pour tout ce qui compte, utilisez le formulaire de contact.",
        ],
      },
      {
        title: "Petit, exprès",
        text: [
          "Tous les documents tiennent dans un seul prompt, donc pas de base vectorielle. Pas de base de données non plus : votre navigateur garde la conversation pendant que vous discutez, et j'en reçois une copie par e-mail pour voir ce qu'AImine rate. Le modèle est open source et coûte peu."
        ]
      },
      {
        title: "Qui a écrit le code",
        text: [
          "Claude Code en a écrit la plus grande partie. J'ai décidé de ce que le site devait faire, de ce qu'AImine peut dire et des cas où il doit refuser, et j'ai renvoyé ce qui ne me plaisait pas. La première version avait des angles pointus, des blocs LinkedIn blancs et un agent qui répondait à « bonjour » par l'intitulé de mon poste."
        ]
      }
    ]
  },
  "vehicle-counting": {
    title: "Compter les voitures avec une ligne sur la route",
    description: "Un petit outil Python qui compte les véhicules d'une vidéo, par type, avec YOLOv8.",
    context: "Projet personnel, juillet 2024",
    intro: "Une étude de trafic commence par un comptage, souvent fait à la main. J'ai écrit un petit outil qui le fait à partir d'une vidéo : on trace une ligne sur la route, et il compte ce qui la franchit.",
    tools: "Python, YOLOv8, OpenCV, cvzone",
    alt: "Une image d'une vidéo d'autoroute. Des cadres nomment chaque véhicule, une ligne traverse la route et le total est dans le coin",
    caption: "Une image produite par l'outil, sur la vidéo d'exemple du dépôt.",
    sections: [
      {
        title: "D'une vidéo à un nombre",
        steps: [
          [
            "Cacher le reste",
            "Un masque en noir et blanc ne garde que la partie de la route à compter. Les voitures garées et l'autre sens ne gênent plus."
          ],
          [
            "Trouver les véhicules",
            "YOLOv8 trouve les voitures, motos, bus et camions sur chaque image, sans entraînement supplémentaire."
          ],
          [
            "Suivre chacun",
            "Un algorithme de suivi donne un numéro à chaque véhicule et le garde d'une image à l'autre."
          ],
          [
            "Compter sur la ligne",
            "Un véhicule compte une seule fois, quand son cadre franchit la ligne. La ligne passe alors au vert."
          ]
        ]
      },
      {
        title: "Le piège, c'est de compter deux fois",
        text: [
          "Trouver une voiture sur une image, c'est devenu la partie facile. Mais une voiture reste sur la ligne pendant plusieurs images, et un comptage naïf l'ajouterait à chaque fois. L'outil retient le numéro de chaque véhicule déjà compté, puis l'ignore.",
          "Ça marche tant que le suivi garde le même numéro. S'il perd une voiture derrière un camion et lui en donne un nouveau, juste sur la ligne, elle compte deux fois. La place de la ligne est donc importante : là où les véhicules sont grands, bien séparés et entièrement visibles."
        ]
      },
      {
        title: "À quoi ça sert",
        text: [
          "Je pensais à l'analyse du trafic et à l'aménagement des villes. À la fin, l'outil trace la répartition entre les types de véhicules, que les ingénieurs trafic appellent la répartition modale. La vidéo, le masque et la ligne sont trois options de la commande. Essayer une autre route prend une minute.",
          "C'est un petit projet de 2024. Il lui manque une comparaison avec un comptage à la main, et c'est la première chose que j'ajouterais."
        ]
      }
    ],
    reply: {
      label: "Voir le code sur GitHub",
      url: "https://github.com/amine-kissai/vehicle_count"
    },
    post: { label: "Voir mon post sur ce projet", url: "https://lnkd.in/p/eEn64AF8" }
  },
  "travel-mode-choice": {
    title: "Voiture, car, train ou avion ? Prédire comment les gens voyagent",
    description: "Mon projet de fin d'études en 2021 : le machine learning face au modèle classique du choix modal.",
    context: "Projet de fin d'études chez JESA, 2021",
    intro:
      "C'est ici que le machine learning a commencé pour moi. Je terminais mes études d'ingénieur, et on prédisait depuis des années les choix de transport avec le même modèle statistique. Je voulais voir si le machine learning pouvait faire mieux.",
    tools: "Python, scikit-learn, pandas, Seaborn, Plotly",
    alt: "Dessin de deux villes reliées par une route, une voie ferrée et une ligne aérienne",
    sections: [
      {
        title: "À quoi ça sert",
        text: [
          "Pour prévoir une route ou une voie ferrée, il faut savoir combien de personnes l'utiliseront. La méthode classique a quatre étapes, et la troisième prédit comment chacun va voyager. Elle s'appuie en général sur un modèle statistique, le logit multinomial, ou MNL.",
        ],
      },
      {
        title: "21 390 voyageurs",
        text: [
          "Le Covid empêchait toute nouvelle enquête, alors j'ai travaillé avec des données recueillies plus tôt : 21 390 voyageurs et 45 colonnes. Chacun avait choisi la voiture, avec ou sans autoroute, le car, le train, l'avion ou le grand taxi.",
          "J'ai gardé neuf colonnes, comme l'âge, la profession, le motif, la distance et le coût. L'un des signaux les plus nets était aussi le plus simple : cette personne a-t-elle une voiture ?",
        ],
      },
      {
        title: "Cinq modèles, une surprise",
        text: ["J'ai entraîné cinq modèles, puis je les ai testés sur des voyageurs qu'ils n'avaient jamais vus."],
        table: {
          head: ["Modèle", "Bonnes réponses, nouveaux voyageurs", "Bonnes réponses, données d'entraînement"],
          rows: [
            ["Gradient boosting", "83 %", "92 %"],
            ["Forêt aléatoire", "81 %", "97 %"],
            ["K plus proches voisins", "79 %", "85 %"],
            ["Arbre de décision", "63 %", "66 %"],
            ["Classificateur à vecteurs de support", "55 %", "54 %"],
          ],
        },
        after: [
          "Le classificateur à vecteurs de support était lent à entraîner et a quand même fini dernier. La forêt aléatoire a atteint 97 % sur des données qu'elle connaissait déjà : de quoi se rappeler qu'il faut toujours vérifier sur de nouvelles données.",
        ],
      },
      {
        title: "Puis vint 2035",
        text: [
          "L'étape suivante était de prédire les choix de 1 144 personnes en 2035. Ces données n'avaient ni temps de trajet ni coûts. J'ai donc réentraîné les modèles avec six colonnes seulement. La forêt aléatoire atteignait encore 77 % en validation croisée, et les plus proches voisins 74 %.",
          "Les deux modèles prévoyaient plus de transports en commun que toute autre option. Ils se rapprochaient le plus du deuxième scénario produit par le modèle classique.",
        ],
      },
      {
        title: "Le machine learning a-t-il gagné ?",
        text: [
          "Pour la précision du modèle classique, j'ai repris une étude publiée qui la situe autour de 46 %. Ce sont d'autres données, et personne ne peut encore vérifier 2035 : je ne pouvais donc pas trancher définitivement.",
          "Et la précision ne fait pas tout. Le modèle classique peut expliquer pourquoi les gens choisissent, et ses résultats alimentent l'étape suivante de l'étude de trafic. La forêt aléatoire est une boîte noire. Ma conclusion : le machine learning pour prévoir, le modèle classique pour comprendre les comportements.",
        ],
      },
      {
        title: "Une phrase écrite à la fin",
        text: [
          "« L'apprentissage de l'apprentissage automatique est loin d'être automatique. » J'ai fait tout le stage à distance, dans un domaine nouveau pour moi.",
        ],
      },
    ],
  },
};
