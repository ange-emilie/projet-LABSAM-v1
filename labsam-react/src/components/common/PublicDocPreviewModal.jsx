import { useNavigate } from 'react-router-dom';
import Modal from './Modal';
import Badge from './Badge';
import { TYPES_DOCUMENT } from '../../data/seedPublications';

export default function PublicDocPreviewModal({ publication, authorName, onClose }) {
  const navigate = useNavigate();
  if (!publication) return null;
  const type = TYPES_DOCUMENT[publication.type];

  return (
    <Modal open={!!publication} onClose={onClose} title="Aperçu du document" width={600}>
      <h3 style={{ marginBottom: 8 }}>{publication.titre}</h3>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center', fontSize: 13, color: 'var(--color-text-muted)' }}>
        {type && (
          <Badge tone="info">
            <i className={`fa-solid ${type.icon}`} style={{ marginRight: 5 }}></i>
            {type.label}
          </Badge>
        )}
        <Badge tone="neutral">{publication.domaine}</Badge>
        <span>Par {authorName || 'Auteur inconnu'}</span>
        <span>· {publication.dateDepot}</span>
      </div>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 14 }}>{publication.resume}</p>
      {publication.motsCles?.length > 0 && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
          {publication.motsCles.map((m) => (
            <Badge key={m} tone="neutral">
              {m}
            </Badge>
          ))}
        </div>
      )}
      <div className="ui-modal-footer" style={{ padding: 0, borderTop: 'none', marginTop: 'var(--spacing-md)' }}>
        <button className="btn btn-outline" onClick={onClose}>
          Fermer
        </button>
        <button className="btn btn-primary" onClick={() => navigate(`/bibliotheque/document/${publication.id}`)}>
          Voir tous les détails <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </Modal>
  );
}
