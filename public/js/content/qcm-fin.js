// QCM de concepts, notions 09 à 13. Une ligne = une question :
//   v (vocabulaire) ou - | énoncé compréhensible seul | bonne réponse | mauvaise ; mauvaise ; mauvaise | explication « À retenir »
const lire = (txt) => txt.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const [t, q, ok, bad, why] = l.split('|').map((c) => c.trim()); return [q, ok, (bad || '').split(';').map((x) => x.trim()), why || '', t === 'v' ? 'v' : '']; });

export const QCM_FIN = {
  // ───────────────────────── 09 · Les suffixes
  '09': lire(`
v|Où se place un suffixe dans un mot ?|à la fin|au début;au milieu;avant le radical|Le <b>suffixe</b> se place après le radical.
v|Dans « dangereux », quel élément est le suffixe ?|-eux|dan-;danger;dange-|danger + <b>-eux</b> → dangereux.
v|Dans « jardinage », quel est le radical ?|jardin|-age;jardinier;nage|<b>jardin</b> + -age → jardinage.
v|Quelle est la différence entre un préfixe et un suffixe ?|le préfixe est au début, le suffixe à la fin|le préfixe est à la fin, le suffixe au début du mot;le préfixe est plus long;il n'y en a aucune|<b>re</b>lire : préfixe. lis<b>ible</b> : suffixe.
v|Dans « Ce suffixe forme des adverbes », que veut dire « former » ?|servir à construire|effacer peu à peu;chercher;remplacer|Le suffixe <b>-ment</b> sert à construire des adverbes : calme → calmement.
v|Quel suffixe permet de nommer une personne qui fait un métier, comme dans « fleuriste » ?|-iste|-ment;-able;-esse|fleur + <b>-iste</b> : personne qui vend des fleurs.
v|Que veut dire le suffixe « -able » dans « lavable » ?|que l'on peut laver|qui lave souvent;qui a été lavé hier;qui refuse d'être lavé|<b>-able</b> exprime une possibilité : lavable = que l'on peut laver.
v|Que veut dire le suffixe « -ette » dans « maisonnette » ?|petite|vieille;belle;grande|Une maisonn<b>ette</b> est une petite maison.
v|Quelle est la classe grammaticale d'un mot comme « lentement », qui précise comment se fait l'action ?|un adverbe|un nom;un adjectif;un verbe|lente + <b>-ment</b> → lentement, adverbe.
v|Quelle est la classe grammaticale du mot « tristesse » ?|un nom|un adjectif;un verbe;un adverbe|On peut dire « <b>la</b> tristesse » : c'est un nom.
v|Quelle est la classe grammaticale du mot « simplifier » ?|un verbe|un nom;un adjectif;un adverbe|On peut le <b>conjuguer</b> : je simplifie.
v|Quelle est la classe grammaticale du mot « courageux » ?|un adjectif|un nom;un verbe;un adverbe|Il <b>caractérise</b> un nom : un chevalier courageux.
v|Que veut dire « le radical se transforme » dans « joie → joyeux » ?|La fin du mot de départ change.|Le mot de départ disparaît complètement.;Le mot de départ devient un verbe.;Le mot de départ passe au pluriel.|joi- devient <b>joy-</b> avant le suffixe -eux.
v|Que désigne un nom formé avec « -eur » dans « danseur » ou « chanteur » ?|une personne qui fait l'action|un lieu;une qualité;un petit objet|dans<b>eur</b> : personne qui danse.
-|« Danger » est un nom. Quelle est la classe grammaticale de « dangereux » ?|un adjectif|un nom;un verbe;un adverbe|Le suffixe peut changer la <b>classe grammaticale</b>.
-|« Jardin » et « jardinet » ont-ils la même classe grammaticale ?|oui, ce sont deux noms|non, « jardinet » est un verbe;non, « jardinet » est un adjectif;oui, ce sont deux adverbes|Parfois, le suffixe <b>ne change pas</b> la classe : jardinet = petit jardin.
-|Quel suffixe faut-il ajouter à « calme » pour former un adverbe ?|-ment|-eux;-age;-iste|calme + <b>-ment</b> → calmement.
-|Quel suffixe faut-il ajouter à « courage » pour former un adjectif ?|-eux|-ment;-esse;-age|courage + <b>-eux</b> → courageux.
-|Quel suffixe faut-il ajouter à « fragile » pour former un nom de qualité ?|-ité|-ment;-iser;-eux|fragile + <b>-ité</b> → la fragilité.
-|Quel suffixe faut-il ajouter à « moderne » pour former un verbe ?|-iser|-ité;-ment;-able|moderne + <b>-iser</b> → moderniser.
-|Quel nom d'action peut-on former à partir du verbe « laver » ?|lavage|lavable;laveur;laverie|laver → le lav<b>age</b>, l'action de laver.
-|Quel nom de personne peut-on former à partir du verbe « animer » ?|animateur|animation;animé;animal|animer → l'anim<b>ateur</b>, la personne qui anime.
-|Quel nom de qualité peut-on former à partir de l'adjectif « beau » ?|beauté|embellir;bellement;beaux|beau → la beau<b>té</b>.
-|Quel nom peut-on former à partir de l'adjectif « riche » ?|richesse|richement;enrichir;richissime|riche → la rich<b>esse</b>.
-|Quel adjectif peut-on former à partir du verbe « lire » ?|lisible|lecture;lecteur;lisez|lire → lis<b>ible</b>, que l'on peut lire.
-|Quel adverbe peut-on former à partir de l'adjectif « doux » ?|doucement|douxment;douceur;adoucir|Je pars du féminin : douce + <b>-ment</b>.
-|« La … du pont inquiète le voyageur. » Quel mot de la famille de « fragile » faut-il écrire ?|fragilité|fragile;fragilement;fragiliser|« La » annonce un <b>nom</b> → fragilité.
-|« Ce chemin est … . » Quel mot de la famille de « danger » faut-il écrire ?|dangereux|danger;dangereusement;dangers|Le mot caractérise « chemin » : c'est un <b>adjectif</b>.
-|« Le voyageur avance … . » Quel mot de la famille de « lent » faut-il écrire ?|lentement|lenteur;lente;ralentir|Le mot précise comment il avance : c'est un <b>adverbe</b>.
-|« Il faut … cette règle trop longue. » Quel mot de la famille de « simple » faut-il écrire ?|simplifier|simplicité;simplement;simple|Après « il faut », on attend ici un <b>verbe</b> à l'infinitif.
-|Quel mot est un nom terminé par « -ment » ?|déplacement|doucement;calmement;rapidement|On dit « <b>un</b> déplacement ». Les autres mots sont des adverbes.
-|Quel mot est un adverbe terminé par « -ment » ?|joyeusement|monument;bâtiment;changement|<b>Joyeusement</b> précise comment se fait l'action. Les autres mots sont des noms.
-|Quel mot désigne une petite fille ?|fillette|fille;filleul;filial|fille + <b>-ette</b> → fillette.
-|Quel mot est bien orthographié et signifie « de façon courageuse » ?|courageusement|courageuxment;couragement;courageument|Je pars du <b>féminin</b> : courageuse + -ment.
-|Tu dois compléter une phrase avec un mot formé grâce à un suffixe. Quelle question te poses-tu ?|De quelle classe de mot ai-je besoin ?|Combien de lettres a ce mot ?;Ce mot est-il joli à entendre ?;Quel est le contraire de ce mot ?|J'observe les <b>indices grammaticaux</b> de la phrase.
-|« Une grande … » : quelle classe grammaticale attend-on après ces deux mots ?|un nom|un verbe;un adverbe;un déterminant|« Une grande » annonce un <b>nom</b> féminin singulier.
-|Trois de ces noms désignent une action, grâce au suffixe « -age ». Lequel ne désigne pas une action ?|nuage|lavage;collage;nettoyage|Laver → lavage, coller → collage, nettoyer → nettoyage. <b>Nuage</b> n'est pas formé sur un verbe.
-|Quel verbe peut-on former à partir de l'adjectif « fort » ?|fortifier|fortement;forteresse;fortune|fort + <b>-ifier</b> → fortifier, rendre plus fort.
-|Quel nom peut-on former à partir du verbe « persévérer » ?|persévérance|persévérant;persévère;persévéramment|persévérer → la persévér<b>ance</b>.
-|À partir de quel mot « élégance » est-il formé ?|élégant|élan;éléphant;légal|élégant → l'élég<b>ance</b>.
`),
  // ───────────────────────── 10 · Sens propre et sens figuré
  '10': lire(`
v|Qu'est-ce que le sens propre d'un mot ?|son sens littéral, sans image|son sens caché dans une image drôle;son contraire;son orthographe sans faute|Le <b>sens propre</b> est le sens littéral d'un mot ou d'une expression, sans image.
v|Qu'est-ce que le sens figuré d'un mot ou d'une expression ?|un sens qui passe par une image|le sens le plus ancien du mot;le dessin qui accompagne le texte;le sens que l'on trouve en premier|Le <b>sens figuré</b> utilise une image pour exprimer une autre idée.
v|Qu'est-ce qu'une expression imagée, comme « donner sa langue au chat » ?|des mots employés au sens figuré|un dessin placé dans un livre;une phrase écrite en couleur;une question sans réponse|Une <b>expression imagée</b> : ensemble de mots employés au sens figuré pour exprimer une idée.
v|Que veut dire « comprendre une expression mot à mot » ?|comprendre chaque mot au sens propre|la lire très lentement;la recopier plusieurs fois;en apprendre l'histoire|On ne peut pas toujours comprendre une expression imagée <b>mot à mot</b>.
v|Que veut dire « littéral » dans « le sens littéral » ?|exact, sans image|écrit dans un livre ancien;poétique;difficile à lire|Le sens <b>littéral</b> est le sens propre.
v|Que veut dire « évoquer une idée par une image » ?|faire penser à cette idée|dessiner cette idée au crayon;cacher cette idée;refuser cette idée|<b>Évoquer</b> : faire penser à quelque chose.
v|Que veut dire l'expression « donner sa langue au chat » ?|renoncer à trouver la réponse|nourrir son animal;parler très vite;tirer la langue|Employée au <b>sens figuré</b> : on renonce à trouver.
v|Que veut dire l'expression « avoir un cœur d'or » ?|être très généreux|être très riche;porter un bijou;avoir une maladie|<b>Un cœur d'or</b> : une grande générosité.
v|Que veut dire l'expression « il pleut des cordes » ?|Il pleut très fort.|Des cordes tombent du toit.;Il pleut à peine.;Il va bientôt faire beau.|Les gouttes serrées font penser à des <b>cordes</b>.
v|Que veut dire l'expression « avoir la tête dans les nuages » ?|être distrait, rêveur|être très grand;prendre l'avion;avoir mal à la tête|<b>Sens figuré</b> : ne pas faire attention à ce qui se passe autour de soi.
v|Que veut dire l'expression « se creuser la tête » ?|réfléchir intensément|se blesser au front;faire un trou;se coiffer|<b>Sens figuré</b> : chercher une solution avec effort.
v|Que veut dire l'expression « briser la glace » quand on rencontre des inconnus ?|mettre tout le monde à l'aise|casser un miroir;préparer une boisson froide;se mettre en colère|<b>Sens figuré</b> : faire disparaître la gêne.
v|Que veut dire l'expression « avoir les jambes en coton » ?|se sentir très faible|porter un pantalon doux;courir vite;avoir des jambes musclées|<b>Sens figuré</b> : ressentir une faiblesse dans les jambes.
v|Que veut dire l'expression « avoir le cœur lourd » ?|être triste|être en colère contre quelqu'un;peser lourd;être courageux|<b>Sens figuré</b> : éprouver une grande tristesse.
-|Qu'est-ce qui permet de savoir si une expression est employée au sens propre ou au sens figuré ?|le contexte|la ponctuation;la longueur de la phrase;l'ordre alphabétique|C'est le <b>contexte</b> qui permet de distinguer les deux sens.
-|« Le loup dévore sa proie. » Le verbe « dévorer » est-il au sens propre ou au sens figuré ?|au sens propre|au sens figuré;aux deux à la fois;dans aucun sens|Le loup <b>mange réellement</b> sa proie.
-|« Léa dévore un roman. » Le verbe « dévorer » est-il au sens propre ou au sens figuré ?|au sens figuré|au sens propre;aux deux à la fois;dans aucun sens|Léa ne mange pas le livre : elle le lit avec <b>passion</b>.
-|« Elle tend la main pour attraper le panier. » L'expression « tendre la main » est-elle au sens propre ou au sens figuré ?|au sens propre|au sens figuré;aux deux à la fois;dans aucun sens|Elle avance <b>réellement</b> sa main.
-|« Les habitants tendent la main aux familles en difficulté. » Que font-ils ?|Ils les aident.|Ils leur serrent la main.;Ils leur demandent de l'argent.;Ils les montrent du doigt.|<b>Sens figuré</b> : venir en aide.
-|« Le pêcheur brise la glace pour lancer sa ligne. » Que fait-il ?|Il casse réellement la glace.|Il engage la conversation.;Il se vexe.;Il range son matériel.|Indices : pêcheur, ligne → <b>sens propre</b>.
-|Dans quelle phrase le mot « fondre » est-il employé au sens figuré ?|Il a fondu en larmes.|Le beurre fond dans la poêle.;La neige fond au soleil.;Le glaçon fond dans le verre.|« Fondre en larmes » : pleurer beaucoup. C'est une <b>image</b>.
-|Dans quelle phrase le mot « nager » est-il employé au sens figuré ?|Il nage dans le bonheur.|Il nage dans la rivière.;Le canard nage vers la rive.;Elle nage chaque mardi.|On ne nage pas <b>réellement</b> dans le bonheur : cela veut dire être très heureux.
-|Dans quelle phrase le mot « brûler » est-il employé au sens propre ?|Le bois brûle dans la cheminée.|Je brûle de te raconter la fin.;Il a brûlé les étapes.;Elle brûle d'impatience.|Le bois brûle <b>réellement</b>. Les autres phrases utilisent une image.
-|Dans quelle phrase « tourner la page » est-il employé au sens propre ?|Tourne la page de ton livre.|Il a quitté la ville pour tourner la page.;Après leur dispute, ils ont tourné la page.;Oublie cet échec, il faut tourner la page.|Une page de livre se tourne <b>réellement</b>. Ailleurs, l'expression veut dire « passer à autre chose ».
-|« Ce champion a un moral d'acier. » Que veut dire « d'acier » ici ?|très solide|très lourd;en métal gris;très froid|L'acier est très résistant : l'<b>image</b> exprime la solidité.
-|« Cette nouvelle m'a glacé le sang. » Que ressent la personne qui parle ?|une grande peur|un grand froid dehors;une grande joie;une grande faim|<b>Sens figuré</b> : être saisi d'effroi.
-|« Ne coupe pas la parole à ta sœur ! » Que ne faut-il pas faire ?|l'interrompre|la blesser;lui répondre gentiment;l'écouter|<b>Couper la parole</b> : interrompre quelqu'un qui parle.
-|« Il a pris ses jambes à son cou. » Qu'a-t-il fait ?|Il s'est enfui en courant.|Il a fait de la gymnastique.;Il s'est assis par terre.;Il s'est blessé au cou.|<b>Sens figuré</b> : s'enfuir à toute vitesse.
-|« Mon frère a une faim de loup. » Que veut dire cette phrase ?|Il a très faim.|Il a peur du loup.;Il mange un loup.;Il n'a plus faim.|<b>Une faim de loup</b> : une très grande faim.
-|« Il m'a posé un lapin. » Que s'est-il passé ?|Il n'est pas venu au rendez-vous.|Il m'a offert un animal.;Il est arrivé en avance.;Il a cuisiné un lapin.|<b>Poser un lapin</b> : ne pas venir à un rendez-vous.
-|« Papi a la main verte. » Que sait-il bien faire ?|s'occuper des plantes|peindre des tableaux;laver ses mains;réparer des voitures|<b>Avoir la main verte</b> : réussir à faire pousser les plantes.
-|« À la fin du film, Zoé a versé un torrent de larmes. » Que veut dire « un torrent de larmes » ?|beaucoup de larmes|une seule larme;une rivière de montagne;de fausses larmes|Le torrent est une <b>image</b> : il exprime une grande quantité.
-|Quelle expression imagée veut dire « aider quelqu'un » ?|donner un coup de main|couper la parole;poser un lapin;baisser les bras|<b>Donner un coup de main</b> : aider.
-|Quelle expression imagée veut dire « abandonner » ?|baisser les bras|briser la glace;dévorer un livre;avoir la main verte|<b>Baisser les bras</b> : renoncer.
-|Quelle expression imagée veut dire « s'évanouir » ?|tomber dans les pommes|avoir une faim de loup;être dans la lune;voir la vie en rose|<b>Tomber dans les pommes</b> : perdre connaissance.
-|Quelle expression imagée veut dire « être distrait » ?|être dans la lune|avoir le bras long;jeter l'éponge;avoir un cœur d'or|<b>Être dans la lune</b> : ne pas faire attention.
-|Tu lis « avoir un chat dans la gorge » et tu ne connais pas cette expression. Que fais-tu ?|Je cherche des indices dans la phrase.|J'imagine un vrai chat.;Je passe à la page suivante.;Je remplace « chat » par « chien ».|Je m'appuie sur le <b>contexte</b> pour comprendre l'idée exprimée par l'image.
-|« Le navire fend les vagues. » et « Son départ me fend le cœur. » : dans quelle phrase « fendre » est-il au sens figuré ?|dans la deuxième|dans la première;dans les deux;dans aucune|Un cœur ne se fend pas <b>réellement</b> : cela veut dire que je suis très triste.
-|« Ma voisine est une vraie pie. » Que veut dire cette image ?|Elle parle beaucoup.|Elle a des ailes.;Elle vole des bijoux.;Elle habite dans un arbre.|La pie est un oiseau bruyant : <b>bavard comme une pie</b>.
-|Une même expression, comme « tendre la main », peut-elle avoir un sens propre et un sens figuré ?|oui, cela dépend de la phrase|non, elle est toujours au sens figuré;non, elle est toujours au sens propre;oui, mais jamais dans un même livre|Je tiens compte du <b>contexte</b>.
`),
  // ───────────────────────── 11 · Les registres de langue
  '11': lire(`
v|Qu'est-ce qu'un registre de langue ?|une manière de s'exprimer selon la situation|un cahier où l'on note les absences des élèves;une langue étrangère;une liste de verbes|Le <b>registre de langue</b> : manière de s'exprimer choisie en fonction de la situation de communication.
v|Quels sont les trois registres de langue ?|familier, courant, soutenu|présent, passé, futur;propre, figuré, imagé;masculin, féminin, pluriel|Les trois <b>registres</b> : familier, courant, soutenu.
v|Qu'est-ce qu'un interlocuteur ?|la personne à qui l'on parle|un appareil pour téléphoner de loin;un mot très long;un livre de grammaire|L'<b>interlocuteur</b> : la personne à laquelle on s'adresse.
v|Quand emploie-t-on surtout le registre familier ?|entre proches, de façon détendue|dans un discours du président;dans une lettre au maire;dans un conte ancien|<b>Registre familier</b> : échanges spontanés entre proches.
v|Quand emploie-t-on le registre courant ?|dans la plupart des situations|uniquement dans les poèmes;uniquement entre très bons amis;seulement à l'écrit|<b>Registre courant</b> : vocabulaire habituel, à l'oral comme à l'écrit.
v|Où rencontre-t-on souvent le registre soutenu ?|dans des textes littéraires|dans la cour de récréation;dans un message à un copain;sur une liste de courses|<b>Registre soutenu</b> : vocabulaire recherché, situations formelles ou textes littéraires.
v|Que veut dire « un vocabulaire recherché » ?|des mots choisis avec soin|des mots perdus depuis longtemps;des mots mal écrits;des mots très courts|Un vocabulaire <b>recherché</b> appartient au registre soutenu.
v|Que veut dire « une situation formelle » ?|une situation officielle, sérieuse|une discussion entre deux copains;une fête entre cousins;un jeu dans la cour|Une cérémonie, un tribunal, une lettre officielle sont des situations <b>formelles</b>.
v|À quel registre de langue appartient le mot « bouquin » ?|familier|courant;soutenu;ancien|<b>Bouquin</b> (familier), livre (courant), ouvrage (soutenu).
v|À quel registre de langue appartient le mot « demeure », de même sens que « maison » ?|soutenu|familier;courant;technique|Baraque (familier), maison (courant), <b>demeure</b> (soutenu).
v|À quel registre de langue appartient le verbe « manger » ?|courant|familier;soutenu;ancien|Bouffer (familier), <b>manger</b> (courant), se sustenter (soutenu).
v|À quel registre de langue appartient le verbe « se hâter » ?|soutenu|familier;courant;impoli|Se grouiller (familier), se dépêcher (courant), <b>se hâter</b> (soutenu).
v|À quel registre de langue appartient l'adjectif « moche » ?|familier|soutenu;courant;littéraire|<b>Moche</b> (familier), laid (courant), disgracieux (soutenu).
v|« Crevé, épuisé, exténué » ont un sens proche. Qu'est-ce qui les distingue ?|leur registre de langue|leur classe grammaticale;leur genre;leur contraire|Familier : crevé. Courant : épuisé. Soutenu : <b>exténué</b>.
-|Quel mot du registre courant a le même sens que « bagnole » ?|voiture|camion;route;garage|Bagnole est familier ; <b>voiture</b> est courant.
-|Quel mot du registre courant a le même sens que « piger » ?|comprendre|voler;manger;appréhender|Piger est familier ; <b>comprendre</b> est courant ; appréhender est soutenu.
-|Quel verbe du registre soutenu a le même sens que « manger » ?|se sustenter|bouffer;grignoter;avaler de travers|<b>Se sustenter</b> est soutenu ; bouffer est familier.
-|Quel mot du registre soutenu a le même sens que « livre » ?|ouvrage|bouquin;cahier;page|<b>Ouvrage</b> est soutenu ; bouquin est familier.
-|Quel verbe du registre familier a le même sens que « s'habiller » ?|se fringuer|se vêtir;se coiffer;se parer|<b>Se fringuer</b> est familier ; se vêtir est soutenu.
-|Quel mot du registre familier a le même sens que « ami » ?|pote|compagnon;voisin;ennemi|<b>Pote</b> et copain sont familiers ; compagnon est soutenu.
-|Quel mot du registre familier a le même sens que « argent » ?|fric|richesse;fortune;trésor|<b>Fric</b> est familier ; on l'évite dans une lettre officielle.
-|Quelle suite va du registre familier au registre soutenu ?|baraque, maison, demeure|maison, baraque, demeure;demeure, maison, baraque;baraque, demeure, maison|<b>Familier</b>, puis courant, puis soutenu.
-|Quelle suite va du registre soutenu au registre familier ?|se vêtir, s'habiller, se fringuer|s'habiller, se vêtir, se fringuer;se fringuer, s'habiller, se vêtir;se vêtir, se fringuer, s'habiller|<b>Soutenu</b>, puis courant, puis familier.
-|Tu écris une lettre au maire. Quelle phrase convient ?|Nous souhaitons un nouveau parc.|On veut un parc, grouille-toi !;File-nous un parc, mon pote.;Salut ! Un parc, ça serait trop cool.|Pour écrire au maire, on évite le registre <b>familier</b>.
-|Tu parles à ton meilleur ami dans la cour. Quelle phrase est du registre familier ?|T'as pigé l'exo ?|Avez-vous saisi cet exercice ?;As-tu compris cet exercice ?;Auriez-vous l'obligeance de m'expliquer ?|« T'as » et « pigé » : registre <b>familier</b>.
-|Dans un conte, on lit : « Le prince … de ses plus beaux habits. » Quel verbe convient le mieux ?|se vêtit|se fringua;se sapa;se nippa|Un récit littéraire demande un registre <b>soutenu</b>.
-|Un journaliste parle à la télévision. Quel registre emploie-t-il le plus souvent ?|le registre courant|le registre familier;un registre inventé;aucun registre|Le registre <b>courant</b> est compris par tous.
-|Dans « Le roi convia ses hôtes à se sustenter. », quel est le registre de langue ?|soutenu|familier;courant;enfantin|« Convia », « se sustenter » : vocabulaire <b>recherché</b>.
-|Dans « Magne-toi, on est à la bourre ! », quel est le registre de langue ?|familier|soutenu;courant;littéraire|« Magne-toi », « à la bourre » : registre <b>familier</b>.
-|Dans « Dépêche-toi, nous sommes en retard. », quel est le registre de langue ?|courant|soutenu;familier;poétique|Des mots habituels, corrects, compris de tous : registre <b>courant</b>.
-|Un registre de langue est-il meilleur que les autres ?|non, il faut choisir selon la situation|oui, le registre soutenu est toujours le meilleur;oui, le registre familier est interdit;non, ils ont tous les mêmes mots|<b>Aucun registre n'est meilleur</b> : je choisis celui qui convient à la situation.
-|Le registre soutenu s'emploie-t-il seulement à l'écrit ?|non, à l'oral aussi, dans un discours|oui, il est interdit de le parler;oui, sauf dans les livres;non, il s'emploie seulement entre amis|Les trois registres peuvent être employés à l'<b>oral</b> comme à l'écrit.
-|Avant de choisir un registre de langue, quelle question faut-il se poser ?|À qui est-ce que je m'adresse ?|Combien de mots vais-je dire ?;Quelle heure est-il ?;Mon mot est-il au pluriel ?|<b>À qui ? Où et quand ? Pourquoi ?</b>
-|Un élève dit à son directeur : « Salut, ça gaze ? » Pourquoi est-ce maladroit ?|Le registre est trop familier.|Le registre est trop soutenu.;La phrase est trop longue.;Le verbe est au futur.|Le directeur n'est pas un copain : on dit plutôt « <b>Bonjour, comment allez-vous ?</b> »
-|Zoé dit à son petit frère : « Auriez-vous l'amabilité de me céder ce jouet ? » Pourquoi est-ce étonnant ?|Le registre est trop soutenu.|Le registre est trop familier.;Elle emploie un gros mot.;Sa phrase n'a pas de verbe.|Entre frère et sœur, un registre <b>familier ou courant</b> suffit.
-|Quel mot remplace « trouille » dans une rédaction, au registre courant ?|peur|frousse;pétoche;courage|Trouille, frousse et pétoche sont familiers ; <b>peur</b> est courant.
-|Quel mot remplace « prison » dans un conte, au registre soutenu ?|geôle|taule;école;cellule de moine|Taule (familier), prison (courant), <b>geôle</b> (soutenu).
-|« Papoter, parler, converser » : quel verbe est soutenu ?|converser|parler;papoter;aucun des trois|Papoter (familier), parler (courant), <b>converser</b> (soutenu).
-|Dans quelle phrase tous les mots sont-ils du registre courant ?|Mon ami a acheté une voiture rouge.|Mon pote a acheté une bagnole rouge.;Mon ami a acheté une bagnole rouge.;Mon pote a acheté une voiture rouge.|« Pote » et « bagnole » sont <b>familiers</b>.
-|Changer de registre de langue, est-ce changer le sens d'une phrase ?|non, l'idée reste la même|oui, la phrase dit le contraire;oui, la phrase devient une question;non, mais elle change de temps|On exprime une <b>même idée</b> avec des mots différents.
`),
  // ───────────────────────── 12 · Changer de classe grammaticale
  '12': lire(`
v|Que veut dire « changer la classe grammaticale d'un mot » ?|passer, par exemple, d'un verbe à un nom|passer du singulier au pluriel;remplacer un mot par son contraire;changer un mot de place dans la phrase|observer (verbe) → observation (nom) : la <b>classe grammaticale</b> change.
v|Qu'est-ce que la nominalisation ?|la transformation d'un mot en nom|la recherche du nom d'une personne;la conjugaison d'un verbe;l'accord d'un adjectif|La <b>nominalisation</b> permet de passer d'un verbe ou d'un adjectif à un nom.
v|Qu'est-ce qu'un nom abstrait, comme « générosité » ?|un nom qui désigne une idée, une qualité|un nom qui désigne un objet que l'on touche;un nom propre;un nom sans déterminant|Un <b>nom abstrait</b> désigne une idée, une qualité, un sentiment ou un état.
v|Quelle est la classe grammaticale du mot « ralentir » ?|verbe|nom;adjectif;adverbe|On peut le conjuguer : je ralentis. C'est un <b>verbe</b>.
v|Quelle est la classe grammaticale du mot « lenteur » ?|nom|verbe;adjectif;adverbe|On dit « la lenteur » : c'est un <b>nom</b>.
v|Quelle est la classe grammaticale du mot « généreusement » ?|adverbe|nom;verbe;adjectif|Il est invariable et précise la manière : c'est un <b>adverbe</b>.
v|Quelle est la classe grammaticale du mot « admirable » ?|adjectif|adverbe;nom;verbe|Un geste admirable, des gestes admirables : c'est un <b>adjectif</b>.
v|Quel mot de la famille de « courage » est un verbe ?|encourager|courageux;courageusement;courages|<b>Encourager</b> peut se conjuguer : j'encourage.
v|Quel mot de la famille de « triste » est un nom ?|tristesse|tristement;attrister;tristes|On dit « la <b>tristesse</b> ».
v|Quel mot de la famille de « calme » est un adverbe ?|calmement|calmer;calmant;calmes|<b>Calmement</b> est invariable.
v|Quel mot de la famille de « admirer » est un adjectif ?|admirable|admiration;admirateur;admirablement|Un paysage <b>admirable</b>.
v|Comment reconnaît-on le plus souvent un nom ?|On peut mettre un déterminant devant.|On peut le conjuguer au futur.;Il est toujours invariable.;Il finit toujours par -ment.|Le <b>nom</b> peut généralement être accompagné d'un déterminant.
v|Comment reconnaît-on un verbe ?|On peut le conjuguer.|On peut mettre « une » devant.;Il s'accorde toujours en genre avec le nom.;Il est invariable.|Le <b>verbe</b> peut se conjuguer.
v|Comment reconnaît-on un adjectif ?|Il caractérise un nom et s'accorde avec lui.|Il est toujours placé au début de la phrase.;Il se conjugue.;Il ne change jamais.|L'<b>adjectif</b> caractérise un nom et s'accorde avec lui.
-|Quel nom de la même famille correspond au verbe « protéger » ?|protection|protecteur;protégé;protège|protéger → la <b>protection</b>.
-|Quel nom de la même famille correspond à l'adjectif « généreux » ?|générosité|généreusement;généreuse;général|généreux → la <b>générosité</b>.
-|Quel nom de la même famille correspond au verbe « lire » ?|lecture|lisible;livre;relire|lire → la <b>lecture</b> : le radical change.
-|Quel verbe de la même famille correspond au nom « observation » ?|observer|observateur;observatoire;obséder|observation → <b>observer</b>.
-|Quel adjectif de la même famille correspond au nom « danger » ?|dangereux|dangereusement;danger;déranger|danger → <b>dangereux</b>.
-|Quel adjectif de la même famille correspond à l'adverbe « rapidement » ?|rapide|rapidité;vite;rapidement|Je retire le suffixe -ment : <b>rapide</b>.
-|Quel adverbe de la même famille correspond à l'adjectif « attentif » ?|attentivement|attention;attentive;attentifs|Je pars du féminin : attentive + <b>-ment</b>.
-|Quel nom de la même famille correspond à l'adjectif « doux » ?|douceur|doucement;adoucir;douce|doux → la <b>douceur</b>.
-|Quel verbe de la même famille correspond à l'adjectif « grand » ?|agrandir|grandeur;grandement;grandes|grand → <b>agrandir</b>, rendre plus grand.
-|Quel nom de la même famille correspond au verbe « punir » ?|punition|puni;punissable;puissance|punir → la <b>punition</b>.
-|Quel nom de la même famille correspond à l'adjectif « serein » ?|sérénité|sereinement;sereine;serrure|serein → la <b>sérénité</b>.
-|Quelle transformation change la classe grammaticale du mot « courageux » ?|courageux → courage|courageux → courageuse;courageux → très courageux;courageux → courageuses|Courageuse reste un adjectif ; <b>courage</b> est un nom.
-|« Heureux » devient « heureuse ». Sa classe grammaticale a-t-elle changé ?|non, c'est toujours un adjectif|oui, c'est devenu un nom;oui, c'est devenu un verbe;non, c'est toujours un adverbe|Mettre au féminin change la <b>forme</b>, pas la classe.
-|« La … du souverain est connue de tous. » Quel mot de la famille de « bon » faut-il écrire ?|bonté|bonnes;bonifier;bon|« La » annonce un <b>nom</b> : la bonté.
-|« Les rochers … le courant. » Quel mot de la famille de « lent » faut-il écrire ?|ralentissent|lentement;lenteur;lents|Il manque un <b>verbe</b>, accordé avec « les rochers ».
-|« L'eau s'écoule … . » Quel mot de la famille de « lent » précise la manière ?|lentement|lenteur;lente;ralentir|Il manque un <b>adverbe</b>, invariable.
-|« Le public applaudit … . » Quel mot de la famille de « bruyant » précise la manière ?|bruyamment|bruit;bruyante;bruyants|bruyant → bruy<b>amment</b>, avec deux m.
-|« Le témoin donne des … précises. » Quel mot de la famille de « expliquer » faut-il écrire ?|explications|expliquer;explicatif;expliquent|« Des … précises » : un <b>nom</b> féminin pluriel.
-|Tu dois compléter une phrase avec un nom de la famille de « choisir ». Lequel écris-tu ?|choix|choisi;choisissez;cherche|choisir → le <b>choix</b>.
-|Tu dois compléter une phrase avec un mot de la même famille. Que cherches-tu en premier ?|la classe grammaticale demandée|le mot le plus long de la famille;le contraire du mot;le nombre de lignes|Dois-je trouver un <b>nom, un verbe, un adjectif ou un adverbe</b> ?
-|Pour passer de « lent » à « lentement », que fait-on ?|On ajoute un suffixe.|On ajoute un préfixe.;On retire un suffixe.;On change tout le radical.|lente + <b>-ment</b> → lentement.
-|Pour passer de « calmement » à « calme », que fait-on ?|On retire un suffixe.|On ajoute un préfixe.;On ajoute un suffixe.;On met le mot au pluriel.|calme<b>ment</b> → calme.
-|Quel mot peut remplacer les pointillés dans « découvrir → la … » ?|découverte|découvreur;découvert;couverture|découvrir (verbe) → la <b>découverte</b> (nom).
-|Quelle liste contient, dans l'ordre, un nom, un verbe et un adjectif de la même famille ?|force, forcer, fort|fort, force, forcer;forcer, fort, force;force, fort, forcer|La <b>force</b> (nom), <b>forcer</b> (verbe), <b>fort</b> (adjectif).
-|Quel titre utilise un nom à la place du verbe dans « Le roi arrive » ?|Arrivée du roi|Le roi est arrivé;Le roi arrivera;Un roi arrivant|arriver → l'<b>arrivée</b> : c'est une nominalisation, fréquente dans les titres.
-|Quel titre utilise un nom à la place du verbe dans « On ouvre le musée » ?|Ouverture du musée|Le musée ouvre;Un musée ouvert;On va ouvrir le musée|ouvrir → l'<b>ouverture</b>.
`),
  // ───────────────────────── 13 · Les mots composés
  '13': lire(`
v|Qu'est-ce qu'un mot composé, comme « chou-fleur » ?|un mot formé de plusieurs mots ou éléments|un mot formé avec un seul suffixe;un mot très long;un mot emprunté à l'anglais|Un <b>mot composé</b> associe plusieurs mots ou éléments porteurs de sens.
v|Quelle est la différence entre « relire » et « porte-parole » ?|« relire » est dérivé, « porte-parole » est composé|« relire » est composé, « porte-parole » est dérivé;« relire » est un nom, « porte-parole » est un verbe;il n'y en a aucune|re- + lire : <b>dérivation</b>. porte + parole : <b>composition</b>.
v|Qu'est-ce qu'un mot simple, comme « table » ?|un mot ni dérivé ni composé|un mot facile à prononcer;un mot de deux lettres;un mot sans définition|Un <b>mot simple</b> n'est ni dérivé ni composé.
v|Comment appelle-t-on le signe « - » dans « cerf-volant » ?|un trait d'union|une apostrophe;un tiret bas;une virgule|Le <b>trait d'union</b> relie certains éléments d'un mot composé.
v|Dans « pomme de terre », comment appelle-t-on le mot « de » ?|un mot de liaison|un préfixe;un suffixe;un adjectif|« De » relie les deux noms : c'est un <b>mot de liaison</b>.
v|Dans « portefeuille », les éléments sont soudés. Que veut dire « soudés » ?|écrits en un seul mot|séparés par un espace;reliés par un trait;écrits en majuscules|<b>Soudés</b> : attachés, sans espace ni trait d'union.
v|Dans « microscope », que veut dire l'élément « micro- » ?|petit|grand;loin;lumière|<b>micro-</b> (petit) + -scope (observer).
v|Dans « télescope », que veut dire l'élément « télé- » ?|à distance|écran;petit;ciel|<b>télé-</b> : à distance.
v|Dans « chronomètre », que veut dire l'élément « chrono- » ?|temps|course;règle;vitesse de la lumière|<b>chrono-</b> (temps) + -mètre (mesure).
v|Dans « géographie », que veut dire l'élément « géo- » ?|terre|carte;nombre;étoile|<b>géo-</b> (terre) + -graphie (écriture, description).
v|Dans « microscope » et « télescope », que veut dire l'élément « -scope » ?|observer|mesurer;écrire;parler|<b>-scope</b> : observer, regarder.
v|Dans « aquarium » et « aquaculture », que veut dire l'élément « aqua- » ?|eau|poisson;verre;plante|<b>aqua-</b> : eau.
v|Dans « thermomètre » et « chronomètre », que veut dire l'élément « -mètre » ?|mesure|centimètre;chaleur;aiguille|<b>-mètre</b> : qui sert à mesurer.
v|Que veut dire « un mot composé forme une unité de sens » ?|Ses éléments désignent ensemble une seule chose.|Il a toujours une seule syllabe.;Ses éléments ont chacun un sens contraire.;Il ne s'emploie qu'au singulier.|Une <b>pomme de terre</b> n'est pas une pomme du jardin : l'ensemble a son propre sens.
-|Qu'est-ce qu'un poisson-chat ?|un poisson à longs barbillons|un chat qui aime l'eau;un chat qui mange du poisson;un poisson couvert de poils|Ses barbillons rappellent les moustaches d'un <b>chat</b>.
-|Qu'est-ce qu'un rouge-gorge ?|un oiseau|une écharpe;un mal de gorge;une fleur|Cet <b>oiseau</b> a le poitrail orangé.
-|Qu'est-ce qu'un gratte-ciel ?|un très haut immeuble|un avion de chasse;un oiseau;un télescope puissant|Le sens n'est pas la simple addition des mots : l'immeuble <b>semble</b> toucher le ciel.
-|Qu'est-ce qu'un cerf-volant ?|un jouet que le vent fait voler|un animal de la forêt;un avion en bois;un oiseau migrateur|Un cerf-volant n'est ni un <b>cerf</b> ni un animal qui vole.
-|Avec quel mot « fleur » forme-t-il le nom d'un légume ?|chou|pot;champ;feuille|<b>chou</b> + fleur → chou-fleur.
-|Avec quel mot « fort » forme-t-il un mot composé qui désigne un meuble bien fermé ?|coffre|homme;château;sac|<b>coffre</b> + fort → coffre-fort.
-|Avec quel mot « feuille » forme-t-il un mot composé qui désigne un étui pour l'argent ?|porte|arbre;papier;livre|<b>porte</b> + feuille → portefeuille.
-|Avec quel mot « parole » forme-t-il un mot composé qui désigne celui qui parle au nom des autres ?|porte|garde;chante;coupe|<b>porte</b> + parole → porte-parole.
-|Quel mot est correctement écrit et désigne une arche de couleurs dans le ciel ?|arc-en-ciel|arc en ciel;arcenciel;arc-en ciel|Mot de liaison « en » et <b>deux traits d'union</b>.
-|Quel mot est correctement écrit et désigne un légume que l'on mange en purée ?|pomme de terre|pomme-de-terre;pommedeterre;pomme-de terre|Mot de liaison « de », <b>sans trait d'union</b>.
-|Quel mot est correctement écrit et désigne une grande fleur jaune ?|tournesol|tourne-sol;tourne sol;tournsol|Les éléments sont <b>soudés</b>.
-|Quel mot est correctement écrit et désigne un légume blanc ?|chou-fleur|choufleur;chou fleur;choux-fleur|Les éléments sont reliés par un <b>trait d'union</b>.
-|Quel instrument permet d'observer les étoiles éloignées ?|le télescope|le microscope;le stéthoscope;le chronomètre|<b>télé-</b> (à distance) + -scope (observer).
-|Quel instrument permet d'observer des cellules minuscules ?|le microscope|le télescope;le thermomètre;le téléphone|<b>micro-</b> (petit) + -scope (observer).
-|Quel instrument permet de mesurer le temps d'une course ?|le chronomètre|le thermomètre;le microscope;le kilomètre|<b>chrono-</b> (temps) + -mètre (mesure).
-|Quel mot est un mot composé ?|coffre-fort|fortifier;coffret;fortement|<b>coffre + fort</b>. Les autres mots sont formés avec des suffixes.
-|Quel mot est un mot dérivé ?|jardinier|chou-fleur;tournesol;arc-en-ciel|jardin + <b>-ier</b> : un suffixe. Les autres mots sont composés.
-|Quel mot n'est pas un mot composé ?|parfumerie|parapluie;portemanteau;pot-au-feu|<b>Parfumerie</b> est dérivé : parfum + -erie.
-|« Au Moyen Âge, on relevait le … pour protéger le château. » Quel mot composé manque ?|pont-levis|coffre-fort;arc-en-ciel;sous-sol|Un <b>pont-levis</b> est un pont qui se lève.
-|« Le marin regarde au loin avec sa … . » Quel mot composé manque ?|longue-vue|grand-mère;garde-robe;demi-heure|Une <b>longue-vue</b> permet de voir loin.
-|« Dès 21 heures, le … interdit de sortir dans la rue. » Quel mot composé manque ?|couvre-feu|pot-au-feu;pare-feu;cessez-le-feu|<b>Couvre-feu</b> : interdiction de sortir à partir d'une certaine heure.
-|« Face au danger, elle garde son … . » Quel mot composé qui veut dire « calme » manque ?|sang-froid|porte-bonheur;rouge-gorge;savoir-faire|Garder son <b>sang-froid</b> : rester maître de soi.
-|« Porte-bonheur » est un mot composé. Que désigne-t-il ?|un objet qui porterait chance|une porte toujours ouverte;une personne heureuse;un sac à main|Un trèfle à quatre feuilles est un <b>porte-bonheur</b>.
-|Peut-on toujours deviner le sens d'un mot composé en additionnant le sens de ses éléments ?|non, il faut aussi s'aider du contexte|oui, cela marche toujours;oui, mais seulement avec les légumes;non, un mot composé n'a jamais de sens|Un <b>poisson-chat</b> n'est pas un chat : le contexte m'aide.
-|Tu viens de former un mot composé. Que dois-tu surtout vérifier dans son orthographe ?|s'il faut un trait d'union|s'il rime avec le mot suivant;s'il commence par une majuscule;s'il a plus de dix lettres|Mots soudés ou séparés, <b>traits d'union</b>, mots de liaison.
-|Quel mot composé contient un mot de liaison ?|sac à dos|coffre-fort;tournesol;rouge-gorge|« <b>À</b> » relie « sac » et « dos ».
`),
};
