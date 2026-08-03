import { useMemo, useState } from 'react';
import { db } from '../../data/db';
import { useAuth } from '../../context/AuthContext';
import EmptyState from '../../components/common/EmptyState';
import PublicationDetailModal from '../../components/common/PublicationDetailModal';

export default function ChercheurFavoris() {
  const { user } = useAuth();
  const [tab, setTab] = useState('favoris');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const [publications, setPublications] = useState(() => db.listPublications().filter((p) => p.statut === 'valide'));
  const [favorites, setFavorites] = useState(() => db.listFavoriteIds(user.id));

  function refresh() {
    setPublications(db.listPublications().filter((p) => p.statut === 'valide'));
    setFavorites(db.listFavoriteIds(user.id));
  }

  function toggleFav(e, pubId) {
    e.stopPropagation();
    db.toggleFavorite(user.id, pubId);
    setFavorites(db.listFavoriteIds(user.id));
  }

  const favoritePublications = useMemo(
    () => favorites.map((id) => db.findPublicationById(id)).filter(Boolean),
    [favorites]
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return publications;
    return publications.filter(
      (p) =>
        p.titre.toLowerCase().includes(q) ||
        p.resume.toLowerCase().includes(q) ||
        (p.motsCles || []).some((m) => m.toLowerCase().includes(q))
    );
  }, [publications, query]);

  const visible = tab === 'favoris' ? favoritePublications : searchResults;

  return (
    <>
      <div className="page-title">
        <h1>Mes favoris</h1>
        <p>Parcourez les travaux publiés par vos pairs et gardez une trace de ceux qui vous intéressent.</p>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'favoris' ? 'active' : ''}`} onClick={() => setTab('favoris')}>
          Mes favoris ({favoritePublications.length})
        </button>
        <button className={`tab-btn ${tab === 'parcourir' ? 'active' : ''}`} onClick={() => setTab('parcourir')}>
          Parcourir la bibliothèque
        </button>
      </div>

      {tab === 'parcourir' && (
        <div className="toolbar-search" style={{ maxWidth: 420, marginBottom: 'var(--spacing-md)' }}>
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder="Titre, mot-clé, résumé..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      )}

      {visible.length === 0 ? (
        <EmptyState
          icon={tab === 'favoris' ? 'fa-star' : 'fa-file-circle-question'}
          title={tab === 'favoris' ? 'Aucun favori' : 'Aucun résultat'}
          message={tab === 'favoris' ? "Ajoutez des publications à vos favoris depuis l'onglet « Parcourir la bibliothèque »." : "Essayez d'autres mots-clés."}
        />
      ) : (
        <div className="doc-grid">
          {visible.map((p) => (
            <div className="doc-card" key={p.id}>
              <div className="doc-card-top">
                <span className="doc-card-title" onClick={() => setSelected(p)}>
                  {p.titre}
                </span>
                <button
                  className={`fav-btn ${favorites.includes(p.id) ? 'active' : ''}`}
                  onClick={(e) => toggleFav(e, p.id)}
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
