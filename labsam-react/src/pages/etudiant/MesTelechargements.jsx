import { useState } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../../data/db';
import { useAuth } from '../../context/AuthContext';
import EmptyState from '../../components/common/EmptyState';
import PublicationDetailModal from '../../components/common/PublicationDetailModal';

export default function MesTelechargements() {
  const { user } = useAuth();
  const [selected, setSelected] = useState(null);

  function getDownloads() {
    const history = db.listHistory(user.id).filter((h) => h.type === 'telechargement');
    return history.map((h) => ({ ...h, publication: db.findPublicationById(h.pubId) })).filter((h) => h.publication);
  }

  const [items, setItems] = useState(getDownloads);

  function refresh() {
    setItems(getDownloads());
  }

  return (
    <>
      <div className="page-title">
        <h1>Mes téléchargements</h1>
        <p>Historique des documents que vous avez téléchargés.</p>
      </div>

      <div className="panel-card">
        {items.length === 0 ? (
          <EmptyState
            icon="fa-download"
            title="Aucun téléchargement"
            message="Vos téléchargements apparaîtront ici."
            action={
              <Link to="/etudiant/recherche" className="btn btn-primary btn-sm">
                <i className="fa-solid fa-magnifying-glass"></i> Rechercher des documents
              </Link>
            }
          />
        ) : (
          items.map((item) => (
            <div className="history-item" key={item.id}>
              <div className="history-item-left">
                <span className="history-type-icon download">
                  <i className="fa-solid fa-download"></i>
                </span>
                <div>
                  <div className="table-user-name" style={{ cursor: 'pointer' }} onClick={() => setSelected(item.publication)}>
                    {item.publication.titre}
                  </div>
                  <div className="table-user-email">{item.publication.domaine}</div>
                </div>
              </div>
              <span className="activity-time">{formatDate(item.date)}</span>
            </div>
          ))
        )}
      </div>

      <PublicationDetailModal publication={selected} userId={user.id} onClose={() => setSelected(null)} onChanged={refresh} />
    </>
  );
}

function formatDate(value) {
  try {
    return new Date(value).toLocaleString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return value;
  }
}
