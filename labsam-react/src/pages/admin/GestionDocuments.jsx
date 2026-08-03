import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../../data/db';
import { useToast } from '../../context/ToastContext';
import { STATUTS_PUBLICATION } from '../../data/seedPublications';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';

export default function GestionDocuments({ title = 'Gestion des documents', subtitle = 'Catalogue complet de toutes les publications, quel que soit leur statut.' }) {
  const toast = useToast();
  const categories = db.listCategories();
  const [publications, setPublications] = useState(() => db.listPublications());
  const [query, setQuery] = useState('');
  const [statutFilter, setStatutFilter] = useState('');
  const [domaineFilter, setDomaineFilter] = useState('');
  const [viewing, setViewing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  function refresh() {
    setPublications(db.listPublications());
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((p) => {
      const matchesQuery = !q || p.titre.toLowerCase().includes(q) || (p.motsCles || []).some((m) => m.toLowerCase().includes(q));
      const matchesStatut = !statutFilter || p.statut === statutFilter;
      const matchesDomaine = !domaineFilter || p.domaine === domaineFilter;
      return matchesQuery && matchesStatut && matchesDomaine;
    });
  }, [publications, query, statutFilter, domaineFilter]);

  function authorName(id) {
    const u = db.findUserById(id);
    return u ? `${u.prenom} ${u.nom}` : 'Auteur inconnu';
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    db.deletePublication(deleteTarget.id);
    refresh();
    toast.success('Document supprimé du catalogue.');
    setDeleteTarget(null);
    setViewing(null);
  }

  return (
    <>
      <div className="page-title">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="toolbar">
        <div className="toolbar-search">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder="Rechercher un document..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select value={statutFilter} onChange={(e) => setStatutFilter(e.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(STATUTS_PUBLICATION).map(([key, s]) => (
            <option key={key} value={key}>
              {s.label}
            </option>
          ))}
        </select>
        <select value={domaineFilter} onChange={(e) => setDomaineFilter(e.target.value)}>
          <option value="">Tous les domaines</option>
          {categories.map((c) => (
            <option key={c.id} value={c.nom}>
              {c.nom}
            </option>
          ))}
        </select>
      </div>

      <div className="panel-card">
        {filtered.length === 0 ? (
          <EmptyState icon="fa-folder-open" title="Aucun document" message="Aucun document ne correspond à ces critères." />
        ) : (
          <div className="table-wrap">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>Titre</th>
                  <th>Auteur</th>
                  <th>Domaine</th>
                  <th>Statut</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td style={{ maxWidth: 280 }}>
                      <div className="table-user-name">{p.titre}</div>
                    </td>
                    <td>{authorName(p.auteurId)}</td>
                    <td>{p.domaine}</td>
                    <td>
                      <Badge tone={STATUTS_PUBLICATION[p.statut].tone}>{STATUTS_PUBLICATION[p.statut].label}</Badge>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button className="icon-btn" title="Voir" onClick={() => setViewing(p)}>
                          <i className="fa-solid fa-eye"></i>
                        </button>
                        <button className="icon-btn icon-btn-danger" title="Supprimer" onClick={() => setDeleteTarget(p)}>
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Détail du document" width={600}>
        {viewing && (
          <>
            <h3 style={{ marginBottom: 6 }}>{viewing.titre}</h3>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center', fontSize: 13, color: 'var(--color-text-muted)' }}>
              <Badge tone={STATUTS_PUBLICATION[viewing.statut].tone}>{STATUTS_PUBLICATION[viewing.statut].label}</Badge>
              <span>Par {authorName(viewing.auteurId)}</span>
              <span>· {viewing.domaine}</span>
              <span>· <i className="fa-solid fa-eye"></i> {viewing.vues}</span>
              <span>· <i className="fa-solid fa-download"></i> {viewing.telechargements}</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 14 }}>{viewing.resume}</p>
            {viewing.motsCles?.length > 0 && (
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                {viewing.motsCles.map((m) => (
                  <Badge key={m} tone="neutral">
                    {m}
                  </Badge>
                ))}
              </div>
            )}
            {viewing.commentaireValidation && (
              <div className="form-banner">
                <i className="fa-solid fa-comment-dots"></i>
                <span>{viewing.commentaireValidation}</span>
              </div>
            )}
            {viewing.statut === 'en_attente' && (
              <Link to="/biblio/validation" className="btn btn-primary btn-sm" style={{ marginTop: 10 }}>
                <i className="fa-solid fa-hourglass-half"></i> Aller à la file de validation
              </Link>
            )}
          </>
        )}
      </Modal>

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Supprimer le document"
        message={deleteTarget ? `Supprimer définitivement « ${deleteTarget.titre} » du catalogue ? Cette action est irréversible.` : ''}
        confirmLabel="Supprimer"
        icon="fa-trash"
        danger
      />
    </>
  );
}
