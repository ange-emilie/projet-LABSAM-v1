import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export default function PublicFooter() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>LABSAM</h3>
          <p>Laboratoire d'Analyse des Substances Alimentaires — Bibliothèque numérique scientifique.</p>
        </div>
        <div className="footer-col">
          <h4>{t('Navigation')}</h4>
          <Link to="/">{t('Accueil')}</Link>
          <Link to="/a-propos">{t('À propos')}</Link>
          <Link to="/aide">{t('Aide & FAQ')}</Link>
        </div>
        <div className="footer-col">
          <h4>{t('Liens utiles')}</h4>
          <Link to="/a-propos#confidentialite">{t('Confidentialité')}</Link>
          <Link to="/a-propos#mentions-legales">{t('Mentions légales')}</Link>
          <Link to="/connexion">{t('Connexion')}</Link>
        </div>
        <div className="footer-col">
          <h4>{t('Suivez-nous')}</h4>
          <div className="footer-socials">
            <a href="#" onClick={(e) => e.preventDefault()}><i className="fa-brands fa-x-twitter"></i></a>
            <a href="#" onClick={(e) => e.preventDefault()}><i className="fa-brands fa-linkedin"></i></a>
            <a href="#" onClick={(e) => e.preventDefault()}><i className="fa-brands fa-youtube"></i></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 LABSAM — {t('Tous droits réservés')}</span>
        <span>Version 2.0.1</span>
      </div>
    </footer>
  );
}
