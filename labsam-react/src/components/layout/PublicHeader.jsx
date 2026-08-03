import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { dashboardPathForRole } from '../../utils/roles';
import LanguageSwitcher from '../common/LanguageSwitcher';

const LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/bibliotheque', label: 'Bibliothèque' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/aide', label: 'Aide & FAQ' },
];

export default function PublicHeader() {
  const { isAuthenticated, user } = useAuth();
  const { t } = useLanguage();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo">
          <img src="/logo.png" alt="LABSAM" />
          <span>LABSAM</span>
        </Link>

        <nav className={`header-nav ${open ? 'mobile-open' : ''}`}>
          {LINKS.map((l) => (
            <NavLink key={l.label} to={l.to} className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setOpen(false)}>
              {t(l.label)}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button className="header-btn" onClick={toggle} aria-label="Changer de thème" title="Mode clair / sombre">
            <i className={`fa-solid ${theme === 'light' ? 'fa-moon' : 'fa-sun'}`} aria-hidden="true"></i>
          </button>
          <LanguageSwitcher />
          {isAuthenticated ? (
            <Link to={dashboardPathForRole(user.role)} className="btn btn-primary btn-sm">
              {t('Mon espace')}
            </Link>
          ) : (
            <Link to="/connexion" className="btn btn-primary btn-sm">
              {t('Se connecter')}
            </Link>
          )}
          <button className="menu-toggle" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
