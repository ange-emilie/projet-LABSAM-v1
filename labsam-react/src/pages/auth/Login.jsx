import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';
import { ROLE_LIST, dashboardPathForRole } from '../../utils/roles';

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const { t, language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  // État du formulaire
  const [formData, setFormData] = useState({
    role: '',
    email: '',
    password: '',
    remember: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Empêcher le scroll du body quand la modale est ouverte
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Gestionnaire de changement générique
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value,
    }));
    if (fieldErrors[id]) {
      setFieldErrors((prev) => ({ ...prev, [id]: '' }));
    }
  };

  // Validation du formulaire
  const validate = () => {
    const errs = {};
    const { role, email, password } = formData;

    if (!role) errs.role = t('Veuillez sélectionner votre rôle.');
    
    if (!email.trim()) {
      errs.email = t('Ce champ est obligatoire.');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = t('Veuillez saisir une adresse email valide.');
    }
    
    if (!password) errs.password = t('Le mot de passe est obligatoire.');
    
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!validate()) return;

    setSubmitting(true);
    
    try {
      const { role, email, password, remember } = formData;
      const user = await login(email.trim(), password, role, remember);
      
      toast.success(`${t('Bienvenue')}, ${user.prenom} !`);
      
      if (user.mustChangePassword) {
        navigate('/profil?bienvenue=1', { replace: true });
      } else {
        const from = location.state?.from;
        const destination = from && from !== '/connexion' 
          ? from 
          : dashboardPathForRole(user.role);
        navigate(destination, { replace: true });
      }
    } catch (err) {
      setError(err.message || t('Une erreur est survenue lors de la connexion.'));
    } finally {
      setSubmitting(false);
    }
  };

  // Remplir les comptes de démonstration
  const fillDemo = (demoRole) => {
    setFormData({
      role: demoRole.key,
      email: demoRole.demoEmail,
      password: 'labsam2026',
      remember: false,
    });
    setError('');
    setFieldErrors({});
  };

  // Changer la langue
  const toggleLanguage = (lang) => {
    setLanguage(lang);
  };

  return (
    <div className="login-overlay" onClick={() => navigate('/')}>
      <div 
        className="login-modal" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barre colorée en haut */}
        <div className="login-modal-bar" />
        
        {/* Bouton de fermeture */}
        <button 
          className="login-close-btn" 
          onClick={() => navigate('/')}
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
            <h1>LABSAM</h1>
            <p>{t('Accédez à votre espace de recherche et de documentation scientifique.')}</p>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} noValidate>
            {error && (
              <div className="login-banner" role="alert">
                <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                <span>{error}</span>
              </div>
            )}

            <div className="login-field">
              <label htmlFor="role">{t('Rôle')}</label>
              <div className="login-field-control">
                <select 
                  id="role" 
                  value={formData.role} 
                  onChange={handleChange}
                  aria-describedby={fieldErrors.role ? 'role-error' : undefined}
                >
                  <option value="">{t('Sélectionnez votre rôle')}</option>
                  {ROLE_LIST.map((r) => (
                    <option key={r.key} value={r.key}>
                      {t(r.label)}
                    </option>
                  ))}
                </select>
              </div>
              {fieldErrors.role && (
                <span id="role-error" className="login-field-error">{fieldErrors.role}</span>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="email">{t('Email institutionnel')}</label>
              <div className="login-field-control">
                <input
                  type="email"
                  id="email"
                  autoComplete="username"
                  placeholder="prenom.nom@labsam.org"
                  value={formData.email}
                  onChange={handleChange}
                  aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                />
              </div>
              {fieldErrors.email && (
                <span id="email-error" className="login-field-error">{fieldErrors.email}</span>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="password">{t('Mot de passe')}</label>
              <div className="login-field-control">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  aria-describedby={fieldErrors.password ? 'password-error' : undefined}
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
              {fieldErrors.password && (
                <span id="password-error" className="login-field-error">{fieldErrors.password}</span>
              )}
            </div>

            <div className="login-row-between">
              <div className="login-remember">
                <input 
                  type="checkbox" 
                  id="remember" 
                  checked={formData.remember} 
                  onChange={handleChange}
                />
                <label htmlFor="remember">{t('Se souvenir de moi')}</label>
              </div>
              <Link to="/mot-de-passe-oublie" className="login-forgot">
                {t('Mot de passe oublié ?')}
              </Link>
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
                  <span>{t('Connexion en cours...')}</span>
                </>
              ) : (
                <span>{t('Se connecter')}</span>
              )}
            </button>
          </form>

          {/* Comptes de démonstration */}
          <div className="login-demo">
            <span>{t('Comptes de démonstration (mot de passe : labsam2026)')}</span>
            <div className="login-demo-grid">
              {ROLE_LIST.map((r) => (
                <button 
                  type="button" 
                  key={r.key} 
                  className="login-demo-chip" 
                  onClick={() => fillDemo(r)}
                  aria-label={`Se connecter en tant que ${t(r.label)}`}
                >
                  <i className={`fa-solid ${r.icon}`} aria-hidden="true"></i>
                  <span>{t(r.label)}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="login-footnote">
            {t('Pas de compte ? Les comptes LABSAM sont créés uniquement par un administrateur.')}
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