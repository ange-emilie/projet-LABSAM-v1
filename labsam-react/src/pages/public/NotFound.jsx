import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="status-page">
      <div className="status-icon">
        <i className="fa-solid fa-compass"></i>
      </div>
      <h1>Page introuvable</h1>
      <p>La page que vous cherchez n'existe pas ou a été déplacée.</p>
      <div className="status-actions">
        <Link to="/" className="btn btn-primary">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
