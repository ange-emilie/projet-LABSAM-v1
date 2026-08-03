import { useState } from 'react';
import { db } from '../../data/db';
import { useAuth } from '../../context/AuthContext';
import EmptyState from '../../components/common/EmptyState';
import PublicationDetailModal from '../../components/common/PublicationDetailModal';

export default function Historique() {
  const { user } = useAuth();
  const [selected, setSelected] = useState(null);

  function getHistory() {
    return db
      .listHistory(user.id)
      .map((h) => ({ ...h, publication: db.findPublicationById(h.pubId) }))
      .filter((h) => h.publication);
  }

  const [items, setItems] = useState(getHistory);

  function refresh() {
    setItems(getHistory());
  }

  return (
    <>
      <div className="page-title">
        <h1>Historique</h1>
        <p>Toutes vos consultations et tous vos téléchargements, du plus récent au plus ancien.</p>
      </div>

      <div className="panel-card">
        {items.length === 0 ? (
          <EmptyState icon="fa-clock-rotate-left" title="Aucune activité" message="Consultez des documents pour voir votre historique ici." />
        ) : (
          items.map((item) => (
            <div className="history-item" key={item.id}>
              <div className="history-item-left">
                <span className={`history-type-icon ${item.type === 'telechargement' ? 'download' : ''}`}>
                  <i className={`fa-solid ${item.type === 'telechargement' ? 'fa-download' : 'fa-eye'}`}></i>
                </span>
                <div>
                  <div className="table-user-name" style={{ cursor: 'pointer' }} onClick={() => setSelected(item.publication)}>
                    {item.publication.titre}
                  </div>
                  <div className="table-user-email">{item.type === 'telechargement' ? 'Téléchargé' : 'Consulté'} · {item.publication.domaine}</div>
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
