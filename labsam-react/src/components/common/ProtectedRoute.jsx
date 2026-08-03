import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../data/db';

/**
 * Enveloppe une page pour appliquer le contrôle d'accès basé sur les rôles.
 * - Non connecté  -> redirection vers /connexion (avec retour prévu après connexion)
 * - Rôle non autorisé -> redirection vers /acces-refuse
 * - Fonctionnalité désactivée par l'administrateur pour ce rôle -> /acces-refuse
 */
export default function ProtectedRoute({ roles, children }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/connexion" replace state={{ from: location.pathname }} />;
  }

  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    return <Navigate to="/acces-refuse" replace />;
  }

  if (!db.isAllowed(user.role, location.pathname)) {
    return <Navigate to="/acces-refuse" replace />;
  }

  return children;
}
