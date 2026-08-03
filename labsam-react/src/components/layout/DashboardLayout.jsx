import { useMemo, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import ConfirmModal from '../common/ConfirmModal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';
import { flattenNav } from '../../routes/navConfig';
import { db } from '../../data/db';

const STATIC_TITLES = {
  '/profil': 'Mon profil',
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const usersCount = useMemo(() => db.listUsers().length, [location.pathname]);
  const pendingValidation = useMemo(() => db.getValidationCounts().en_attente, [location.pathname]);
  const unreadNotifications = useMemo(() => db.unreadNotificationsCount(user.id), [location.pathname, user.id]);

  const currentTitle = useMemo(() => {
    const match = flattenNav(user.role).find((item) => item.path === location.pathname);
    return t(match?.label || STATIC_TITLES[location.pathname] || 'LABSAM');
  }, [user.role, location.pathname, t]);

  function confirmLogout() {
    setLogoutOpen(false);
    logout();
    toast.info(t('Vous avez été déconnecté.'));
    navigate('/connexion', { replace: true });
  }

  // Fonction pour basculer l'état du menu
  const toggleSidebar = () => {
    setCollapsed((c) => !c);
  };

  return (
    <div className="dashboard-shell">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        usersCount={usersCount}
        pendingValidation={pendingValidation}
        unreadNotifications={unreadNotifications}
        onRequestLogout={() => setLogoutOpen(true)}
      />

      <button
        className="sidebar-toggle-dash"
        aria-label={collapsed ? "Ouvrir le menu" : "Fermer le menu"}
        onClick={toggleSidebar}
        title={collapsed ? "Ouvrir le menu" : "Fermer le menu"}
      >
        <span className="dash"></span>
        <span className="dash"></span>
        <span className="dash"></span>
      </button>

      <div className="main-content">
        <Topbar
          title={currentTitle}
          breadcrumb={currentTitle}
          unreadNotifications={unreadNotifications}
          onToggleMobileMenu={() => setMobileOpen((o) => !o)}
          onRequestLogout={() => setLogoutOpen(true)}
          onToggleSidebar={toggleSidebar}     // Ajouté
          collapsed={collapsed}               // Ajouté
        />
        <div className="dashboard-content">
          <Outlet />
        </div>
      </div>

      <ConfirmModal
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={confirmLogout}
        title={t('Déconnexion')}
        message={t('Êtes-vous sûr de vouloir vous déconnecter ?')}
        confirmLabel={t('Se déconnecter')}
        cancelLabel={t('Annuler')}
        icon="fa-right-from-bracket"
        danger
      />
    </div>
  );
}