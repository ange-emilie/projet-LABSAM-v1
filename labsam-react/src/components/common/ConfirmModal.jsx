import Modal from './Modal';
import { useLanguage } from '../../context/LanguageContext';

export default function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel,
  cancelLabel,
  danger = false,
  icon = 'fa-circle-question',
}) {
  const { t } = useLanguage();

  if (!open) return null;

  const handleClose = () => {
    if (onClose) onClose();
  };

  const handleConfirm = () => {
    if (onConfirm) onConfirm();
  };

  return (
    <div className="logout-overlay" onClick={handleClose}>
      <div className="logout-modal" onClick={(e) => e.stopPropagation()}>
        <div className="logout-modal-bar" />
        
        <button className="logout-close-btn" onClick={handleClose} aria-label="Fermer">
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="logout-modal-content">
          <div className="logout-body">
            <div className="logout-logo">
              <img src="/logo.png" alt="LABSAM" />
            </div>
            <h3 className="logout-title">{title || t('Déconnexion')}</h3>
            <p className="logout-message">{message || t('Êtes-vous sûr de vouloir vous déconnecter ?')}</p>
          </div>

          <div className="logout-footer">
            <button className="logout-btn-cancel" onClick={handleClose}>
              {cancelLabel || t('Annuler')}
            </button>
            <button 
              className={`logout-btn-confirm ${danger ? 'logout-btn-danger' : ''}`} 
              onClick={handleConfirm}
            >
              {confirmLabel || t('Se déconnecter')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}