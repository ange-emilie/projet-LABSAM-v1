import { TYPES_DOCUMENT } from '../data/seedPublications';

/**
 * Recherche texte simple mais réelle sur les publications publiées :
 * titre, résumé, mots-clés, domaine, type de document et nom d'auteur.
 */
export function searchPublications(publications, query, findUserById) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return publications;

  return publications.filter((p) => {
    const author = findUserById ? findUserById(p.auteurId) : null;
    const authorName = author ? `${author.prenom} ${author.nom}`.toLowerCase() : '';
    const typeLabel = (TYPES_DOCUMENT[p.type]?.label || '').toLowerCase();
    const haystack = [
      p.titre,
      p.resume,
      p.domaine,
      typeLabel,
      authorName,
      ...(p.motsCles || []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
