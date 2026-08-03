import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { roleLabel } from '../../utils/roles';
import Avatar from '../common/Avatar';
import LanguageSwitcher from '../common/LanguageSwitcher';

export default function Topbar({ 
  title, 
  breadcrumb, 
  unreadNotifications, 
  onToggleMobileMenu, 
  onRequestLogout,
  onToggleSidebar,    // Nouvelle prop
  collapsed           // Nouvelle prop
}) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function onClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <header className="dashboard-header">
      <div className="header-left">
        {/* Bouton toggle pour desktop */}
        <button 
          className="header-toggle-btn"
          onClick={onToggleSidebar}
          aria-label={collapsed ? t('Ouvrir le menu') : t('Fermer le menu')}
          title={collapsed ? t('Ouvrir le menu') : t('Fermer le menu')}
        >
          <i className={`fa-solid ${collapsed ? 'fa-bars' : 'fa-xmark'}`} aria-hidden="true"></i>
        </button>

        {/* Bouton menu mobile */}
        <button className="menu-mobile" onClick={onToggleMobileMenu} aria-label="Menu">
          <i className="fa-solid fa-bars" aria-hidden="true"></i>
        </button>

        <nav className="header-breadcrumb" aria-label="Fil d'Ariane">
          <Link to="/" style={{ color: 'var(--color-text-muted)' }}>
            {t('Accueil')}
          </Link>
          <span className="sep">›</span>
          <span className="current">{breadcrumb || title}</span>
        </nav>

        <div className="header-search" role="search">
          <span>
            <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          </span>
          <input type="search" placeholder={t('Recherche globale...')} aria-label={t('Recherche globale...')} />
          <span className="shortcut">⌘K</span>
        </div>
      </div>

      <div className="header-right">
        <Link to="/notifications" className="header-btn" aria-label={t('Notifications')}>
          <i className="fa-solid fa-bell" aria-hidden="true"></i>
          {unreadNotifications > 0 && <span className="dot"></span>}
        </Link>
        <button className="header-btn theme-toggle" onClick={toggle} aria-label="Changer le thème" title="Mode clair / sombre">
          <i className={`fa-solid ${theme === 'light' ? 'fa-moon' : 'fa-sun'}`} aria-hidden="true"></i>
        </button>
        <LanguageSwitcher />

        <div className="header-profile" ref={menuRef}>
          <button className="header-profile-trigger" onClick={() => setMenuOpen((o) => !o)}>
            <Avatar user={user} />
            <div className="info">
              <div className="name">
                {user.prenom} {user.nom}
              </div>
              <div className="role">{t(roleLabel(user.role))}</div>
            </div>
            <i className="fa-solid fa-chevron-down" style={{ fontSize: 11, color: 'var(--color-text-muted)' }}></i>
          </button>
          {menuOpen && (
            <div className="profile-dropdown">
              <button onClick={() => { setMenuOpen(false); navigate('/profil'); }}>
                <i className="fa-solid fa-id-badge" aria-hidden="true"></i> {t('Mon profil')}
              </button>
              <button onClick={() => { setMenuOpen(false); navigate('/parametres'); }}>
                <i className="fa-solid fa-gear" aria-hidden="true"></i> {t('Paramètres')}
              </button>
              <div className="dropdown-sep" />
              <button className="danger" onClick={() => { setMenuOpen(false); onRequestLogout(); }}>
                <i className="fa-solid fa-right-from-bracket" aria-hidden="true"></i> {t('Déconnexion')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}