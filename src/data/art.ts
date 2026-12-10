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
  carnet: {
    id: 'carnet', src: 'media/archives/carnet-magazines.jpg',
    title: 'Les deux sujets envisagés', artist: 'Photographie du carnet de bord', date: 'non datée',
    collection: 'Archives de l\'équipe — Amandine Habay, Océane Viola–Chotteau', license: 'Archive de l\'équipe',
    sourceUrl: 'media/archives/carnet-de-bord.pdf',
    role: "Le point de départ : Le 1 hebdo n° 530 « Sommes-nous trop sensibles ? » (29 janvier 2025) et le n° 418 « Cancers, tout ce qui a changé » (12 octobre 2022).",
    alt: "Photo de magazines posés sur un bureau : à gauche « Sommes-nous trop sensibles ? », à droite « Cancers, tout ce qui a changé ».",
  },
};
