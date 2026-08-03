import { useEffect, useState } from 'react';
import { db } from '../../data/db';
import { useToast } from '../../context/ToastContext';
import Modal from './Modal';
import Badge from './Badge';

export default function PublicationDetailModal({ publication, userId, onClose, onChanged }) {
  const toast = useToast();
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    if (publication) {
      setIsFav(db.isFavorite(userId, publication.id));
      db.recordConsultation(userId, publication.id);
      onChanged?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [publication?.id]);

  if (!publication) return null;

  const author = db.findUserById(publication.auteurId);

  function handleToggleFav() {
    const nowFav = db.toggleFavorite(userId, publication.id);
    setIsFav(nowFav);
    toast.success(nowFav ? 'Ajouté aux favoris.' : 'Retiré des favoris.');
    onChanged?.();
  }

  function handleDownload() {
    db.recordDownload(userId, publication.id);
    toast.success('Téléchargement enregistré (démonstration — aucun fichier réel).');
    onChanged?.();
  }

  return (
    <Modal open={!!publication} onClose={onClose} title="Détail du document" width={620}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start', marginBottom: 6 }}>
        <h3 style={{ flex: 1 }}>{publication.titre}</h3>
        <button className={`fav-btn ${isFav ? 'active' : ''}`} onClick={handleToggleFav} title={isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}>
          <i className={`fa-${isFav ? 'solid' : 'regular'} fa-star`}></i>
        </button>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center', fontSize: 13, color: 'var(--color-text-muted)' }}>
        <Badge tone="info">{publication.domaine}</Badge>
        <span>Par {author ? `${author.prenom} ${author.nom}` : 'Auteur inconnu'}</span>
        <span>· {publication.dateDepot}</span>
        <span>· <i className="fa-solid fa-eye"></i> {publication.vues}</span>
        <span>· <i className="fa-solid fa-download"></i> {publication.telechargements}</span>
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
        <button className="btn btn-outline" onClick={handleToggleFav}>
          <i className={`fa-${isFav ? 'solid' : 'regular'} fa-star`}></i> {isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        </button>
        <button className="btn btn-primary" onClick={handleDownload}>
          <i className="fa-solid fa-download"></i> Télécharger
        </button>
      </div>
    </Modal>
  );
}
