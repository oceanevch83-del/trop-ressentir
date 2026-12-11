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
| — | Intro + Prologue | Plonger avec ou sans le son ; « Qu'est-ce que vous ressentez ? » (l'humeur teinte la lumière de l'océan) |
| 0 m — Le rivage | 1. Apprendre à s'endurcir | Les mots qui restent (cartes qui se retournent) ; Retenir (rester appuyé) |
| 12 m — La surface | 2. La surface : voir sans regarder | Le scroll de l'indifférence |
| 200 m — Zone crépusculaire | 3. Plonger dans l'hypersensibilité | Quatre cartes des dimensions ; Sous la surface, avec battements de cœur (ni test, ni diagnostic) |
| 1 000 m — Les courants | 4. Ressentir les autres | Les ondes de l'empathie |
| 2 500 m — Zone abyssale | 5. De l'émotion à l'action | Percevoir → Ressentir → Comprendre → Agir, avec une émotion qui avance seule |
| 4 000 m — Le fond calme | 6. Un monde qui nous pousse à nous endurcir | Frise des sources de nos articles (1998-2023) ; curseur « se protéger ↔ devenir indifférent » ; portraits |
| La remontée | 7. Remonter à la surface (épilogue) | Et maintenant ? Laisser un mot qui remonte comme une bulle |

Outils permanents (barre du haut) : carte de l'océan intérieur, bibliothèque, son, réglages (animations réduites, taille du texte, volume). Jauge de profondeur sur le côté, navigation précédent/suivant en fin de chapitre.

En mouvement partout : textes qui montent mot à mot ou s'allument au fil du scroll, bandeaux d'émotions, images révélées en volet et explorables en plein écran (zoom, déplacement), compteur de profondeur, particules qui s'écartent du pointeur et filent quand on descend, ronds dans l'eau au clic.

**Son** : deux bus séparés — l'ambiance reste en retrait et s'efface un instant à chaque petit son ; réglage « Ambiance de fond » dans les réglages. Entièrement composé dans le navigateur (Web Audio) — houle, nappe qui change d'accord à chaque chapitre, rumeur d'écrans (ch. 2), cœur (ch. 3), chants lointains dans les profondeurs, sons des cartes et des bulles. Il démarre seulement si l'on choisit « Plonger dans l'expérience ». Sur iPhone, l'interrupteur silencieux est contourné et il suffit de monter le volume. Diagnostic : `__trAudio.level()` dans la console renvoie le niveau de sortie.

## Architecture

```
src/
  data/          contenu éditorial — la seule partie à modifier pour corriger un texte
    passages.ts    les textes du récit
    chapters.ts    métadonnées des chapitres et passages utilisés par chacun
    references.ts  bibliographie
    media.ts       vidéos et audios (YouTube vérifiés), emplacements réservés
    art.ts         œuvres du domaine public (Met Open Access, Wikimedia Commons)
  chapters/      un fichier par chapitre (+ Prologue, Fin)
  interactives/  les six expériences interactives
  components/    intro, interface, carte, bibliothèque, panneaux, blocs éditoriaux
  audio/         moteur sonore génératif (Web Audio, aucun fichier son)
  hooks/         profondeur au scroll, apparition à l'écran, parallaxe
  styles/        CSS
public/media/    images (art/)
```

## Accessibilité

Navigation clavier complète (lien d'évitement, focus visible, fenêtres modales avec piège de focus et Échap), respect de `prefers-reduced-motion` et interrupteur manuel, version pas-à-pas du fil d'actualité, sous-titres activés par défaut sur les vidéos, textes alternatifs sur toutes les images, son seulement sur choix explicite, mise en page responsive.

## Crédits

Textes : Amandine Habay & Océane Viola–Chotteau. Œuvres du domaine public, toutes d'artistes français : Monet (Wikimedia Commons) ; Le Gray, Rodin, Redon, Courbet, Carrière (The Metropolitan Museum of Art, Open Access CC0). Vidéos et audio : uniquement des sources françaises (France Télévisions, France 24, France Inter, ARTE, Cairn, TEDx Toulouse, Cerveau & Psycho…), intégrées depuis YouTube en mode sans cookies.

**Contenu** : tous les textes, citations et versos de cartes viennent de nos deux articles. Les références de la bibliothèque sont uniquement celles citées dans les articles. Tous les liens ont été vérifiés le 11/12/2026. Stack : React, TypeScript, Vite, Motion, Lucide.
