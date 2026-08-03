import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLanguage, LANGUAGES } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export default function Parametres() {
  const { user, updateProfile } = useAuth();
  const toast = useToast();
  const { t, language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [emailNotifications, setEmailNotifications] = useState(user.emailNotifications ?? true);

  function handleToggleEmailNotifications() {
    const next = !emailNotifications;
    setEmailNotifications(next);
    updateProfile({ emailNotifications: next });
    toast.success(next ? t('Notifications par email activées.') : t('Notifications par email désactivées.'));
  }

  function handleLanguageChange(e) {
    setLanguage(e.target.value);
  }

  return (
    <>
      <div className="page-title">
        <h1>{t('Paramètres')}</h1>
        <p>{t('Personnalisez votre expérience LABSAM.')}</p>
      </div>

      <div className="panel-card" style={{ maxWidth: 640, marginBottom: 'var(--spacing-md)' }}>
        <div className="chart-card-header">
          <h3>{t('Apparence')}</h3>
        </div>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 12 }}>{t("Choisissez le thème d'affichage de l'application.")}</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTheme('light')}>
            <i className="fa-solid fa-sun"></i> {t('Clair')}
          </button>
          <button className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTheme('dark')}>
            <i className="fa-solid fa-moon"></i> {t('Sombre')}
          </button>
        </div>
      </div>

      <div className="panel-card" style={{ maxWidth: 640, marginBottom: 'var(--spacing-md)' }}>
        <div className="chart-card-header">
          <h3>{t('Notifications')}</h3>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="table-user-name">{t('Notifications par email')}</div>
            <div className="table-user-email">{t("Recevoir un résumé par email en plus des notifications dans l'application.")}</div>
          </div>
          <label className="switch">
            <input type="checkbox" checked={emailNotifications} onChange={handleToggleEmailNotifications} />
            <span className="switch-track"></span>
          </label>
        </div>
      </div>

      <div className="panel-card" style={{ maxWidth: 640, marginBottom: 'var(--spacing-md)' }}>
        <div className="chart-card-header">
          <h3>{t('Langue & région')}</h3>
        </div>
        <div className="field" style={{ marginBottom: 0, maxWidth: 260 }}>
          <label>{t("Langue de l'interface")}</label>
          <div className="field-control">
            <select value={language} onChange={handleLanguageChange}>
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="panel-card" style={{ maxWidth: 640 }}>
        <div className="chart-card-header">
          <h3>{t('Sécurité du compte')}</h3>
        </div>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 12 }}>
          {t('Le changement de mot de passe et la mise à jour de vos informations personnelles se trouvent dans votre profil.')}
        </p>
        <Link to="/profil" className="btn btn-outline btn-sm">
          <i className="fa-solid fa-id-badge"></i> {t('Aller à mon profil')}
        </Link>
      </div>
    </>
  );
}
