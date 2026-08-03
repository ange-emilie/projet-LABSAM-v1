import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { db } from '../../data/db';
import { TYPE_LIST } from '../../data/seedPublications';
import { searchPublications } from '../../utils/search';
import PublicDocCard from '../../components/common/PublicDocCard';
import PublicDocPreviewModal from '../../components/common/PublicDocPreviewModal';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';

const PAGE_SIZE = 6;

export default function Bibliotheque() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [categorie, setCategorie] = useState(params.get('categorie') || '');
  const [auteur, setAuteur] = useState('');
  const [annee, setAnnee] = useState('');
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  const [preview, setPreview] = useState(null);

  const categories = db.listCategories();
  const publications = useMemo(() => db.listPublications().filter((p) => p.statut === 'valide'), []);

  const authors = useMemo(() => {
    const ids = [...new Set(publications.map((p) => p.auteurId))];
    return ids
      .map((id) => db.findUserById(id))
      .filter(Boolean)
      .map((u) => ({ id: u.id, name: `${u.prenom} ${u.nom}` }));
  }, [publications]);

  const years = useMemo(() => {
    const set = new Set(publications.map((p) => p.dateDepot?.slice(0, 4)).filter(Boolean));
    return [...set].sort((a, b) => b - a);
  }, [publications]);

  // Garde l'URL synchronisée avec la recherche texte / catégorie (partage de lien possible)
  useEffect(() => {
    const next = {};
    if (query) next.q = query;
    if (categorie) next.categorie = categorie;
    setParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, categorie]);

  const filtered = useMemo(() => {
    let list = searchPublications(publications, query, (id) => db.findUserById(id));
    if (categorie) list = list.filter((p) => p.domaine === categorie);
    if (auteur) list = list.filter((p) => p.auteurId === auteur);
    if (annee) list = list.filter((p) => p.dateDepot?.startsWith(annee));
    if (type) list = list.filter((p) => p.type === type);
    return list;
  }, [publications, query, categorie, auteur, annee, type]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [query, categorie, auteur, annee, type]);

  function authorName(id) {
    const u = db.findUserById(id);
    return u ? `${u.prenom} ${u.nom}` : null;
  }

  function resetFilters() {
    setQuery('');
    setCategorie('');
    setAuteur('');
    setAnnee('');
    setType('');
  }

  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Bibliothèque</span>
          <h2>Explorez le fonds documentaire du LABSAM</h2>
          <p>Recherchez parmi les publications validées : articles, mémoires, thèses et rapports.</p>
        </div>

        <div className="library-toolbar">
          <div className="library-search">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input
              type="text"
              placeholder="Rechercher un document, un auteur, un mot-clé..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button className="icon-btn" onClick={() => setQuery('')} title="Effacer">
                <i className="fa-solid fa-xmark"></i>
              </button>
            )}
          </div>
          <div className="library-filters">
            <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
              <option value="">Toutes les catégories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.nom}>
                  {c.nom}
                </option>
              ))}
            </select>
            <select value={auteur} onChange={(e) => setAuteur(e.target.value)}>
              <option value="">Tous les auteurs</option>
              {authors.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
            <select value={annee} onChange={(e) => setAnnee(e.target.value)}>
              <option value="">Toutes les années</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">Tous les types</option>
              {TYPE_LIST.map((t) => (
                <option key={t.key} value={t.key}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="library-results-count">
          {filtered.length} document{filtered.length !== 1 ? 's' : ''} trouvé{filtered.length !== 1 ? 's' : ''}
        </p>

        {filtered.length === 0 ? (
          <EmptyState
            icon="fa-book-open"
            title="Aucun document trouvé"
            message="Essayez d'autres mots-clés ou réinitialisez les filtres."
            action={
              <button className="btn btn-primary btn-sm" onClick={resetFilters}>
                Réinitialiser les filtres
              </button>
            }
          />
        ) : (
          <>
            <div className="doc-grid">
              {paged.map((p) => (
                <PublicDocCard key={p.id} publication={p} authorName={authorName(p.auteurId)} onPreview={setPreview} />
              ))}
            </div>
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </>
        )}
      </div>

      <PublicDocPreviewModal publication={preview} authorName={preview ? authorName(preview.auteurId) : null} onClose={() => setPreview(null)} />
    </section>
  );
}
