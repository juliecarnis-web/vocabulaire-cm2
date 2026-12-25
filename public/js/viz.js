// Visuels du vocabulaire : phrase ou mots encadrés, arbre des catégories, boîtes emboîtées, éventail de sens.
import { esc } from './lib.js';

export const phraseViz = ({ html, caption = '' }) => `<figure class="sentence-viz">${html}${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;
export function renderViz(spec) {
  if (spec.t === 'phrase') return phraseViz(spec);
  if (spec.t === 'html') return spec.html;
  return '';
}
export const renderVizList = (list) => (list || []).map((v) => `<div class="viz">${renderViz(v)}</div>`).join('');

// ───── Illustrations (public/assets/img/*.webp, découpées dans les fiches de l'enseignante) ─────
/** Adresse d'une illustration ; dans l'aperçu en un seul fichier, les images sont incluses (globalThis.__IMG). */
export const imgUrl = (nom) => globalThis.__IMG?.[nom] ?? `assets/img/${nom}.webp`;
export const img = (nom, alt = '') => `<img src="${imgUrl(nom)}" alt="${alt}" loading="lazy" decoding="async">`;
