import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { db } from '../../data/db';
import { searchPublications } from '../../utils/search';
import PublicDocCard from '../../components/common/PublicDocCard';
import PublicDocPreviewModal from '../../components/common/PublicDocPreviewModal';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';

const PAGE_SIZE = 6;

export default function ResultatsRecherche() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const [query, setQuery] = useState(q);
  const [page, setPage] = useState(1);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    setQuery(q);
    setPage(1);
  }, [q]);

  const publications = useMemo(() => db.listPublications().filter((p) => p.statut === 'valide'), []);
  const results = useMemo(() => searchPublications(publications, q, (id) => db.findUserById(id)), [publications, q]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const paged = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function authorName(id) {
    const u = db.findUserById(id);
    return u ? `${u.prenom} ${u.nom}` : null;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setParams(query ? { q: query } : {});
  }

  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Recherche</span>
          <h2>Résultats de recherche</h2>
          <p>{q ? <>Résultats pour « <strong>{q}</strong> »</> : 'Saisissez un terme pour lancer une recherche.'}</p>
        </div>

        <form className="library-search" style={{ maxWidth: 560, margin: '0 auto var(--spacing-xl)' }} onSubmit={handleSubmit}>
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            placeholder="Document, auteur, mémoire, thèse, rapport, mot-clé..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-sm">
            Rechercher
          </button>
        </form>

        {!q ? (
          <EmptyState icon="fa-magnifying-glass" title="Aucune recherche en cours" />
        ) : results.length === 0 ? (
          <EmptyState icon="fa-circle-question" title="Aucun résultat" message={`Rien ne correspond à « ${q} ». Essayez d'autres mots-clés.`} />
        ) : (
          <>
            <p className="library-results-count">
              {results.length} résultat{results.length !== 1 ? 's' : ''}
            </p>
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
