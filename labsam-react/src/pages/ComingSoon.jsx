import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { dashboardPathForRole } from '../utils/roles';

export default function ComingSoon() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const titre = params.get('titre') || 'Cette fonctionnalité';
  const icone = params.get('icone') || 'fa-hourglass-half';

  const backTo = isAuthenticated ? dashboardPathForRole(user.role) : '/';

  return (
    <div className="coming-soon-page">
      <header className="coming-soon-topbar">
        <Link to={backTo} className="header-logo">
          <img src="/logo.png" alt="LABSAM" />
          <span>LABSAM</span>
        </Link>
        <button className="btn btn-outline btn-sm" onClick={() => navigate(-1)}>
          <i className="fa-solid fa-arrow-left"></i> Retour
        </button>
      </header>

      <div className="status-page">
        <div className="status-icon">
          <i className={`fa-solid ${icone}`}></i>
        </div>
        <h1>{titre}</h1>
        <p>
          Cette page fait partie de la feuille de route LABSAM et sera construite dans une prochaine phase de
          développement. La navigation, elle, est déjà pleinement fonctionnelle.
        </p>
        <div className="status-actions">
          <Link to={backTo} className="btn btn-primary">
            Retour au tableau de bord
          </Link>
        </div>
      </div>
    </div>
  );
}
