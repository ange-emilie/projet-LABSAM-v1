import { useState } from 'react';
import { db } from '../../data/db';
import Modal from '../../components/common/Modal';
import PublicDocPreviewModal from '../../components/common/PublicDocPreviewModal';
import EmptyState from '../../components/common/EmptyState';

export default function ExplorerCollections() {
  const collections = db.listCollections();
  const [viewing, setViewing] = useState(null);
  const [preview, setPreview] = useState(null);

  function docsOf(collection) {
    return collection.documentIds.map((id) => db.findPublicationById(id)).filter((d) => d && d.statut === 'valide');
  }

  function authorName(id) {
    const u = db.findUserById(id);
    return u ? `${u.prenom} ${u.nom}` : null;
  }

  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Collections</span>
          <h2>Explorer les collections</h2>
          <p>Des regroupements thématiques de publications, constitués par les bibliothécaires du LABSAM.</p>
        </div>

        {collections.length === 0 ? (
          <EmptyState icon="fa-book" title="Aucune collection disponible" />
        ) : (
          <div className="cards-grid-4">
            {collections.map((c) => (
              <article className="info-card" key={c.id}>
                <div className="info-card-icon accent">
                  <i className={`fa-solid ${c.icone}`}></i>
                </div>
                <h4>{c.nom}</h4>
                <p>{c.description}</p>
                <div style={{ marginTop: 14 }}>
                  <button className="btn btn-outline btn-sm" onClick={() => setViewing(c)}>
                    Voir les documents ({docsOf(c).length}) <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing?.nom || 'Collection'} width={560}>
        {viewing && docsOf(viewing).length === 0 ? (
          <EmptyState icon="fa-file-circle-question" title="Aucun document" message="Cette collection ne contient pas encore de document publié." />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {viewing &&
              docsOf(viewing).map((p) => (
                <div
                  key={p.id}
                  className="history-item"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setPreview(p)}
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

      <PublicDocPreviewModal publication={preview} authorName={preview ? authorName(preview.auteurId) : null} onClose={() => setPreview(null)} />
    </section>
  );
}
