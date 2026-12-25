# Voix de la dictée
Les 400 sons de `public/audio/femme/` (un par mot, un par phrase) sont fabriqués à l'avance, une seule fois. L'application ne contacte aucun service : elle lit ces fichiers.

Voix de synthèse : Supertonic 3 (Supertone, licence OpenRAIL-M), voix n° 1, avec sherpa-onnx 1.12.40. Volume égalisé, 24 kHz, 48 kbit/s.

Refaire les sons après un changement de mot ou de phrase dans `lexique.js` (ordinateur avec Python et ffmpeg) :
1. `pip install sherpa-onnx==1.12.40 soundfile numpy`
2. télécharger et décompresser `sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2` (GitHub, k2-fsa/sherpa-onnx, version « tts-models ») ;
3. `node tools/voix/liste.mjs > mots.json`, puis `python3 tools/voix/fabriquer.py DOSSIER_DU_MODELE mots.json`.

Pour utiliser votre propre voix : remplacez les fichiers `.mp3` en gardant leur nom (`courage-m.mp3` = le mot, `courage-p.mp3` = la phrase).
