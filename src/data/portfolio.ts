
export const portfolioData = {
  profile: {
    title: "Développeur Web",
    tagline: "Étudiant BTS SIO option SLAM — React, Next.js, TypeScript",
    email: "Enzocolombetdescorps@proton.me",
    github: "https://github.com/Enzodscp",
    linkedin: "https://www.linkedin.com/in/enzo-colombet-49637a3b3",
    location: "",
  },

  personalProjects: [
    {
      name: "RL Pokémon Champions",
      description:
        "IA qui apprend à jouer aux combats Pokémon Champions par apprentissage par renforcement, en s'entraînant sur un serveur Pokémon Showdown lancé en local.",
      technologies: ["Python", "PyTorch", "Stable-Baselines3 (PPO)", "poke-env", "Node.js"],
      details: [
        "Algorithme PPO : entraînement contre des bots scriptés, puis en self-play",
        "Chaque tour de combat converti en vecteur de 118 valeurs (attaques, équipe, PV, types, boosts, météo…)",
        "Actions illégales masquées ; récompense basée sur les PV, KO, statuts et victoire",
        "Reward shaping pour valoriser boosts, hazards et écrans ; journal des décisions tour par tour",
        "Format BSS avec mes propres équipes ; plus d'une dizaine de versions itératives",
      ],
      link: "https://github.com/Enzodscp/pokemon-champions-rl",
    },
  ],

  education: [
    {
      institution: "IPSSI Val d’Europe",
      field: "BTS SIO — option SLAM (Solutions Logicielles et Applications Métier)",
      period: "2025 - 2027 · 2e année",
      description: "Développement d'applications web et logicielles, bases de données, gestion de projet.",
    },
  ],

  experiences: [
    {
      company: "SOREA",
      position: "Stagiaire développeur web",
      duration: "Été 2026",
      description: "Stage sur une plateforme de bien-être gamifiée, en équipe, à partir d'une maquette Figma.",
      responsibilities: [
        "Intégration des écrans à partir de la maquette Figma, selon les besoins de la cliente",
        "Développement front-end principalement (React / Next.js)",
        "Contributions back-end ponctuelles (API, base de données avec Prisma)",
        "Travail en équipe sur une base de code existante",
      ],
    },
  ],

  skills: [
    {
      name: "Intégration d'une maquette",
      category: "Front-End",
      description: "Traduire une maquette Figma en interface web fidèle et responsive.",
      technologies: ["Figma", "React", "Tailwind CSS"],
      impact: "Mis en œuvre pendant le stage SOREA et sur ce portfolio.",
    },
    {
      name: "Interfaces interactives",
      category: "Front-End",
      description:
        "Composants interactifs : roue de défis, calendrier, carrousels, filtres, favoris.",
      technologies: ["React", "TypeScript", "CSS"],
      impact: "Fonctionnalités de l'espace digital SOREA.",
    },
    {
      name: "Back-end & base de données",
      category: "Back-End",
      description: "Notions d'API REST et d'ORM, lecture et évolution d'un schéma existant.",
      technologies: ["Node.js", "Prisma", "PostgreSQL"],
      impact: "Contributions ponctuelles côté serveur pendant le stage.",
    },
    {
      name: "Intelligence artificielle en local",
      category: "IA",
      description:
        "Utilisation de modèles d'IA exécutés sur ma propre machine, et apprentissage par renforcement.",
      technologies: ["Ollama", "Python", "Reinforcement Learning"],
      impact: "Projet RL Pokémon Champion et veille sur l'IA dans le jeu vidéo.",
    },
    {
      name: "Outils & méthodes",
      category: "Organisation",
      description: "Versionnage, travail en équipe, documentation et veille technologique.",
      technologies: ["Git", "GitHub", "VS Code"],
      impact: "Utilisés au quotidien en formation et en stage.",
    },
  ],

  projects: [
    {
      name: "Espace digital interactif",
      objective: "Outils de bien-être gamifiés pour les utilisatrices de la plateforme.",
      technologies: ["React", "Next.js", "TypeScript"],
      features: [
        "Roue de défis (Wheel-Spinner)",
        "Visualisation de progression",
        "Miroir de bien-être",
        "Calendrier de suivi",
        "Journaling (Mot à moi) et carnets personnels",
      ],
      results: "Écrans intégrés à partir de la maquette Figma.",
    },
    {
      name: "Module Coachs & réservation",
      objective: "Présenter les coachs et permettre de réserver une séance.",
      technologies: ["React", "API REST"],
      features: [
        "Filtres de recherche",
        "Carrousel animé",
        "Système de favoris",
        "Réservation de séances",
      ],
      results: "Partie front développée et reliée à l'API.",
    },
    {
      name: "Boutique en ligne",
      objective: "Vente de produits de bien-être.",
      technologies: ["React", "Node.js", "API REST"],
      features: ["Catalogue avec filtres", "Carrousel animé", "Favoris"],
      results: "Pages catalogue réalisées côté front.",
    },
  ],

  veilles: [
    {
      title: "L'intelligence artificielle dans le jeu vidéo",
      status: "Terminée",
      problematique:
        "Comment l'IA est-elle passée de simples règles codées à la main à des personnages capables de dialoguer librement, et quelles sont les limites de cette évolution pour les développeurs ?",
      axes: [
        "Les fondations : Pac-Man et ses machines à états, l'algorithme A*, les arbres de comportement (Halo) et le GOAP (F.E.A.R.)",
        "L'IA du jeu moderne : perception, FSM hiérarchiques, Utility AI et contrainte des ~16 ms par image",
        "La révolution des LLM : PNJ conversationnels (Inworld, NVIDIA ACE) et génération procédurale par machine learning",
        "Impacts et limites : latence, coût, hallucinations, perte de contrôle créatif et regard du métier (GDC 2026)",
      ],
      conclusion:
        "Le modèle le plus probable à court terme est hybride : l'IA classique garde la main sur le gameplay, l'IA générative intervient sur des zones précises comme les dialogues secondaires.",
    },
    {
      title: "L'anti-triche au niveau du noyau",
      status: "Terminée",
      problematique:
        "Jusqu'où un jeu vidéo peut-il descendre dans notre ordinateur pour lutter contre la triche, et ce modèle a-t-il encore un avenir ?",
      axes: [
        "Pourquoi l'anti-triche est descendu dans le noyau : la course aux armements avec les triches, Riot Vanguard, Easy Anti-Cheat, BattlEye et Javelin",
        "Les risques : stabilité (panne CrowdStrike de 2024), failles exploitées (pilote mhyprot2 de Genshin Impact), vie privée et exclusion de Linux et du Steam Deck",
        "Ce qui change : la Windows Resiliency Initiative, la preuve d'intégrité par Secure Boot, TPM et attestation, et Vanguard On-Demand",
        "Le lien avec le développement : ne jamais faire confiance au client (vérification côté serveur) et le RGPD (minimisation, protection dès la conception, transparence)",
      ],
      conclusion:
        "La tendance va de la surveillance permanente depuis le noyau vers la preuve que la machine est saine. La surveillance recule, mais elle est remplacée par des exigences matérielles plus strictes, qui décident aussi quels ordinateurs ont le droit de jouer.",
    },
  ],

  company: {
    name: "SOREA",
    description: "Plateforme de bien-être gamifiée",
    pillars: [
      "Un espace digital interactif et personnalisé",
      "Un accompagnement humain en ligne et en physique",
      "Une boutique en ligne",
    ],
    focus: "Développement personnel et bien-être au féminin",
    domainSize: "Bien-être & coaching",
    sizeCategory: "Start-up / PME",
    reach: "Stage été 2026",
  },
};

export const generateSkillsCSV = () => {
  const headers = ["Compétence", "Catégorie", "Description", "Technologies", "Mise en œuvre"];
  const rows = portfolioData.skills.map((skill) => [
    skill.name,
    skill.category,
    skill.description,
    skill.technologies.join(", "),
    skill.impact,
  ]);

  return [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");
};