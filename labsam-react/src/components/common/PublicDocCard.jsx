import { useNavigate } from 'react-router-dom';
import { TYPES_DOCUMENT } from '../../data/seedPublications';
import Badge from './Badge';

export default function PublicDocCard({ publication, authorName, onPreview }) {
  const navigate = useNavigate();
  const type = TYPES_DOCUMENT[publication.type];

  return (
    <article className="doc-card">
      <div className="doc-card-top">
        <span className="doc-card-title" onClick={() => navigate(`/bibliotheque/document/${publication.id}`)}>
          {publication.titre}
        </span>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
        {type && (
          <Badge tone="info">
            <i className={`fa-solid ${type.icon}`} style={{ marginRight: 5 }}></i>
            {type.label}
          </Badge>
        )}
        <Badge tone="neutral">{publication.domaine}</Badge>
      </div>
      <p className="doc-card-excerpt">{publication.resume}</p>
      <div className="doc-card-meta">
        <span>{authorName || 'Auteur inconnu'}</span>
        <span>
          <i className="fa-solid fa-eye"></i> {publication.vues} · <i className="fa-solid fa-download"></i> {publication.telechargements}
        </span>
      </div>
      <div className="doc-card-actions">
        <button className="btn btn-outline btn-sm" onClick={() => onPreview(publication)}>
          <i className="fa-solid fa-eye"></i> Aperçu rapide
        </button>
        <button className="btn btn-primary btn-sm" onClick={() => navigate(`/bibliotheque/document/${publication.id}`)}>
          Détails <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </article>
  );
}
