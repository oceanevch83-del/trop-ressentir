export type RefCategory =
  | 'etude'
  | 'ouvrage'
  | 'presse'
  | 'spectacle'
  | 'citation'
  | 'lexique'
  | 'piste'
  | 'film';

export type Origin = 'pdf' | 'complement';
export type Verification = 'verifie' | 'a-preciser' | 'non-localise';

export interface Reference {
  id: string;
  cat: RefCategory;
  title: string;
  authors: string;
  year?: string;
  publication?: string;
  details?: string;
  url?: string;
  doi?: string;
  origin: Origin;
  chapters: number[];
  /** Comment la référence est utilisée dans le récit */
  context: string;
  verification: Verification;
  verificationNote?: string;
  /** Passages des PDF qui citent cette référence */
  passages?: string[];
  people?: string[];
}

export const CATEGORY_LABEL: Record<RefCategory, string> = {
  etude: 'Étude scientifique',
  ouvrage: 'Ouvrage',
  presse: 'Presse & médias',
  spectacle: 'Spectacle',
  citation: 'Citation littéraire',
  lexique: 'Ressource lexicale',
  piste: 'Piste documentaire',
  film: 'Film documentaire',
};

export const REFERENCES: Reference[] = [
  // ───────── Références présentes dans les PDF ─────────
  {
    id: 'assenheim-2020', cat: 'ouvrage', origin: 'pdf', chapters: [3],
    title: 'Mon cerveau est hyper. Haut potentiel et hypersensibilité',
    authors: 'Cathy Assenheim', year: '2020', publication: 'De Boeck Supérieur',
    details: '191 p. — ISBN 978-2-8073-3030-6',
    context: "Source de la définition de l'hypersensibilité utilisée dans l'article « Trop ressentir… » : « une sensibilité plus haute que la moyenne, c'est-à-dire une réactivité extrême aux stimuli, qu'ils soient internes (pensée, croyance, émotion) et/ou externes ».",
    verification: 'a-preciser',
    verificationNote: "Le PDF ne donne que « (Assenheim, 2020) ». L'ouvrage a été identifié (auteure, éditeur, ISBN) ; la page exacte de la citation reste à préciser.",
    passages: ['B03'], people: ['Cathy Assenheim'],
  },
  {
    id: 'gazale-2017', cat: 'ouvrage', origin: 'pdf', chapters: [1],
    title: 'Le Mythe de la virilité. Un piège pour les deux sexes',
    authors: 'Olivia Gazalé', year: '2017', publication: 'Robert Laffont (rééd. Pocket, 2019)',
    url: 'https://fr.wikipedia.org/wiki/Olivia_Gazal%C3%A9',
    context: "Cité via France Culture : l'idéal viril peut devenir une contrainte en imposant aux hommes de faire leurs preuves et de correspondre à des attentes de force et de maîtrise de soi.",
    verification: 'verifie',
    passages: ['A06'], people: ['Olivia Gazalé'],
  },
  {
    id: 'france-culture-gazale', cat: 'presse', origin: 'pdf', chapters: [1],
    title: "Émission ou article France Culture sur les travaux d'Olivia Gazalé",
    authors: 'France Culture',
    context: "L'article s'appuie sur « France Culture, en revenant sur les travaux d'Olivia Gazalé autour du mythe de la virilité ».",
    verification: 'non-localise',
    verificationNote: "Ni titre, ni date, ni lien dans le PDF. Contenu non retrouvé lors de nos vérifications : à compléter par l'équipe. Alternatives vérifiées proposées dans le chapitre 1 : entretiens vidéo de La Grande Librairie (France Télévisions) et de France 24.",
    passages: ['A06'], people: ['Olivia Gazalé'],
  },
  {
    id: 'beres-tendresse', cat: 'spectacle', origin: 'pdf', chapters: [1],
    title: 'La Tendresse',
    authors: 'Julie Berès (mise en scène) — Cie Les Cambrioleurs',
    publication: 'Texte et dramaturgie : Kevin Keiss, Lisa Guez, Alice Zeniter, Julie Berès',
    url: 'https://metropole.nantes.fr/actualites/le-masculin-est-ultra-conditionne-et-on-en-parle-peu',
    context: "Pièce consacrée aux masculinités contemporaines, construite à partir de témoignages de jeunes hommes : la difficulté de reconnaître ses faiblesses, ses échecs ou ses difficultés face à l'injonction d'être fort.",
    verification: 'verifie',
    verificationNote: 'Équipe d\'écriture d\'après la presse (Les Inrocks, Artcena). Lien : entretien avec Julie Berès publié par Nantes Métropole, « Le masculin est ultra-conditionné et on en parle peu ». Critique complémentaire : Artcena, « La Tendresse de Julie Berès ».',
    passages: ['A07'], people: ['Julie Berès'],
  },
  {
    id: 'guo-2013', cat: 'etude', origin: 'pdf', chapters: [2],
    title: "Exposure to violence reduces empathetic responses to other's pain",
    authors: 'Guo, X., Zheng, L., Wang, H., Zhu, L., Li, J., Wang, Q., Dienes, Z. & Yang, Z.',
    year: '2013', publication: 'Brain and Cognition, 82(2), 187-191',
    doi: '10.1016/j.bandc.2013.04.005', url: 'https://doi.org/10.1016/j.bandc.2013.04.005',
    context: "En IRM fonctionnelle, une exposition de courte durée à des contenus violents diminue les évaluations de la douleur d'autrui et l'activation de l'insula antérieure et du cortex cingulaire moyen antérieur.",
    verification: 'a-preciser',
    verificationNote: "Cité dans le PDF sous la forme « Xiyuan Gao, 2013 ». L'étude correspondant à la description (2013, IRMf, réactions empathiques réduites) est celle de Xiuyan Guo et al. Nom d'auteur à corriger dans l'article.",
    passages: ['A12'],
  },
  {
    id: 'acevedo-2018', cat: 'etude', origin: 'pdf', chapters: [3, 4],
    title: 'The functional highly sensitive brain: a review of the brain circuits underlying sensory processing sensitivity and seemingly related disorders',
    authors: 'Acevedo, B., Aron, E., Pospos, S. & Jessen, D.',
    year: '2018', publication: 'Philosophical Transactions of the Royal Society B, 373(1744), 20170161',
    doi: '10.1098/rstb.2017.0161', url: 'https://doi.org/10.1098/rstb.2017.0161',
    context: "Revue scientifique décrivant les liens entre la sensibilité au traitement sensoriel (SPS), l'attention, la conscience des émotions et certains processus liés à l'empathie.",
    verification: 'verifie', passages: ['A19'], people: ['Bianca Acevedo'],
  },
  {
    id: 'li-2023', cat: 'etude', origin: 'pdf', chapters: [5],
    title: "Children's sensory processing sensitivity and prosocial behaviors: Testing the differential susceptibility theory",
    authors: 'Li, X., Li, Z., Jiang, J. & Yan, N.',
    year: '2023', publication: 'Journal of Experimental Psychology: General, 152(5), 1334-1350',
    doi: '10.1037/xge0001314', url: 'https://doi.org/10.1037/xge0001314',
    context: "Deux échantillons d'enfants de 3 à 6 ans (N = 120 et N = 151). Les enfants très sensibles sont davantage influencés par leur environnement dans le développement de leurs comportements prosociaux.",
    verification: 'verifie',
    verificationNote: "Chiffres du PDF confirmés. Précision : le résumé indique une plus grande sensibilité à l'influence d'une parentalité négative (et, en laboratoire, à des retours négatifs observés), en particulier pour la sensibilité esthétique.",
    passages: ['A26'],
  },
  {
    id: 'dejours-1998', cat: 'ouvrage', origin: 'pdf', chapters: [6],
    title: "Souffrance en France. La banalisation de l'injustice sociale",
    authors: 'Christophe Dejours', year: '1998', publication: 'Éditions du Seuil',
    url: 'https://fr.wikipedia.org/wiki/Christophe_Dejours',
    context: "Analyse des mécanismes sociaux pouvant conduire à une tolérance croissante face à la souffrance et à l'injustice.",
    verification: 'verifie', passages: ['A30'], people: ['Christophe Dejours'],
  },
  {
    id: 'rousseau-julie', cat: 'citation', origin: 'pdf', chapters: [6],
    title: "Julie ou la Nouvelle Héloïse",
    authors: 'Jean-Jacques Rousseau', year: '1761',
    url: 'https://fr.wikisource.org/wiki/Julie_ou_la_Nouvelle_H%C3%A9lo%C3%AFse/Premi%C3%A8re_partie',
    details: 'Première partie, lettre XXVI (Saint-Preux à Julie)',
    context: "« Ô Julie ! Que c'est un fatal présent du ciel qu'une âme sensible ! Celui qui l'a reçue doit s'attendre à n'avoir que peine et douleur sur la terre. » — la citation à l'origine du choix du sujet, découverte dans un article de Christophe André.",
    verification: 'verifie',
    verificationNote: "Localisée : première partie, lettre XXVI « à Julie » (texte de Wikisource, Œuvres complètes, t. II). Le texte original écrit « Celui qui l'a reçu » (le présent) et non « reçue ».",
    passages: ['C07'], people: ['Jean-Jacques Rousseau'],
  },
  {
    id: 'le1-andre', cat: 'presse', origin: 'pdf', chapters: [6],
    title: '« Hypersensible ou ultranombriliste ? » — le regard du psychiatre Christophe André',
    authors: 'Christophe André', year: '2025',
    publication: 'Le 1 hebdo, n° 530, « Sommes-nous trop sensibles ? », mercredi 29 janvier 2025',
    url: 'https://le1hebdo.fr',
    context: "L'article de Christophe André cite Rousseau : « Ô Julie ! Que c'est un fatal présent du ciel qu'une âme sensible ! » C'est le point de départ du sujet, selon le carnet de bord.",
    verification: 'verifie',
    verificationNote: "Numéro, date et titre lus sur la photographie du carnet de bord (couverture et sommaire). Le texte de l'article lui-même n'a pas pu être consulté en ligne.",
    passages: ['C07'], people: ['Christophe André'],
  },
  {
    id: 'le1-530', cat: 'presse', origin: 'pdf', chapters: [6],
    title: 'Le 1 hebdo n° 530 — « Sommes-nous trop sensibles ? »',
    authors: 'Le 1 hebdo', year: '2025', publication: 'Mercredi 29 janvier 2025',
    url: 'https://le1hebdo.fr',
    details: "Sommaire lu sur la photo : « Hypersensible ou ultranombriliste ? » (Christophe André, psychiatre) ; « Le miroir déformant de l'empathie » (Samah Karaki, neuroscientifique) ; « Comment la société modèle nos émotions » (entretien avec l'historien Hervé Mazurel) ; « Une jeunesse si fragile ? » (entretien avec la sociologue Anne Muxel).",
    context: "Le numéro qui a décidé du sujet, photographié dans le carnet de bord. Les autres contributions du numéro sont autant de pistes pour prolonger l'enquête.",
    verification: 'verifie',
    verificationNote: 'Informations lues sur la photographie du carnet de bord.',
    passages: ['C01', 'C07'],
  },
  {
    id: 'dreyfus-1898', cat: 'citation', origin: 'pdf', chapters: [6],
    title: 'Lettre à Lucie Dreyfus, îles du Salut, 16 juillet 1898',
    authors: 'Alfred Dreyfus', year: '1898', publication: "Lettres d'un innocent, Stock, 1898",
    context: "Extrait publié en une du 1 hebdo n° 530 (« Ce qu'écrivait Alfred Dreyfus à sa femme ») et visible sur la photo du carnet : Dreyfus distingue la sensiblerie, « une faiblesse », de la sensibilité, qu'« il faut lui laisser ».",
    verification: 'a-preciser',
    verificationNote: "Transcription partielle depuis la photographie (le bord gauche de la colonne est coupé) : les mots entre crochets sont restitués. À vérifier dans le texte de Lettres d'un innocent avant toute citation longue.",
    people: ['Alfred Dreyfus'],
  },
  {
    id: 'le1-418', cat: 'piste', origin: 'pdf', chapters: [],
    title: 'Le 1 hebdo n° 418 — « Cancers, tout ce qui a changé »',
    authors: 'Le 1 hebdo', year: '2022', publication: 'Mercredi 12 octobre 2022',
    context: "L'autre sujet envisagé au départ, photographié à côté du numéro sur la sensibilité.",
    verification: 'verifie', verificationNote: 'Numéro et date lus sur la photographie du carnet de bord.',
    passages: ['C01'],
  },
  {
    id: 'robert-synonymes', cat: 'lexique', origin: 'pdf', chapters: [3],
    title: 'Hypersensibilité — synonymes',
    authors: 'Dictionnaire Le Robert',
    url: 'https://dictionnaire.lerobert.com/synonymes/hypersensibilite',
    context: "Lien [1] de la note « pour le webdocumentaire » : allergie, hyperesthésie.",
    verification: 'verifie', passages: ['B21'],
  },
  {
    id: 'synonymo', cat: 'lexique', origin: 'pdf', chapters: [3],
    title: 'Synonymes de « hypersensibilité »',
    authors: 'Synonymo.fr',
    url: 'https://www.synonymo.fr/synonyme/hypersensibilit%C3%A9',
    context: 'Lien [2] de la note « pour le webdocumentaire ».',
    verification: 'verifie', passages: ['B21'],
  },
  {
    id: 'cairn', cat: 'piste', origin: 'pdf', chapters: [],
    title: 'Revues de psychologie et de psychologie sociale',
    authors: 'Cairn.info', url: 'https://www.cairn.info',
    context: 'Piste de recherche notée dans le carnet de bord.',
    verification: 'verifie', passages: ['C04'],
  },
  {
    id: 'openedition', cat: 'piste', origin: 'pdf', chapters: [],
    title: 'Articles sur ouvrages',
    authors: 'OpenEdition', url: 'https://www.openedition.org',
    context: 'Piste de recherche notée dans le carnet de bord.',
    verification: 'verifie', passages: ['C04'],
  },

  // ───────── Recherches complémentaires ─────────
  {
    id: 'acevedo-2014', cat: 'etude', origin: 'complement', chapters: [4],
    title: "The highly sensitive brain: an fMRI study of sensory processing sensitivity and response to others' emotions",
    authors: 'Acevedo, B. P., Aron, E. N., Aron, A., Sangster, M.-D., Collins, N. & Brown, L. L.',
    year: '2014', publication: 'Brain and Behavior, 4(4), 580-594',
    doi: '10.1002/brb3.242', url: 'https://doi.org/10.1002/brb3.242',
    context: "Étude en neuro-imagerie évoquée sans date dans l'article : activité plus importante, chez les personnes très sensibles, dans des régions liées à l'attention, à la conscience et au traitement des émotions, notamment face aux émotions de leur partenaire.",
    verification: 'verifie',
    verificationNote: "Identification proposée par nos soins pour l'étude non datée du PDF.",
    passages: ['A20'], people: ['Bianca Acevedo'],
  },
  {
    id: 'gao-2017', cat: 'etude', origin: 'complement', chapters: [2],
    title: 'Long-Time Exposure to Violent Video Games Does Not Show Desensitization on Empathy for Pain: An fMRI Study',
    authors: 'Gao, X., Pan, W., Li, C., Weng, L., Yao, M. & Chen, A.',
    year: '2017', publication: 'Frontiers in Psychology, 8, 650',
    doi: '10.3389/fpsyg.2017.00650', url: 'https://doi.org/10.3389/fpsyg.2017.00650',
    context: "Exemple des « autres recherches » qui invitent à nuancer : une exposition prolongée aux jeux vidéo violents n'y montre pas de désensibilisation de l'empathie pour la douleur.",
    verification: 'verifie',
    verificationNote: "Ajout éditorial : probablement à l'origine de la confusion « Xiyuan Gao » dans l'article.",
    passages: ['A13'],
  },
  {
    id: 'aron-1997', cat: 'etude', origin: 'complement', chapters: [3],
    title: 'Sensory-processing sensitivity and its relation to introversion and emotionality',
    authors: 'Aron, E. N. & Aron, A.',
    year: '1997', publication: 'Journal of Personality and Social Psychology, 73(2), 345-368',
    doi: '10.1037/0022-3514.73.2.345', url: 'https://doi.org/10.1037/0022-3514.73.2.345',
    context: "Article fondateur du concept de Sensory Processing Sensitivity. Sert à situer le chiffre « plus de 20 % » de l'article : la littérature évoque le plus souvent 15 à 20 % de la population.",
    verification: 'verifie', passages: ['A18', 'B04'], people: ['Elaine Aron'],
  },
  {
    id: 'sensitive-2015', cat: 'film', origin: 'complement', chapters: [3, 4],
    title: 'Sensitive: The Untold Story',
    authors: 'Will Harper (réal.), d\'après les travaux d\'Elaine Aron', year: '2015',
    url: 'https://www.imdb.com/title/tt5120656/',
    context: "Documentaire sur la haute sensibilité, avec notamment Elaine Aron et Bianca Acevedo. Un extrait officiel sur les études cérébrales est intégré au chapitre 4.",
    verification: 'verifie', people: ['Elaine Aron', 'Bianca Acevedo'],
  },
];

export const REF = Object.fromEntries(REFERENCES.map((r) => [r.id, r])) as Record<string, Reference>;
