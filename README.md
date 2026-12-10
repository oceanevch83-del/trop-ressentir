# TROP RESSENTIR

*Et si notre sensibilité était précisément ce qui nous empêchait de devenir indifférents ?*

Webdocumentaire interactif — projet de M2. Autrices : Amandine Habay & Océane Viola–Chotteau.

Problématique : **Pourquoi ne sommes-nous pas tous hypersensibles dans un monde marqué par l'hyperviolence et la déshumanisation ?**

## Lancer le projet

```bash
npm install
```

```bash
npm run dev
```

Puis ouvrir l'adresse affichée (par défaut http://localhost:5173).

Version de production (dossier `dist/`, chemins relatifs : il peut être ouvert depuis n'importe quel hébergement statique) :

```bash
npm run build
```

```bash
npm run preview
```

## Parcours

| Profondeur | Chapitre | Interaction |
|---|---|---|
| — | Intro + Prologue | Titre, citation, « Plonger dans l'expérience » |
| 0 m — Le rivage | 1. Apprendre à s'endurcir | Les mots qui restent |
| 12 m — La surface | 2. La surface : voir sans regarder | Le scroll de l'indifférence |
| 200 m — Zone crépusculaire | 3. Plonger dans l'hypersensibilité | Sous la surface (ni test, ni diagnostic) |
| 1 000 m — Les courants | 4. Ressentir les autres | Les ondes de l'empathie |
| 2 500 m — Zone abyssale | 5. De l'émotion à l'action | Percevoir → Ressentir → Comprendre → Agir |
| 4 000 m — Le fond calme | 6. Un monde qui nous pousse à nous endurcir | Portraits, citations, archive *Le 1 hebdo* n° 530 |
| La remontée | 7. Remonter à la surface (épilogue) | « Et si ressentir était une forme de résistance ? » |

Outils permanents (barre du haut) : carte de l'océan intérieur, bibliothèque, coulisses (carnet de bord, inventaire, points à vérifier, lecture intégrale des 3 PDF), son (désactivé par défaut), réglages (animations réduites, taille du texte, volume). Jauge de profondeur sur le côté, navigation précédent/suivant en fin de chapitre.

## Architecture

```
src/
  data/          contenu éditorial — la seule partie à modifier pour corriger un texte
    passages.ts    les 68 passages des 3 PDF (A, B, C), avec page, corrections et alertes
    chapters.ts    métadonnées des chapitres et passages utilisés par chacun
    references.ts  bibliographie (provenance PDF / complément, statut de vérification)
    media.ts       vidéos et audios (YouTube vérifiés), emplacements réservés
    art.ts         œuvres du domaine public et photo du carnet
  chapters/      un fichier par chapitre (+ Prologue, Fin)
  interactives/  les six expériences interactives
  components/    intro, interface, carte, bibliothèque, panneaux, blocs éditoriaux
  audio/         moteur sonore génératif (Web Audio, aucun fichier son)
  hooks/         profondeur au scroll, apparition à l'écran, parallaxe
  styles/        CSS
public/media/    images (art/, archives/) et les 3 PDF sources
```

L'inventaire éditorial complet (passage → chapitre, corrections, points à vérifier, bibliographie, médias, crédits) est dans [`INVENTAIRE.md`](INVENTAIRE.md) et dans le webdoc (« Coulisses »).

## Accessibilité

Navigation clavier complète (lien d'évitement, focus visible, fenêtres modales avec piège de focus et Échap), respect de `prefers-reduced-motion` et interrupteur manuel, version pas-à-pas du fil d'actualité, sous-titres activés par défaut sur les vidéos, textes alternatifs sur toutes les images, son coupé au chargement, mise en page responsive.

## Crédits

Textes : Amandine Habay & Océane Viola–Chotteau. Peintures : domaine public (Friedrich, Hokusai, Munch, Monet — Wikimedia Commons). Vidéos : intégrées depuis YouTube (mode sans cookies), crédits dans chaque fiche. Stack : React, TypeScript, Vite, Motion, Lucide.
