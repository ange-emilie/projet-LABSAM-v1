import { useState } from 'react';
import { db, TOGGLABLE_FEATURES } from '../../data/db';
import { useToast } from '../../context/ToastContext';
import { roleLabel } from '../../utils/roles';

const ROLES = ['chercheur', 'bibliothecaire', 'etudiant'];

export default function PermissionsManagement() {
  const toast = useToast();
  const [permissions, setPermissions] = useState(() => db.getPermissions());

  function handleToggle(role, path) {
    const current = permissions[role]?.[path] ?? true;
    const next = db.setPermission(role, path, !current);
    setPermissions(next);
    toast.success(!current ? 'Accès activé.' : 'Accès désactivé.');
  }

  return (
    <>
      <div className="page-title">
        <h1>Rôles &amp; Permissions</h1>
        <p>Activez ou désactivez, par rôle, l'accès aux fonctionnalités de la plateforme.</p>
      </div>

      <div className="form-banner" style={{ marginBottom: 'var(--spacing-lg)', maxWidth: 720 }}>
        <i className="fa-solid fa-circle-info"></i>
        <span>
          Une fonctionnalité désactivée disparaît du menu du rôle concerné et son accès direct par URL redirige vers
          « Accès refusé ». L'Administrateur conserve toujours un accès complet.
        </span>
      </div>

      {ROLES.map((role) => (
        <div className="panel-card" key={role} style={{ maxWidth: 720, marginBottom: 'var(--spacing-md)' }}>
          <div className="chart-card-header">
            <h3>{roleLabel(role)}</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {TOGGLABLE_FEATURES[role].map((item) => {
              const enabled = permissions[role]?.[item.path] ?? true;
              return (
                <div key={item.path} className="history-item">
                  <div className="history-item-left">
                    <span className="history-type-icon">
                      <i className="fa-solid fa-toggle-on"></i>
                    </span>
                    <div className="table-user-name">{item.label}</div>
                  </div>
                  <label className="switch">
                    <input type="checkbox" checked={enabled} onChange={() => handleToggle(role, item.path)} />
                    <span className="switch-track"></span>
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );
}
