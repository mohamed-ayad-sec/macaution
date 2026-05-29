export const palette = {
  bg: "#F1ECDF",
  surface: "#FAF7F0",
  card: "#FFFFFF",
  ink: "#1F3D2E",
  inkSoft: "#52614F",
  inkFaint: "rgba(31,61,46,0.55)",
  sage: "#8FA68E",
  sageDeep: "#5A7256",
  sageSoft: "#D9DFD2",
  accent: "#C87A4A",
  accentSoft: "#F2D9C8",
  line: "rgba(31,61,46,0.10)",
  lineSoft: "rgba(31,61,46,0.06)",
  success: "#5A7256",
} as const;

export const typo = {
  display: '"Newsreader", "Source Serif Pro", Georgia, serif',
  body: '"DM Sans", "Geist", ui-sans-serif, system-ui, sans-serif',
  accent: '"Newsreader", serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
  displayWeight: 500,
  displayLetter: "-0.025em",
} as const;

export const copy = {
  h1: ["Récupère ton dépôt", "de garantie.", "Sans avocat. En 5 minutes."],
  sub: "Notre IA analyse ton dossier, rédige la mise en demeure et relance le propriétaire à ta place. 29 € tout compris, payés uniquement si on récupère.",
  cta1: "Rejoindre la liste d'attente",
  cta2: "Comment ça marche",
  bullets: [
    "Payé seulement si on récupère",
    "Sans avocat",
    "100 % en ligne",
  ],
  problemTitle: "Le problème : la majorité des locataires se font avoir",
  problemSub:
    "La récupération du dépôt de garantie reste l'un des litiges les plus fréquents entre locataires et bailleurs en France.",
  howTitle: "Comment ça marche",
  howSub: "Trois étapes, de l'envoi de ton bail au virement sur ton compte.",
  compareTitle: "Ce que tu paies, ce que tu gagnes",
  compareSub:
    "Pour récupérer ton dû, tu as plusieurs options. Voici ce que chacune te demande, en temps et en argent.",
  faqTitle: "Les questions qu'on nous pose",
  faqSub: "Tout ce que tu veux savoir avant de t'inscrire.",
  waitlistTitle: "Rejoins la liste d'attente",
  waitlistSub:
    "Lancement prévu été 2026. Tu seras prévenu en premier, et tu profites du tarif préférentiel des early adopters.",
} as const;
