// ==== FILTRES ====
export const projectFilters = [
  { slug: "creation", label: "création" },
  { slug: "refonte", label: "refonte" },
  { slug: "site-vitrine", label: "site vitrine" },
] as const;
export type ProjectFilter = (typeof projectFilters)[number]["slug"];

// ==== PROJETS ====
export type Project = {
  slug: string;
  title: string;
  label: string;
  categories: ProjectFilter[];
  visual: "lea" | "lea-bras-droit";
  description?: string; // ou problem / solution / result
  problem?: string;
  solution?: string;
  result?: string;
  url?: string;
  year: number;
  caseStudy: {
    facts: [term: string, value: string][];
    sections: { title: string; paragraphs: string[] }[];
    note?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "lea-grondin-bras-droit",
    title: "Site de Léa Grondin — Bras droit",
    label: "site vitrine · création",
    categories: ["site-vitrine", "creation"],
    visual: "lea-bras-droit",
    problem:
      "une nouvelle offre de bras droit pour les dirigeants de TPE, commerçants et artisans, sans site pour la présenter, car leagrondin.fr parle aux formateurs",
    solution:
      "un site d’une page, en mode nuit ou clair, où un quiz oriente vers la bonne offre et où tout mène à la réservation d’un appel",
    result: "ses deux offres sous la même adresse, chacune avec son site",
    url: "https://leagrondin.fr/",
    year: 2026,
    caseStudy: {
      facts: [
        ["Cliente", "Léa Grondin, bras droit freelance des TPE"],
        ["Projet", "création d’un site d’une seule page"],
        ["Format", "mode nuit par défaut, mode clair au choix"],
        ["Propriété", "le site appartient à Léa, sans abonnement"],
      ],
      sections: [
        {
          title: "Le point de départ",
          paragraphs: [
            "Léa Grondin, bras droit pédagogique des formateurs, lance une seconde offre : bras droit en freelance des dirigeants de TPE, commerçants et artisans, pour leur communication, leurs nouveaux clients et leur organisation. Son site leagrondin.fr devait rester consacré aux formateurs.",
            "Il lui fallait un site à part, pour rassurer les personnes qu’on lui recommande et les amener à réserver un appel. Elle est arrivée avec un brief et une maquette : ses textes, l’ordre des blocs et l’esprit du site.",
          ],
        },
        {
          title: "Ce que j’ai fait",
          paragraphs: [
            "Je suis partie de sa maquette pour concevoir et développer un site d’une seule page, avec un menu qui mène à chaque partie. Les textes, la charte, les témoignages et les logos de ses clients viennent de Léa.",
            "La page aide chacun à choisir : un téléphone animé montre ce que Léa prend en charge, les formules se lisent au mois ou à l’année, et un quiz de cinq questions oriente vers la bonne offre. Une seule action revient partout : réserver un appel.",
            "Le site s’affiche aussi bien sur téléphone que sur ordinateur, et il est préparé pour être bien compris de Google et des IA.",
            "Je l’ai mis en ligne à la racine de leagrondin.fr, sur l’hébergement de Léa, et j’ai déplacé son site pour les formateurs à l’adresse leagrondin.fr/formateurs : ses anciens liens y mènent toujours. Comme pour son premier site, les pages légales reprennent ses textes, et Léa possède son site, sans abonnement à une plateforme.",
          ],
        },
        {
          title: "Ce que ça a changé",
          paragraphs: [
            "Léa présente ses deux offres sous la même adresse, chacune avec son site et son public : leagrondin.fr pour les dirigeants de TPE, leagrondin.fr/formateurs pour les formateurs, écoles et coachs. Le site est en ligne depuis le 7 décembre 2026.",
          ],
        },
      ],
    },
  },
  {
    slug: "lea-grondin",
    title: "Site de Léa Grondin — Bras droit pédagogique",
    label: "site vitrine · refonte",
    categories: ["site-vitrine", "refonte"],
    visual: "lea",
    problem:
      "un one-page créé sur Lovable (IA), trop long pour comprendre vite ce que propose cette consultante business, et où l’on ne retrouvait pas la signature de Léa",
    solution:
      "un site vitrine de plusieurs pages, rapide et agréable sur téléphone comme sur ordinateur, structuré pour être bien référencé sur Google et les IA",
    result: "une offre plus claire et un site qui lui ressemble",
    url: "https://leagrondin.fr/formateurs/",
    year: 2026,
    caseStudy: {
      facts: [
        ["Cliente", "Léa Grondin, bras droit pédagogique des formateurs"],
        ["Projet", "refonte d’un site d’une seule page"],
        ["Pages", "5 après la refonte"],
        ["Propriété", "le site appartient à Léa, sans abonnement"],
      ],
      sections: [
        {
          title: "Le point de départ",
          paragraphs: [
            "Léa Grondin est consultante business, le bras droit pédagogique des formateurs, écoles et coachs. Son site tenait sur une seule page, générée avec Lovable, un outil d’IA. Elle était si longue qu’on ne comprenait pas vite ce que Léa propose, et on n’y retrouvait pas sa signature.",
          ],
        },
        {
          title: "Ce que j’ai fait",
          paragraphs: [
            "J’ai commencé par relever tout le contenu de son site, mot pour mot, pour ne rien perdre. Tout ce qui est en ligne vient d’elle : ses textes, ses clients, ses témoignages, sa photo. Aucun chiffre ni logo inventé.",
            "J’ai ensuite conçu et développé un site vitrine de cinq pages : accueil, offre, à propos, blog et contact. Il s’affiche aussi bien sur téléphone que sur ordinateur, et chaque page a son titre et sa description pour Google. Deux séries de retours, fin août puis début octobre, ont affiné les contenus.",
            "Ses pages légales reprennent les textes qu’elle m’a fournis : je ne rédige pas de documents juridiques.",
            "Léa possède son site : ce sont de simples fichiers, qu’elle peut héberger où elle veut, sans abonnement à une plateforme.",
          ],
        },
        {
          title: "Ce que ça a changé",
          paragraphs: [
            "Son offre est plus claire, et son site lui ressemble. Elle en parle mieux que moi :",
          ],
        },
      ],
    },
  },
];

// ==== PAGE PROJETS ====
export const projectsPage = {
  intro:
    "Je suis Laura Fontaine, et voici les sites que j’ai conçus et développés sous le nom Flaura.dev. Pour chacun : le point de départ, ce que j’ai fait et ce que ça a changé.",
  description:
    "Les projets de Flaura.dev en détail : le point de départ, ce que j’ai fait et ce que ça a changé, avec le témoignage de la cliente.",
  listTitle: "Sites vitrines, refontes et créations web",
};

export const HOME_PROJECTS_COUNT = 3; // cartes sur l'accueil

// ==== TEMOIGNAGE ====
export const testimonial = {
  projectSlug: "lea-grondin",
  // *texte* = en rose
  quote: [
    "Laura a refait entièrement mon site web. Et c’est un vrai plaisir d’avoir travaillé avec elle ! Elle a *tout de suite compris mon positionnement* et ses recommandations ont été super pertinentes pour clarifier mon offre. Côté technique, elle maîtrise son sujet : *le résultat est très pro* et je suis ravie de mon nouveau site.",
    "Mais ce que j’ai le plus apprécié, c’est sa posture : à l’écoute, rigoureuse dans le suivi, réactive sur les corrections. On se sent *entre de bonnes mains*. Si vous cherchez quelqu’un pour votre site, *foncez !*",
  ],
  author: "Léa Grondin — Consultante Business",
};
