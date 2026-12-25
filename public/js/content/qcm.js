// QCM de concepts : définitions, vocabulaire et règles à connaître avant d'appliquer la méthode (40 questions par notion).
// Chaque question : [énoncé, bonne réponse, [3 mauvaises réponses], explication « À retenir », 'v' si question de vocabulaire].
// Chaque énoncé doit se comprendre SEUL : dans un QCM qui mélange les chapitres, l'élève ne sait pas de quelle leçon vient la question.
// (pas de « la méthode », « la leçon », « à la fin »… sans dire de quoi l'on parle ; le terme technique est rappelé ou illustré.)
// Pour ajouter une question : ajouter une ligne (réponses toutes différentes), puis npm test. Typographie posée par deepTypo().
import { shuffle, deepTypo } from '../lib.js';
import { QCM_SUITE } from './qcm-suite.js';
import { QCM_FIN } from './qcm-fin.js';

export const QCM = deepTypo({ ...QCM_SUITE, ...QCM_FIN,
  // ───────────────────────── 00 · Le contexte
  '00': [
    ["Dans un texte, qu'est-ce que le contexte d'un mot ?", "ce qui l'entoure et aide à le comprendre", ["la liste de ses lettres dans l'ordre alphabétique", "la page du dictionnaire où il se trouve", "le contraire de ce mot"], "Le <b>contexte</b> : les mots, les phrases et les informations qui entourent un mot et aident à comprendre son sens.", 'v'],
    ["Quand on cherche le sens d'un mot inconnu, qu'est-ce qu'un indice ?", "un élément qui aide à trouver une information", ["une faute dans une phrase", "le dernier mot que l'on écrit dans une phrase", "la réponse déjà écrite dans la phrase"], "Un <b>indice</b> aide à trouver ou à comprendre une information.", 'v'],
    ["Qu'est-ce que le sens d'un mot ?", "sa signification", ["son nombre de lettres", "sa place dans la phrase", "sa prononciation"], "Le <b>sens</b> est la signification d'un mot ou d'une expression.", 'v'],
    ["Que veut dire le verbe « déduire » ?", "trouver une information grâce à des indices", ["recopier une information sans chercher à comprendre", "répondre au hasard", "effacer une information fausse"], "<b>Déduire</b> : trouver une information en s'appuyant sur des indices.", 'v'],
    ["Que veut dire « vérifier sa réponse » ?", "s'assurer qu'elle convient bien", ["la recopier trois fois dans son cahier de brouillon", "la remplacer par une autre", "la souligner en rouge"], "<b>Vérifier</b> : s'assurer que la réponse choisie convient.", 'v'],
    ["Il manque un mot dans une phrase. À quoi servent les indices de sens ?", "à comprendre la situation", ["à compter les mots de la phrase", "à trouver la ponctuation", "à connaître l'auteur du texte"], "Les <b>indices de sens</b> aident à comprendre la situation et le sens attendu.", 'v'],
    ["Il manque un mot dans une phrase. À quoi servent les indices grammaticaux, comme le déterminant ou les accords ?", "à trouver la classe et la forme du mot", ["à trouver le titre du texte", "à deviner la fin de l'histoire racontée", "à choisir une couleur de stylo"], "Les <b>indices grammaticaux</b> aident à déterminer la classe grammaticale et la forme du mot attendu.", 'v'],
    ["Dans « Quelle est la signification de ce mot ? », par quoi peut-on remplacer « la signification » ?", "le sens", ["l'indice", "la phrase", "la forme"], "La signification d'un mot, c'est son <b>sens</b>.", 'v'],
    ["En lisant, tu rencontres un mot inconnu. Que fais-tu d'abord pour le comprendre ?", "Je m'aide des mots qui l'entourent.", ["J'arrête de lire.", "Je saute la page entière.", "Je le remplace par un mot au hasard."], "Le <b>contexte</b> aide à comprendre un mot inconnu.", 'v'],
    ["Il manque un mot dans une phrase. Que fais-tu en premier pour le trouver ?", "Je lis toute la phrase.", ["J'écris le mot.", "Je recopie les indices.", "Je vérifie la phrase complétée."], "1. <b>Je lis</b> toute la phrase pour comprendre la situation."],
    ["Il manque un mot dans une phrase. Tu l'as lue en entier : que fais-tu ensuite ?", "Je repère les indices.", ["Je recopie la phrase telle quelle.", "Je ferme mon cahier.", "J'écris un mot au hasard."], "2. <b>Je repère les indices</b> qui m'aident à trouver le sens et la forme."],
    ["Tu viens de trouver le mot manquant d'une phrase. Que fais-tu pour finir ?", "Je relis la phrase complétée.", ["Je cherche les indices.", "J'efface le mot trouvé.", "Je lis la phrase pour la première fois."], "4. <b>Je vérifie et j'écris</b> : je relis la phrase complétée, puis je la recopie."],
    ["Pour trouver un mot manquant, pourquoi faut-il lire la phrase jusqu'au bout ?", "Un indice peut se trouver à la fin.", ["Le mot manquant est toujours à la fin.", "Les premiers mots ne servent à rien.", "La fin donne toujours la réponse."], "Un mot peut aller avec le début de la phrase, mais pas avec la fin."],
    ["« Le marin prend une … pour trouver le nord. » Que nous apprend le déterminant « une » sur le mot manquant ?", "C'est un nom féminin singulier.", ["C'est un verbe.", "C'est un nom masculin singulier.", "C'est un nom féminin pluriel."], "« Une » est un <b>indice grammatical</b> : il annonce un nom féminin singulier."],
    ["« Le marin prend une … pour trouver le nord. » Quel mot aide à deviner le sens du mot manquant ?", "nord", ["une", "le", "pour"], "<b>Nord</b> renseigne sur l'usage de l'objet : une boussole."],
    ["« Zoé a lu trois … hier. » Que nous apprend « trois » sur le nom manquant ?", "Il est au pluriel.", ["Il est au singulier.", "Il est au féminin.", "Il est au masculin."], "<b>Trois</b> annonce un nom au pluriel."],
    ["« Les enfants … dans la cour. » Quelle est la classe grammaticale du mot manquant ?", "un verbe", ["un nom", "un adjectif", "un déterminant"], "Il manque ce que font les enfants : un <b>verbe</b> conjugué."],
    ["« Ce manteau est très … . » Quelle est la classe grammaticale du mot manquant ?", "un adjectif", ["un nom", "un verbe", "un déterminant"], "Après « est très », on attend un <b>adjectif</b> qui caractérise le manteau."],
    ["Quel mot complète la phrase « Le menuisier plante un clou avec son … . » ?", "marteau", ["pinceau", "râteau", "bateau"], "Indices : menuisier, plante un clou → <b>marteau</b>."],
    ["Quel mot complète la phrase « La nuit, le … éclaire la mer pour guider les bateaux. » ?", "phare", ["quai", "voilier", "filet"], "Indices : nuit, éclaire, guider les bateaux → <b>phare</b>."],
    ["Quel mot complète la phrase « Pour se protéger de la pluie, Adam ouvre son … . » ?", "parapluie", ["cartable", "parasol", "livre"], "Indices : se protéger, pluie, ouvre → <b>parapluie</b>. Le parasol protège du soleil."],
    ["Quel mot complète la phrase « L'… range les livres sur les rayons de la bibliothèque. » ?", "employée", ["libraire", "bibliothécaire", "maîtresse"], "« L' » est un indice grammatical : le mot commence par une voyelle ou un h muet → l'<b>employée</b>."],
    ["Dans « Exténué, le coureur s'écroule sur l'herbe. », que veut dire « exténué » ?", "extrêmement fatigué", ["très heureux", "en avance", "bien entraîné"], "L'indice « s'écroule » montre qu'il n'a plus de forces : <b>exténué</b> = extrêmement fatigué.", 'v'],
    ["« Le fennec, petit renard du désert, dort le jour. » Quel groupe de mots explique ce qu'est un fennec ?", "petit renard du désert", ["le jour", "dort", "dort le jour"], "La réponse est entre les virgules : un fennec est un <b>petit renard du désert</b>.", 'v'],
    ["Dans « Ce plat est infect : personne n'en reprend. », que veut dire « infect » ?", "très mauvais", ["très chaud", "très copieux", "très cher"], "Indice : personne n'en reprend → <b>infect</b> = très mauvais.", 'v'],
    ["« Il chemine, c'est-à-dire qu'il marche lentement. » Quels mots annoncent l'explication du verbe « chemine » ?", "c'est-à-dire", ["il chemine", "lentement", "il marche"], "<b>C'est-à-dire</b> annonce une explication du mot qui précède."],
    ["Tu veux compléter une phrase, mais ton mot ne va pas avec l'un des indices. Que fais-tu ?", "Je cherche un autre mot.", ["J'efface l'indice.", "Je change toute la phrase.", "Je garde ce mot quand même."], "Le mot doit correspondre à <b>tous</b> les indices de la phrase."],
    ["Léo complète la phrase « Une … vole dans le ciel. » avec le mot « avion ». Pourquoi est-ce faux ?", "« Avion » est un nom masculin.", ["Un avion ne vole pas.", "« Avion » est un verbe.", "« Avion » est un nom au pluriel, pas au singulier."], "« Une » annonce un nom <b>féminin</b> : une hirondelle, par exemple."],
    ["« Il neige, donc Nina met son bonnet. » Quel mot annonce une conséquence ?", "donc", ["neige", "bonnet", "son"], "<b>Donc</b> relie la cause (il neige) et la conséquence : c'est un indice utile."],
    ["Quel mot complète la phrase « D'habitude calme, Rex était ce jour-là … . » ?", "agité", ["tranquille", "paisible", "immobile"], "« D'habitude » et « ce jour-là » s'opposent : on attend le contraire de calme → <b>agité</b>."],
    ["Quel mot complète la phrase « Le … a remis une jambe dans le plâtre. » ?", "chirurgien", ["facteur", "pompiste", "libraire"], "Indices : jambe, plâtre → c'est un métier de la santé, le <b>chirurgien</b>."],
    ["Dans une phrase où il manque le mot « aquarium », quels mots seraient les meilleurs indices ?", "poissons, verre, eau", ["petit, joli, neuf", "hier, demain, ici", "le, un, son"], "Les indices utiles ont un <b>lien de sens</b> avec le mot cherché."],
    ["Tu as trouvé le mot manquant d'une phrase. Comment peux-tu justifier ton choix ?", "en citant les indices de la phrase", ["en disant que j'aime ce mot", "en comptant les lettres du mot", "en recopiant la consigne"], "Je justifie mon choix avec les <b>indices</b> du contexte."],
    ["Quel mot complète la phrase « Ses mains tremblaient, son cœur battait : il avait … . » ?", "peur", ["faim", "sommeil", "raison"], "Mains qui tremblent, cœur qui bat : ce sont des signes de <b>peur</b>."],
    ["Quelle phrase donne des indices pour comprendre le mot « vorace » ?", "Vorace, l'ogre avale dix pains sans mâcher.", ["L'ogre est vorace.", "Cet ogre vorace habite ici.", "J'ai vu un ogre vorace."], "Seule cette phrase donne des <b>indices</b> : avale dix pains, sans mâcher."],
    ["Un même mot, comme « rayon », peut-il avoir un sens différent selon le contexte ?", "oui, c'est le contexte qui précise le sens", ["non, un mot n'a qu'un seul sens", "oui, mais seulement les verbes et les adjectifs", "non, sauf au pluriel"], "« Un rayon de soleil », « un rayon de vélo » : le <b>contexte</b> précise le sens."],
    ["Quel mot complète la phrase « Ils ont planté leur … près du lac pour y dormir. » ?", "tente", ["arbre", "drapeau", "potager"], "« Pour y dormir » écarte les autres mots : <b>tente</b>. Il faut lire la fin de la phrase."],
    ["« Les … dorées couvrent le sol en automne. » Que nous apprend l'adjectif « dorées » sur le nom manquant ?", "Il est féminin pluriel.", ["Il est masculin pluriel.", "Il est féminin singulier.", "Il est masculin singulier."], "L'accord de « dorées » (-es) est un <b>indice grammatical</b> : feuilles, féminin pluriel."],
    ["Que veut dire « relever les indices » dans une phrase ?", "noter les mots qui aident à répondre", ["corriger les mots mal écrits", "compter les mots de la phrase", "barrer les mots inutiles"], "<b>Relever</b> un indice : le noter pour justifier sa réponse.", 'v'],
    ["Dans la consigne « Trouve le mot manquant », que veut dire « manquant » ?", "absent", ["mal écrit", "trop long", "écrit deux fois"], "Un mot <b>manquant</b> est absent : je le retrouve grâce au contexte.", 'v'],
  ],
  // ───────────────────────── 01 · Les catégories
  '01': [
    ["En vocabulaire, qu'est-ce qu'une catégorie de mots ?", "un ensemble d'éléments qui ont des points communs", ["une liste de mots au hasard", "une suite de mots rangés du plus petit au plus grand", "le contraire d'un groupe"], "Une <b>catégorie</b> réunit des éléments possédant une ou plusieurs caractéristiques communes.", 'v'],
    ["Qu'est-ce qu'un mot générique, comme « oiseau » ou « outil » ?", "un mot qui désigne une catégorie générale", ["un mot très court", "un mot qui n'a pas de pluriel", "un mot inventé"], "Le <b>mot générique</b> désigne une catégorie générale : oiseau, arbre, outil.", 'v'],
    ["Comment appelle-t-on aussi un mot générique, comme « oiseau » ?", "un hyperonyme", ["un hyponyme", "un synonyme", "un antonyme"], "Mot générique = <b>hyperonyme</b>.", 'v'],
    ["Comment appelle-t-on aussi un mot spécifique, comme « merle » ?", "un hyponyme", ["un hyperonyme", "un homonyme", "un adverbe"], "Mot spécifique = <b>hyponyme</b>.", 'v'],
    ["« Merle » est un mot spécifique. Que désigne un mot spécifique ?", "une sorte particulière d'élément", ["la catégorie entière", "le contraire d'un mot", "un mot dont le sens n'est pas très clair"], "Le <b>mot spécifique</b> désigne une sorte particulière d'élément : merle est une sorte d'oiseau.", 'v'],
    ["Que veut dire « catégoriser des mots » ?", "les regrouper selon leurs points communs", ["les écrire sans erreur", "les ranger dans l'ordre alphabétique", "les chercher dans le dictionnaire"], "<b>Catégoriser</b> : regrouper des éléments selon leurs caractéristiques communes.", 'v'],
    ["Qu'est-ce qu'un champ lexical ?", "des mots qui se rapportent à un même thème", ["des mots qui commencent pareil", "des mots de sens contraire", "des mots de la même longueur"], "Un <b>champ lexical</b> : ensemble de mots qui se rapportent à un même thème.", 'v'],
    ["« Ces objets ont une caractéristique commune. » Qu'est-ce qu'une caractéristique commune ?", "un point que plusieurs éléments partagent", ["une différence entre deux mots", "une erreur que tous les élèves de la classe font", "un mot très utilisé"], "Une caractéristique <b>commune</b> est partagée par tous les éléments du groupe.", 'v'],
    ["Dans la liste « arbre, chêne, hêtre, érable », quel mot est l'hyperonyme (le mot générique) ?", "arbre", ["chêne", "hêtre", "érable"], "<b>Arbre</b> est le mot générique ; les trois autres sont des hyponymes.", 'v'],
    ["Dans la liste « outil, scie, pince, marteau », quels mots sont des hyponymes (des mots spécifiques) ?", "scie, pince et marteau", ["outil et scie", "outil seulement", "aucun de ces mots"], "Scie, pince et marteau sont des sortes d'outils : ce sont des <b>hyponymes</b>.", 'v'],
    ["Quel mot est l'hyperonyme (le mot générique) de « sardine » ?", "poisson", ["mer", "pêcheur", "filet"], "Une sardine est une sorte de <b>poisson</b>. Les autres mots vont avec le même thème."],
    ["Quel mot est un hyponyme (un mot spécifique) de « fleur » ?", "tulipe", ["pétale", "jardin", "végétal"], "Une <b>tulipe</b> est une sorte de fleur. Le pétale est une partie de la fleur."],
    ["Quel mot désigne une sorte d'instrument de musique ?", "trompette", ["concert", "musicien", "mélodie"], "Une <b>trompette</b> est une sorte d'instrument de musique."],
    ["Tu as classé « merle » dans la catégorie des oiseaux. Quelle phrase prouve que c'est juste ?", "Un merle est une sorte d'oiseau.", ["Un merle fait penser à un nid.", "Un merle est le contraire d'un oiseau.", "Un merle commence comme mésange."], "« Un merle <b>est une sorte d'</b>oiseau. » : si la phrase est vraie, le mot est bien classé."],
    ["Le mot « laisse » fait penser au chien. Pourquoi ne peut-on pas le classer dans la catégorie des animaux ?", "Une laisse n'est pas une sorte d'animal.", ["« Laisse » est un mot trop court.", "Les chiens n'ont pas de laisse.", "« Laisse » n'a pas de sens."], "La laisse a un lien avec le chien (même thème), mais <b>un thème n'est pas une catégorie</b>."],
    ["« Vague, marée, plage, coquillage » : que forment ces mots qui se rapportent tous à la mer ?", "un champ lexical", ["une liste d'antonymes", "une catégorie d'animaux", "une famille de mots"], "Ces mots se rapportent au même thème, la mer : c'est un <b>champ lexical</b>."],
    ["« Merle, hirondelle, mésange » : que forment ces trois sortes d'oiseaux ?", "une catégorie", ["une phrase", "une liste d'antonymes", "une famille de mots"], "Ce sont trois sortes d'oiseaux : une <b>catégorie</b>."],
    ["Peut-on classer des verbes par catégories, comme on le fait avec des noms ?", "oui, par exemple les manières de se déplacer", ["non, seulement les noms", "non, les verbes n'ont pas de sens", "oui, mais seulement au présent"], "<i>Marcher, courir, ramper</i> : manières de <b>se déplacer</b>."],
    ["Quel nom peut-on donner à la catégorie « hurler, chuchoter, crier » ?", "manières de parler", ["manières de marcher", "instruments de musique", "qualités morales"], "Ces trois verbes disent comment on utilise sa voix : <b>manières de parler</b>."],
    ["Quel nom peut-on donner à la catégorie « honnête, généreux, loyal » ?", "qualités morales", ["couleurs", "défauts", "manières de se déplacer"], "Ces adjectifs décrivent le bon caractère d'une personne : <b>qualités morales</b>."],
    ["Quel est le nom le plus précis pour la catégorie « triangle, carré, losange » ?", "polygones", ["choses", "dessins", "mots"], "Je donne un nom <b>précis</b> : polygones."],
    ["Trois de ces mots appartiennent à la même catégorie : « fémur, tibia, poumon, humérus ». Quel est l'intrus ?", "poumon", ["fémur", "tibia", "humérus"], "Le poumon est un organe ; les trois autres sont des <b>os</b>."],
    ["Trois de ces mots appartiennent à la même catégorie : « cousin, tante, boulanger, neveu ». Quel est l'intrus ?", "boulanger", ["cousin", "tante", "neveu"], "Boulanger est un métier ; les autres sont des <b>membres de la famille</b>."],
    ["Trois de ces mots appartiennent à la même catégorie : « loup, renard, tanière, sanglier ». Quel est l'intrus ?", "tanière", ["loup", "renard", "sanglier"], "La tanière est l'abri d'un animal sauvage : même thème, mais ce n'est pas un <b>animal</b>."],
    ["Trois de ces mots appartiennent à la même catégorie : « tempête, orage, vallée, grêle ». Quel est l'intrus ?", "vallée", ["tempête", "orage", "grêle"], "La vallée est une forme de relief ; les autres sont des <b>phénomènes météorologiques</b>."],
    ["Quelle liste est rangée du mot le plus général au mot le plus précis ?", "animal, oiseau, merle", ["merle, oiseau, animal", "oiseau, animal, merle", "merle, animal, oiseau"], "La plus grande boîte est <b>animal</b> ; elle contient oiseau, qui contient merle."],
    ["Quelle liste est rangée du mot le plus précis au mot le plus général ?", "chêne, arbre, végétal", ["végétal, arbre, chêne", "arbre, chêne, végétal", "chêne, végétal, arbre"], "Je pars de la plus petite boîte : <b>chêne</b>, puis arbre, puis végétal."],
    ["Un oiseau est une sorte d'animal. Par rapport au mot « animal », le mot « oiseau » est donc…", "un hyponyme", ["un hyperonyme", "un antonyme", "un intrus"], "Un oiseau est une sorte d'animal : c'est un <b>hyponyme</b> d'animal.", 'v'],
    ["Un aigle est une sorte d'oiseau. Par rapport au mot « aigle », le mot « oiseau » est donc…", "un hyperonyme", ["un hyponyme", "un contraire", "un verbe"], "Oiseau est plus général qu'aigle : c'est son <b>hyperonyme</b>.", 'v'],
    ["Un même mot, comme « arbre », peut-il être à la fois hyperonyme (générique) et hyponyme (spécifique) ?", "oui, selon le mot auquel on le compare", ["non, c'est impossible", "oui, mais seulement au pluriel", "non, sauf pour les verbes"], "<i>Arbre</i> est un hyponyme de <i>végétal</i> et un hyperonyme de <i>chêne</i>."],
    ["« Animal, oiseau, merle » sont des catégories qui s'emboîtent. Que veut dire « s'emboîter » ?", "L'une est contenue dans l'autre.", ["Elles sont toutes identiques.", "Elles n'ont aucun rapport.", "Elles comptent le même nombre de mots."], "La catégorie <i>animal</i> <b>contient</b> la catégorie <i>oiseau</i>.", 'v'],
    ["Tu dois classer une liste de mots par catégories. Que fais-tu en premier ?", "Je lis les mots et je comprends leur sens.", ["Je donne un nom à la catégorie.", "Je vérifie mon classement.", "Je compte les lettres de chaque mot."], "1. <b>Je lis les mots</b> et je comprends le sens de chacun."],
    ["Tu classes des mots par catégories. Que cherches-tu avant de donner un nom à chaque groupe ?", "ce que les mots ont en commun", ["le nombre de lettres de chaque mot", "le contraire de chaque mot", "le pluriel de chaque mot"], "2. <b>Je repère les points communs</b>, puis je regroupe et je nomme."],
    ["Tu viens de classer tous les mots d'une liste par catégories. Que vérifies-tu pour finir ?", "qu'aucun mot n'a été oublié", ["que les mots riment", "que les mots ont la même longueur", "que les mots sont rangés de A à Z"], "4. <b>Je vérifie</b> que chaque mot est bien classé et qu'aucun n'est oublié."],
    ["Dans « J'achète des pommes, des poires et des cerises. », quel mot générique peut remplacer les trois noms ?", "fruits", ["légumes", "arbres", "paniers"], "Le <b>mot générique</b> permet de ne pas tout citer : des fruits."],
    ["« Le rouge-gorge chante. Cet … est perché sur la grange. » Quel mot générique complète la phrase ?", "oiseau", ["aigle", "insecte", "arbre"], "Un mot générique évite une répétition : le rouge-gorge est un <b>oiseau</b>."],
    ["Dans quelle liste tous les mots sont-ils des vêtements ?", "pull, jupe, pantalon", ["pull, armoire, jupe", "bouton, tissu, chemise", "manteau, couture, gilet"], "Un pull, une jupe, un pantalon sont des <b>sortes de vêtements</b>."],
    ["Quel mot appartient à la même catégorie que « violon, guitare, harpe », des instruments à cordes ?", "violoncelle", ["tambour", "flûte", "trompette"], "Le <b>violoncelle</b> a des cordes ; le tambour, la flûte et la trompette n'en ont pas."],
    ["Quel mot est plus générique que « marteau » ?", "outil", ["clou", "menuisier", "tournevis"], "Un marteau est une sorte d'<b>outil</b>. Le tournevis est un autre outil, pas un mot générique."],
    ["« Voilier » est un mot plus précis que « bateau ». Pourquoi ?", "Il désigne une sorte de bateau.", ["Il est plus long à écrire.", "Il désigne tous les bateaux.", "Il veut dire le contraire."], "<b>Voilier</b> désigne une sorte particulière de bateau : c'est un mot spécifique.", 'v'],
  ],
  // ───────────────────────── 02 · Les synonymes
  '02': [
    ["En vocabulaire, que sont des synonymes ?", "des mots de sens identique ou proche", ["des mots de sens contraire", "des mots qui se prononcent de la même façon", "des mots de la même famille"], "Les <b>synonymes</b> ont un sens identique ou proche dans un contexte donné.", 'v'],
    ["Comment s'appelle la relation de sens entre deux synonymes ?", "la synonymie", ["l'antonymie", "la polysémie", "la conjugaison"], "La <b>synonymie</b> est la relation de sens entre deux mots synonymes.", 'v'],
    ["« Fatigué » et « épuisé » sont synonymes, mais il y a une nuance de sens. Qu'est-ce qu'une nuance de sens ?", "une légère différence de signification", ["une faute d'orthographe", "un sens tout à fait opposé", "une façon différente de prononcer un mot"], "Une <b>nuance de sens</b> est une légère différence de signification entre des mots de sens proche.", 'v'],
    ["« Inquiet, effrayé, terrifié » n'expriment pas la même intensité. Qu'est-ce que l'intensité d'un mot ?", "le degré de force qu'il exprime", ["le nombre de ses syllabes", "sa place dans la phrase", "son genre et son nombre"], "L'<b>intensité</b> est le degré de force exprimé par un mot.", 'v'],
    ["Que veut dire « remplacer un mot par un synonyme » ?", "mettre à sa place un mot de sens proche", ["mettre à sa place un mot contraire", "supprimer ce mot", "écrire ce mot au pluriel"], "Je mets un mot de <b>sens proche</b> et la phrase garde le même sens général.", 'v'],
    ["Dans « Choisis un synonyme adapté au contexte », que veut dire « adapté au contexte » ?", "qui convient au sens de la phrase", ["qui est très court", "qui commence par la même lettre", "qui se trouve dans un autre texte"], "Un synonyme <b>adapté</b> convient aux mots et à la situation de la phrase.", 'v'],
    ["Qu'est-ce que la classe grammaticale d'un mot ?", "sa nature : nom, verbe, adjectif…", ["sa place dans le dictionnaire", "son synonyme", "son nombre de lettres"], "Nom, verbe, adjectif, adverbe… : ce sont des <b>classes grammaticales</b>.", 'v'],
    ["Comment appelle-t-on un mot qui a un sens proche d'un autre mot ?", "un synonyme", ["un antonyme", "un préfixe", "un hyperonyme"], "Un <b>synonyme</b> est un mot de sens proche.", 'v'],
    ["Un synonyme est un mot de sens proche. Le synonyme d'un verbe est toujours…", "un verbe", ["un nom", "un adjectif", "un adverbe"], "Deux synonymes appartiennent à la même <b>classe grammaticale</b>."],
    ["Un synonyme est un mot de sens proche. Le synonyme d'un adjectif est toujours…", "un adjectif", ["un verbe", "un nom", "un déterminant"], "Deux synonymes appartiennent à la même <b>classe grammaticale</b> : joli – beau."],
    ["Tu dois remplacer un mot en gras par un synonyme. Que fais-tu en premier ?", "Je cherche ce qu'il veut dire dans la phrase.", ["Je recopie la phrase.", "Je vérifie les accords de la phrase.", "Je choisis un mot au hasard dans la liste."], "1. <b>Je lis et je comprends</b> le sens du mot dans la phrase."],
    ["Tu viens de remplacer un mot par un synonyme dans une phrase. Que vérifies-tu ?", "le sens de la phrase et les accords", ["la longueur du mot", "la première lettre du mot", "l'ordre alphabétique"], "4. <b>Je vérifie</b> que le sens est conservé et que la phrase est correcte."],
    ["Deux synonymes peuvent-ils toujours se remplacer l'un l'autre ?", "non, cela dépend du contexte", ["oui, toujours", "non, jamais", "oui, si ce sont des noms"], "Un homme fort est <i>robuste</i>, mais on ne dit pas « une odeur robuste » : cela dépend du <b>contexte</b>."],
    ["Quel est un synonyme du nom « demeure » ?", "maison", ["jardin", "habitant", "rester"], "Une demeure est une <b>maison</b>. « Rester » est un verbe : la classe ne convient pas.", 'v'],
    ["Quel est un synonyme du verbe « cheminer » ?", "marcher", ["chemin", "cheminée", "dormir"], "Cheminer, c'est <b>marcher</b>. « Chemin » est un nom, pas un verbe.", 'v'],
    ["Quel est un synonyme du verbe « bavarder » ?", "discuter", ["se taire", "bavard", "écrire"], "Bavarder, c'est <b>discuter</b>. « Se taire » est un antonyme, « bavard » est un adjectif.", 'v'],
    ["Quel est un synonyme du nom « effroi » ?", "peur", ["froid", "joie", "effrayer"], "L'effroi est une grande <b>peur</b>. « Froid » lui ressemble, mais n'a pas le même sens."],
    ["Quel mot n'est pas un synonyme de « casser » ?", "réparer", ["briser", "rompre", "fracasser"], "<b>Réparer</b> est de sens contraire."],
    ["Quel mot n'est pas un synonyme de « gentil » ?", "méchant", ["aimable", "bienveillant", "serviable"], "<b>Méchant</b> est de sens contraire."],
    ["Dans « un vent fort », par quel synonyme peut-on remplacer « fort » ?", "violent", ["robuste", "musclé", "épicé"], "Un vent fort est <b>violent</b> ; « robuste » et « musclé » conviennent à une personne."],
    ["Dans « un homme fort soulève la pierre », par quel synonyme peut-on remplacer « fort » ?", "robuste", ["violent", "bruyant", "intense"], "Ici, fort veut dire « qui a de la force » → <b>robuste</b>."],
    ["Dans « une odeur forte », par quel synonyme peut-on remplacer « forte » ?", "intense", ["robuste", "courageuse", "solide"], "Une odeur forte est <b>intense</b>."],
    ["Dans « un tissu doux », par quel synonyme peut-on remplacer « doux » ?", "soyeux", ["tempéré", "tendre", "sucré"], "Un tissu doux est <b>soyeux</b> ; un climat doux est tempéré ; un regard doux est tendre."],
    ["Dans « un regard doux », par quel synonyme peut-on remplacer « doux » ?", "tendre", ["soyeux", "tempéré", "sucré"], "Un regard doux est <b>tendre</b>."],
    ["Dans « un argument solide », par quel synonyme peut-on remplacer « solide » ?", "convaincant", ["résistant", "consistant", "dur"], "Un argument solide est <b>convaincant</b> ; un matériau solide est résistant ; un repas solide est consistant."],
    ["Quel adjectif exprime la peur la plus forte ?", "terrifié", ["inquiet", "effrayé", "soucieux"], "Du moins fort au plus fort : inquiet → effrayé → <b>terrifié</b>."],
    ["Quel adjectif exprime la colère la plus faible ?", "mécontent", ["furieux", "irrité", "enragé"], "<b>Mécontent</b> → irrité → furieux : l'intensité augmente."],
    ["Quelle liste va de la joie la moins forte à la joie la plus forte ?", "content, ravi, fou de joie", ["fou de joie, ravi, content", "ravi, content, fou de joie", "content, fou de joie, ravi"], "L'<b>intensité</b> augmente : content → ravi → fou de joie."],
    ["« Fatigué » et « épuisé » ont un sens proche. Quelle différence y a-t-il entre les deux ?", "« Épuisé » est plus fort.", ["« Fatigué » est plus fort.", "Ils sont de sens contraire.", "« Épuisé » est un verbe à l'infinitif."], "Épuisé veut dire « très fatigué » : c'est une nuance d'<b>intensité</b>."],
    ["On remplace le nom « ami » par son synonyme « camarade » dans « un ami fidèle ». Qu'écrit-on ?", "un camarade fidèle", ["une ami fidèle", "un camarades fidèle", "camarade un fidèle"], "Le déterminant et l'adjectif restent au masculin singulier : <b>un camarade fidèle</b>."],
    ["On remplace le nom « chagrin » par son synonyme « tristesse » dans « le chagrin profond ». Qu'écrit-on ?", "la tristesse profonde", ["le tristesse profond", "la tristesse profond", "le tristesse profonde"], "Tristesse est un nom <b>féminin</b> : je change le déterminant et l'accord de l'adjectif."],
    ["On remplace « cachent » par son synonyme « dissimuler » dans « Ils cachent un trésor. ». Qu'écrit-on ?", "Ils dissimulent un trésor.", ["Ils dissimuler un trésor.", "Ils dissimule un trésor.", "Ils dissimulé un trésor."], "Je conjugue le synonyme à la même personne et au même temps : ils <b>dissimulent</b>."],
    ["Pourquoi utilise-t-on des synonymes quand on écrit ?", "pour éviter les répétitions et être précis", ["pour écrire des phrases plus longues", "pour changer le sens du texte", "pour ne pas conjuguer les verbes"], "Les synonymes aident à <b>varier</b> et à choisir le mot juste."],
    ["Dans « Le prince vaillant affronte le dragon. », que veut dire « vaillant » ?", "courageux", ["peureux", "riche", "fatigué"], "Vaillant est un synonyme de <b>courageux</b>.", 'v'],
    ["« Tom est triste. Son … inquiète ses parents. » Quel nom de sens proche de « tristesse » complète la phrase ?", "chagrin", ["bonheur", "retard", "appétit"], "<b>Chagrin</b> est un nom de sens proche de tristesse."],
    ["Quelle paire est formée de deux synonymes ?", "débuter – commencer", ["monter – descendre", "chanter – chanteur", "vert – verre"], "Débuter et commencer ont le même sens : ce sont des <b>synonymes</b>."],
    ["Quelle paire n'est pas formée de synonymes ?", "chaud – froid", ["joli – beau", "finir – terminer", "bateau – navire"], "Chaud et froid sont de sens <b>contraire</b>."],
    ["On dit « une voix douce » et « un tissu soyeux ». Pourquoi ne dit-on pas « une voix soyeuse » le plus souvent ?", "« Soyeux » convient surtout à un tissu.", ["« Soyeux » est un nom.", "« Soyeux » est le contraire de « doux ».", "« Soyeux » ne prend jamais de féminin."], "Le choix du synonyme dépend du <b>contexte</b>."],
    ["« Joli, beau, magnifique » : qu'est-ce qui change d'un synonyme à l'autre ?", "l'intensité", ["la classe grammaticale", "le genre", "le temps"], "Ces synonymes n'ont pas la même <b>intensité</b> : magnifique est le plus fort.", 'v'],
    ["« Galoper » est un verbe plus précis que « courir ». Que fait un mot plus précis ?", "Il donne une idée plus exacte.", ["Il compte moins de lettres.", "Il a un sens opposé.", "Il est toujours au pluriel."], "<b>Précis</b> : exact, sans confusion. « Galoper » est plus précis que « courir » pour un cheval.", 'v'],
    ],
  // ───────────────────────── 03 · Les antonymes
  '03': [
    ["En vocabulaire, que sont des antonymes ?", "des mots de sens contraire", ["des mots de sens proche", "des mots qui s'écrivent pareil", "des mots d'une même catégorie"], "Les <b>antonymes</b> ont un sens contraire dans un contexte donné.", 'v'],
    ["Comment s'appelle la relation entre deux mots de sens contraire, comme « grand » et « petit » ?", "l'antonymie", ["la synonymie", "la dérivation", "la ponctuation"], "L'<b>antonymie</b> est la relation d'opposition de sens entre deux mots.", 'v'],
    ["Dans la construction d'un mot, qu'est-ce qu'un préfixe ?", "un élément placé avant le radical", ["un élément placé à la fin du mot", "un mot de sens contraire", "le premier mot d'une phrase"], "Un <b>préfixe</b> se place avant le radical pour former un nouveau mot.", 'v'],
    ["« Grand » et « petit » expriment une opposition. Qu'est-ce qu'une opposition ?", "une relation entre deux idées contraires", ["une ressemblance entre deux mots", "une liste de mots rangés", "une phrase sans verbe"], "Une <b>opposition</b> relie deux idées ou deux caractéristiques contraires.", 'v'],
    ["Dans le mot « impossible », comment s'appelle l'élément « im- » ?", "un préfixe", ["un suffixe", "un radical", "un déterminant"], "<b>Im-</b> est placé avant « possible » : c'est un préfixe.", 'v'],
    ["Que veut dire « nier » quelque chose ?", "dire que ce n'est pas vrai", ["dire que c'est vrai", "le répéter plusieurs fois", "le demander poliment"], "<b>Nier</b> : dire que quelque chose n'est pas. Ce n'est pas toujours exprimer le contraire.", 'v'],
    ["Comment appelle-t-on un mot de sens contraire à un autre mot ?", "un antonyme", ["un synonyme", "un hyponyme", "un homonyme"], "Un <b>antonyme</b> est un mot de sens contraire.", 'v'],
    ["Dans une leçon, on lit « grand ↔ petit ». Que veut dire le signe ↔ ?", "Les deux mots sont de sens contraire.", ["Les deux mots sont synonymes.", "Le premier mot est plus fort.", "Il faut additionner les deux mots."], "Dans la leçon, <b>↔</b> relie deux antonymes.", 'v'],
    ["Un antonyme est un mot de sens contraire. L'antonyme d'un nom est toujours…", "un nom", ["un verbe", "un adjectif", "un adverbe"], "Deux antonymes appartiennent à la même <b>classe grammaticale</b> : victoire ↔ défaite."],
    ["Tous les antonymes se forment-ils avec un préfixe ?", "non, certains sont des mots différents", ["oui, tous sans exception", "non, aucun n'a de préfixe", "oui, sauf les noms"], "grand ↔ petit : pas de préfixe. possible ↔ <b>im</b>possible : avec un préfixe."],
    ["Tu dois remplacer un mot en gras par son antonyme. Que fais-tu en premier ?", "Je cherche le sens du mot en gras.", ["J'ajoute un préfixe au hasard.", "Je vérifie les accords de la phrase.", "Je recopie la liste des mots proposés."], "1. <b>Je lis et je comprends</b> le sens du mot en gras."],
    ["Tu viens de remplacer un mot par son antonyme dans une phrase. Que vérifies-tu ?", "que la phrase dit bien le contraire", ["que le nouveau mot est plus long que l'ancien", "que le mot est un synonyme", "que la phrase a changé de temps"], "4. <b>Je vérifie</b> que le mot exprime le sens contraire et que la phrase est correcte."],
    ["Quel est l'antonyme du nom « victoire » ?", "défaite", ["triomphe", "victorieux", "bataille"], "victoire ↔ <b>défaite</b>. « Triomphe » est un synonyme."],
    ["Quel est l'antonyme de l'adjectif « généreux » ?", "avare", ["charitable", "générosité", "pauvre"], "généreux ↔ <b>avare</b>. « Pauvre » est le contraire de « riche »."],
    ["Quel est l'antonyme du verbe « construire » ?", "détruire", ["bâtir", "construction", "dessiner"], "construire ↔ <b>détruire</b>. « Bâtir » est un synonyme."],
    ["Quel mot peut remplacer « contraire » dans « un sens contraire » ?", "opposé", ["proche", "identique", "précis"], "Deux sens contraires sont deux sens <b>opposés</b>.", 'v'],
    ["Quel est l'antonyme du verbe « se souvenir » ?", "oublier", ["se rappeler", "souvenir", "raconter"], "se souvenir ↔ <b>oublier</b>. « Se rappeler » est un synonyme."],
    ["Qu'est-ce que le radical d'un mot ?", "la partie qui porte le sens commun aux mots de la famille", ["la partie ajoutée au début du mot", "la dernière lettre du mot, comme le e du féminin", "le mot de sens contraire"], "Le <b>radical</b> est l'élément central du mot : il porte le sens commun aux mots de la famille.", 'v'],
    ["Quel est l'antonyme de l'adverbe « rapidement » ?", "lentement", ["rapide", "vite", "souvent"], "rapidement ↔ <b>lentement</b> : ce sont deux adverbes."],
    ["Dans « un ciel clair », quel est l'antonyme de « clair » ?", "couvert", ["foncé", "confus", "bleu"], "Un ciel clair ↔ un ciel <b>couvert</b>."],
    ["Dans « une explication claire », quel est l'antonyme de « claire » ?", "confuse", ["foncée", "couverte", "trouble"], "Une explication claire ↔ une explication <b>confuse</b>."],
    ["Dans « une faute grave », quel est l'antonyme de « grave » ?", "légère", ["aiguë", "sérieuse", "bénéfique"], "Une faute grave ↔ une faute <b>légère</b> ; une voix grave ↔ une voix aiguë."],
    ["Dans « l'air frais du matin », quel est l'antonyme de « frais » ?", "chaud", ["rassis", "surgelé", "ancien"], "L'air frais ↔ l'air <b>chaud</b> ; du pain frais ↔ du pain rassis."],
    ["Dans « du pain frais », quel est l'antonyme de « frais » ?", "rassis", ["chaud", "froid", "tiède"], "Du pain frais ↔ du pain <b>rassis</b>."],
    ["Quel préfixe forme l'antonyme de « obéir » ?", "dés-", ["in-", "re-", "pré-"], "obéir ↔ <b>dés</b>obéir."],
    ["Quel préfixe forme l'antonyme de « régulier » ?", "ir-", ["il-", "im-", "re-"], "régulier ↔ <b>ir</b>régulier : devant r, in- devient ir-."],
    ["Quel préfixe forme l'antonyme de « légal » ?", "il-", ["ir-", "im-", "sur-"], "légal ↔ <b>il</b>légal : devant l, in- devient il-."],
    ["« L'antonyme d'un mot appartient à la même classe grammaticale. » Que veut dire cette règle ?", "Un nom se remplace par un nom.", ["Un nom se remplace par un verbe.", "Un mot se remplace par un mot plus court.", "Un mot garde toujours le même nombre de lettres."], "Un nom ↔ un nom, un verbe ↔ un verbe, un adjectif ↔ un adjectif : c'est la <b>classe grammaticale</b>.", 'v'],
    ["Quel mot est l'antonyme de « content » ?", "mécontent", ["incontent", "décontent", "recontent"], "Le préfixe <b>mé-</b> forme mécontent ; les autres mots n'existent pas."],
    ["Quel mot est l'antonyme de « adroit » ?", "maladroit", ["inadroit", "désadroit", "adroitement"], "Le préfixe <b>mal-</b> forme maladroit."],
    ["Dans le verbe « refaire », que veut dire le préfixe « re- » ?", "de nouveau", ["le contraire", "avant", "ensemble"], "Refaire = faire <b>de nouveau</b>. L'antonyme de faire est <b>dé</b>faire.", 'v'],
    ["« Cette boîte n'est pas grande. » D'après cette phrase, la boîte est-elle forcément petite ?", "Non, elle peut être de taille moyenne.", ["Oui, elle est toujours petite.", "Oui, elle est même minuscule.", "Non, elle est donc immense."], "<b>Nier</b> n'est pas toujours exprimer le contraire."],
    ["On remplace « lourds » par son antonyme (sens contraire) dans « des sacs lourds ». Qu'écrit-on ?", "des sacs légers", ["des sacs léger", "des sacs légère", "des sacs légères"], "« Légers » s'accorde avec sacs : <b>masculin pluriel</b>."],
    ["On remplace « départ » par son antonyme (sens contraire) dans « le départ prévu ». Qu'écrit-on ?", "l'arrivée prévue", ["le arrivée prévu", "l'arrivée prévu", "la départ prévue"], "Arrivée est un nom <b>féminin</b> : l'arrivée prévue."],
    ["On remplace « entrent » par son antonyme (sens contraire) dans « Les clients entrent. ». Qu'écrit-on ?", "Les clients sortent.", ["Les clients sortir.", "Les clients sort.", "Les clients sortis."], "Je garde le même temps et la même personne : ils <b>sortent</b>."],
    ["Quelle paire est formée de deux antonymes (mots de sens contraire) ?", "réussir – échouer", ["réussir – réussite", "réussir – triompher", "réussir – essayer"], "Réussir ↔ <b>échouer</b> : sens contraire."],
    ["Quelle paire n'est pas formée d'antonymes (mots de sens contraire) ?", "épais – gros", ["haut – bas", "riche – pauvre", "allumer – éteindre"], "Épais et gros ont un <b>sens proche</b>."],
    ["« Hier, le lac était calme ; aujourd'hui, il est … . » Quel antonyme de « calme » complète la phrase ?", "agité", ["tranquille", "paisible", "profond"], "calme ↔ <b>agité</b>. « Tranquille » et « paisible » sont des synonymes de calme."],
    ["Que veut dire « bénin » dans « une maladie bénigne » ?", "sans gravité", ["très grave", "qui dure longtemps", "qui s'attrape facilement"], "Une maladie <b>bénigne</b> est le contraire d'une maladie grave.", 'v'],
    ["Le mot « désobéir » est formé avec un préfixe. Quel est son radical ?", "obéir", ["dés-", "désobéi", "sobre"], "Dés- (préfixe) + <b>obéir</b> (radical).", 'v'],
  ],
});
export const conceptTotal = (ids) => ids.reduce((a, id) => a + (QCM[id]?.length || 0), 0);

