import { Link, useNavigate, useParams } from 'react-router-dom';
import { db } from '../../data/db';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { TYPES_DOCUMENT, STATUTS_PUBLICATION } from '../../data/seedPublications';
import Badge from '../../components/common/Badge';

export default function DocumentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const toast = useToast();

  const publication = db.findPublicationById(id);

  if (!publication || publication.statut !== 'valide') {
    return (
      <div className="status-page">
        <div className="status-icon">
          <i className="fa-solid fa-file-circle-question"></i>
        </div>
        <h1>Document introuvable</h1>
        <p>Ce document n'existe pas ou n'est plus disponible.</p>
        <div className="status-actions">
          <Link to="/bibliotheque" className="btn btn-primary">
            Retour à la bibliothèque
          </Link>
        </div>
      </div>
    );
  }

  const author = db.findUserById(publication.auteurId);
  const type = TYPES_DOCUMENT[publication.type];

  function handleDownload() {
    if (!isAuthenticated) {
      toast.info('Connectez-vous pour télécharger ce document.');
      navigate('/connexion', { state: { from: `/bibliotheque/document/${publication.id}` } });
      return;
    }
    db.recordDownload(user.id, publication.id);
    toast.success('Téléchargement enregistré (démonstration — aucun fichier réel).');
  }

  return (
    <section className="section-block">
      <div className="container narrow">
        <Link to="/bibliotheque" className="btn btn-outline btn-sm" style={{ marginBottom: 'var(--spacing-lg)' }}>
          <i className="fa-solid fa-arrow-left"></i> Retour à la bibliothèque
        </Link>

        <div className="prose-card">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14, alignItems: 'center' }}>
            {type && (
              <Badge tone="info">
                <i className={`fa-solid ${type.icon}`} style={{ marginRight: 5 }}></i>
                {type.label}
              </Badge>
            )}
            <Badge tone="neutral">{publication.domaine}</Badge>
            <Badge tone={STATUTS_PUBLICATION[publication.statut].tone}>{STATUTS_PUBLICATION[publication.statut].label}</Badge>
          </div>

          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 28, marginBottom: 10 }}>{publication.titre}</h2>

          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 20, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {author && (
              <span>
                <i className="fa-solid fa-user"></i> {author.prenom} {author.nom}
              </span>
            )}
            <span>
              <i className="fa-regular fa-calendar"></i> Déposé le {publication.dateDepot}
            </span>
            <span>
              <i className="fa-solid fa-eye"></i> {publication.vues} consultations
            </span>
            <span>
              <i className="fa-solid fa-download"></i> {publication.telechargements} téléchargements
            </span>
          </div>

          <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8, marginBottom: 20 }}>{publication.resume}</p>

          {publication.motsCles?.length > 0 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
              {publication.motsCles.map((m) => (
                <Badge key={m} tone="neutral">
                  {m}
                </Badge>
              ))}
            </div>
          )}

          <button className="btn btn-primary" onClick={handleDownload}>
            <i className="fa-solid fa-download"></i> Télécharger le document
          </button>
        </div>
      </div>
    </section>
  );
}
