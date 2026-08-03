import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../../data/db';
import { STATUTS_PUBLICATION } from '../../data/seedPublications';
import { roleLabel } from '../../utils/roles';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';

export default function RechercheGlobale() {
  const [query, setQuery] = useState('');
  const users = db.listUsers();
  const publications = db.listPublications();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { users: [], publications: [] };
    return {
      users: users.filter((u) => `${u.prenom} ${u.nom} ${u.email}`.toLowerCase().includes(q)),
      publications: publications.filter((p) => p.titre.toLowerCase().includes(q) || (p.motsCles || []).some((m) => m.toLowerCase().includes(q))),
    };
  }, [query, users, publications]);

  const hasQuery = query.trim().length > 0;
  const hasResults = results.users.length > 0 || results.publications.length > 0;

  return (
    <>
      <div className="page-title">
        <h1>Recherche globale</h1>
        <p>Recherchez simultanément parmi les utilisateurs et les publications de la plateforme.</p>
      </div>

      <div className="toolbar-search" style={{ maxWidth: 480, marginBottom: 'var(--spacing-lg)' }}>
        <i className="fa-solid fa-magnifying-glass"></i>
        <input type="text" placeholder="Nom, email, titre, mot-clé..." value={query} onChange={(e) => setQuery(e.target.value)} autoFocus />
      </div>

      {!hasQuery ? (
        <EmptyState icon="fa-magnifying-glass" title="Commencez une recherche" message="Tapez un nom, un email ou un titre de publication." />
      ) : !hasResults ? (
        <EmptyState icon="fa-circle-question" title="Aucun résultat" message={`Rien ne correspond à « ${query} ».`} />
      ) : (
        <>
          {results.users.length > 0 && (
            <div className="panel-card" style={{ marginBottom: 'var(--spacing-md)' }}>
              <div className="chart-card-header">
                <h3>Utilisateurs ({results.users.length})</h3>
              </div>
              {results.users.map((u) => (
                <div className="history-item" key={u.id}>
                  <div className="history-item-left">
                    <span className="history-type-icon">
                      <i className="fa-solid fa-user"></i>
                    </span>
                    <div>
                      <div className="table-user-name">{u.prenom} {u.nom}</div>
                      <div className="table-user-email">{u.email} · {roleLabel(u.role)}</div>
                    </div>
                  </div>
                  <Link to="/admin/utilisateurs" className="btn btn-outline btn-sm">
                    Voir
                  </Link>
                </div>
              ))}
            </div>
          )}

          {results.publications.length > 0 && (
            <div className="panel-card">
              <div className="chart-card-header">
                <h3>Publications ({results.publications.length})</h3>
              </div>
              {results.publications.map((p) => (
                <div className="history-item" key={p.id}>
                  <div className="history-item-left">
                    <span className="history-type-icon">
                      <i className="fa-solid fa-file-lines"></i>
                    </span>
                    <div>
                      <div className="table-user-name">{p.titre}</div>
                      <div className="table-user-email">{p.domaine}</div>
                    </div>
                  </div>
                  <Badge tone={STATUTS_PUBLICATION[p.statut].tone}>{STATUTS_PUBLICATION[p.statut].label}</Badge>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
