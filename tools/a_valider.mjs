// Fabrique A-VALIDER-bonus.md : tout le contenu du Bonus rédigé pour l'application, à relire par l'enseignante.
import { writeFileSync } from 'node:fs';
import { LEXIQUE, avecDet } from '../public/js/content/lexique.js';
import { LISTES } from '../public/js/content/corpus.js';
import { SITUATIONS, REGISTRES } from '../public/js/content/situations.js';
const v = (a) => a.join(', ') || '–';
let s = '# Bonus : contenus à valider\n\nRédigés pour l\'application (rien ne vient mot pour mot de vos documents). Pour corriger : `public/js/content/lexique.js` et `situations.js`, puis `npm test`.\n';
for (const l of LISTES) {
  s += `\n## Liste ${l.id} – ${l.titre}\n\n| Mot | Définition | Phrase dictée | Synonymes | Antonymes | Famille | Sens figuré | Chapitres |\n|---|---|---|---|---|---|---|---|\n`;
  for (const e of LEXIQUE.filter((x) => x.liste === l.id)) s += `| **${avecDet(e)}**${e.variante ? ` (${e.variante})` : ''}${e.homophone ? ' ᴴ' : ''} | ${e.def}${e.sens ? `. *${e.sens}*` : ''} | ${e.phrase} | ${v(e.syn)} | ${v(e.ant)} | ${v(e.fam)} | ${e.fig || '–'} | ${v(e.ch)} |\n`;
  s += '\n**Situations d\'écriture**\n\n';
  for (const t of SITUATIONS.filter((x) => x.home === l.id)) s += `- *${t.type}* (${t.registres.map((g) => REGISTRES[g]).join(', ')}) : ${t.texte} — se combine avec les listes ${t.autres.join(', ')} ; mots écartés : ${v(t.sans)}.\n`;
}
writeFileSync(new URL('../A-VALIDER-bonus.md', import.meta.url), `${s}\nᴴ : homophone, la phrase est toujours dictée.\n`);
console.log('✓ A-VALIDER-bonus.md');
