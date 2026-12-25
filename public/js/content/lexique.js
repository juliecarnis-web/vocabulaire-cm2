// Lexique du Bonus : une fiche par mot des 10 listes de la classe. RÉDIGÉ POUR L'APPLICATION → À VALIDER (voir A-VALIDER-bonus.md).
// Une ligne = mot | chapitres du manuel où on le rencontre | déterminant | définition | phrase (le mot y est sous la forme dictée)
//           | synonyme(s) | contraire(s) | mots de la famille | exemple au sens figuré | note
// Notes : h = homophone, ou mot difficile à reconnaître seul (la phrase est toujours dictée) ; p: = mot à plusieurs sens (la phrase est toujours dictée, le sens étudié est indiqué) ; v: = autre orthographe admise (1990)
import { LISTES } from './corpus.js';
import { deepTypo } from '../lib.js';

const FICHES = `
odorat|0,1,7|l'|sens qui permet de sentir les parfums|Le chien a un odorat très fin.|flair||odeur, odorant||
poumon|1|un|organe qui sert à respirer|À chaque respiration, l'air entre dans un poumon puis dans l'autre.|||pulmonaire, s'époumoner||
teint|3|le|couleur du visage|Après ses vacances au soleil, elle a un teint bronzé.|||teinte||h
engourdissement|9|un|état d'une partie du corps qui devient presque insensible|Après la sieste, elle sent un engourdissement dans son bras.|||engourdir, engourdi||
auscultation|12|une|examen où l'on écoute les bruits du corps d'un malade|Le médecin commence par une auscultation du malade.|||ausculter||
colonne vertébrale|6|la|suite d'os qui soutient le dos|Le serpent possède une colonne vertébrale très souple.|||||
ouïe|1|l'|sens qui permet d'entendre|Avec l'ouïe, on entend les bruits.|||ouïr, inouï||h
rugosité|9|la|caractère d'une surface qui n'est pas lisse|Sous ses doigts, il sent une rugosité sur l'écorce.|||rugueux||
vertèbre|6|une|chacun des petits os qui forment le dos|Le cavalier s'est cassé une vertèbre en tombant.|||vertébral, vertébré||
ausculter|2,7,12|-|écouter les bruits du corps d'un malade|Le médecin va ausculter le malade avec son stéthoscope.|examiner||auscultation||
frissonner|6|-|trembler légèrement de froid ou de peur|Le vent glacé fait frissonner les promeneurs.|trembler||frisson, frissonnement||
manipuler|4|-|tenir et déplacer avec les mains|Il faut manipuler ce vase ancien avec précaution.|||manuel, main, manipulation||
palper|9,12|-|toucher avec les doigts pour examiner|L'infirmière doit palper la cheville blessée.|tâter, toucher||palpable, palpation||
se réhydrater|8|-|boire pour retrouver l'eau perdue|Après la course, il faut se réhydrater.|||hydrater, déshydraté||
se sustenter|11|-|manger pour reprendre des forces, dans le registre soutenu|Les cavaliers s'arrêtent à l'auberge pour se sustenter.|manger, se nourrir|jeûner|||
douloureux|0,7,9,12|-|qui fait mal|Son genou est encore douloureux.||indolore|douleur, douloureusement|un souvenir douloureux|
immobile|8,9|-|qui ne bouge pas|Le héron reste immobile au bord de l'étang.|figé|mobile, agité|immobilité, immobiliser||
oculaire|4|-|qui concerne les yeux|L'opticien repère un problème oculaire.|||oculiste, œil||
pâle|3|-|presque blanc, sans couleurs|Le malade avait le visage pâle.|blême|coloré|pâleur, pâlir||h
délicatement|12|-|avec douceur et précaution|Elle pose délicatement l'oisillon dans son nid.|doucement|brutalement|délicat, délicatesse||
chagrin|1,4|le|grande peine causée par un événement malheureux|Le départ de son ami lui cause un chagrin immense.|peine|joie|chagriner||
effroi|0,1,4|l'|très grande peur|Un cri dans la nuit provoque un effroi général.|terreur|tranquillité|effrayer, effrayant||
remords|0,2,7|le|regret d'avoir mal agi|Après son mensonge, il éprouve un remords sincère.|regret|||il est rongé par le remords|
sang-froid|13|le|maîtrise de soi face au danger|La pilote garde un sang-froid étonnant pendant la tempête.|calme|affolement|||
allégresse|1,2|l'|joie très vive|À l'annonce du résultat, une allégresse folle gagne la foule.|joie, gaieté|tristesse|allègre||
angoisse|1,6|l'|malaise que l'on ressent quand on a très peur|Seul dans le noir, il est pris d'une angoisse terrible.|anxiété|sérénité, tranquillité|angoissant, angoissé||
inquiétude|1,12|l'|état d'une personne qui craint un malheur|Le retard du bateau provoque une inquiétude au port.|souci|tranquillité|inquiet, inquiéter||
mélancolie|1|la|tristesse vague et douce|Ce vieux chant fait naître une mélancolie légère.|||mélancolique||
sérénité|12,13|la|grand calme intérieur|Le vieux sage dégage une sérénité profonde.|calme|angoisse, inquiétude|serein, sereinement||
tristesse|1,4,9|la|sentiment de celui qui a de la peine|Il cache une tristesse derrière son sourire.|chagrin|joie|triste, attrister, tristement||
attrister|4,12|-|causer de la peine|Cette mauvaise nouvelle va attrister tout le village.|peiner|réjouir|triste, tristesse||
désespérer|8|-|ne plus croire que les choses vont s'arranger|Même perdu, le marin refuse de désespérer.||espérer|espoir, désespoir||
effrayer|4|-|faire très peur|Le tonnerre peut effrayer les chevaux.|terrifier|rassurer|effroi, effrayant||
jalouser|6,7|-|envier quelqu'un et lui en vouloir|Il ne faut pas jalouser la réussite des autres.|envier||jaloux, jalousie||
se réjouir|4|-|être très content de quelque chose|Toute la classe peut se réjouir de cette sortie.||s'attrister|réjouissance, joie||
incrédule|8|-|qui ne croit pas ce qu'on lui raconte|Devant ce récit étrange, le juge reste incrédule.|sceptique|crédule, naïf|incrédulité||
joyeux|4,9|-|plein de gaieté|Un joyeux carillon annonce la fête.|gai|triste|joie, joyeusement||
mécontent|6,8,10,13|-|qui n'est pas satisfait|Le client mécontent réclame un autre plat.|fâché|content, satisfait|mécontentement, contenter||
serein|6,7,12|-|calme et sans inquiétude|Bien préparé, Malo reste serein avant l'examen.|paisible|inquiet, angoissé|sérénité, sereinement||h
tendrement|9|-|avec beaucoup d'affection|La mère borde tendrement son enfant.|affectueusement|durement|tendre, tendresse||
courage|4,9|le|force qui permet de faire face au danger|Il a fallu un courage immense pour traverser la rivière en crue.|bravoure|lâcheté|courageux, encourager||
franc-parler|13|le|habitude de dire ce que l'on pense sans détour|Ma grand-mère a un franc-parler qui surprend.|||||
beauté|4,7,9|la|qualité de ce qui est très agréable à regarder|Ce paysage est d'une beauté rare.||laideur|beau, embellir||
générosité|1,12|la|qualité de celui qui donne volontiers|Elle partage tout avec une générosité remarquable.||avarice|généreux, généreusement||
laideur|12|la|caractère de ce qui est désagréable à regarder|Ce masque est d'une laideur effrayante.||beauté|laid, enlaidir||
embellir|4|-|rendre plus joli|Ces fleurs vont embellir le balcon.|décorer|enlaidir|beauté, embellissement||
renforcer|4|-|rendre plus solide|Les soldats veulent renforcer la porte du château.|consolider|affaiblir|force, renfort|renforcer une amitié|
rougir|6,7|-|devenir écarlate, de honte ou d'émotion|Un compliment suffit à le faire rougir.||pâlir|rouge, rougeur||
arrogant|1|-|qui se croit supérieur aux autres et les méprise|Ce prince arrogant ne salue jamais personne.|hautain|modeste|arrogance||
avare|0,1,2,3|-|qui garde tout son argent et ne veut rien donner|Le marchand avare compte ses pièces chaque soir.|radin|généreux|avarice||
cruel|0,1|-|qui prend plaisir à faire souffrir|Le roi cruel fait trembler ses sujets.|barbare|bon|cruauté, cruellement|un choix cruel|
disgracieux|11|-|laid, dans le registre soutenu|Le crapaud est jugé disgracieux par la princesse.|laid|beau, gracieux|grâce||
généreux|1,3,12|-|qui donne volontiers aux autres|Un inconnu généreux a offert des livres à l'école.|charitable|avare|générosité, généreusement||
loyal|1,8|-|qui tient ses promesses et ne trahit pas|Le chevalier est resté loyal envers son roi.|fidèle|déloyal|loyauté, loyalement||
robuste|0,1,2,4|-|fort et résistant|Un arbre robuste résiste à la tempête.|solide|fragile|robustesse||
sévère|5,6|-|qui punit facilement et ne laisse rien passer|Le gardien sévère interdit de courir.|strict|indulgent|sévérité, sévèrement||
téméraire|3,6,7|-|qui prend des risques sans réfléchir|Un alpiniste téméraire part seul dans la tempête.|imprudent|prudent|témérité||
vigoureux|1,8|-|plein de force et d'énergie|Un cheval vigoureux tire la charrette.|énergique|faible|vigueur, vigoureusement||
attentivement|2,9|-|avec beaucoup de concentration|Écoute attentivement la consigne.|soigneusement|distraitement|attentif, attention||
courageusement|12|-|sans reculer devant le danger|La fillette affronte courageusement le loup.|bravement|lâchement|courage, courageux||
hébergement|9,10,12|un|fait de loger quelqu'un pendant quelque temps|La mairie cherche un hébergement pour les familles.|logement||héberger||
hôte|3,5,6|un|personne qui reçoit des invités|À la fin du repas, chacun remercie un hôte si aimable.|||hospitalité||p:Sens étudié : celui qui reçoit. « Hôte » peut aussi désigner celui qui est reçu.;h
savoir-vivre|13|le|connaissance des règles de la politesse|Dire bonjour fait partie d'un savoir-vivre élémentaire.|politesse|impolitesse|||
amitié|4|l'|lien d'affection entre deux personnes qui s'apprécient|Depuis la maternelle, une amitié solide les unit.|camaraderie|hostilité|ami, amical, amicalement||
entraide|2,12|l'|action de se rendre service les uns aux autres|Après l'orage, une entraide s'organise dans le village.|solidarité||aider, s'entraider||
fraternité|4|la|lien qui unit des personnes comme si elles étaient de la même famille|Entre les marins règne une fraternité sincère.|||frère, fraternel||
parenté|4|la|lien entre les membres d'une même famille|Il existe une parenté entre ces deux cousins éloignés.|||parent, parental, apparenté||
solidarité|0,1,2,7,9|la|fait de se soutenir dans les difficultés|Une solidarité sans faille unit les habitants.|entraide|égoïsme|solidaire||
accueillir|2,3,12,13|-|recevoir quelqu'un chez soi|Le village se prépare à accueillir les voyageurs.|recevoir|rejeter|accueil, accueillant||
fraterniser|4|-|se rapprocher et devenir amis|Après la guerre, les soldats peuvent enfin fraterniser.|sympathiser||frère, fraternité||
héberger|6,7,9,12|-|loger quelqu'un chez soi pendant quelque temps|Nous allons héberger nos cousins pendant les vacances.|loger|chasser|hébergement||
rejeter|3|-|repousser et tenir à l'écart|Personne ne doit rejeter le nouvel élève.|repousser|accueillir, accepter|rejet|rejeter une idée|
reloger|8|-|trouver une nouvelle habitation à quelqu'un|Après l'incendie, il faut reloger la famille.|||loger, logement||
se réconcilier|2|-|redevenir amis après une dispute|Les deux frères ont fini par se réconcilier.||se fâcher|réconciliation||
amical|4|-|qui montre de la sympathie|Il me fait un signe amical de la main.|cordial|hostile|ami, amitié||
apparenté|4|-|qui fait partie de la même famille|Le tigre est apparenté au lion.|||parent, parenté||
bienveillant|1,2,6,7|-|gentil et compréhensif envers les autres|Le directeur bienveillant rassure les nouveaux.|indulgent|malveillant|bienveillance||
fraternel|4|-|affectueux comme entre enfants d'une même famille|Un lien fraternel unit ces deux amis.|||frère, fraternité||
parental|4|-|qui concerne le père et la mère|L'école demande un accord parental pour la sortie.|||parent, parenté||
chaleureusement|2,12|-|avec beaucoup de gentillesse et d'enthousiasme|Le public applaudit chaleureusement les acteurs.||froidement|chaleureux, chaleur||
argument|2,12|un|raison donnée pour convaincre|Pour obtenir un chien, il lui faut un argument solide.|||argumenter||
murmure|2,12|un|bruit de voix faible et continu|Un murmure parcourt la salle avant le spectacle.|chuchotement|cri|murmurer|le murmure du ruisseau|
porte-voix|13|un|instrument en forme de cône pour se faire entendre de loin|Le guide parle dans un porte-voix.|||||v:portevoix
explication|0,8,9,10,12|une|paroles ou texte qui font comprendre quelque chose|Le maître donne une explication claire.|||expliquer||
opinion|5,8,13|une|ce que l'on pense sur un sujet|Chacun peut avoir une opinion différente.|avis||||
rengaine|6,7|une|chanson ou parole que l'on répète sans cesse|Il chante toujours une rengaine sous la douche.|refrain||||
argumenter|2|-|donner des raisons pour convaincre|Pour convaincre, il faut savoir argumenter.|||argument||
chuchoter|1,2,3,10|-|parler tout bas à l'oreille de quelqu'un|Dans la bibliothèque, on doit chuchoter.|murmurer|crier|chuchotement||
clamer|1|-|dire avec force, devant tout le monde|L'accusé ne cesse de clamer qu'il n'a rien volé.|crier|taire|clameur, acclamer||
confirmer|3|-|dire qu'une chose est bien vraie|Le témoin vient confirmer ce récit.||démentir|confirmation||
contredire|8|-|dire l'inverse de ce qu'affirme quelqu'un|Ma sœur adore me contredire.||approuver|contradiction, dire||
démentir|3|-|déclarer qu'une nouvelle est fausse|L'actrice va démentir cette rumeur.|nier|confirmer|démenti, mentir||
murmurer|1,2,4,12|-|parler à voix basse|Il se penche pour murmurer un secret.|chuchoter|crier|murmure||
proclamer|2,7|-|annoncer officiellement à tous|Le maire va proclamer les résultats.|annoncer|taire|proclamation, clamer||
susurrer|1|-|dire très doucement, d'une voix presque inaudible|On entend le vent susurrer dans les feuilles.|chuchoter|hurler|susurrement||
vociférer|1,6|-|crier avec colère|Furieux, l'ogre se met à vociférer.|hurler|chuchoter|vocifération, voix||
bruyant|12|-|qui fait beaucoup de vacarme|Ce moteur bruyant réveille le quartier.|assourdissant|silencieux|bruit, bruyamment||
criard|4|-|aigu et désagréable à entendre|Le perroquet parle d'un ton criard.|perçant|doux|cri, crier|une couleur criarde|
moqueur|7|-|qui aime rire des autres|Un sourire moqueur apparaît sur son visage.|ironique|respectueux|moquerie, se moquer||
discrètement|9|-|sans se faire remarquer|Il quitte discrètement la salle.||bruyamment|discret, discrétion||
raisonnement|5,8,11,12|un|suite d'idées qui mène à une réponse|Pour résoudre ce problème, il suit un raisonnement simple.|||raisonner, raison||
compréhension|4|la|fait de bien saisir le sens de quelque chose|Ce schéma permet une compréhension rapide.||incompréhension|comprendre, compréhensible||
conclusion|8|une|idée à laquelle on arrive après avoir étudié une question|Après l'enquête, le détective tire une conclusion étonnante.|||conclure||p:Sens étudié : l'idée finale. « Conclusion » peut aussi désigner la fin d'un texte.
déduction|12|une|ce que l'on trouve à partir d'indices|Grâce aux traces de pas, il fait une déduction juste.|||déduire||
énigme|0,2,10|une|question difficile dont il faut deviner la réponse|Le sphinx pose une énigme aux voyageurs.|mystère, devinette||énigmatique|cet homme est une énigme pour moi|
hypothèse|0,2,6,7|une|explication possible, pas encore vérifiée|La savante propose une hypothèse sur l'origine du bruit.|supposition|certitude|hypothétique||
lucidité|9|la|capacité à voir les choses telles qu'elles sont|Il reconnaît son erreur avec une lucidité admirable.||aveuglement|lucide||
réflexion|0|la|action de penser longuement à un sujet|Cette question demande une réflexion sérieuse.|||réfléchir, réfléchi||p:Sens étudié : l'action de penser. « Réflexion » peut aussi désigner une remarque.
analyser|1,2|-|étudier en détail|Le laboratoire doit analyser cette goutte d'eau.|examiner||analyse||
comprendre|4,5,7,8,9,10,11,13|-|saisir le sens de quelque chose|J'ai relu la règle pour mieux la comprendre.|saisir||compréhension, incompris||p:Sens étudié : saisir le sens. « Comprendre » peut aussi vouloir dire « être composé de ».
conclure|1|-|arriver à une idée finale|Les empreintes permettent de conclure que le renard est passé par là.|||conclusion||p:Sens étudié : arriver à une idée finale. « Conclure » peut aussi vouloir dire « terminer ».
déduire|1,6,7,12|-|trouver une information à partir d'indices|La valise a disparu : on peut en déduire qu'il est parti.|||déduction||p:Sens étudié : trouver grâce à des indices. « Déduire » peut aussi vouloir dire « soustraire ».
mémoriser|1|-|enregistrer dans sa tête|Je relis ma poésie pour la mémoriser.|retenir|oublier|mémoire, mémorable||
prévoir|8|-|penser à l'avance à ce qui va arriver|Les nuages noirs permettent de prévoir l'orage.|anticiper||prévision, prévisible||
raisonner|1,12|-|enchaîner des idées pour trouver une réponse|Pour gagner aux échecs, il faut raisonner.|||raison, raisonnement||h
réfléchir|4,10,13|-|penser avec attention|Prends le temps de réfléchir avant de répondre.|penser||réflexion, irréfléchi||p:Sens étudié : penser. « Réfléchir » peut aussi vouloir dire « renvoyer la lumière », pour un miroir.
lisible|4,9|-|que l'on peut déchiffrer facilement|Écris un mot lisible sur l'enveloppe.|clair|illisible|lire, lecture||
logique|8,12|-|dont les idées s'enchaînent de façon cohérente|Son plan est simple et logique.|cohérent|illogique|logiquement||p:Sens étudié : cohérent (adjectif). « La logique » est aussi un nom.
pertinent|6,7|-|qui convient tout à fait au sujet|Ton exemple pertinent aide toute la classe.|approprié|inadapté|pertinence||
logiquement|12|-|de façon cohérente|Il explique logiquement chaque étape.||illogiquement|logique||
entraînement|3,8,9,10,11|un|préparation régulière à un sport ou à une activité|Avant le match, l'équipe suit un entraînement sérieux.|préparation||entraîner, entraîneur||v:entrainement
épuisement|0,2|l'|très grande fatigue|Cette longue course provoque un épuisement terrible.|fatigue|repos|épuiser, épuisé||
ascension|0,2,6,9,11,12,13|une|action de monter jusqu'à un sommet|Les alpinistes préparent une ascension difficile.|montée|descente|ascenseur||
détermination|1|la|volonté ferme d'atteindre son but|Elle s'entraîne avec une détermination incroyable.|volonté|hésitation|déterminé||
endurance|1,13|l'|capacité à résister longtemps à la fatigue|Le marathon demande une endurance exceptionnelle.|résistance||endurant, endurer||
persévérance|0,1,2,7,9,12|la|fait de continuer ses efforts malgré les difficultés|Il réussit enfin grâce à une persévérance admirable.|obstination|abandon|persévérer, persévérant||
ténacité|1,2|la|qualité de celui qui ne lâche jamais prise|Elle défend son projet avec une ténacité étonnante.|obstination||tenace||
victoire|4,12|une|succès dans un combat ou une compétition|Notre équipe fête une victoire méritée.|triomphe|défaite|victorieux, vaincre||
bondir|4|-|s'élancer d'un seul coup en sautant|Le tigre s'apprête à bondir sur sa proie.|sauter||bond, rebondir|bondir de joie|
escalader|1|-|grimper le long d'une paroi|Avec une corde, ils vont escalader la falaise.|grimper|descendre|escalade||
fortifier|3,4|-|rendre plus vigoureux ou plus solide|Une bonne soupe va fortifier le malade.|renforcer|affaiblir|fort, force, fortification||
gravir|1,6,7,10|-|monter avec effort|Il faut deux heures pour gravir cette pente.|monter|descendre||gravir les échelons d'un métier|
se hisser|1,10|-|monter en tirant sur ses bras|Il attrape la branche pour se hisser dans l'arbre.||||se hisser à la première place|
vaincre|4,12|-|battre un adversaire|Le champion espère vaincre son rival.|battre||victoire, invincible, vainqueur|vaincre sa peur|
endurant|9|-|qui résiste longtemps à la fatigue|Le chameau est un animal endurant.|résistant||endurance, endurer||
exténué|7,11|-|extrêmement fatigué|Le coureur exténué s'allonge dans l'herbe.|épuisé|reposé|||
invincible|4|-|que personne ne peut battre|Ce champion semble invincible.|imbattable||vaincre, vainqueur||
persévérant|6|-|qui continue ses efforts malgré les difficultés|Un élève persévérant finit par progresser.|tenace||persévérer, persévérance||
résolu|12|-|décidé, qui n'hésite pas|Il avance d'un pas résolu vers la sortie.|décidé|hésitant|résolument, résolution||p:Sens étudié : décidé. « Résolu » se dit aussi d'un problème dont on a trouvé la solution.
résolument|12|-|sans hésiter|Elle marche résolument vers le sommet.|fermement||résolu, résolution||
couvre-feu|13|un|interdiction de sortir le soir après une certaine heure|Pendant la guerre, un couvre-feu vide les rues dès la nuit.|||||
jugement|4,5|un|décision rendue par un tribunal|Le tribunal rend un jugement sévère.|verdict||juger, juge||p:Sens étudié : la décision d'un tribunal. « Jugement » peut aussi désigner une opinion.
monarque|3,6,10,11|un|chef d'un royaume, roi ou empereur|Un monarque habite ce palais doré.|roi||monarchie||
privilège|6|un|avantage réservé à quelques personnes|Entrer sans payer est un privilège.|avantage||privilégié||
souverain|0,3,4,5,6,8,9,10,11,12,13|un|chef d'État qui règne sur un pays|Le peuple acclame un souverain juste.|roi||souveraineté||p:Sens étudié : le roi ou la reine. « Souverain » peut aussi être un adjectif.
tyran|0,1,2|un|chef cruel qui gouverne par la force|Le peuple se révolte contre un tyran.|dictateur||tyrannie, tyrannique||h
geôle|11|une|prison, dans le registre soutenu|Le prisonnier passe dix ans dans une geôle humide.|prison||geôlier||
impartialité|0,1,2,7,9,12|l'|qualité de celui qui ne favorise personne|L'arbitre dirige le match avec une impartialité totale.|neutralité|favoritisme|impartial||
innocence|0|l'|état de celui qui n'a pas commis la faute|L'avocat veut prouver l'innocence de son client.||culpabilité|innocent||
législation|4|la|ensemble des règles officielles d'un pays|Ce pays a voté une législation sur les déchets.|||loi, légal, législateur||
bannir|6,7,9,12|-|chasser quelqu'un de son pays|Le roi décide de bannir le traître.|exiler|accueillir|bannissement|bannir un mot de son vocabulaire|
désobéir|3,8|-|refuser de faire ce qui est ordonné|Le soldat ose désobéir à son chef.||obéir|obéir, désobéissant||
emprisonner|3|-|enfermer un coupable dans une cellule|Les gardes viennent emprisonner le voleur.|incarcérer|libérer|prison, prisonnier||
juger|4|-|décider si une personne est coupable|Le tribunal va juger l'accusé demain.|||juge, jugement||
punir|2,9|-|infliger une peine à celui qui a mal agi|Le roi veut punir les voleurs.|sanctionner|récompenser|punition, impuni||
relâcher|3|-|remettre en liberté|Faute de preuves, il faut relâcher le suspect.|libérer|capturer|||p:Sens étudié : remettre en liberté. « Relâcher » peut aussi vouloir dire « rendre moins tendu ».
équitable|0|-|qui donne à chacun ce qui lui revient|Le partage du gâteau est équitable.|juste|injuste|équité||
illégal|8|-|contraire au droit, donc interdit|Rouler sans permis est illégal.|interdit|légal, autorisé|loi, illégalement||
impartial|9,12|-|qui ne favorise personne|Un bon arbitre reste impartial.|neutre|partial|impartialité||
injuste|6,7,12|-|qui ne respecte pas les droits de chacun|Accuser sans preuve est injuste.||juste, équitable|injustice, injustement||
crépuscule|10,11|le|moment où la lumière baisse, après le coucher du soleil|Un crépuscule rose envahit la plaine.||aube|||
marécage|6|un|terrain couvert d'eau peu profonde et de boue|Les grenouilles vivent dans un marécage.|marais||marécageux||
mûrier|10,13|un|arbre dont les feuilles nourrissent le ver à soie|Un mûrier donne de l'ombre au puits.|||mûre||v:murier
prédateur|0,2|un|animal qui en chasse d'autres pour se nourrir|Le tigre est un prédateur rapide.|||||
torrent|5,9,12|un|cours d'eau de montagne très rapide|Un torrent coule au fond de la vallée.|||torrentiel|un torrent de larmes|
éclosion|9|une|moment où un petit sort de son œuf|Au printemps, les enfants observent une éclosion.|||éclore|l'éclosion d'un talent|
floraison|4|la|moment où les pétales des plantes s'ouvrent|Le cerisier connaît une floraison magnifique.|||fleur, floral||
germination|12|la|début du développement d'une graine|En classe, nous suivons une germination dans du coton.|||germer, germe||
oasis|0,1,3,11|une|endroit du désert où l'on trouve de l'eau et des arbres|La caravane s'arrête dans une oasis.||||une oasis de calme|
sécheresse|0,1,7|la|longue période sans pluie|L'été dernier, une sécheresse a brûlé les récoltes.|||sec, assécher||v:sècheresse
déborder|8|-|sortir de son lit, en parlant d'une rivière|Les pluies font déborder la rivière.|||débordement, bord|déborder d'énergie|p:Sens étudié : passer par-dessus ses rives. On peut aussi « déborder d'énergie ».
dévorer|2|-|manger avec avidité|Le loup va dévorer sa proie.|engloutir|grignoter||dévorer un roman|p:Sens étudié : manger avec avidité. On peut aussi « dévorer un roman ».
germer|12|-|commencer à pousser, en parlant d'une graine|Il faut de l'eau pour faire germer la graine.|||germe, germination|une idée se met à germer dans sa tête|
reboiser|8|-|planter de nouveaux arbres|Après l'incendie, il faut reboiser la colline.||déboiser|bois, reboisement||
tarir|6,7|-|cesser de couler, en parlant d'une source|Sans pluie, le puits va tarir.|s'assécher||intarissable||
aquatique|4|-|qui vit ou pousse dans l'eau|Le castor aime le milieu aquatique.||terrestre|aquarium, eau||
aride|0,2,6,7|-|très sec, où presque rien ne pousse|Rien ne pousse dans ce désert aride.|desséché|fertile|aridité||
boueux|9|-|couvert de terre mouillée|Ce sentier est très boueux.||propre|boue||h
féroce|3|-|sauvage et très cruel, en parlant d'un animal|Un loup féroce rôde autour du village.|sauvage|doux, apprivoisé|férocité, férocement||
humide|3|-|légèrement mouillé|Le sol de la cave est humide.|mouillé|sec|humidité, humidifier||
astre|0|un|étoile, planète ou autre objet du ciel|Un astre brille au-dessus de la mer.|||astronome, astronomie||
dragon|1,9,10,12|un|créature imaginaire qui crache du feu|Un dragon garde le trésor.||||notre voisine est un vrai dragon|
mythe|1|un|récit très ancien qui met en scène des dieux et des héros|La maîtresse nous raconte un mythe grec.|||mythologie, mythique||h
sortilège|0,2,6,8|un|effet d'une formule magique|La sorcière jette un sortilège au prince.|sort||sort, ensorceler||
télescope|0,1|un|instrument qui permet d'étudier les étoiles|L'astronome règle un télescope géant.||||||
fable|1|une|court récit qui se termine par une morale|Nous apprenons une fable avec un corbeau et un renard.|||fabuleux, fabuliste||
imagination|4,12|l'|faculté d'inventer des choses|Pour écrire ce conte, il faut une imagination débordante.|||imaginer, imaginaire||
légende|0,1,6,7,10,12|une|récit merveilleux transmis depuis très longtemps|Une légende raconte qu'un géant dort sous la montagne.|||légendaire|ce joueur est une légende du football|p:Sens étudié : un récit. « Légende » peut aussi désigner le texte qui explique une carte ou une image.
longue-vue|13|une|tube à lentilles qui rapproche ce qui est à l'horizon|Le capitaine observe la côte avec une longue-vue.|lunette||||
métamorphose|6,12|une|transformation complète|La chenille connaît une métamorphose étonnante.|transformation||métamorphoser||
découvrir|0,2,4,8,9,10,11,13|-|trouver ce qui était inconnu|Les explorateurs espèrent découvrir une île.|trouver|cacher|découverte, découvreur||p:Sens étudié : trouver ce qui était inconnu. « Découvrir » peut aussi vouloir dire « enlever ce qui couvre ».
imaginer|4,12|-|se représenter quelque chose dans sa tête|Ferme les yeux pour imaginer ce palais.|inventer||imagination, imaginaire||
métamorphoser|7,12|-|transformer complètement|La fée peut métamorphoser une citrouille en carrosse.|transformer||métamorphose|ce voyage l'a métamorphosé|
observer|0,4,9,11,12,13|-|regarder avec attention|La nuit, on peut observer la Lune.|examiner||observation, observateur||p:Sens étudié : regarder avec attention. On peut aussi « observer une règle », c'est-à-dire la respecter.
se hâter|11,13|-|se dépêcher, dans le registre soutenu|La nuit tombe, il faut se hâter.|se dépêcher|traîner|hâte, hâtif||
céleste|6,7|-|qui se trouve parmi les étoiles|La comète est un objet céleste.||terrestre|ciel||
invisible|8,13|-|que l'œil ne peut pas percevoir|Grâce à sa cape, il devient invisible.||visible|visible, voir||
légendaire|12|-|très célèbre, dont on parle depuis des siècles|Merlin est un magicien légendaire.|célèbre|inconnu|légende||
merveilleux|9,10,12|-|extraordinaire et magique|Derrière la porte se cache un jardin merveilleux.|magnifique|ordinaire|merveille, émerveiller||
mystérieux|12|-|difficile à expliquer, plein de secrets|Un bruit mystérieux vient du grenier.|énigmatique||mystère, mystérieusement||
`.trim().split('\n').map((l) => l.split('|'));

