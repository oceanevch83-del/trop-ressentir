export type MediaKind = 'video' | 'audio' | 'placeholder';

export interface MediaItem {
  id: string;
  kind: MediaKind;
  youtubeId?: string;
  title: string;
  author: string;
  source: string;
  url?: string;
  duration?: string;
  chapter: number;
  /** Rôle du média dans le récit */
  context: string;
  /** Vérifié par oEmbed YouTube (existence + intégration autorisée) */
  verified?: string;
}

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const V = 'Vérifié le 10/12/2026 : vidéo en ligne et intégration autorisée (oEmbed YouTube).';

export const MEDIA: MediaItem[] = [
  // Chapitre 1
  {
    id: 'gazale-lgl', kind: 'video', youtubeId: 'j2t43tpOGJs', chapter: 1, duration: '14 min',
    title: 'Olivia Gazalé met en avant « Le mythe de la virilité »',
    author: 'La Grande Librairie — France Télévisions', source: 'YouTube', url: yt('j2t43tpOGJs'),
    context: "Alternative vérifiée à la source France Culture citée dans l'article (non localisée) : la philosophe présente elle-même son livre sur le plateau de La Grande Librairie.",
    verified: V,
  },
  {
    id: 'gazale-f24', kind: 'video', youtubeId: 'FkTYzFTuMsw', chapter: 1, duration: '13 min',
    title: 'Olivia Gazalé : « Le sexisme est un poison pour les deux sexes »',
    author: 'FRANCE 24', source: 'YouTube', url: yt('FkTYzFTuMsw'),
    context: "Entretien avec l'autrice du Mythe de la virilité : l'idéal viril comme piège, y compris pour les hommes.",
    verified: V,
  },
  {
    id: 'tendresse-tgp', kind: 'video', youtubeId: 'AZdS7WP4dAY', chapter: 1, duration: '3 min',
    title: 'La Tendresse — Julie Berès',
    author: 'TGP — CDN de Saint-Denis', source: 'YouTube', url: yt('AZdS7WP4dAY'),
    context: "Bande-annonce de la pièce citée dans l'article : de jeunes hommes face à l'injonction d'être forts.",
    verified: V,
  },
  {
    id: 'beres-orleans', kind: 'video', youtubeId: '8h_pkJI3a2w', chapter: 1, duration: '5 min',
    title: 'Interview Julie Berès — « La Tendresse »',
    author: 'Scène nationale / Théâtre d\'Orléans', source: 'YouTube', url: yt('8h_pkJI3a2w'),
    context: 'La metteuse en scène explique sa démarche autour des masculinités contemporaines.',
    verified: V,
  },
  // Chapitre 2
  {
    id: 'zdnet-fatigue', kind: 'video', youtubeId: 'S3EoeNvnJcQ', chapter: 2, duration: '1 min 30',
    title: 'Le traumatisme collectif sur les médias sociaux conduit à la fatigue compassionnelle',
    author: 'ZDNet.fr', source: 'YouTube', url: yt('S3EoeNvnJcQ'),
    context: "Complément à « Le piège est double » : ce que produit l'exposition répétée à la détresse sur les réseaux.",
    verified: V,
  },
  {
    id: 'arte-detox', kind: 'video', youtubeId: 'ZvSfmW9F6tE', chapter: 2, duration: '30 min',
    title: 'Détox numérique : alors, heureux ? — Twist',
    author: 'ARTE', source: 'YouTube', url: yt('ZvSfmW9F6tE'),
    context: "Magazine culturel d'ARTE sur notre rapport aux écrans et au défilement permanent.",
    verified: V,
  },
  // Chapitre 3
  {
    id: 'tedx-michelon', kind: 'video', youtubeId: 'B02id1Jcv4I', chapter: 3, duration: '16 min',
    title: "L'éclairage des neurosciences sur l'hypersensibilité",
    author: 'Pascale Michelon — TEDxINSAToulouse', source: 'YouTube (TEDx Talks)', url: yt('B02id1Jcv4I'),
    context: "Conférence de vulgarisation sur ce que la recherche dit de la sensibilité au traitement sensoriel.",
    verified: V,
  },
  {
    id: 'rts-ressentir', kind: 'video', youtubeId: 'yu-WkDy07sk', chapter: 3, duration: '32 min',
    title: "Tout ressentir, tout le temps : la réalité de l'hypersensibilité",
    author: 'RTS — Radio Télévision Suisse', source: 'YouTube', url: yt('yu-WkDy07sk'),
    context: "Reportage de la télévision publique suisse : des témoignages réels qui font écho à l'expérience de la sirène.",
    verified: V,
  },
  {
    id: 'clobert-cerveau', kind: 'video', youtubeId: '69IASM1kn3c', chapter: 3, duration: '1 h 09',
    title: "L'hypersensibilité : qu'en dit la science ? — Conférence avec Nathalie Clobert",
    author: 'Cerveau & Psycho', source: 'YouTube', url: yt('69IASM1kn3c'),
    context: "Pour aller plus loin : état des connaissances scientifiques, avec les nuances nécessaires.",
    verified: V,
  },
  // Chapitre 4
  {
    id: 'sensitive-brain', kind: 'video', youtubeId: 'qep36Vy_0pE', chapter: 4, duration: '2 min',
    title: 'HSP brain studies — extrait de « Sensitive: The Untold Story »',
    author: 'Sensitive Movie', source: 'YouTube', url: yt('qep36Vy_0pE'),
    context: 'Extrait du documentaire de 2015 consacré aux études cérébrales sur les personnes très sensibles (en anglais).',
    verified: V,
  },
  {
    id: 'acevedo-additude', kind: 'video', youtubeId: 'IkVwSs9z6I4', chapter: 4, duration: '1 min',
    title: 'Sensory Processing Sensitivity in Neurodivergent People (with Bianca Acevedo, Ph.D.)',
    author: 'ADDitude Magazine', source: 'YouTube', url: yt('IkVwSs9z6I4'),
    context: "Bianca Acevedo, autrice des travaux cités dans l'article, en personne (en anglais).",
    verified: V,
  },
  // Chapitre 6
  {
    id: 'dejours-cairn', kind: 'video', youtubeId: 'mpnew2KJbfQ', chapter: 6, duration: '5 min',
    title: 'Christophe Dejours — Psychopathologie du travail (extrait 1)',
    author: 'Cairn.info', source: 'YouTube', url: yt('mpnew2KJbfQ'),
    context: "Le psychiatre et psychanalyste dont l'ouvrage Souffrance en France est cité dans l'article.",
    verified: V,
  },
  {
    id: 'dejours-souffrance', kind: 'video', youtubeId: '7l3o9jKwaCk', chapter: 6, duration: '6 min',
    title: "Souffrance en France : la banalisation de l'injustice sociale. Christophe Dejours.",
    author: 'Vincent Patigniez — Respectives Formation', source: 'YouTube', url: yt('7l3o9jKwaCk'),
    context: "Présentation de l'ouvrage de 1998 par un formateur (chaîne indépendante) — à visionner comme une introduction, non comme une source primaire.",
    verified: V,
  },
  {
    id: 'cca-force', kind: 'video', youtubeId: 'U8fyh0CAPPI', chapter: 6, duration: '58 min',
    title: "Hypersensibilité : et si c'était une force ? — Ça commence aujourd'hui",
    author: 'France Télévisions', source: 'YouTube', url: yt('U8fyh0CAPPI'),
    context: "Émission de témoignages : des personnes hypersensibles racontent leur rapport au monde. Fait écho à la question de l'article (« Et si l'hypersensibilité était une force ? »).",
    verified: V,
  },
  {
    id: 'inter-vivre', kind: 'audio', youtubeId: 'KTk2fT19xNQ', chapter: 6, duration: '45 min',
    title: 'Comment bien vivre son hypersensibilité ? (France Inter) — audio',
    author: 'La psy buissonnière, par Cécile Guéret', source: 'YouTube (audio)', url: yt('KTk2fT19xNQ'),
    context: "Émission radio (format podcast) : se protéger sans se couper de ce que l'on ressent.",
    verified: V + ' Diffusion d\'une émission de France Inter par la chaîne de son animatrice.',
  },
  // Chapitre 7 — emplacement prévu
  {
    id: 'podcast-equipe', kind: 'placeholder', chapter: 7,
    title: "Podcast de l'équipe — enregistré pendant le TD du 11 décembre",
    author: 'Amandine Habay & Océane Viola–Chotteau', source: 'À venir',
    context: "Le carnet de bord prévoit un podcast enregistré le 11 décembre. Cet emplacement est prêt à l'accueillir (fichier audio + transcription). Aucun contenu n'a été inventé.",
  },
];

export const MEDIA_BY_ID = Object.fromEntries(MEDIA.map((m) => [m.id, m])) as Record<string, MediaItem>;
