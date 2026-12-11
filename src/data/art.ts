export interface Artwork {
  id: string;
  src: string;
  title: string;
  artist: string;
  date: string;
  collection: string;
  license: string;
  sourceUrl: string;
  /** Fonction narrative de l'image */
  role: string;
  alt: string;
}

export const ART: Record<string, Artwork> = {
  legray: {
    id: 'legray', src: 'media/art/legray-vague.jpg',
    title: 'La Grande Vague, Sète', artist: 'Gustave Le Gray', date: '1857',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/261941',
    role: "L'une des premières photographies de la mer : une vague figée à l'instant où elle se brise. Ce qui nous traverse dure une seconde — et reste.",
    alt: "Photographie ancienne en noir et blanc : une vague se brise sur des rochers sous un ciel chargé de nuages, une jetée au loin.",
  },
  main: {
    id: 'main', src: 'media/art/rodin-main-serree.jpg',
    title: 'La Main crispée (étude pour Les Bourgeois de Calais)', artist: 'Auguste Rodin', date: 'modelée vers 1885',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/207496',
    role: "Une main qui se ferme sur ce qu'elle ressent. S'endurcir, c'est d'abord serrer.",
    alt: "Sculpture en bronze d'une main aux doigts crispés, tendus vers le haut, sur un socle.",
  },
  brick: {
    id: 'brick', src: 'media/art/legray-brick.jpg',
    title: 'Brick au clair de lune', artist: 'Gustave Le Gray', date: '1856',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/261937',
    role: 'Un navire seul sur une mer immense : tenir le cap, ne rien laisser paraître.',
    alt: 'Photographie ancienne sépia : un voilier minuscule sur une mer scintillante, sous un ciel chargé de nuages éclairés à contre-jour.',
  },
  couture: {
    id: 'couture', src: 'media/art/carriere-couture.jpg',
    title: 'Femmes cousant autour d’une table', artist: 'Eugène Carrière', date: 'vers 1894-1896',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/442849',
    role: "Des visages et des gestes dans une brume brune : ce que l'on garde pour soi.",
    alt: "Peinture brumeuse dans des tons bruns : des visages et des mains se devinent autour d'une table, comme dans un brouillard.",
  },
  trombe: {
    id: 'trombe', src: 'media/art/courbet-trombe.jpg',
    title: 'Marine : la trombe', artist: 'Gustave Courbet', date: '1870',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/436006',
    role: 'Une mer agitée, des vagues qui se brisent contre les rochers sous la pluie.',
    alt: "Peinture d'une mer déchaînée : une grosse vague se brise contre des rochers sombres, sous un rideau de pluie grise.",
  },
  mediterranee: {
    id: 'mediterranee', src: 'media/art/legray-mediterranee.jpg',
    title: 'Mer Méditerranée, Sète', artist: 'Gustave Le Gray', date: '1857',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/283124',
    role: "La lumière sur l'eau, un horizon lointain.",
    alt: 'Photographie ancienne sépia : la lumière du soleil se reflète sur une mer calme, une côte sombre à droite, des nuages épais au-dessus.',
  },
  peur: {
    id: 'peur', src: 'media/art/redon-peur.jpg',
    title: 'La Peur', artist: 'Odilon Redon', date: '1866',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/369632',
    role: 'Une silhouette qui fuit à travers un paysage de rochers.',
    alt: 'Eau-forte en noir et blanc : dans un paysage de rochers et de falaises, une petite silhouette à cheval semble fuir.',
  },
  redon: {
    id: 'redon', src: 'media/art/redon-yeux-clos.jpg',
    title: 'Les Yeux clos', artist: 'Odilon Redon', date: '1890',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/356778',
    role: "Fermer les yeux ne coupe rien : tout continue d'arriver, de l'intérieur.",
    alt: "Lithographie : un visage de femme aux yeux fermés, la tête légèrement inclinée, dessiné en traits gris très doux.",
  },
  mer: {
    id: 'mer', src: 'media/art/courbet-mer.jpg',
    title: 'La Mer', artist: 'Gustave Courbet', date: '1865 ou après',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/436021',
    role: "Un ciel d'orage au-dessus d'une mer sombre.",
    alt: "Peinture d'une plage sous un ciel d'orage : de lourds nuages sombres, une mer agitée bordée d'écume, des rochers sur le sable.",
  },
  courbet: {
    id: 'courbet', src: 'media/art/courbet-mer-calme.jpg',
    title: 'La Mer calme', artist: 'Gustave Courbet', date: '1869',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/436005',
    role: "Après la tempête, une plage, deux barques, un ciel immense. Le calme n'est pas l'absence de ressenti.",
    alt: "Peinture d'une plage calme à marée basse : deux petites barques échouées, une mer turquoise et un grand ciel de nuages blancs.",
  },
  impression: {
    id: 'impression', src: 'media/art/monet-impression.jpg',
    title: 'Impression, soleil levant', artist: 'Claude Monet', date: '1872',
    collection: 'Musée Marmottan Monet, Paris', license: 'Domaine public',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Monet_-_Impression,_Sunrise.jpg',
    role: "La lumière qui revient à la surface de l'eau. Une impression — c'est-à-dire, littéralement, ce qui nous a touchés.",
    alt: 'Un port dans la brume bleue, un soleil orange se reflète sur l\'eau, une barque au premier plan.',
  },
};

/** Chapitre où chaque œuvre apparaît (bibliothèque) */
export const ART_CHAPTER: Record<string, number> = {
  legray: 0, main: 1, brick: 1, couture: 1, trombe: 2, mediterranee: 2, peur: 3, redon: 3, mer: 6, courbet: 6, impression: 7,
};
