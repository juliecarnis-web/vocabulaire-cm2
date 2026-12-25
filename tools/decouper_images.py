#!/usr/bin/env python3
"""Découpe les illustrations dans les fiches et les mémos de l'enseignante → public/assets/img/*.webp
   python3 tools/decouper_images.py DOSSIER_DES_FICHES     (nécessite Pillow)"""
import sys, os
from PIL import Image, ImageChops
SRC = sys.argv[1]; OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'assets', 'img'); os.makedirs(OUT, exist_ok=True)
F = {  # fichier source : (échelle des coordonnées, { nom : (gauche, haut, droite, bas) })
 '9ef812a3': (1, {'eleve-00': (22,70,235,259), 'boussole': (958,453,1074,573), 'extenue': (858,590,1079,687), 'telescope': (482,978,706,1145)}),
 '2013e202': (1, {'eleve-01': (25,70,250,258), 'merle': (448,425,536,501), 'hirondelle': (588,425,702,500), 'mesange': (756,424,864,501), 'aigle': (912,418,1058,501), 'femur': (898,1038,948,1156), 'tibia': (950,1054,1002,1156), 'humerus': (1016,1054,1066,1156)}),
 'ff28f997': (1, {'eleve-02': (22,68,262,257), 'pont': (803,924,1087,1150)}),
 '8b97e6c9': (1, {'eleve-03': (35,70,262,257), 'porte-ouverte': (368,606,453,692), 'porte-fermee': (457,606,546,692), 'soleil': (952,574,1018,636), 'nuage': (1019,584,1087,628), 'conteur': (890,985,1093,1202)}),
 '39badb17': (1, {'eleve-04': (50,58,282,264), 'livre': (955,492,1072,570), 'jumelles': (896,984,1080,1088)}),
 '5c06fde6': (1, {'eleve-05': (40,70,290,295), 'rayon-soleil': (406,405,599,535), 'rayon-roue': (642,405,818,535), 'rayon-magasin': (844,405,1034,535), 'journaliste': (926,880,1052,1055)}),
 'cd925e00': (1, {'eleve-06': (50,52,278,251), 'scientifique': (922,1004,1050,1166)}),
 '5ea78c0e': (1, {'eleve-07': (30,14,218,213), 'cavalier': (893,860,1018,1022), 'passif': (388,298,602,425), 'actif': (728,293,986,425)}),
 '2110d4f2': (1, {'eleve-08': (80,78,270,263), 'juge': (924,1064,1022,1160)}),
 'af168c48': (1.527, {'eleve-09': (40,20,405,333), 'princesse': (1384,1600,1535,1748)}),
 'd3f7a6df': (1.527, {'eleve-10': (12,4,345,335), 'loup': (530,512,756,670), 'lecteur': (1015,512,1226,670), 'tendre-main': (536,1097,960,1225), 'aider': (1032,1094,1495,1229)}),
 'ef57756b': (1.527, {'eleve-11': (18,12,332,277), 'reg-familier': (490,517,828,707), 'reg-courant': (863,507,1193,707), 'reg-soutenu': (1222,507,1570,707), 'oasis': (1264,1630,1583,1768)}),
 '7f8d549e': (1, {'eleve-12': (8,4,232,166), 'roi': (864,1046,1032,1143)}),
 '6ff2f073': (1, {'eleve-13': (25,4,232,168), 'portefeuille': (378,400,485,486), 'cerf-volant': (590,395,728,473), 'pomme-de-terre': (838,397,986,473), 'rouge-gorge': (694,564,792,656), 'arc-en-ciel': (917,1112,1029,1192)}),
 '902ad6fd': (1, {'chene': (632,268,804,366), 'bouleau': (884,268,1026,370), 'hetre': (1100,270,1256,366), 'erable': (1350,264,1494,368), 'marteau': (584,770,746,996), 'violon': (704,694,896,1002)}),
 '3f5df3d7': (1, {'fleur': (574,120,814,251), 'marcher': (872,117,1150,250), 'maison': (1208,120,1500,250), 'tissu': (456,485,596,577), 'climat': (797,485,947,577), 'regard': (1162,485,1308,577), 'chevalier': (10,750,256,1008)}),
 '6c74723e': (1, {'sentier-etroit': (658,675,1048,922), 'sentier-large': (1074,675,1498,918)}),
 '19145081': (1, {'jardinier': (18,238,346,451), 'fleurs': (768,244,1068,448), 'chanteur': (760,752,1030,924), 'champ': (1084,762,1446,924)}),
 'f71d3457': (1, {'bouton-rose': (124,228,436,484), 'bouton-chemise': (590,270,980,476), 'bouton-sonnette': (1120,246,1506,478)}),
 '89af8abe': (1, {'randonneurs': (962,284,1524,826)}),
 'f67b1816': (1, {'mur': (1128,85,1626,308), 'planter': (1114,705,1622,946)}),
 'b5a502fe': (1, {'pont-fragile': (984,301,1608,528)}),
 'f9cad339': (1, {'glace-propre': (97,230,723,488), 'glace-figure': (900,230,1590,483)}),
 'cce4f477': (1, {'fringuer': (23,255,581,449), 'habiller': (624,255,1151,449), 'vetir': (1195,255,1754,449)}),
 '633347f5': (1, {'riviere': (866,122,1576,382)}),
 '63d2d304': (1, {'chou-fleur': (1344,72,1536,212), 'jardinier-2': (490,82,804,292), 'microscope': (46,588,162,734), 'poisson-chat': (848,366,1622,548)}),
}
# Zones effacées (textes voisins du dessin sur la fiche), mêmes coordonnées que ci-dessus.
GOMME = {
 'aigle': [(970,416,1002,435)], 'merle': [(460,424,492,437)], 'hirondelle': [(628,424,658,437)], 'mesange': [(796,423,828,437)],
 'boussole': [(956,453,1008,469)], 'chevalier': [(205,750,256,800),(245,800,256,918)], 'chou-fleur': [(1474,186,1536,212)],
 'conteur': [(890,985,976,1012),(890,1046,940,1074)], 'eleve-00': [(218,70,236,150)], 'eleve-01': [(193,70,250,149)], 'eleve-02': [(213,68,262,149)], 'eleve-03': [(213,70,262,149)], 'eleve-09': [(362,20,405,195)],
 'extenue': [(858,588,956,604),(858,588,911,668)], 'jardinier-2': [(490,128,543,170)], 'journaliste': [(926,886,950,928),(926,1012,943,1034)],
 'jumelles': [(896,984,912,1006)], 'lecteur': [(1198,530,1226,576)], 'livre': [(1028,488,1072,503),(955,488,978,507),(955,562,1040,570)], 'loup': [(701,530,756,572),(730,595,756,632)],
 'marteau': [(700,838,746,996)], 'oasis': [(1264,1630,1476,1661)], 'planter': [(1114,765,1272,806),(1114,806,1262,828)],
 'pont': [(803,924,944,976),(803,976,872,1010),(803,1010,866,1034)], 'princesse': [(1384,1600,1413,1696)], 'riviere': [(866,178,909,208)],
 'violon': [(704,722,806,762),(704,788,744,840),(704,694,760,724)],
}
for f, (k, d) in F.items():
    src = [x for x in os.listdir(SRC) if x.startswith(f)][0]
    im = Image.open(os.path.join(SRC, src)).convert('RGBA'); bg = Image.new('RGBA', im.size, 'white'); im = Image.alpha_composite(bg, im).convert('RGB')
    for n, b in d.items():
        src2 = im.copy()
        for g in GOMME.get(n, []): src2.paste((255, 255, 255), [round(v * k) for v in g])
        c = src2.crop([round(v * k) for v in b])
        # Enlève la marge blanche autour du dessin
        m = ImageChops.difference(c, Image.new('RGB', c.size, 'white')).convert('L').point(lambda v: 255 if v > 22 else 0).getbbox()
        if m: c = c.crop(m)
        c.thumbnail((460, 340), Image.LANCZOS); c.save(os.path.join(OUT, n + '.webp'), quality=84, method=6)
