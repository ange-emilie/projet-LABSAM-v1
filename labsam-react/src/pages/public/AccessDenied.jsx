import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { dashboardPathForRole, roleLabel } from '../../utils/roles';

export default function AccessDenied() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="status-page">
      <div className="status-icon danger">
        <i className="fa-solid fa-lock"></i>
      </div>
      <h1>Accès refusé</h1>
      <p>
        {isAuthenticated
          ? `Votre rôle actuel (${roleLabel(user.role)}) ne permet pas d'accéder à cette page.`
          : "Vous devez être connecté avec le rôle approprié pour accéder à cette page."}
      </p>
      <div className="status-actions">
        {isAuthenticated ? (
          <Link to={dashboardPathForRole(user.role)} className="btn btn-primary">
            Retour à mon tableau de bord
          </Link>
        ) : (
          <Link to="/connexion" className="btn btn-primary">
            Se connecter
          </Link>
        )}
        <Link to="/" className="btn btn-outline">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
