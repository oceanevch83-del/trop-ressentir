/**
 * PASSAGES — la matière première journalistique.
 *
 * Chaque passage provient mot pour mot (ou quasi) de l'un des trois PDF fournis.
 * Les seules modifications sont des corrections typographiques et orthographiques
 * mineures, toutes signalées dans le champ `correction`.
 *
 *   A = Article « Et si l'hypersensibilité était une force dans un monde qui nous pousse à nous endurcir ?
 *       Ressentir plus fort pour ne pas s'endurcir. »         (Cours_Semestre_1_-_M2CMD-9.pdf)
 *   B = Article « Trop ressentir pour vivre dans un monde qui ne ressent plus. »
 *                                                            (Cours_Semestre_1_-_M2CMD-10.pdf)
 *   C = Carnet de bord — Amandine Habay, Océane Viola–Chotteau (Cours_Semestre_1_-_M2CMD-8.pdf)
 */

export type DocId = 'A' | 'B' | 'C';

export interface Passage {
  id: string;
  doc: DocId;
  /** Intertitre ou rubrique d'origine dans le PDF */
  section: string;
  /** Page du PDF */
  page: number;
  text: string;
  /** Corrections apportées par rapport à l'original */
  correction?: string;
  /** Point de vigilance éditorial (référence incertaine, chiffre à sourcer…) */
  alerte?: string;
  /** Passage de travail (notes, consignes), non destiné à la lecture publique */
  interne?: boolean;
}

export const DOCS: Record<DocId, { title: string; subtitle?: string; kind: string; file: string; pages: number }> = {
  A: {
    title: "Et si l'hypersensibilité était une force dans un monde qui nous pousse à nous endurcir ?",
    subtitle: "Ressentir plus fort pour ne pas s'endurcir.",
    kind: 'Article — version 1',
    file: 'media/archives/article-ressentir-plus-fort.pdf',
    pages: 3,
  },
  B: {
    title: 'Trop ressentir pour vivre dans un monde qui ne ressent plus.',
    kind: 'Article — version 2',
    file: 'media/archives/article-trop-ressentir.pdf',
    pages: 3,
  },
  C: {
    title: 'Carnet de bord',
    subtitle: 'Amandine Habay, Océane Viola–Chotteau',
    kind: 'Carnet de bord',
    file: 'media/archives/carnet-de-bord.pdf',
    pages: 2,
  },
};

const p = (id: string, doc: DocId, section: string, page: number, text: string, extra: Partial<Passage> = {}): Passage => ({
  id, doc, section, page, text, ...extra,
});

const SA1 = 'Chapeau et introduction';
const SA2 = 'Quand la souffrance devient ordinaire.';
const SA3 = 'Et si « trop ressentir » signifiait aussi remarquer davantage ?';
const SA4 = "De l'émotion à l'altruisme.";
const SA5 = "La sensibilité contre l'endurcissement";
const SA6 = "Peut-être qu'être fort c'est aussi ressentir.";

