import { Link } from 'react-router-dom';
import { db, TOGGLABLE_FEATURES } from '../../data/db';
import { ROLE_LIST } from '../../utils/roles';

const DESCRIPTIONS = {
  administrateur: "Accès complet à la plateforme : gestion des comptes, des accès, du contenu documentaire et des paramètres système.",
  bibliothecaire: "Valide les publications déposées par les chercheurs, gère le catalogue documentaire et les collections.",
  chercheur: "Dépose des publications scientifiques, suit leur statut de validation et consulte ses statistiques.",
  etudiant: "Recherche, consulte et télécharge les documents publiés ; gère ses favoris et suit des collections.",
};

export default function RolesOverview() {
  const users = db.listUsers();
  const permissions = db.getPermissions();

  return (
    <>
      <div className="page-title">
        <h1>Rôles</h1>
        <p>Vue d'ensemble des rôles de la plateforme et de leurs fonctionnalités actives.</p>
      </div>

      <div className="doc-grid">
        {ROLE_LIST.map((role) => {
          const count = users.filter((u) => u.role === role.key).length;
          const features = TOGGLABLE_FEATURES[role.key] || [];
          const enabledCount = features.filter((f) => permissions[role.key]?.[f.path] ?? true).length;
          return (
            <div className="doc-card" key={role.key}>
              <div className="doc-card-top">
                <span className="doc-card-title">
                  <i className={`fa-solid ${role.icon}`} style={{ marginRight: 8, color: 'var(--color-primary)' }}></i>
                  {role.label}
                </span>
              </div>
              <p className="doc-card-excerpt">{DESCRIPTIONS[role.key]}</p>
              <div className="doc-card-meta">
                <span>{count} compte(s)</span>
                {features.length > 0 && <span>{enabledCount}/{features.length} fonctionnalités actives</span>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="panel-card" style={{ marginTop: 'var(--spacing-lg)', maxWidth: 640 }}>
        <div className="chart-card-header">
          <h3>Gérer les accès</h3>
        </div>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 12 }}>
          Pour activer ou désactiver une fonctionnalité précise pour un rôle, rendez-vous dans Permissions.
        </p>
        <Link to="/admin/permissions" className="btn btn-outline btn-sm">
          <i className="fa-solid fa-key"></i> Aller aux permissions
        </Link>
      </div>
    </>
  );
}
