export interface ChapterMeta {
  id: string; // ancre DOM
  num: number;
  kicker: string;
  title: string;
  zone: string;
  depth: number; // profondeur symbolique (m) au début du chapitre
  theme: string;
  themes: string[];
  interactive: string;
  accent: string;
  /** Passages des PDF intégrés dans le chapitre (sert à l'inventaire éditorial) */
  passages: string[];
  /** Position sur la carte (en % de la largeur/hauteur) */
  map: { x: number; y: number };
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'chapitre-1', num: 1, kicker: 'Chapitre 01', title: "Apprendre à s'endurcir",
    zone: 'Le rivage', depth: 0,
    theme: 'Comment la société nous apprend à cacher nos émotions.',
    themes: ['« Ça va » de façade', 'Injonctions', 'Virilité', 'Vulnérabilité'],
    interactive: 'Les mots qui restent', accent: '#B5DCE8',
    passages: ['A02', 'A03', 'A04', 'A05', 'A06', 'A07', 'A08', 'A28', 'A29', 'A33', 'B01', 'B02', 'B13'],
    map: { x: 14, y: 16 },
  },
  {
    id: 'chapitre-2', num: 2, kicker: 'Chapitre 02', title: 'La surface : voir sans regarder',
    zone: 'La surface', depth: 12,
    theme: 'La banalisation de la souffrance.',
    themes: ['Réseaux sociaux', 'Défilement', 'Désensibilisation', 'Le piège double'],
    interactive: "Le scroll de l'indifférence", accent: '#65AFC7',
    passages: ['A09', 'A10', 'A11', 'A12', 'A13', 'A14', 'A15', 'A16', 'B13', 'B14', 'B15', 'B16'],
    map: { x: 36, y: 26 },
  },
  {
    id: 'chapitre-3', num: 3, kicker: 'Chapitre 03', title: "Plonger dans l'hypersensibilité",
    zone: 'Zone crépusculaire', depth: 200,
    theme: 'Comprendre ce que signifie ressentir plus intensément.',
    themes: ['Définition', 'Sensoriel', 'Émotionnel', 'Cognitif', 'La sirène', 'SPS'],
    interactive: 'Sous la surface', accent: '#7FC3D6',
    passages: ['B01', 'B02', 'B03', 'B04', 'B05', 'B06', 'B07', 'B08', 'B09', 'B10', 'B11', 'B12', 'B18', 'A17', 'A18', 'A19', 'A22', 'B21'],
    map: { x: 64, y: 34 },
  },
  {
    id: 'chapitre-4', num: 4, kicker: 'Chapitre 04', title: 'Ressentir les autres',
    zone: 'Les courants', depth: 1000,
    theme: 'Empathie et perception des émotions.',
    themes: ['Attention à autrui', 'Comprendre ≠ ressentir', 'Neuro-imagerie'],
    interactive: "Les ondes de l'empathie", accent: '#8FD0E0',
    passages: ['A20', 'A21', 'A22', 'A23', 'A24', 'B08'],
    map: { x: 82, y: 52 },
  },
  {
    id: 'chapitre-5', num: 5, kicker: 'Chapitre 05', title: "De l'émotion à l'action",
    zone: 'Zone abyssale', depth: 2500,
    theme: 'Comment les émotions peuvent influencer nos comportements.',
    themes: ['Comportements prosociaux', 'Étude 2023', 'Pas de garantie'],
    interactive: 'Percevoir → Ressentir → Comprendre → Agir', accent: '#65AFC7',
    passages: ['A18', 'A19', 'A20', 'A23', 'A24', 'A25', 'A26', 'A27', 'A21', 'A34'],
    map: { x: 60, y: 68 },
  },
  {
    id: 'chapitre-6', num: 6, kicker: 'Chapitre 06', title: 'Un monde qui nous pousse à nous endurcir',
    zone: 'Le fond calme', depth: 4000,
    theme: 'Protéger sa sensibilité sans devenir indifférent.',
    themes: ['Christophe Dejours', 'Le regard des autres', 'Se protéger ≠ indifférence'],
    interactive: 'Portraits & paroles', accent: '#B5DCE8',
    passages: ['C07', 'A28', 'A29', 'A30', 'A31', 'A32', 'A15', 'A35', 'B13', 'B17', 'B18', 'B19'],
    map: { x: 32, y: 80 },
  },
  {
    id: 'chapitre-7', num: 7, kicker: 'Chapitre 07', title: 'Remonter à la surface',
    zone: 'La remontée', depth: 4000,
    theme: 'Et si ressentir était une forme de résistance ?',
    themes: ['Une autre force', 'Résister', 'Se rapprocher'],
    interactive: 'Épilogue', accent: '#EAF5F7',
    passages: ['A01', 'A33', 'A34', 'A35', 'A36', 'B20'],
    map: { x: 12, y: 60 },
  },
];

/** Passages utilisés hors chapitres (prologue, coulisses). */
export const EXTRA_USAGE: Record<string, string[]> = {
  Prologue: ['A01', 'C06'],
  Coulisses: ['C01', 'C02', 'C03', 'C04', 'C05', 'C06', 'C07', 'C08', 'A37', 'B00', 'B21', 'B22'],
};
