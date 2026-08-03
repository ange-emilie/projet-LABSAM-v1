import { useState } from 'react';
import { db } from '../../data/db';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import PublicationDetailModal from '../../components/common/PublicationDetailModal';

export default function EtudiantCollections() {
  const { user } = useAuth();
  const toast = useToast();
  const [collections, setCollections] = useState(() => db.listCollections());
  const [followed, setFollowed] = useState(() => db.listFollowedCollectionIds(user.id));
  const [viewingCollection, setViewingCollection] = useState(null);
  const [viewingDoc, setViewingDoc] = useState(null);
  const [onlyFollowed, setOnlyFollowed] = useState(false);

  function refresh() {
    setCollections(db.listCollections());
    setFollowed(db.listFollowedCollectionIds(user.id));
  }

  function handleToggleFollow(collectionId) {
    const nowFollowing = db.toggleFollowCollection(user.id, collectionId);
    setFollowed(db.listFollowedCollectionIds(user.id));
    toast.success(nowFollowing ? 'Collection suivie.' : 'Collection retirée de vos suivis.');
  }

  const visible = onlyFollowed ? collections.filter((c) => followed.includes(c.id)) : collections;

  function docsOf(collection) {
    return collection.documentIds.map((id) => db.findPublicationById(id)).filter((d) => d && d.statut === 'valide');
  }

  return (
    <>
      <div className="page-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h1>Collections suivies</h1>
          <p>Suivez des collections thématiques pour retrouver facilement leurs nouveaux documents.</p>
        </div>
        <button className={`btn ${onlyFollowed ? 'btn-primary' : 'btn-outline'} btn-sm`} onClick={() => setOnlyFollowed((v) => !v)}>
          <i className="fa-solid fa-star"></i> {onlyFollowed ? 'Toutes les collections' : 'Mes suivis uniquement'}
        </button>
      </div>

      {visible.length === 0 ? (
        <EmptyState icon="fa-book" title={onlyFollowed ? 'Aucune collection suivie' : 'Aucune collection disponible'} />
      ) : (
        <div className="doc-grid">
          {visible.map((c) => {
            const isFollowing = followed.includes(c.id);
            const docCount = docsOf(c).length;
            return (
              <div className="doc-card" key={c.id}>
                <div className="doc-card-top">
                  <span className="doc-card-title" onClick={() => setViewingCollection(c)}>
                    <i className={`fa-solid ${c.icone}`} style={{ marginRight: 8, color: 'var(--color-primary)' }}></i>
                    {c.nom}
                  </span>
                  <button className={`fav-btn ${isFollowing ? 'active' : ''}`} onClick={() => handleToggleFollow(c.id)} title={isFollowing ? 'Ne plus suivre' : 'Suivre'}>
                    <i className={`fa-${isFollowing ? 'solid' : 'regular'} fa-star`}></i>
                  </button>
                </div>
                <p className="doc-card-excerpt">{c.description}</p>
                <div className="doc-card-meta">
                  <span>{docCount} document(s) publié(s)</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={!!viewingCollection} onClose={() => setViewingCollection(null)} title={viewingCollection?.nom || 'Collection'} width={560}>
        {viewingCollection && docsOf(viewingCollection).length === 0 ? (
          <EmptyState icon="fa-file-circle-question" title="Aucun document" message="Cette collection ne contient pas encore de document publié." />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {viewingCollection &&
              docsOf(viewingCollection).map((p) => (
                <div
                  key={p.id}
                  className="history-item"
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    setViewingDoc(p);
                  }}
                >
                  <div className="history-item-left">
                    <span className="history-type-icon">
                      <i className="fa-solid fa-file-lines"></i>
                    </span>
                    <div>
                      <div className="table-user-name">{p.titre}</div>
                      <div className="table-user-email">{p.domaine}</div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </Modal>

      <PublicationDetailModal publication={viewingDoc} userId={user.id} onClose={() => setViewingDoc(null)} onChanged={refresh} />
    </>
  );
}