/** Une question de concepts sous forme d'« exercice » (même forme que les générateurs : kind 'choice'). */
export function buildConcept(id, idx, rng = Math.random) {
  const [q, ok, bad, why] = QCM[id][idx];
  const opts = shuffle(rng, [ok, ...bad]);
  return {
    notion: id, level: 0, concept: true, kind: 'choice', key: `qcm|${id}|${idx}`,
    instr: 'Choisis la bonne réponse.', q, why,
    choices: opts, correct: [opts.indexOf(ok)], choiceMsgs: opts.map(() => null),
    answerHtml: ok, solution: [why], solTitle: 'À retenir', viz: [],
    hint: 'Relis la leçon : « Je retiens ».',
  };
}

/** Série de questions : notions mélangées (ou l'une après l'autre), sans répétition, au plus `count`. */
export function buildConceptSet({ ids, count, spread = 'mix', rng = Math.random }) {
  const pools = ids.filter((id) => QCM[id]).map((id) => shuffle(rng, QCM[id].map((_, i) => i)).map((i) => [id, i]));
  const out = [];
  if (spread === 'block') {
    for (const p of pools) for (const [id, i] of p) { if (out.length < count) out.push(buildConcept(id, i, rng)); }
    return out;
  }
  while (out.length < count && pools.some((p) => p.length)) {
    for (const p of shuffle(rng, pools)) {
      if (out.length >= count) break;
      const next = p.pop();
      if (next) out.push(buildConcept(next[0], next[1], rng));
    }
  }
  return out;
}
