#!/usr/bin/env python3
"""Fabrique les sons manquants de public/audio/femme/ (voir README.md de ce dossier). Supprimez un .mp3 pour le refaire."""
import json, os, re, subprocess, sys
import numpy as np, sherpa_onnx as S, soundfile as sf
D, MOTS = sys.argv[1:3]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/audio/femme'); os.makedirs(OUT, exist_ok=True)
f = lambda x: next(f'{D}/{y}' for y in sorted(os.listdir(D)) if x in y)
tts = S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(supertonic=S.OfflineTtsSupertonicModelConfig(duration_predictor=f('duration'), text_encoder=f('text_encoder'), vector_estimator=f('vector'), vocoder=f('vocoder'), tts_json=f('tts.json'), unicode_indexer=f('unicode'), voice_style=f('voice')))))
# Le moteur lit « -er » comme « ère » : prononciation.json donne, pour chaque mot, le texte à lui faire lire et la vitesse.
PRON = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'prononciation.json')))
MOTS = json.load(open(MOTS)); ER = [e['m'].split()[-1] for e in MOTS if e['v'] and e['m'].endswith('er')]
def phrase(p):
    for v in ER: p = re.sub(rf'\b{v}\b', v[:-2] + 'é', p)
    return p.replace('loyal', 'loi-yal').replace('porte-voix', 'porteu voix').replace("l'ouïe", 'louis').replace('boueux', 'bou-eux').replace('franc-parler', 'fran-parlé').replace('sussuré', 'suçuré').replace('susurré', 'suçuré').replace('énigme', 'énigg-me').replace("l'innocence", 'linossance').replace('aquatique', 'acouatique')
for e in MOTS:
    mot, vit = PRON.get(e['m'], [e['m'][0].upper() + e['m'][1:] + '.', .88])
    for k, texte, vitesse in (('m', mot, vit), ('p', phrase(e['p']), .95)):
        but = f"{OUT}/{e['f']}-{k}.mp3"
        if os.path.exists(but): continue
        g = S.GenerationConfig(); g.sid, g.speed, g.num_steps, g.extra = 1, vitesse, 12, {'lang': 'fr'}
        a = tts.generate(texte, g); x = np.array(a.samples, dtype='float32'); i = np.where(np.abs(x) > .012)[0]
        x = x[max(0, i[0] - int(.08 * a.sample_rate)):i[-1] + int(.18 * a.sample_rate)]
        sf.write('/tmp/voix.wav', x, a.sample_rate)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/voix.wav', '-af', 'highpass=f=70,loudnorm=I=-15:TP=-1.5:LRA=7', '-ac', '1', '-ar', '24000', '-b:a', '48k', but], check=True); print(but)
