// QCM de concepts, notions 04 à 08. Une ligne = une question :
//   v (vocabulaire) ou - | énoncé compréhensible seul | bonne réponse | mauvaise ; mauvaise ; mauvaise | explication « À retenir »
const lire = (txt) => txt.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const [t, q, ok, bad, why] = l.split('|').map((c) => c.trim()); return [q, ok, (bad || '').split(';').map((x) => x.trim()), why || '', t === 'v' ? 'v' : '']; });

export const QCM_SUITE = {
  // ───────────────────────── 04 · Les familles de mots
  '04': lire(`
v|Qu'est-ce qu'une famille de mots ?|des mots de même origine, liés par le sens|des mots qui riment entre eux;des mots de sens contraire;des mots qui commencent par la même lettre|Une <b>famille de mots</b> : ensemble de mots qui ont une origine commune et un lien de sens.
v|Dans la famille « jardin, jardinier, jardinage », comment s'appelle la partie commune « jardin » ?|le radical|le préfixe;le suffixe;l'intrus|Le <b>radical</b> est l'élément central du mot : il porte le sens commun aux mots de la famille.
v|Qu'est-ce qu'un mot dérivé, comme « jardinier » ?|un mot formé en ajoutant un élément à un radical|un mot emprunté à une langue étrangère très ancienne;un mot qui a changé de sens;un mot mal écrit|Un <b>mot dérivé</b> est formé en ajoutant un préfixe ou un suffixe à un radical : jardin + -ier.
v|Que veut dire « observer la morphologie d'un mot » ?|regarder comment il est construit|chercher son contraire;compter ses voyelles;apprendre à le prononcer|La <b>morphologie</b> : la manière dont les mots sont construits.
v|Dans un exercice sur les familles de mots, qu'est-ce qu'un intrus ?|un mot qui n'est pas de la famille|le mot le plus long de la liste;le premier mot de la famille;un mot écrit au pluriel|Un <b>intrus</b> n'appartient pas à la famille recherchée.
v|Le radical de « fleur » devient « flor- » dans « floral ». Que dit-on du radical ?|Il s'est transformé.|Il a disparu.;Il est resté identique.;Il est devenu un préfixe.|Le radical peut rester identique ou <b>se transformer</b> : fleur, floral, floraison.
v|Que veut dire « un radical stable » ?|un radical qui garde la même forme|un radical qui change souvent de forme;un radical très court;un radical placé à la fin du mot|Dans jardin, jardinier, jardinage, le radical est <b>stable</b> : il ne change pas.
v|« Ces mots ont une origine commune. » Que veut dire cette phrase ?|Ils viennent du même mot ancien.|Ils ont le même nombre de lettres.;Ils sont dans le même livre.;Ils sont utilisés dans la même région.|Les mots d'une même famille ont une <b>origine commune</b> et un lien de sens.
v|Quel est le radical commun à « dent, dentiste, dentaire » ?|dent-|-iste;-aire;den-|Le radical <b>dent-</b> porte le sens commun aux mots de la famille.
v|Quel est le radical commun à « planter, plantation, replanter » ?|plant-|re-;-ation;plante-|Le radical <b>plant-</b> est présent dans les trois mots.
-|Deux mots se ressemblent beaucoup, comme « terre » et « terrible ». Sont-ils forcément de la même famille ?|Non, il faut aussi un lien de sens.|Oui, la ressemblance suffit toujours.;Oui, si les deux mots ont la même longueur.;Non, ils ne doivent jamais se ressembler.|« Terre » et « terrible » se ressemblent, mais n'ont pas la même origine : il faut <b>aussi un lien de sens</b>.
-|Deux mots ont un sens proche, comme « terre » et « sol ». Sont-ils forcément de la même famille ?|Non, ils n'ont pas le même radical.|Oui, un sens proche suffit toujours.;Oui, s'ils sont tous les deux des noms.;Non, une famille réunit des mots de sens contraire.|« Terre » et « sol » sont de sens proche, mais ils ne sont pas construits sur le même <b>radical</b>.
-|Quel mot est de la même famille que « lait » ?|laitier|laiton;laid;fromage|<b>Laitier</b> est construit sur « lait » et garde un lien de sens. Le laiton est un métal.
-|Quel mot est de la même famille que « chant » ?|chanteur|champ;mélodie;chantier|<b>Chanteur</b> : même radical, même idée. « Champ » se prononce de la même façon, mais n'a pas de lien de sens.
-|Quel mot est de la même famille que « lire » ?|lecture|lirette;page;livraison|lire, <b>lecture</b>, lecteur, lisible : le radical se transforme beaucoup.
-|Quel mot est de la même famille que « voir » ?|visible|vitrine;regarder;voirie|<b>Visible</b> = que l'on peut voir.
-|Quel mot est de la même famille que « mer » ?|marin|merci;océan;mère|mer, <b>marin</b>, maritime : le radical devient mar-.
-|Quel mot est de la même famille que « main » ?|manuel|maigre;doigt;matin|<b>Manuel</b> : qui se fait avec les mains. Le radical devient man-.
-|Quel mot est de la même famille que « nuit » ?|nocturne|nuage;sombre;nuire|<b>Nocturne</b> : qui se passe la nuit. Le radical est très transformé.
-|Quel mot est de la même famille que « eau » ?|aquatique|haut;pluie;beau|<b>Aquatique</b> : qui vit dans l'eau. Le radical vient du latin <i>aqua</i>.
-|Trois de ces mots sont de la famille de « peur » : « peureux, apeuré, pleurer, peureusement ». Quel est l'intrus ?|pleurer|peureux;apeuré;peureusement|« Pleurer » ressemble à « peur », mais n'a pas la même origine.
-|Trois de ces mots sont de la famille de « froid » : « froideur, refroidir, hiver, froidement ». Quel est l'intrus ?|hiver|froideur;refroidir;froidement|« Hiver » a un <b>lien de sens</b> avec froid, mais pas le même radical.
-|Trois de ces mots sont de la famille de « sable » : « sablier, sabre, ensabler, sableux ». Quel est l'intrus ?|sabre|sablier;ensabler;sableux|« Sabre » ressemble à « sable », mais désigne une arme.
-|Trois de ces mots sont de la famille de « pied » : « pédale, piéton, chaussure, piétiner ». Quel est l'intrus ?|chaussure|pédale;piéton;piétiner|« Chaussure » va avec le même thème, mais n'est pas construit sur <b>péd-</b> ou <b>piét-</b>.
-|Dans quelle liste tous les mots sont-ils de la même famille ?|roi, royal, royaume|roi, reine, couronne;roi, roue, roux;roi, prince, château|<b>Roi, royal, royaume</b> partagent le même radical et un sens commun.
-|Quelle liste réunit trois mots de la famille de « sel » ?|sel, saler, salière|sel, selle, sellier;sel, poivre, épice;sel, sale, salir|<b>Sel, saler, salière</b> : le radical sel- devient sal-.
v|« Amour, aimer, amoureux, aimable » : pourquoi ces mots sont-ils de la même famille ?|Ils ont un radical et un sens communs.|Ils sont tous des noms.;Ils ont tous le même nombre de lettres.;Ils sont tous de sens contraire.|Le radical prend deux formes, <b>am-</b> et <b>aim-</b>, avec la même idée d'aimer.
-|Tu cherches des mots de la famille de « dos ». Que fais-tu d'abord ?|Je comprends le sens de « dos ».|Je cherche des mots qui riment avec « dos ».;Je recopie tous les mots proposés.;Je cherche le contraire de « dos ».|Pour vérifier le <b>lien de sens</b>, il faut d'abord comprendre le mot de départ.
-|Tu as trouvé deux mots qui ont le même radical. Que dois-tu encore vérifier pour dire qu'ils sont de la même famille ?|leur lien de sens|leur nombre de syllabes;leur dernière lettre;leur place dans la phrase|Même radical <b>et</b> lien de sens : il faut les deux.
-|Tu hésites : ce mot est-il de la famille de « corps » ? Quel outil peut t'aider ?|le dictionnaire|la calculatrice;le calendrier;l'atlas|En cas de doute, je consulte un <b>dictionnaire</b> ou je demande de l'aide.
-|Les mots d'une même famille ont-ils toujours la même classe grammaticale ?|non, « dent » est un nom et « dentaire » un adjectif|oui, ce sont toujours des noms;oui, ce sont toujours des verbes;non, mais ils sont toujours au pluriel|Une famille peut réunir des noms, des verbes, des adjectifs et des adverbes.
-|Quel verbe est de la même famille que « colle » ?|décoller|colorer;fixer;accueillir|<b>Décoller</b> : dé- + coller.
-|Quel adjectif est de la même famille que « barbe » ?|barbu|bavard;poilu;barbare|<b>Barbu</b> : qui porte une barbe.
-|Quel nom est de la même famille que « sang » ?|saignement|sanglier;sangle;veine|sang, saigner, <b>saignement</b> : le radical devient saign-.
-|Quel mot est de la même famille que « voix » ?|vocal|voisin;voile;parole|<b>Vocal</b> : qui concerne la voix. Le radical devient voc-.
-|Quel mot est de la même famille que « père » ?|paternel|perle;papa;périr|<b>Paternel</b> : qui concerne le père.
v|« Boire, buvable, buvette » : comment le radical change-t-il dans cette famille ?|boi- devient buv-|buv- disparaît;boi- devient eau-;il ne change jamais|Le radical se <b>transforme</b> : boi-, buv-.
-|Quel mot n'est pas de la même famille que « bois » ?|boisson|boiserie;reboiser;déboisement|« Boisson » est de la famille de boire.
v|« Peuple » et « peur » se ressemblent, sans plus. Que manque-t-il pour former une famille de mots ?|une origine et un sens communs|la même longueur;le même genre;un trait d'union|La <b>ressemblance de forme</b> ne suffit pas.
v|« Mots synonymes » et « mots de la même famille », est-ce la même chose ?|non, des synonymes n'ont pas forcément le même radical|oui, c'est exactement la même chose;oui, mais seulement pour les verbes;non, des synonymes ont un sens contraire|« Terre » et « sol » sont proches par le <b>sens</b> ; « terre » et « terrain » sont de la même <b>famille</b>.
`),
  // ───────────────────────── 05 · Les différents sens d'un mot
  '05': lire(`
v|Que veut dire « ce mot est polysémique » ?|Il a plusieurs sens.|Il a plusieurs syllabes.;Il est toujours au pluriel.;Il n'est plus utilisé.|Un mot <b>polysémique</b> possède plusieurs significations.
v|Comment s'appelle le fait, pour un mot, d'avoir plusieurs sens ?|la polysémie|la synonymie;la conjugaison;l'antonymie|La <b>polysémie</b> est la propriété d'un mot qui possède plusieurs sens.
v|Qu'est-ce que la définition d'un mot ?|l'explication de son sens|la liste de ses synonymes;son origine;sa prononciation|La <b>définition</b> explique le sens d'un mot.
v|Un mot comme « bouton » a plusieurs sens. Qu'est-ce qui permet de choisir le bon ?|le contexte|l'orthographe;la longueur du mot;l'ordre alphabétique|C'est le <b>contexte</b> qui permet de déterminer le sens employé.
v|Dans « le mot change de signification », par quoi peut-on remplacer « signification » ?|sens|classe;genre;radical|La signification d'un mot, c'est son <b>sens</b>.
v|Dans un article de dictionnaire, à quoi servent les numéros 1, 2, 3 placés devant les définitions ?|à distinguer les différents sens|à donner le numéro de la page;à classer les mots par difficulté;à compter les exemples|Les différents sens d'un mot sont souvent <b>numérotés</b>.
v|Que veut dire « employer un mot dans un certain sens » ?|l'utiliser avec cette signification|l'écrire de gauche à droite;le prononcer plus fort;le placer au début de la phrase|<b>Employer</b> un mot dans un sens, c'est l'utiliser avec cette signification.
v|Quand un mot a plusieurs sens, comment son orthographe change-t-elle ?|Elle ne change pas.|Elle change à chaque sens.;Elle prend toujours un s.;Elle perd son accent.|Le mot reste le même, c'est sa <b>signification</b> qui change.
-|Dans « Le rosier porte un bouton prêt à s'ouvrir. », qu'est-ce qu'un bouton ?|une fleur pas encore ouverte|une pièce qui ferme un vêtement;une commande sur laquelle on appuie;une petite boursouflure sur la peau|Les indices « rosier » et « s'ouvrir » : ici, c'est une <b>fleur</b> pas encore ouverte.
-|Dans « Appuie sur le bouton pour appeler l'ascenseur. », qu'est-ce qu'un bouton ?|une commande|une fleur fermée;une pièce cousue sur une chemise;une maladie de peau|Indices : appuie, ascenseur → une <b>commande</b> sur laquelle on appuie.
-|Dans « Il manque un bouton à ma chemise. », qu'est-ce qu'un bouton ?|une pièce qui ferme un vêtement|une commande électrique;une fleur pas encore ouverte;une poche|Indice : chemise → une petite pièce servant à fermer un <b>vêtement</b>.
-|Dans « Un rayon de soleil entre par la fenêtre. », qu'est-ce qu'un rayon ?|un faisceau de lumière|une tige de la roue;une étagère de magasin;un gâteau de cire|Indice : soleil → un <b>faisceau de lumière</b>.
-|Dans « Le rayon des jouets est au fond du magasin. », qu'est-ce qu'un rayon ?|un espace où l'on présente des produits|un trait de lumière;une tige de métal;la moitié d'un diamètre|Indices : jouets, magasin → un <b>espace de vente</b>.
-|Dans « Un rayon de ma roue de vélo est tordu. », qu'est-ce qu'un rayon ?|une tige de la roue|un trait de lumière;une partie d'un magasin;une vitesse du vélo|Indices : roue, vélo → une <b>tige</b> reliant le moyeu à la jante.
-|Dans « Le journaliste ne révèle pas sa source. », que veut dire « source » ?|personne qui a donné l'information|endroit où l'eau jaillit du sol;début d'une rivière;machine à écrire|Indices : journaliste, révèle → la <b>source</b> est ici l'origine d'une information.
-|Dans « Les randonneurs boivent l'eau de la source. », que veut dire « source » ?|endroit où l'eau sort de terre|origine d'une rumeur;auteur d'un article;cause d'un problème|Indices : boivent, eau → endroit où l'<b>eau jaillit</b>.
-|Dans « Une feuille morte tombe du chêne. », que veut dire « feuille » ?|partie d'un arbre|morceau de papier;fine plaque de métal;page d'un cahier|Indices : morte, chêne → partie d'un <b>végétal</b>.
-|Dans « L'artisan pose une feuille d'or sur le cadre. », que veut dire « feuille » ?|très mince couche de métal|partie d'une plante;morceau de papier;liste de prix|Indices : artisan, or → une très mince <b>couche de métal</b>.
-|Dans « Le bateau jette l'ancre dans la baie. », que veut dire « baie » ?|partie de la côte où la mer entre|petit fruit rond;grande fenêtre;couleur d'un cheval|Indices : bateau, ancre → une <b>baie</b> est ici un golfe.
-|Dans « L'oiseau picore des baies rouges. », que veut dire « baies » ?|petits fruits|grandes fenêtres;golfes;graines de blé|Indices : oiseau, picore → de <b>petits fruits</b>.
-|Dans « La banque a refusé sa carte. », que veut dire « carte » ?|petite plaque pour payer|dessin d'un pays;carton pour jouer;liste des plats|Indice : banque → une carte pour <b>payer</b>.
-|Dans « Le chef d'orchestre lève sa baguette. », que veut dire « baguette » ?|bâton léger|pain long et fin;couvert asiatique;moulure de bois|Indice : chef d'orchestre → un <b>bâton léger</b> pour diriger les musiciens.
-|Dans « Ce chanteur a une voix grave. », que veut dire « grave » ?|bas, en parlant d'un son|inquiétant, en parlant d'une maladie;sérieux, en parlant d'un visage;dangereux, en parlant d'une chute|Indices : chanteur, voix → <b>bas</b>, en parlant d'un son.
-|Dans « Le blessé est dans un état grave. », que veut dire « grave » ?|sérieux et inquiétant|bas, en parlant d'un son;lourd à porter;triste et solennel|Indice : blessé → <b>sérieux, inquiétant</b>.
-|Dans « Ce couteau est mal aiguisé : il ne coupe plus. », que veut dire « coupe » ?|tranche|interrompt;mélange de l'eau et du vin;prend un raccourci|Indices : couteau, aiguisé → <b>trancher</b>.
-|Dans « Un orage a coupé l'électricité. », que veut dire « a coupé » ?|a interrompu|a tranché avec une lame;a traversé;a taillé en morceaux|Indices : orage, électricité → <b>interrompre</b>.
-|Dans quelle phrase « pièce » désigne-t-il un spectacle ?|Les comédiens répètent la pièce.|La pièce est tombée de ma poche.;Cette pièce a deux fenêtres.;Il manque une pièce au puzzle.|Indices : comédiens, répètent → une pièce de <b>théâtre</b>.
-|Dans quelle phrase « langue » désigne-t-il une façon de parler propre à un peuple ?|L'espagnol est une langue très parlée.|Le chien tire la langue.;Je me suis mordu la langue.;Une langue de terre avance dans la mer.|Indices : espagnol, parlée → la <b>langue d'un peuple</b>.
-|Dans quelle phrase « note » désigne-t-il un son ?|La pianiste joue la première note.|Il a eu une bonne note en histoire.;Laisse-moi une note sur la table.;La note du restaurant est élevée.|Indices : pianiste, joue → un <b>son</b> musical.
v|Quel mot peut désigner à la fois un meuble de rangement ouvert, une partie de roue et une lumière ?|rayon|bouton;feuille;source|<b>Rayon</b> est un mot polysémique : le contexte précise son sens.
v|Quel mot peut désigner à la fois un dessert, un miroir et de l'eau gelée ?|glace|crème;neige;vitre|<b>Glace</b> a plusieurs sens.
-|Quel mot peut désigner un animal et un appareil relié à l'ordinateur ?|souris|chat;clavier;tortue|<b>Souris</b> : la forme de l'appareil rappelle celle de l'animal.
-|Tu connais un seul sens du mot « vol » : celui de l'oiseau. Tu lis « le vol d'un tableau ». Que fais-tu ?|Je cherche un autre sens du mot.|Je garde le sens que je connais.;Je remplace « tableau » par « oiseau ».;Je pense que la phrase est fausse.|Je ne choisis pas toujours le sens que je connais le mieux : ici, <b>vol</b> veut dire que le tableau a été dérobé.
-|Tu dois choisir la bonne définition d'un mot qui a plusieurs sens. Que fais-tu en premier ?|Je lis toute la phrase où il se trouve.|Je prends toujours la première définition.;Je choisis la définition la plus courte.;Je recopie toutes les définitions.|Je lis la phrase <b>en entier</b>, puis je recherche les indices du contexte.
-|Tu as choisi une définition pour un mot de la phrase. Comment vérifier ton choix ?|en redisant la phrase avec cette définition|en comptant les mots de la définition;en demandant l'heure;en lisant la définition à l'envers|Je <b>reformule</b> la phrase : son sens doit être conservé.
-|Quel groupe de mots t'aide à comprendre « opération » dans « Le chirurgien a réussi son opération » ?|le chirurgien|a réussi;son;le mot « opération » seul|<b>Chirurgien</b> montre qu'il s'agit d'une intervention médicale, et non d'un calcul.
v|« Une ampoule éclaire la pièce » et « j'ai une ampoule au pied » : que dit-on du mot « ampoule » ?|Il a plusieurs sens.|Il est mal orthographié.;Il a deux genres différents.;Il est synonyme de « pied ».|<b>Ampoule</b> est polysémique : objet qui éclaire, ou petite poche de liquide sous la peau.
v|Que veut dire « reformuler une phrase » ?|la dire avec d'autres mots|la recopier sans rien changer;la lire à voix haute;la mettre au pluriel|<b>Reformuler</b> : exprimer la même idée avec d'autres mots.
v|Que veut dire « éliminer une définition » ?|l'écarter parce qu'elle ne convient pas|la souligner parce qu'elle est importante;l'apprendre par cœur;la placer en premier|J'<b>élimine</b> les définitions qui ne correspondent pas au contexte.
v|Dans « Donne le sens du mot en gras », que veut dire « sens » ?|signification|direction;odorat;ordre|« Sens » est lui-même <b>polysémique</b> : signification, direction, ou l'un des cinq sens.
`),
  // ───────────────────────── 06 · Le dictionnaire
  '06': lire(`
v|Comment les mots sont-ils rangés dans un dictionnaire ?|dans l'ordre alphabétique|du plus court au plus long;par thème;du plus facile au plus difficile|L'<b>ordre alphabétique</b> suit l'ordre des lettres de l'alphabet.
v|Que sont les mots-repères d'un dictionnaire ?|des mots écrits en haut de la page|des mots écrits en rouge dans le texte;les mots les plus difficiles;les synonymes du mot cherché|Les <b>mots-repères</b>, en haut de la page, facilitent la recherche.
v|Dans un dictionnaire, qu'est-ce qu'une entrée ?|la forme sous laquelle un mot est rangé|la première page du livre, avec le titre;la couverture;la dernière définition|L'<b>entrée</b> : la forme sous laquelle un mot est répertorié.
v|Dans un dictionnaire, qu'est-ce qu'un article ?|l'ensemble des informations sur un mot|un petit mot comme « le » ou « une »;un texte de journal;la liste des pages|L'<b>article</b> de dictionnaire réunit la classe grammaticale, les définitions, des exemples.
v|Qu'est-ce qu'une abréviation, comme « adj. » ?|la forme raccourcie d'un mot|un mot écrit en majuscules;le contraire d'un mot;un mot venu d'une autre langue|Une <b>abréviation</b> est une forme raccourcie : adj. = adjectif.
v|Dans un dictionnaire, que veut dire l'abréviation « n. f. » ?|nom féminin|nom familier;nombre faux;nom de famille|<b>n. f.</b> : nom féminin.
v|Dans un dictionnaire, que veut dire l'abréviation « n. m. » ?|nom masculin|nom multiple;nouveau mot;nom de métier|<b>n. m.</b> : nom masculin.
v|Dans un dictionnaire, que veut dire l'abréviation « adv. » ?|adverbe|adjectif;adversaire;avant|<b>adv.</b> : adverbe ; <b>adj.</b> : adjectif.
v|Dans un dictionnaire, que veut dire l'abréviation « syn. » ?|synonyme|singulier;symbole;syllabe|<b>syn.</b> annonce un synonyme, un mot de sens proche.
v|Dans un dictionnaire, que veut dire l'abréviation « contr. » ?|contraire|contrôle;contour;conte|<b>contr.</b> annonce un mot de sens contraire.
v|Dans un dictionnaire, que veut dire l'abréviation « v. » placée après un mot ?|verbe|ville;voyelle;vocabulaire|<b>v.</b> : verbe.
-|Sous quelle forme cherche-t-on un verbe dans le dictionnaire ?|à l'infinitif|au présent;au pluriel;à l'imparfait|« Bondissaient » se cherche à <b>bondir</b>.
-|Sous quelle forme cherche-t-on un nom dans le dictionnaire ?|au singulier|au pluriel;avec son déterminant;à l'infinitif|« Voyageurs » se cherche à <b>voyageur</b>.
-|Sous quelle forme cherche-t-on un adjectif dans le dictionnaire ?|au masculin singulier|au féminin pluriel;au féminin singulier;au masculin pluriel|« Courageuses » se cherche à <b>courageux</b>.
-|Tu veux chercher le mot « gravissent » dans le dictionnaire. À quel mot vas-tu ?|gravir|grave;gravissent;gravure|C'est un verbe conjugué : je cherche l'<b>infinitif</b>, gravir.
-|Tu veux chercher le mot « généreuses » dans le dictionnaire. À quel mot vas-tu ?|généreux|généreuse;générosité;généreusement|C'est un adjectif : je cherche le <b>masculin singulier</b>, généreux.
-|Tu veux chercher le mot « chevaux » dans le dictionnaire. À quel mot vas-tu ?|cheval|chevaux;chevalier;cheveu|C'est un nom : je cherche le <b>singulier</b>, cheval.
-|Tu veux chercher le mot « prudemment » dans le dictionnaire. À quel mot vas-tu ?|prudemment|prudents;prudentes;prudence|L'adverbe est <b>invariable</b> : il a sa propre entrée.
-|Tu veux chercher le mot « furent » (verbe) dans le dictionnaire. À quel mot vas-tu ?|être|fureur;avoir;fuir|« Furent » est le verbe <b>être</b> conjugué au passé simple.
-|Dans l'ordre alphabétique, quel mot vient en premier ?|cabane|cerise;cinéma;colline|La première lettre est la même : je compare la <b>deuxième</b> (a avant e, i, o).
-|Dans l'ordre alphabétique, quel mot vient en dernier ?|tuile|tapis;tempête;timbre|Après le t, on compare a, e, i, <b>u</b>.
-|Dans l'ordre alphabétique, quel mot vient juste après « grain » ?|grammaire|grotte;gorge;glace|« Grain » et « grammaire » commencent par gra- : i vient avant <b>m</b>.
-|Quelle liste est rangée dans l'ordre alphabétique ?|marche, melon, montre|melon, marche, montre;montre, melon, marche;marche, montre, melon|On compare la deuxième lettre : <b>a, e, o</b>.
-|Deux mots commencent par les trois mêmes lettres, comme « carotte » et « carton ». Que compares-tu pour les ranger ?|la quatrième lettre|la dernière lettre;le nombre de lettres;la première lettre|Quand les premières lettres sont identiques, je compare la <b>lettre suivante</b> : o avant t.
-|Une page de dictionnaire a pour mots-repères « souffle » et « souris ». Quel mot s'y trouve ?|source|soir;souvenir;soude|« <b>Source</b> » vient après souffle et avant souris.
-|Une page de dictionnaire a pour mots-repères « balle » et « bateau ». Quel mot s'y trouve ?|barque|bague;bavard;bidon|« <b>Barque</b> » vient après balle et avant bateau.
-|Une page de dictionnaire a pour mots-repères « relancer » et « remettre ». Quel mot n'y est pas ?|renard|relever;religion;remède|« <b>Renard</b> » vient après remettre : r-e-n est après r-e-m.
-|Tu cherches « lampe ». Tu ouvres le dictionnaire à la page des mots en « p ». Que fais-tu ?|Je reviens en arrière.|J'avance vers la fin.;Je lis toute la page.;Je cherche un autre mot.|La lettre <b>l</b> vient avant la lettre p.
v|Voici un extrait de dictionnaire : « source, n. f. ». Que nous apprend « n. f. » ?|« Source » est un nom féminin.|« Source » est un mot familier.;« Source » n'a pas de définition.;« Source » est un verbe.|L'abréviation placée après l'entrée donne la <b>classe grammaticale</b>.
-|Dans un dictionnaire, le mot « relever » a trois définitions numérotées. Laquelle faut-il choisir ?|celle qui convient à la phrase|toujours la première;toujours la plus longue;toujours la dernière|Je choisis la définition adaptée au <b>contexte</b>.
-|« Relever : 1. Remettre debout. 2. Noter une information. 3. Donner plus de goût. » Quelle définition convient à « Le piment relève ce plat » ?|la définition 3|la définition 1;la définition 2;aucune des trois|Indices : piment, plat → donner <b>plus de goût</b>.
-|« Relever : 1. Remettre debout. 2. Noter une information. 3. Donner plus de goût. » Quelle définition convient à « Il relève la chaise tombée » ?|la définition 1|la définition 2;la définition 3;aucune des trois|Indice : tombée → <b>remettre debout</b>.
-|Dans un article de dictionnaire, à quoi sert la phrase en italique placée après la définition ?|à donner un exemple|à donner l'adresse de l'auteur;à corriger la définition;à annoncer le mot suivant|L'<b>exemple</b> montre comment employer le mot.
-|Que ne trouve-t-on pas dans un article de dictionnaire de langue ?|les horaires des trains|la classe grammaticale;les définitions;des exemples|L'article donne des informations <b>sur le mot</b>.
-|Pourquoi le numéro de page d'un mot change-t-il d'un dictionnaire à l'autre ?|Les dictionnaires n'ont pas tous le même nombre de mots.|Les mots changent de sens d'un livre à l'autre.;L'ordre alphabétique est différent.;Les pages sont numérotées à l'envers.|Le <b>numéro de page</b> dépend du dictionnaire utilisé.
-|Tu veux chercher « elles bondissaient » dans le dictionnaire. Que fais-tu en premier ?|Je cherche l'infinitif du verbe.|J'ouvre le livre à la lettre e.;Je cherche le nom « bond ».;Je lis la première page.|D'abord, je retrouve la <b>forme à rechercher</b> : bondir.
-|Dans quel ordre fais-tu ces actions pour trouver le sens d'un mot : a) lire l'article, b) choisir la définition, c) trouver la page ?|c, a, b|a, b, c;b, a, c;a, c, b|Je trouve la <b>page</b>, je lis l'<b>article</b>, puis je choisis la <b>définition</b>.
-|Le mot « œuf » se trouve dans les pages de quelle lettre ?|o|e;u;f|« Œ » se range comme <b>o + e</b> : œuf est à la lettre o.
v|Que veut dire « ce mot est répertorié dans le dictionnaire » ?|Il y est inscrit.|Il y est barré.;Il y est absent.;Il y est mal écrit.|<b>Répertorié</b> : inscrit dans une liste, ici dans le dictionnaire.
v|Que veut dire « un mot invariable », comme « toujours » ?|un mot qui ne change jamais de forme|un mot qui change souvent de sens;un mot très rare;un mot toujours au féminin|<b>Invariable</b> : qui ne varie pas, ni en genre ni en nombre.
`),
  // ───────────────────────── 07 · Le réemploi
  '07': lire(`
v|Que veut dire « réemployer un mot » ?|l'utiliser dans une nouvelle situation|le recopier dix fois;le chercher dans le dictionnaire;l'effacer d'un texte|<b>Réemployer</b> : utiliser dans une nouvelle situation un mot déjà appris.
v|Qu'est-ce que le vocabulaire actif d'une personne ?|les mots qu'elle sait utiliser|les verbes qui expriment une action;les mots qu'elle n'a jamais lus;les mots d'un seul livre|Le <b>vocabulaire actif</b> : l'ensemble des mots que je suis capable d'utiliser.
v|Qu'est-ce que le vocabulaire passif d'une personne ?|les mots qu'elle comprend|les mots qu'elle a oubliés pour toujours;les verbes d'état;les mots qu'elle écrit chaque jour|Le <b>vocabulaire passif</b> : l'ensemble des mots que je comprends.
v|Que veut dire « un texte cohérent » ?|un texte dont les idées s'enchaînent logiquement|un texte très long et sans aucun paragraphe;un texte sans aucun verbe;un texte écrit en vers|La <b>cohérence</b> : le lien logique entre les informations d'une phrase ou d'un texte.
v|Que veut dire « utiliser un mot à bon escient » ?|l'utiliser quand il convient|l'utiliser le plus souvent possible;l'utiliser sans connaître son sens;l'écrire en majuscules|<b>À bon escient</b> : au bon moment, de façon adaptée.
v|Dans une phrase, qu'est-ce qu'un « contexte explicite » ?|un contexte qui fait bien comprendre le mot|un contexte qui cache le sens du mot au lecteur;une phrase sans verbe;une phrase très courte|<b>Explicite</b> : clair, qui donne assez d'indices.
v|« Cette phrase ne donne pas assez d'indices : son contexte est insuffisant. » Que veut dire « insuffisant » ?|qui ne suffit pas|qui est trop long;qui est très clair;qui est inutile de lire|<b>Insuffisant</b> : qui ne suffit pas pour comprendre le mot.
v|Que veut dire « rédiger un texte » ?|l'écrire|le lire à voix haute;le corriger;l'apprendre par cœur|<b>Rédiger</b> : écrire un texte en construisant ses phrases.
-|Quelle phrase fait comprendre le mot « vigoureux » ?|Ce guide vigoureux porte trois sacs sans peine.|Ce guide est vigoureux.;J'ai vu un guide vigoureux.;Le guide vigoureux s'appelle Marc.|Seule cette phrase donne un indice : il porte trois sacs <b>sans peine</b>.
-|Quelle phrase fait comprendre le mot « invincible » ?|Invincible, il a gagné tous ses combats.|Il est vraiment invincible.;Le chevalier invincible arrive.;On parle d'un héros invincible.|L'indice « gagné tous ses combats » montre qu'on ne peut pas le <b>vaincre</b>.
-|Quelle phrase fait comprendre le mot « chuchoter » ?|Elle chuchote pour ne pas réveiller le bébé.|Elle aime chuchoter.;Ma sœur chuchote encore.;Hier, elle a chuchoté.|L'indice « pour ne pas réveiller » montre qu'on parle <b>tout bas</b>.
-|Quelle phrase fait comprendre le mot « aride » ?|Sur ce sol aride, rien ne pousse faute d'eau.|Ce pays est aride.;Nous avons vu un sol aride.;Le mot aride est un adjectif.|Les indices « rien ne pousse » et « faute d'eau » : aride = très <b>sec</b>.
-|Quelle phrase fait comprendre le mot « ascension » ?|Leur ascension les mène de la vallée au sommet.|Leur ascension a duré longtemps.;Ils racontent leur ascension.;J'aime ce récit d'ascension.|« De la vallée au sommet » : une <b>ascension</b>, c'est l'action de monter.
-|« Le chevalier est courageux. » Pourquoi cette phrase n'aide-t-elle pas à comprendre l'adjectif « courageux » ?|Elle ne donne aucun indice.|Elle contient une erreur d'accord.;Elle n'a pas de verbe.;Elle dit le contraire.|La phrase est correcte, mais le <b>contexte</b> est insuffisant.
-|Quelle suite fait le mieux comprendre « avare » dans « Cet homme est avare : … » ?|il refuse de donner une seule pièce|il porte un manteau vert;il habite près du port;il a deux enfants|L'indice doit expliquer le mot : un <b>avare</b> n'aime pas donner son argent.
-|Quelle suite fait le mieux comprendre « épuisé » dans « Le coureur est épuisé : … » ?|il n'a plus la force de tenir debout|il porte le numéro douze;il vient de Marseille;il a un nouveau maillot|« N'a plus la force » explique <b>épuisé</b>.
-|Dans quelle phrase le mot « bondir » est-il bien employé ?|Le chat bondit sur la souris.|La tortue bondit très lentement.;La montagne bondit au loin.;Le livre bondit sur sa table de nuit.|<b>Bondir</b> : s'élancer d'un saut brusque.
-|Dans quelle phrase le mot « dévorer » est-il bien employé ?|Affamé, l'ogre dévore un rôti entier.|Sans appétit, il dévore une miette.;Il dévore un verre d'eau.;Elle dévore ses chaussures avant de sortir.|<b>Dévorer</b> : manger avec avidité, parce qu'on a très faim.
-|Dans quelle phrase le mot « serein » est-il bien employé ?|Serein, il dort calmement avant l'épreuve.|Serein, il tremble de peur.;Serein, il hurle de colère.;Serein, il se ronge les ongles.|<b>Serein</b> : calme, sans inquiétude.
v|Dans quelle phrase le mot « équitable » est-il bien employé ?|Le partage est équitable : chacun a la même part.|Le partage est équitable : l'aîné prend tout.;Ce cheval est équitable.;Ce plat est équitable et salé.|<b>Équitable</b> : juste, qui donne à chacun ce qui lui revient.
v|Dans quelle phrase le mot « rengaine » est-il bien employé ?|Il répète toujours la même rengaine.|Il a chanté cet air une seule fois : quelle rengaine !;Il porte une rengaine en laine.;Il mange une rengaine au goûter.|<b>Rengaine</b> : refrain ou parole que l'on répète sans cesse.
-|« Au tournoi, les chevaliers … leurs adversaires. » Quelle forme du verbe « vaincre » faut-il écrire au présent ?|vainquent|vaincre;vainc;vaincu|Réemployer un verbe, c'est aussi le <b>conjuguer</b> : ils vainquent.
-|« Les alpinistes … la montagne. » Quelle forme du verbe « gravir » faut-il écrire au présent ?|gravissent|gravir;gravit;gravis|Le verbe s'accorde avec « les alpinistes » : ils <b>gravissent</b>.
-|« Ces fillettes sont … . » Quelle forme de l'adjectif « courageux » faut-il écrire ?|courageuses|courageux;courageuse;courage|L'adjectif s'accorde avec « fillettes » : <b>féminin pluriel</b>.
-|Pour bien utiliser un mot dans une phrase, que faut-il connaître avant tout ?|son sens|son nombre de lettres;sa première apparition;son auteur|Je me rappelle d'abord le <b>sens</b> du mot.
-|Tu veux employer un mot appris, mais tu as oublié son sens. Que fais-tu ?|Je consulte le dictionnaire.|Je l'emploie au hasard.;J'invente un nouveau sens.;Je l'écris deux fois.|En cas de doute, je consulte le <b>dictionnaire</b>.
-|Tu dois écrire une phrase avec le mot « tempête ». Que fais-tu juste avant d'écrire ?|J'imagine une situation.|Je compte mes lignes.;Je recopie le dictionnaire.;Je cherche un titre.|J'<b>imagine une situation</b> dans laquelle je peux utiliser le mot : des marins, un bateau…
-|Tu viens d'écrire une phrase avec un mot appris. Que vérifies-tu ?|le sens, les accords et la conjugaison|la couleur de l'encre et la marge;le nombre de virgules;l'ordre alphabétique des mots|Je me <b>relis</b> : sens, accords, conjugaison.
-|Tu dois employer « franchir, torrent, prudent » dans un même texte. Que faut-il surtout éviter ?|trois phrases sans lien entre elles|une histoire en montagne;des indices sur le sens des mots;un personnage principal|Un texte doit être <b>cohérent</b> : ses informations sont liées.
-|Quel texte emploie bien ensemble les mots « navire » et « tempête » ?|La tempête secoue le navire ; les marins ont peur.|Le navire est bleu. J'aime la tempête.;Une tempête est un navire calme.;Navire, tempête, marin, peur.|Les deux mots sont dans une situation <b>cohérente</b>, avec des indices.
-|Quel mot appris complète la phrase « Pour nous aider, chacun apporte un outil : quelle belle … ! » ?|entraide|rengaine;geôle;sécheresse|Indices : aider, chacun apporte → l'<b>entraide</b>.
-|Quel mot appris complète la phrase « Il pleure encore le départ de son ami : son … est immense. » ?|chagrin|courage;argument;sortilège|Indices : pleure, départ → le <b>chagrin</b>.
-|Quel mot appris complète la phrase « Rien ne bouge : l'animal reste parfaitement … . » ?|immobile|bruyant;téméraire;boueux|Indice : rien ne bouge → <b>immobile</b>.
-|« Pertinent » veut dire « qui convient tout à fait au sujet ». Quelle phrase emploie bien ce mot ?|Sa remarque pertinente nous aide à comprendre.|Sa remarque pertinente n'a aucun rapport avec nous.;Son manteau pertinent est trop grand.;Il court d'un pas pertinent.|Une remarque <b>pertinente</b> est utile et bien adaptée au sujet.
-|« Tarir » veut dire « cesser de couler ». Quelle phrase emploie bien ce verbe ?|Sans pluie, la source finit par tarir.|Après l'orage, le torrent va tarir et déborder.;Le soleil va tarir demain matin à l'est.;Je vais tarir mon cahier.|<b>Tarir</b> se dit d'une source, d'un puits, d'une rivière.
-|« Clamer » veut dire « dire très fort ». Quelle phrase emploie bien ce verbe ?|Il clame son innocence devant la foule.|Il clame un secret à voix basse.;Il clame la porte derrière lui.;Il clame en silence.|<b>Clamer</b> : exprimer avec force, à voix haute.
v|Que veut dire « respecter le sens d'un mot » dans une phrase ?|l'utiliser avec sa vraie signification|le placer toujours au début;le prononcer lentement;l'écrire en rouge|Respecter le <b>sens</b> : ne pas donner au mot une signification qu'il n'a pas.
v|Que veut dire « mobiliser son vocabulaire » ?|chercher et utiliser les mots que l'on connaît|apprendre une nouvelle langue avec un professeur;ranger ses livres;changer de sujet|<b>Mobiliser</b> : rassembler et utiliser ses connaissances.
v|Dans « Justifie ta réponse », que veut dire « justifier » ?|expliquer pourquoi elle est juste|la recopier proprement;la lire à un camarade;la changer|<b>Justifier</b> : donner les raisons de son choix.
v|On dit « enrichir son vocabulaire ». Que veut dire cette expression ?|apprendre de nouveaux mots|gagner de l'argent avec les mots;écrire plus vite;parler plus fort|<b>Enrichir</b> son vocabulaire : connaître et savoir utiliser davantage de mots.
`),
  // ───────────────────────── 08 · Les préfixes
  '08': lire(`
v|Où se place un préfixe dans un mot ?|au début|à la fin;au milieu;après un trait|Le <b>préfixe</b> se place avant le radical.
v|Dans « reconstruire », quel élément est le préfixe ?|re-|-ire;construire;con-|<b>re-</b> + construire → reconstruire.
v|Dans « impatient », quel est le radical ?|patient|im-;impatience;patte|im- + <b>patient</b> → impatient.
v|Comment appelle-t-on un mot formé en ajoutant un préfixe à un radical, comme « relire » ?|un mot dérivé|un mot simple;un mot générique;un synonyme|Un <b>mot dérivé</b> est formé par l'ajout d'un préfixe ou d'un suffixe à un radical.
v|Qu'appelle-t-on la « dérivation » en vocabulaire ?|former des mots avec des préfixes ou des suffixes|ranger des mots dans l'ordre alphabétique d'un livre;chercher le contraire d'un mot;conjuguer un verbe|La <b>dérivation</b> : procédé de formation de nouveaux mots par l'ajout de préfixes ou de suffixes.
v|Quel préfixe exprime la répétition, comme dans « lire de nouveau » ?|re-|pré-;dé-;co-|<b>re-</b> : de nouveau. Relire = lire de nouveau.
v|Que veut dire le préfixe « pré- » dans « préchauffer » ?|avant|après;trop;mal|<b>pré-</b> : avant. Préchauffer = chauffer à l'avance.
v|Que veut dire le préfixe « co- » dans « cohabiter » ?|ensemble|contre;sans;au-dessus|<b>co-</b> : ensemble, avec.
v|Que veut dire le préfixe « sur- » dans « surcharger » ?|trop|pas assez;de nouveau;sous|<b>sur-</b> : au-dessus ou excès. Surcharger = charger trop.
v|Que veut dire le préfixe « contre- » dans « contredire » ?|une opposition|une répétition;une absence;un excès|<b>contre-</b> : opposition. Contredire = dire le contraire.
v|Que veut dire le préfixe « dé- » dans « démonter » ?|l'action inverse|la répétition;l'excès;l'avance|<b>dé-</b> : action inverse. Démonter ↔ monter.
v|Que veut dire le préfixe « in- » dans « injuste » ?|le contraire|de nouveau;à l'intérieur;avant|<b>in-</b> exprime ici le contraire : qui n'est pas juste.
v|Que veut dire le préfixe « sous- » dans « sous-estimer » ?|pas assez|trop;ensemble;contre|<b>sous-</b> : en dessous, insuffisance. Sous-estimer = estimer moins que la vraie valeur.
v|Que veut dire le préfixe « mé- » dans « mécontent » ?|une idée négative|une idée de répétition;une idée de grandeur;une idée de temps|<b>mé-</b> : idée négative. Mécontent = pas content.
-|Le préfixe « in- » s'écrit « im- » dans « impossible ». Pourquoi ?|parce que « possible » commence par p|parce que « possible » est un adjectif;parce que le mot est long;parce que c'est un verbe|in- devient souvent <b>im-</b> devant m, b ou p.
-|Le préfixe « in- » s'écrit « il- » dans « illisible ». Pourquoi ?|parce que « lisible » commence par l|parce que « lisible » finit par e;parce que « il » est un pronom;parce que c'est un nom|in- devient <b>il-</b> devant l.
-|Le préfixe « in- » s'écrit « ir- » dans « irrégulier ». Pourquoi ?|parce que « régulier » commence par r|parce que « régulier » est masculin;parce que le mot finit par r;parce que c'est un adverbe|in- devient <b>ir-</b> devant r.
-|Quel préfixe ajouter à « visible » pour dire « que l'on ne peut pas voir » ?|in-|re-;pré-;co-|<b>in</b> + visible → invisible.
-|Quel préfixe ajouter à « coudre » pour dire « coudre de nouveau » ?|re-|dé-;in-;sur-|<b>re</b> + coudre → recoudre.
-|Quel préfixe ajouter à « coller » pour dire « enlever ce qui était collé » ?|dé-|re-;pré-;co-|<b>dé</b> + coller → décoller.
-|Quel préfixe ajouter à « voir » pour dire « voir à l'avance » ?|pré-|re-;sur-;dé-|<b>pré</b> + voir → prévoir.
-|Quel préfixe ajouter à « pilote » pour désigner celui qui pilote avec un autre ?|co-|re-;dé-;sous-|<b>co</b> + pilote → copilote.
-|Quel mot est bien orthographié et signifie « qui n'est pas lisible » ?|illisible|inlisible;ilisible;délisible|Devant l, le préfixe s'écrit <b>il-</b> : on entend un seul l, mais on en écrit deux.
-|Quel mot est bien orthographié et signifie « qui n'est pas responsable » ?|irresponsable|inresponsable;iresponsable;déresponsable|Devant r, le préfixe s'écrit <b>ir-</b> : deux r.
-|Quel mot est bien orthographié et signifie « qui n'est pas patient » ?|impatient|inpatient;dépatient;impassient|Devant p, le préfixe s'écrit <b>im-</b>.
-|Dans quel mot les lettres « re » forment-elles un préfixe ?|refaire|renard;requin;repas|<b>re</b> + faire. Dans « renard », re- n'est pas un préfixe.
-|Dans quel mot les lettres « in » forment-elles un préfixe ?|incapable|insecte;index;indien|<b>in</b> + capable. « Secte », « dex » et « dien » ne sont pas les radicaux de ces mots.
-|Dans quel mot les lettres « dé » forment-elles un préfixe ?|dégonfler|désert;déluge;désir|<b>dé</b> + gonfler : action inverse de gonfler.
-|Que veut dire le verbe « revendre » ?|vendre de nouveau|vendre trop cher;vendre avant les autres;refuser de vendre|<b>re-</b> : de nouveau. On vend ce que l'on avait acheté.
-|Que veut dire l'adjectif « surpeuplé » ?|qui a trop d'habitants|qui n'a aucun habitant;qui a de nouveaux habitants;qui est au-dessous d'une ville|<b>sur-</b> exprime l'excès.
-|Que veut dire le nom « préhistoire » ?|la période située avant l'histoire|la période la plus récente;une histoire drôle;une histoire racontée de nouveau|<b>pré-</b> : avant. L'histoire commence avec l'écriture.
-|Que veut dire l'adjectif « anormal » ?|qui n'est pas normal|qui est très normal;qui redevient normal;qui était normal avant|<b>a-</b> exprime l'absence ou le contraire.
-|Quand on ajoute un préfixe à un mot, qu'est-ce qui change ?|son sens|toujours sa classe grammaticale;toujours son genre;rien du tout|Le préfixe modifie le <b>sens</b>, mais conserve le plus souvent la classe grammaticale.
-|« Patient » est un adjectif. Quelle est la classe grammaticale de « impatient » ?|un adjectif|un nom propre;un verbe;un adverbe|Le préfixe conserve le plus souvent la <b>classe grammaticale</b>.
-|« Interdite par la loi » : quel adjectif formé avec un préfixe a ce sens ?|illégale|légale;légalement;relégale|<b>il</b> + légale → illégale.
-|« Le jardinier plante une nouvelle fois les arbres. » Quel verbe avec préfixe peut remplacer « plante une nouvelle fois » ?|replante|déplante;implante;surplante|<b>re-</b> : de nouveau → replante.
-|Tu as ajouté un préfixe à un mot. Que dois-tu vérifier ?|que le mot obtenu existe|que le mot est plus court;que le mot rime avec le radical;que le mot est au pluriel|Je vérifie que le mot construit <b>existe</b> et convient à la phrase.
-|Quel mot ne contient pas de préfixe ?|image|impoli;imprudent;immobile|Dans « image », « im » n'est pas un préfixe : « age » n'est pas le radical du mot.
-|Quel verbe exprime l'action inverse de « brancher » ?|débrancher|rebrancher;embrancher;surbrancher|<b>dé-</b> : action inverse.
-|Quel mot est construit avec deux préfixes ?|redéfaire|défaire;refaire;faire|<b>re-</b> + <b>dé-</b> + faire : défaire de nouveau.
`),
};
