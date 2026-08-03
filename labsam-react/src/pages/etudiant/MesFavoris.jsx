import { useState } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../../data/db';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import EmptyState from '../../components/common/EmptyState';
import PublicationDetailModal from '../../components/common/PublicationDetailModal';

export default function MesFavoris() {
  const { user } = useAuth();
  const toast = useToast();
  const [selected, setSelected] = useState(null);

  function getFavPublications() {
    const ids = db.listFavoriteIds(user.id);
    return ids.map((id) => db.findPublicationById(id)).filter(Boolean);
  }

  const [publications, setPublications] = useState(getFavPublications);

  function refresh() {
    setPublications(getFavPublications());
  }

  function removeFav(e, pubId) {
    e.stopPropagation();
    db.toggleFavorite(user.id, pubId);
    toast.info('Retiré des favoris.');
    refresh();
  }

  return (
    <>
      <div className="page-title">
        <h1>Mes favoris</h1>
        <p>Les documents que vous avez enregistrés pour les retrouver facilement.</p>
      </div>

      {publications.length === 0 ? (
        <EmptyState
          icon="fa-star"
          title="Aucun favori"
          message="Ajoutez des documents à vos favoris depuis la recherche."
          action={
            <Link to="/etudiant/recherche" className="btn btn-primary btn-sm">
              <i className="fa-solid fa-magnifying-glass"></i> Rechercher des documents
            </Link>
          }
        />
      ) : (
        <div className="doc-grid">
          {publications.map((p) => (
            <div className="doc-card" key={p.id}>
              <div className="doc-card-top">
                <span className="doc-card-title" onClick={() => setSelected(p)}>
                  {p.titre}
                </span>
                <button className="fav-btn active" onClick={(e) => removeFav(e, p.id)} title="Retirer des favoris">
                  <i className="fa-solid fa-star"></i>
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
