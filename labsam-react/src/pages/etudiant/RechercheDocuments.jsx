import { useMemo, useState } from 'react';
import { db } from '../../data/db';
import { useAuth } from '../../context/AuthContext';
import EmptyState from '../../components/common/EmptyState';
import PublicationDetailModal from '../../components/common/PublicationDetailModal';

export default function RechercheDocuments() {
  const { user } = useAuth();
  const categories = db.listCategories();
  const [query, setQuery] = useState('');
  const [domaine, setDomaine] = useState('');
  const [publications, setPublications] = useState(() => db.listPublications().filter((p) => p.statut === 'valide'));
  const [favorites, setFavorites] = useState(() => db.listFavoriteIds(user.id));
  const [selected, setSelected] = useState(null);

  function refresh() {
    setPublications(db.listPublications().filter((p) => p.statut === 'valide'));
    setFavorites(db.listFavoriteIds(user.id));
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((p) => {
      const matchesQuery =
        !q ||
        p.titre.toLowerCase().includes(q) ||
        p.resume.toLowerCase().includes(q) ||
        (p.motsCles || []).some((m) => m.toLowerCase().includes(q));
      const matchesDomaine = !domaine || p.domaine === domaine;
      return matchesQuery && matchesDomaine;
    });
  }, [publications, query, domaine]);

  function toggleFavQuick(e, pubId) {
    e.stopPropagation();
    db.toggleFavorite(user.id, pubId);
    setFavorites(db.listFavoriteIds(user.id));
  }

  return (
    <>
      <div className="page-title">
        <h1>Rechercher un document</h1>
        <p>Parcourez les {publications.length} publications validées de la bibliothèque LABSAM.</p>
      </div>

      <div className="search-filters">
        <div className="toolbar-search" style={{ flex: 2, minWidth: 260 }}>
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder="Titre, mot-clé, résumé..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select value={domaine} onChange={(e) => setDomaine(e.target.value)}>
          <option value="">Tous les domaines</option>
          {categories.map((d) => (
            <option key={d.id} value={d.nom}>
              {d.nom}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="fa-file-circle-question" title="Aucun résultat" message="Essayez d'autres mots-clés ou un autre domaine." />
      ) : (
        <div className="doc-grid">
          {filtered.map((p) => (
            <div className="doc-card" key={p.id}>
              <div className="doc-card-top">
                <span className="doc-card-title" onClick={() => setSelected(p)}>
                  {p.titre}
                </span>
                <button
                  className={`fav-btn ${favorites.includes(p.id) ? 'active' : ''}`}
                  onClick={(e) => toggleFavQuick(e, p.id)}
                  title="Ajouter / retirer des favoris"
                >
                  <i className={`fa-${favorites.includes(p.id) ? 'solid' : 'regular'} fa-star`}></i>
                </button>
              </div>
              <p className="doc-card-excerpt">{p.resume}</p>
              <div className="doc-card-meta">
                <span>{p.domaine}</span>
                <span>
                  <i className="fa-solid fa-eye"></i> {p.vues} · <i className="fa-solid fa-download"></i> {p.telechargements}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <PublicationDetailModal publication={selected} userId={user.id} onClose={() => setSelected(null)} onChanged={refresh} />
    </>
  );
}
