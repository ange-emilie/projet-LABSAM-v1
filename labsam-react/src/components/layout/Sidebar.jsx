import { useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_CONFIG } from '../../routes/navConfig';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { db } from '../../data/db';

export default function Sidebar({ collapsed, mobileOpen, onCloseMobile, usersCount, pendingValidation, unreadNotifications, onRequestLogout }) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const [query, setQuery] = useState('');

  const allowedSections = useMemo(() => {
    const raw = NAV_CONFIG[user.role] || [];
    return raw
      .map((s) => ({ ...s, items: s.items.filter((it) => db.isAllowed(user.role, it.path)) }))
      .filter((s) => s.items.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.role, location.pathname]);

  const badgeValues = { usersCount, pendingValidation, unreadNotifications };

  const filteredSections = useMemo(() => {
    if (!query.trim()) return allowedSections;
    const q = query.trim().toLowerCase();
    return allowedSections
      .map((s) => ({ ...s, items: s.items.filter((it) => t(it.label).toLowerCase().includes(q)) }))
      .filter((s) => s.items.length > 0);
  }, [allowedSections, query, t]);

  return (
    <>
      <div className={`sidebar-overlay ${mobileOpen ? 'visible' : ''}`} onClick={onCloseMobile} />
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-left">
            <img src="/logo.png" alt="LABSAM" />
            <span>LABSAM</span>
          </div>
        </div>

        <div className="sidebar-search">
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <input
            type="text"
            placeholder={t('Rechercher dans le menu...')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <nav className="sidebar-nav">
          {filteredSections.map((section) => (
            <div key={section.section}>
              <div className="nav-label">{t(section.section)}</div>
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.implemented ? item.path : `/a-venir?titre=${encodeURIComponent(t(item.label))}&icone=${encodeURIComponent(item.icon)}`}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  onClick={onCloseMobile}
                >
                  <span className="icon">
                    <i className={`fa-solid ${item.icon}`} aria-hidden="true"></i>
                  </span>
                  <span className="label">{t(item.label)}</span>
                  {item.badgeFrom && badgeValues[item.badgeFrom] > 0 && (
                    <span className="badge-nav">{badgeValues[item.badgeFrom]}</span>
                  )}
                  {!item.implemented && <span className="soon-dot" title={t('Bientôt disponible')}></span>}
                </NavLink>
              ))}
            </div>
          ))}
          {filteredSections.length === 0 && (
            <p className="nav-empty">
              {t('Aucun résultat pour')} « {query} »
            </p>
          )}
        </nav>

        <div className="sidebar-footer">
          <NavLink to="/aide" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="icon">
              <i className="fa-solid fa-circle-question" aria-hidden="true"></i>
            </span>
            <span className="label">{t('Aide & FAQ')}</span>
          </NavLink>
          <button className="nav-item nav-item-button" onClick={onRequestLogout}>
            <span className="icon">
              <i className="fa-solid fa-right-from-bracket" aria-hidden="true"></i>
            </span>
            <span className="label">{t('Déconnexion')}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
