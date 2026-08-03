import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { db } from '../../data/db';
import { useLanguage } from '../../context/LanguageContext';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();

  // Empêcher le scroll du body quand la modale est ouverte
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Veuillez saisir une adresse email valide.');
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSent(true);
      const user = db.findUserByEmail(email.trim());
      if (user) {
        window.sessionStorage.setItem('labsam:resetEmail', user.email);
      }
    }, 500);
  }

  const toggleLanguage = (lang) => {
    setLanguage(lang);
  };

  return (
    <div className="login-overlay" onClick={() => navigate('/connexion')}>
      <div 
        className="login-modal" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barre colorée en haut */}
        <div className="login-modal-bar" />
        
        {/* Bouton de fermeture */}
        <button 
          className="login-close-btn" 
          onClick={() => navigate('/connexion')}
          aria-label={t('Fermer')}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>

        <div className="login-modal-content">
          {/* Brand avec logo */}
          <div className="login-brand">
            <div className="login-logo">
              <img src="/logo.png" alt="LABSAM" />
            </div>
            <h1>{t('Mot de passe oublié')}</h1>
            <p>{t('Saisissez votre adresse e-mail institutionnelle. Si un compte est associé à cette adresse, un lien de réinitialisation vous sera envoyé.')}</p>
          </div>

          {sent ? (
            <div className="login-success">
              <div className="login-success-icon">
                <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
              </div>
              <p>
                {t('Si un compte existe pour')} <strong>{email}</strong>, {t('un email contenant les instructions de réinitialisation vient de lui être envoyé.')}
              </p>
              <button 
                className="login-submit-btn" 
                onClick={() => navigate('/reinitialiser-mot-de-passe')}
              >
                {t("J'ai reçu le lien, continuer")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {error && (
                <div className="login-banner" role="alert">
                  <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                  <span>{error}</span>
                </div>
              )}

              <div className="login-field">
                <label htmlFor="email">{t('Email institutionnel')}</label>
                <div className="login-field-control">
                  <input
                    type="email"
                    id="email"
                    placeholder="prenom.nom@labsam.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoFocus
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="login-submit-btn" 
                disabled={submitting}
                aria-busy={submitting}
              >
                {submitting ? (
                  <>
                    <span className="login-spinner" aria-hidden="true"></span>
                    <span>{t('Envoi en cours...')}</span>
                  </>
                ) : (
                  <span>{t('Envoyer le lien de réinitialisation')}</span>
                )}
              </button>
            </form>
          )}

          <p className="login-footnote">
            <Link to="/connexion" className="login-back-link">
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              {t('Retour à la connexion')}
            </Link>
          </p>

          {/* Sélecteur de langue */}
          <div className="login-language">
            <button 
              type="button" 
              onClick={() => toggleLanguage('fr')}
              className={`login-lang-btn ${language === 'fr' ? 'active' : ''}`}
            >
              FR
            </button>
            <span className="login-lang-sep">|</span>
            <button 
              type="button" 
              onClick={() => toggleLanguage('en')}
              className={`login-lang-btn ${language === 'en' ? 'active' : ''}`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}