const CL = Object.fromEntries(LISTES.flatMap((l) => l.mots.map((m) => [m.mot, { c: m.c, liste: l.id }])));
const sep = (s) => (s || '').split(',').map((x) => x.trim()).filter(Boolean);

export const LEXIQUE = FICHES.map(([mot, ch, det, def, phrase, syn, ant, fam, fig, note = '']) => {
  const N = note.split(';'), val = (k) => N.find((x) => x.startsWith(k))?.slice(k.length).trim() || '';
  return deepTypo({ mot, ...CL[mot], ch: sep(ch).map((x) => x.padStart(2, '0')), det: det === '-' ? '' : det, def, phrase, syn: sep(syn), ant: sep(ant), fam: sep(fam), fig: fig || '', homophone: N.includes('h'), sens: val('p:'), variante: val('v:') });
});
/** Définitions validées par l'enseignante le 25/12/2026. Mettre true pour réafficher la mention « à valider » sur les corrigés. */
export const A_VALIDER = false;
export const parMot = Object.fromEntries(LEXIQUE.map((e) => [e.mot, e]));
export const NOM_CLASSE = { m: 'nom masculin', f: 'nom féminin', v: 'verbe', a: 'adjectif', d: 'adverbe' };
export const classe = (c) => (c === 'm' || c === 'f' ? 'n' : c);
/** Mot tel qu'on le dicte et qu'on l'écrit : avec son déterminant si c'est un nom. */
export const avecDet = (e) => (e.det ? `${e.det}${e.det.endsWith('’') ? '' : ' '}${e.mot}` : e.mot);

