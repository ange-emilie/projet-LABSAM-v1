import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { db } from '../../data/db';
import { useLanguage } from '../../context/LanguageContext';

export default function ResetPassword() {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();
  const email = window.sessionStorage.getItem('labsam:resetEmail') || '';
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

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
    if (password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    if (password !== confirm) {
      setError('Les deux mots de passe ne correspondent pas.');
      return;
    }
    const user = db.findUserByEmail(email);
    if (!user) {
      setError("Le lien de réinitialisation n'est plus valide. Recommencez la procédure.");
      return;
    }
    db.updateUser(user.id, { password, mustChangePassword: false });
    window.sessionStorage.removeItem('labsam:resetEmail');
    setDone(true);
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
          {/* Brand */}
          <div className="login-brand">
            <div className="login-logo">
              <img src="/logo.png" alt="LABSAM" />
            </div>
            <h1>{t('Réinitialiser le mot de passe')}</h1>
            <p>{email ? `${t('Compte')} : ${email}` : t('Choisissez un nouveau mot de passe.')}</p>
          </div>

          {done ? (
            <div className="login-success">
              <div className="login-success-icon">
                <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
              </div>
              <p>{t('Votre mot de passe a été réinitialisé avec succès.')}</p>
              <button 
                className="login-submit-btn" 
                onClick={() => navigate('/connexion')}
              >
                {t('Se connecter')}
              </button>
            </div>
          ) : !email ? (
            <div className="login-success">
              <div className="login-success-icon" style={{ background: 'var(--color-accent-soft)', color: 'var(--color-accent)' }}>
                <i className="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
              </div>
              <p>{t('Aucune demande de réinitialisation en cours. Recommencez depuis « Mot de passe oublié ».')}</p>
              <button 
                className="login-submit-btn" 
                onClick={() => navigate('/mot-de-passe-oublie')}
              >
                {t('Mot de passe oublié')}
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
                <label htmlFor="password">{t('Nouveau mot de passe')}</label>
                <div className="login-field-control">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t('8 caractères minimum')}
                  />
                  <button 
                    type="button" 
                    className="login-pw-toggle" 
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? t('Cacher le mot de passe') : t('Afficher le mot de passe')}
                    tabIndex={-1}
                  >
                    <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true"></i>
                  </button>
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="confirm">{t('Confirmer le mot de passe')}</label>
                <div className="login-field-control">
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    id="confirm"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="••••••••"
                  />
                  <button 
                    type="button" 
                    className="login-pw-toggle" 
                    onClick={() => setShowConfirm((prev) => !prev)}
                    aria-label={showConfirm ? t('Cacher le mot de passe') : t('Afficher le mot de passe')}
                    tabIndex={-1}
                  >
                    <i className={`fa-solid ${showConfirm ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true"></i>
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                className="login-submit-btn"
              >
                <span>{t('Réinitialiser')}</span>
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