export const PASSAGES: Passage[] = [
  // ───────────────────────── ARTICLE A ─────────────────────────
  p('A01', 'A', SA1, 1,
    "À force de nous apprendre à être forts, à cacher nos émotions et à nous habituer à la souffrance des autres, ne sommes-nous pas en train de devenir moins sensibles ? Face à cet endurcissement, cette déshumanisation et cette hyperviolence, l'hypersensibilité peut prendre un autre visage : celui d'une attention aux autres plus fine, d'une empathie plus grande et d'une envie d'agir. Et si ressentir trop fort n'était pas une faiblesse mais une manière de rester humain ?",
    { correction: 'Ajout de « cette » devant « hyperviolence » et d\'une virgule.' }),
  p('A02', 'A', SA1, 1,
    "« Ça va. » Deux mots que l'on prononce parfois alors que tout en nous dit le contraire, pour ne pas inquiéter. Pour ne pas déranger, ou simplement parce qu'on a appris qu'il fallait continuer même quand quelque chose en nous voulait s'arrêter."),
  p('A03', 'A', SA1, 1,
    "Imaginez cet enfant tombé dans la cour de récréation : son genou est blessé et ses petits yeux innocents se remplissent de larmes. Il a mal, et pourtant quelqu'un lui dit « Allez, sois fort, c'est rien » ou « Il faut pas pleurer pour ça ». Alors, il ravale ses larmes et se relève.",
    { correction: '« Il à mal » corrigé en « Il a mal ».' }),
  p('A04', 'A', SA1, 1,
    "Cette scène, qui paraît pourtant banale, raconte le début d'un apprentissage : celui de l'endurcissement.",
    { correction: 'Original : « Cette scène qui paraît pourtant banale raconte pourtant… » — doublon de « pourtant » supprimé.' }),
  p('A05', 'A', SA1, 1,
    "Avec le temps, on apprend à ne pas montrer sa peur, à cacher sa tristesse et à minimiser ce qui nous fait mal. Ces injonctions ne concernent pas uniquement les hommes : « il faut pas pleurer pour ça », « prends sur toi », « sois fort(e) », et peuvent être une forme de virilité traditionnelle que requiert la société."),
  p('A06', 'A', SA1, 1,
    "France Culture, en revenant sur les travaux d'Olivia Gazalé autour du « mythe de la virilité », montre ainsi comment cet idéal peut devenir une contrainte, en imposant notamment aux hommes de faire leurs preuves et de correspondre à certaines attentes de force et de maîtrise de soi.",
    { alerte: "L'émission ou l'article de France Culture n'est pas identifié dans le PDF (ni titre, ni date, ni lien). Nous n'avons pas pu le localiser : à préciser. Des entretiens vidéo vérifiés d'Olivia Gazalé (La Grande Librairie, France 24) sont proposés à la place, clairement identifiés." }),
  p('A07', 'A', SA1, 1,
    "La metteuse en scène Julie Berès s'est intéressée à cette question dans La Tendresse, une pièce consacrée aux masculinités contemporaines. Elle évoque notamment la difficulté de certains jeunes hommes à reconnaître leurs faiblesses, leurs échecs ou leurs difficultés face à l'injonction d'être fort."),
  p('A08', 'A', SA1, 1,
    "Mais derrière cette question de la virilité se cache quelque chose de plus large : notre rapport collectif à la vulnérabilité. À force d'apprendre à cacher ce que nous ressentons, ne risquons-nous pas aussi de moins reconnaître ce que ressentent les autres ?"),

  p('A09', 'A', SA2, 1,
    "Avec l'évolution du numérique, il suffit aujourd'hui de quelques secondes pour être confronté à la souffrance de quelqu'un : une guerre, un attentat, une personne qui pleure, quelqu'un qui a été agressé. Puis on fait défiler, et derrière ce genre de contenus on trouve une recette, une vidéo à but humoristique."),
  p('A10', 'A', SA2, 1,
    "La souffrance se retrouve ainsi au milieu du reste, entre deux contenus. Elle apparaît, disparaît, puis revient quelques secondes plus tard sous une autre forme."),
  p('A11', 'A', SA2, 1,
    "Nous ne sommes pas nécessairement devenus cruels. Mais nous vivons dans un environnement où la violence et la détresse sont devenues extrêmement accessibles."),
  p('A12', 'A', SA2, 1,
    "La recherche s'est justement intéressée aux effets de cette exposition : certaines études (Xiyuan Gao, 2013, sur l'IRM fonctionnelle) montrent qu'une exposition à des contenus violents peut diminuer certaines réactions empathiques face à la douleur d'autrui.",
    { alerte: "Référence à corriger : l'étude IRMf de 2013 qui correspond à cette description est Guo, X. et al. (2013), « Exposure to violence reduces empathetic responses to other's pain », Brain and Cognition, 82(2). Le nom « Xiyuan Gao » semble mêler Xiuyan Guo (2013) et Xuemei Gao (2017), dont l'étude conclut au contraire à une absence de désensibilisation — ce qui correspond à la nuance de la phrase suivante." }),
  p('A13', 'A', SA2, 2,
    "D'autres recherches invitent toutefois à nuancer : le lien entre exposition à la violence, empathie et désensibilisation dépend de nombreux facteurs et ne peut pas se résumer à l'idée que « voir de la violence rend insensible »."),
  p('A14', 'A', SA2, 2,
    "Mais la question reste intéressante : à force de voir la souffrance partout, peut-on finir par ne plus savoir comment s'arrêter devant elle ?"),
  p('A15', 'A', SA2, 2,
    "Finalement, c'est peut-être aussi cela, la banalisation de la souffrance : ce n'est pas forcément ne plus trouver la souffrance grave, mais s'y habituer. La voir sans vraiment regarder et l'entendre sans vraiment l'écouter."),
  p('A16', 'A', SA2, 2,
    "C'est précisément dans ce monde-là que l'hypersensibilité peut prendre une autre dimension."),

  p('A17', 'A', SA3, 2,
    "L'hypersensibilité est souvent présentée comme quelque chose de négatif ou comme une difficulté : une personne qui ressent « trop » ou qui prend trop les choses à cœur."),
  p('A18', 'A', SA3, 2,
    "Pourtant, les chercheurs parlent notamment de sensibilité au traitement sensoriel, ou Sensory Processing Sensitivity (SPS), pour désigner un trait lié à une sensibilité accrue au traitement des informations provenant de l'environnement."),
  p('A19', 'A', SA3, 2,
    "La revue scientifique publiée en 2018 par Bianca Acevedo et ses collègues décrit notamment des liens entre cette sensibilité, l'attention, la conscience des émotions et certains processus liés à l'empathie."),
  p('A20', 'A', SA3, 2,
    "Dans une étude en neuro-imagerie menée par Bianca Acevedo et ses collègues, les personnes présentant une sensibilité élevée montraient notamment une activité plus importante dans certaines régions cérébrales impliquées dans l'attention, la conscience et le traitement des émotions, notamment lorsqu'elles observaient les émotions de leurs proches.",
    { alerte: "L'étude n'est pas datée dans le PDF. Il s'agit selon toute vraisemblance d'Acevedo et al. (2014), « The highly sensitive brain », Brain and Behavior, 4(4) — participants observant des photos de leur partenaire et d'inconnus. Référence ajoutée en bibliothèque comme recherche complémentaire." }),
  p('A21', 'A', SA3, 2,
    "Cela ne signifie pas forcément qu'une personne hypersensible est plus généreuse ou plus empathique — ce n'est pas une garantie de bonté —, mais cela signifie qu'elle peut favoriser une attention particulière à ce qu'il se passe autour d'elle."),
  p('A22', 'A', SA3, 2,
    "Si certains détails peuvent paraître insignifiants, c'est pourtant à partir d'eux que commence l'empathie."),

  p('A23', 'A', SA4, 2,
    "L'empathie ne consiste pas seulement à comprendre que quelqu'un souffre. Elle implique aussi d'être attentif à son état, de reconnaître son émotion et, parfois, de se laisser suffisamment toucher pour avoir envie d'agir."),
  p('A24', 'A', SA4, 2,
    "C'est là que l'hypersensibilité peut devenir une force qui dépasse l'individu. La sensibilité peut ainsi devenir un passage entre l'émotion et l'action."),
  p('A25', 'A', SA4, 2,
    "C'est ce que les chercheurs regroupent notamment sous le terme de comportements prosociaux, c'est-à-dire des comportements destinés à aider ou à favoriser le bien-être d'autrui."),
  p('A26', 'A', SA4, 2,
    "Une étude publiée en 2023 dans Journal of Experimental Psychology: General a étudié deux groupes d'enfants de 3 à 6 ans, comprenant 120 et 151 participants. Les chercheurs ont observé que les enfants présentant une sensibilité au traitement sensoriel élevée étaient davantage influencés par leur environnement dans le développement de comportements prosociaux.",
    { alerte: "Étude vérifiée : Li, X., Li, Z., Jiang, J. & Yan, N. (2023), JEP: General, 152(5), 1334-1350. Chiffres exacts (3-6 ans ; N = 120 et 151). Précision utile : selon le résumé, la sensibilité accrue concerne surtout l'influence d'une parentalité négative et de retours négatifs observés — « influencés par leur environnement » est juste, mais l'effet documenté n'est pas uniquement positif." }),
  p('A27', 'A', SA4, 3,
    "La sensibilité peut donc devenir une ressource : ressentir, remarquer, comprendre et parfois agir."),

  p('A28', 'A', SA5, 3,
    "Nous vivons dans un monde qui valorise souvent la maîtrise de soi et la capacité à continuer malgré tout. Il faut être performant, gérer ses émotions, « passer à autre chose »."),
  p('A29', 'A', SA5, 3,
    "Mais être sensible ne signifie pas être incapable de faire face. On peut être touché et continuer à avancer, avoir peur et agir malgré cette peur, pleurer et rester solide."),
  p('A30', 'A', SA5, 3,
    "Cette idée rejoint notamment les travaux de Christophe Dejours sur la banalisation de la souffrance. Dans Souffrance en France, publié en 1998, il analyse les mécanismes sociaux qui peuvent conduire à une forme de tolérance croissante face à la souffrance et à l'injustice."),
  p('A31', 'A', SA5, 3,
    "Il ne s'agit évidemment pas de dire que les personnes sensibles seraient meilleures que les autres. Mais dans une société où l'on peut facilement s'habituer à voir la souffrance, rester capable d'être touché peut avoir une valeur."),
  p('A32', 'A', SA5, 3,
    "Il existe une différence entre se protéger et devenir indifférent."),

  p('A33', 'A', SA6, 3,
    "Nous avons longtemps associé la force à celui qui ne pleure pas, qui encaisse et ne demande rien. Mais il existe une autre forme de force : reconnaître ce qui nous atteint, accepter sa vulnérabilité et rester attentif à celle des autres."),
  p('A34', 'A', SA6, 3,
    "L'hypersensibilité n'est donc ni une faiblesse à corriger, ni une qualité magique : elle ne rend pas automatiquement plus empathique ou plus altruiste. Mais elle peut permettre de rester particulièrement attentif à son environnement et aux émotions des autres."),
  p('A35', 'A', SA6, 3,
    "Et parfois, c'est justement ce dont nous avons besoin. Dans un monde qui nous pousse à nous endurcir, ressentir peut alors devenir une manière de résister. Pas de résister au monde, mais de résister à ce qu'il pourrait faire de nous : des personnes qui voient la souffrance sans plus vraiment la regarder."),
  p('A36', 'A', SA6, 3,
    "Peut-être que la véritable force n'est donc pas de réussir à ne plus rien ressentir. C'est de ressentir encore, et de faire de cette sensibilité quelque chose qui nous rapproche."),
  p('A37', 'A', "Notes de présentation orale (fin du PDF)", 3,
    "Poser le sujet, comment on l'a trouvé : en parler en 1 min, rapidement. L'angle choisi → poser cette question. Dire comment on a élaboré les deux articles, chacune présentera son texte → résumer, donner la problématique, de quoi il traite et les principales ressources documentaires / références qui nous ont aidées, guidées. Présenter l'architecture du Genially.",
    { interne: true }),

  // ───────────────────────── ARTICLE B ─────────────────────────
  p('B00', 'B', 'En-tête de travail', 1,
    "3 000 à 5 000 signes, 1 page. Angle : Pourquoi ne sommes-nous pas tous hypersensibles dans un monde marqué par l'hyperviolence et la déshumanisation ? Sujet : Trop ressentir pour vivre dans un monde qui ne ressent plus.",
    { interne: true }),
  p('B01', 'B', 'Introduction', 1,
    "« T'inquiète, c'était juste une blague. » Une phrase que certains oublieront quelques secondes après l'avoir prononcée.",
    { correction: 'Original : « T\'inquiètes » — orthographe normalisée.' }),
  p('B02', 'B', 'Introduction', 1,
    "Mais pour d'autres, elle peut résonner pendant des heures. Le ton de la voix, le regard, le silence qui a suivi : tout est analysé, repassé dans la tête, ressenti encore et encore."),
  p('B03', 'B', 'Définir', 1,
    "Ces personnes, on les appelle « hypersensibles ». En psychologie, ce concept est défini comme « une sensibilité plus haute que la moyenne, c'est-à-dire une réactivité extrême aux stimuli, qu'ils soient internes (pensée, croyance, émotion) et/ou externes » (Assenheim, 2020).",
    { alerte: 'Référence vérifiée partiellement : Cathy Assenheim, Mon cerveau est hyper. Haut potentiel et hypersensibilité, De Boeck Supérieur, 2020. Numéro de page de la citation à préciser.' }),
  p('B04', 'B', 'Définir', 1,
    "Plus de 20 % [des personnes] seraient atteints d'hypersensibilité.",
    { alerte: "Chiffre non sourcé dans le PDF. Les travaux d'Elaine et Arthur Aron (1997) évoquent environ 15 à 20 % de la population. « Plus de 20 % » est donc à sourcer ou à nuancer. Le verbe « atteints » suggère une pathologie, alors que la recherche décrit un trait de tempérament." }),
  p('B05', 'B', 'Définir', 1,
    "Elles concernent trois grandes dimensions psychologiques."),
  p('B06', 'B', 'Définir', 1,
    "Elle peut être sensorielle : la lumière trop vive, les bruits, les odeurs, les bruits irritants."),
  p('B07', 'B', 'Définir', 1,
    "Elle peut être émotionnelle : une remarque, un regard, une tension dans une pièce."),
  p('B08', 'B', 'Définir', 1,
    "Elle peut être cognitive : ressentir la peine d'autrui comme si elle était la sienne, parfois sans même connaître la personne.",
    { alerte: "Incohérence dans l'original : le texte annonce « trois grandes dimensions » mais en décrit quatre, et le mot « cognitive » est employé deux fois. Ce passage décrit plutôt une dimension empathique. Il est présenté ici comme tel, avec cette note." }),
  p('B09', 'B', 'Définir', 1,
    "Enfin, elle peut être cognitive : tout observer, tout analyser, voir les détails et les sous-entendus que d'autres ne remarquent pas."),
  p('B10', 'B', 'La sirène', 1,
    "Une sirène de pompiers qui retentit sous la fenêtre, en plein cours. Pour la plupart, ce n'est qu'un bruit de ville parmi d'autres, un fond sonore à peine perçu. Pour une personne hypersensible, il devient gênant, désagréable, irritant, strident, agressif, jusqu'à en être insoutenable."),
  p('B11', 'B', 'La sirène', 1,
    "Puis vient la pensée : si les secours passent, c'est qu'il se passe quelque chose de grave. Un accident de la route ? Un incendie ? Un malaise ? Une chute ? Quelqu'un est blessé ? Quelqu'un a peur ? Quelqu'un attend de l'aide ? Quelqu'un est peut-être en train de mourir ?"),
  p('B12', 'B', 'La sirène', 1,
    "Et l'esprit, lui, ne s'arrête plus. Le bruit n'est plus seulement un bruit, c'est une information qu'elle ressent."),
  p('B13', 'B', 'Un monde qui ne ressent plus', 1,
    "Or c'est précisément ce que le monde actuel nous demande de ne plus ressentir. Guerres, crimes, viols, agressions, harcèlement, avec des mots devenus banals : « c'était pour rire ». Face à toutes ces informations, nous devons faire comme si de rien n'était et passer outre, et c'est ce que fait la plupart d'entre nous."),
  p('B14', 'B', 'Un monde qui ne ressent plus', 1,
    "Chez les personnes hypersensibles, cette prise de distance est plus difficile. Leur sensibilité peut les rendre plus vulnérables au stress et à l'anxiété. Une vidéo violente ne reste pas une simple image : elle peut continuer à les bouleverser longtemps après l'avoir regardée."),
  p('B15', 'B', 'Un monde qui ne ressent plus', 1,
    "Des recherches suggèrent également que l'exposition répétée à des images angoissantes peut elle-même provoquer du stress.",
    { alerte: 'Les « recherches » mentionnées ne sont pas identifiées dans le PDF : source à préciser.' }),
  p('B16', 'B', 'Le piège est double', 2,
    "Le piège est double. Très sensibles à la souffrance des autres, les personnes hypersensibles ressentent souvent le besoin de s'informer et de ne pas détourner le regard. Mais elles s'exposent ainsi à des images qui les épuisent, jusqu'à ressentir de la fatigue, de l'irritabilité, des troubles du sommeil, un sentiment d'impuissance…"),
  p('B17', 'B', 'Le piège est double', 2,
    "Le regard des autres aggrave cette situation : rire devant une vidéo violente semble normal, tandis que demander d'arrêter est souvent perçu comme une façon de gâcher l'ambiance. La personne hypersensible finit alors par se taire. Elle souffre de la violence qu'elle voit, mais aussi de ne pas pouvoir exprimer ce qu'elle ressent."),
  p('B18', 'B', 'Conclusion', 2,
    "Les personnes hypersensibles ne ressentent pas forcément trop les choses. Elles sont simplement moins habituées à mettre leurs émotions de côté. Elles se sentent aussi mieux dans un environnement calme et rassurant."),
  p('B19', 'B', 'Conclusion', 2,
    "Le problème n'est donc pas leur sensibilité, mais le fait d'être constamment exposé à des situations difficiles, sans pouvoir se reposer."),
  p('B20', 'B', 'Conclusion', 2,
    "Dans un monde où beaucoup finissent par s'habituer à la violence, les personnes qui continuent d'être touchées ne sont pas forcément les plus fragiles. Leur réaction nous rappelle que certaines choses ne devraient pas devenir normales et méritent de nous faire réagir."),
  p('B21', 'B', 'Pour le webdocumentaire', 3,
    "En médecine, on utilise aussi le terme d'allergie ou d'hyperesthésie pour désigner une réaction physique excessive à un agent extérieur. — Symptôme transnosographique.",
    { alerte: "Les appels de note [1, 2] du PDF renvoient vers deux pages de synonymes (Le Robert, Synonymo) et non vers une source médicale. « Symptôme transnosographique » (qui traverse plusieurs catégories de diagnostic) est noté sans développement ni source." }),
  p('B22', 'B', 'Notes de présentation orale (fin du PDF)', 3,
    "Pourquoi ce sujet, qu'est-ce qui nous guide, comment on transforme nos textes ; expliquer nos textes, faire un point d'état. 7 min. Podcast pendant le TD, le 11 décembre.",
    { interne: true }),

  // ───────────────────────── CARNET DE BORD ─────────────────────────
  p('C01', 'C', 'Choix des sujets', 1,
    "D'abord, une hésitation entre deux grands sujets : « Cancers, tout ce qui a changé » et « Sommes-nous trop sensibles ? », une phase de lecture : découvrir plus en détail et réfléchir aux potentiels éléments de réponse, puis un échange : quel sujet nous parle le plus ? Comment pourrait-on traiter ceux-ci ? Quel angle voulons-nous prendre ? Et enfin la décision. Notre choix portera donc sur « Sommes-nous trop sensibles ? »."),
  p('C02', 'C', 'Choix des sujets', 1,
    "Après discussion, on a pu fixer la thématique : l'hypersensibilité, puis un angle : pourquoi ne sommes-nous pas tous hypersensibles dans un monde marqué par l'hyperviolence et la déshumanisation ? Suite à ça, nous avons fait quelques recherches, chacune de notre côté, ce qui a mené à deux sujets : « Et si l'hypersensibilité était une force dans un monde qui nous pousse à nous endurcir ? » — et un second, laissé en blanc dans le carnet.",
    { alerte: "Le second sujet est une puce vide dans le carnet. Il correspond vraisemblablement à l'article « Trop ressentir pour vivre dans un monde qui ne ressent plus »." }),
  p('C03', 'C', 'Angle — pistes', 1,
    "Comment faire entendre la différence ? Est-ce que ça fait partie de l'altérité ? Pourquoi ne sommes-nous pas tous hypersensibles, dans un monde qui perd ce côté humain ? D'hyperviolence ? De déshumanisation ?"),
  p('C04', 'C', 'Angle — pistes', 1,
    "→ Finalement, pas une faiblesse : pourrait être une forme de force. → Voir des textes récents : comment on définit l'hypersensibilité. → Situation école → peut être une faiblesse / même dans l'école, etc. → Le côté communication humaine / altérité passe en seconde zone. → Revues de psychologie et de psychologie sociale (Cairn). → Articles sur ouvrage (OpenEdition)."),
  p('C05', 'C', 'Angle — pistes', 1,
    "La sensibilité est-elle une faiblesse ou une autre forme de force ? Une partie faiblesse ? Une partie force ?"),
  p('C06', 'C', 'Angle', 2,
    "Pourquoi ne sommes-nous pas tous hypersensibles dans un monde marqué par l'hyperviolence et la déshumanisation ?"),
  p('C07', 'C', 'Angle', 2,
    "Choix de nos sujets respectifs → forces et faiblesses dans un monde d'hyperviolence. Notre choix s'est fait à partir de la citation de Rousseau dans l'article du 1 hebdo de Christophe André : « Ô Julie ! Que c'est un fatal présent du ciel qu'une âme sensible ! Celui qui l'a reçu doit s'attendre à n'avoir que peine et douleur sur la terre. »",
    { alerte: "Citation de Jean-Jacques Rousseau, Julie ou la Nouvelle Héloïse (1761). Le texte ne date pas le numéro, mais la photo du carnet permet de l'identifier : Le 1 hebdo n° 530, « Sommes-nous trop sensibles ? », 29 janvier 2025 ; article de Christophe André « Hypersensible ou ultranombriliste ? ». Citation vérifiée : première partie, lettre XXVI « à Julie » ; l'original porte « reçu » (corrigé ici, le carnet écrivait « reçue »)." }),
  p('C08', 'C', 'Architecture du webdocumentaire', 2,
    "Webdocumentaire : mettre des exemples / vidéo qui renvoie."),
];

export const P = Object.fromEntries(PASSAGES.map((x) => [x.id, x])) as Record<string, Passage>;