// Mots de sens trop proche ou de la même famille : jamais proposés ensemble (QCM), jamais tirés ensemble (écriture).
export const GROUPES = `
chagrin,tristesse,mélancolie,remords|effroi,angoisse,inquiétude|allégresse,se réjouir,joyeux|sérénité,serein,sang-froid|attrister,tristesse|effroi,effrayer|incrédule,mécontent
courage,courageusement,sang-froid|beauté,embellir,laideur|générosité,généreux,bienveillant|renforcer,fortifier|robuste,vigoureux,endurant|arrogant,moqueur|cruel,féroce|disgracieux,laideur|téméraire,courageusement
hébergement,héberger,reloger,accueillir|amitié,amical,fraternité,fraternel,fraterniser|entraide,solidarité,fraternité|parenté,parental,apparenté|chaleureusement,tendrement|bienveillant,amical
argument,argumenter,raisonnement,explication|murmure,murmurer,chuchoter,susurrer|clamer,proclamer,vociférer|bruyant,criard|confirmer,démentir,contredire|discrètement,délicatement|opinion,jugement,réflexion,conclusion
raisonnement,raisonner,réfléchir,réflexion,déduction,déduire|compréhension,comprendre,explication|conclusion,conclure,déduction,déduire|logique,logiquement,raisonnement|hypothèse,déduction,conclusion|analyser,observer,ausculter|lisible,pertinent,logique|prévoir,imaginer|lucidité,compréhension
détermination,ténacité,persévérance,persévérant|endurance,endurant,persévérance|détermination,résolu,résolument|épuisement,exténué|escalader,gravir,se hisser,ascension|vaincre,invincible,victoire|entraînement,endurance|courage,détermination
jugement,juger|monarque,souverain,tyran|impartialité,impartial,équitable|punir,emprisonner,bannir,rejeter|injuste,illégal|geôle,emprisonner|équitable,généreux
marécage,boueux,humide|éclosion,germination,floraison,germer|sécheresse,aride,tarir|dévorer,se sustenter|torrent,déborder|prédateur,féroce|aquatique,humide
mythe,fable,légende,légendaire|métamorphose,métamorphoser,sortilège|télescope,longue-vue,oculaire|imagination,imaginer|céleste,astre|observer,découvrir|merveilleux,mystérieux
auscultation,ausculter,palper|colonne vertébrale,vertèbre|frissonner,effrayer|poumon,vertèbre|rougir,pâle,teint|manipuler,palper|ouïe,odorat|immobile,exténué|énigme,mystérieux
`.trim().split(/[\n|]/).map((g) => g.split(',').map((x) => x.trim()));
export const proches = (a, b) => a === b || GROUPES.some((g) => g.includes(a) && g.includes(b));
