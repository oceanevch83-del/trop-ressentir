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
  voyageur: {
    id: 'voyageur', src: 'media/art/friedrich-voyageur.jpg',
    title: 'Le Voyageur contemplant une mer de nuages', artist: 'Caspar David Friedrich', date: 'vers 1817',
    collection: 'Hamburger Kunsthalle, Hambourg', license: 'Domaine public',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg',
    role: "Une figure de dos, debout, dominant la tempête : l'image même de la maîtrise de soi — et d'un visage que l'on ne voit pas.",
    alt: "Un homme vu de dos, debout sur un rocher, surplombe une mer de brouillard.",
  },
  vague: {
    id: 'vague', src: 'media/art/hokusai-vague.jpg',
    title: 'Sous la vague au large de Kanagawa', artist: 'Katsushika Hokusai', date: 'vers 1830-1831',
    collection: 'Estampe — Trente-six vues du mont Fuji', license: 'Domaine public',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tsunami_by_hokusai_19th_century.jpg',
    role: 'La surface agitée : des embarcations prises dans la vague, une montagne immobile au loin.',
    alt: "Une immense vague aux crêtes d'écume menace trois barques ; le mont Fuji apparaît au loin.",
  },
  cri: {
    id: 'cri', src: 'media/art/munch-cri.jpg',
    title: 'Le Cri', artist: 'Edvard Munch', date: '1893',
    collection: 'Nasjonalmuseet, Oslo', license: 'Domaine public',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg',
    role: "Munch décrivait avoir senti « un cri infini traverser la nature ». Une image de la perception qui déborde, comme la sirène qui ne reste pas un simple bruit.",
    alt: 'Une figure aux mains plaquées sur le visage, sur un pont, sous un ciel aux ondulations rouges.',
  },
  moine: {
    id: 'moine', src: 'media/art/friedrich-moine.jpg',
    title: 'Le Moine au bord de la mer', artist: 'Caspar David Friedrich', date: '1808-1810',
    collection: 'Alte Nationalgalerie, Berlin', license: 'Domaine public',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Der_M%C3%B6nch_am_Meer_-_Google_Art_Project.jpg',
    role: "Une silhouette minuscule face à l'immensité. Ni fuite, ni indifférence : rester là, et regarder.",
    alt: "Une petite silhouette sur une grève face à une mer sombre et un ciel immense.",
  },
  impression: {
    id: 'impression', src: 'media/art/monet-impression.jpg',
    title: 'Impression, soleil levant', artist: 'Claude Monet', date: '1872',
    collection: 'Musée Marmottan Monet, Paris', license: 'Domaine public',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Monet_-_Impression,_Sunrise.jpg',
    role: "La lumière qui revient à la surface de l'eau. Une impression — c'est-à-dire, littéralement, ce qui nous a touchés.",
    alt: 'Un port dans la brume bleue, un soleil orange se reflète sur l\'eau, une barque au premier plan.',
  },
  legray: {
    id: 'legray', src: 'media/art/legray-vague.jpg',
    title: 'La Grande Vague, Sète', artist: 'Gustave Le Gray', date: '1857',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/261941',
    role: "L'une des premières photographies de la mer : une vague figée à l'instant où elle se brise. Ce qui nous traverse dure une seconde — et reste.",
    alt: "Photographie ancienne en noir et blanc : une vague se brise sur des rochers sous un ciel chargé de nuages, une jetée au loin.",
  },
  hammershoi: {
    id: 'hammershoi', src: 'media/art/hammershoi-clair-de-lune.jpg',
    title: 'Clair de lune, Strandgade 30', artist: 'Vilhelm Hammershøi', date: '1900-1906',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/441933',
    role: "Une pièce vide, une porte fermée, la lumière qui entre quand même. Tout ce que l'on garde à l'intérieur.",
    alt: "Peinture d'un intérieur vide aux murs sombres : une fenêtre à petits carreaux projette la lumière de la lune sur le plancher, à côté d'une porte close.",
  },
  main: {
    id: 'main', src: 'media/art/rodin-main-serree.jpg',
    title: 'La Main crispée (étude pour Les Bourgeois de Calais)', artist: 'Auguste Rodin', date: 'modelée vers 1885',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/207496',
    role: "Une main qui se ferme sur ce qu'elle ressent. S'endurcir, c'est d'abord serrer.",
    alt: "Sculpture en bronze d'une main aux doigts crispés, tendus vers le haut, sur un socle.",
  },
  redon: {
    id: 'redon', src: 'media/art/redon-yeux-clos.jpg',
    title: 'Les Yeux clos', artist: 'Odilon Redon', date: '1890',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/356778',
    role: "Fermer les yeux ne coupe rien : tout continue d'arriver, de l'intérieur.",
    alt: "Lithographie : un visage de femme aux yeux fermés, la tête légèrement inclinée, dessiné en traits gris très doux.",
  },
  atkins: {
    id: 'atkins', src: 'media/art/atkins-algue.jpg',
    title: 'Rhodomenia polycarpa (Photographs of British Algae)', artist: 'Anna Atkins', date: 'vers 1853',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/286896',
    role: "Une algue posée sur du papier sensible à la lumière : la première femme photographe a fait des images avec ce qui touche, simplement. Être sensible, au sens propre.",
    alt: "Cyanotype bleu profond : les ramifications blanches et fines d'une algue, comme des veines ou des branches.",
  },
  courbet: {
    id: 'courbet', src: 'media/art/courbet-mer-calme.jpg',
    title: 'La Mer calme', artist: 'Gustave Courbet', date: '1869',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/436005',
    role: "Après la tempête, une plage, deux barques, un ciel immense. Le calme n'est pas l'absence de ressenti.",
    alt: "Peinture d'une plage calme à marée basse : deux petites barques échouées, une mer turquoise et un grand ciel de nuages blancs.",
  },
  whistler: {
    id: 'whistler', src: 'media/art/whistler-nocturne.jpg',
    title: 'Nocturne (La Tamise à Battersea)', artist: 'James McNeill Whistler', date: '1878',
    collection: 'The Metropolitan Museum of Art, New York', license: 'Domaine public (Open Access, CC0)',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/337702',
    role: "La ville dans la brume, une barque seule sur l'eau. Ce que l'on perçoit à peine — et qui pourtant compte.",
    alt: "Lithographie grise et brumeuse : des cheminées d'usine au loin, un homme debout sur une barque au premier plan.",
  },
};

/** Chapitre où chaque œuvre apparaît (bibliothèque) */
export const ART_CHAPTER: Record<string, number> = {
  legray: 0, main: 1, voyageur: 1, hammershoi: 1, vague: 2, whistler: 2, cri: 3, redon: 3, courbet: 6,
  atkins: 3, moine: 6, impression: 7,
};
