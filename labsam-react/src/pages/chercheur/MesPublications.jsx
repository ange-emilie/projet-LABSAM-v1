import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { db } from '../../data/db';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { STATUTS_PUBLICATION } from '../../data/seedPublications';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';

const TABS = [
  { key: 'toutes', label: 'Toutes', paths: ['/chercheur/publications'] },
  { key: 'brouillon', label: 'Brouillons', paths: ['/chercheur/brouillons'] },
  { key: 'en_attente', label: 'En attente' },
  { key: 'valide', label: 'Publiées' },
  { key: 'corrections_demandees', label: 'Corrections demandées', paths: ['/chercheur/corrections'] },
  { key: 'rejete', label: 'Rejetées' },
];

export default function MesPublications() {
  const { user } = useAuth();
  const toast = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const defaultTab = TABS.find((t) => t.paths?.includes(location.pathname))?.key || 'toutes';
  const [tab, setTab] = useState(defaultTab);
  const [publications, setPublications] = useState(() => db.listPublicationsByAuthor(user.id));
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    if (tab === 'toutes') return publications;
    return publications.filter((p) => p.statut === tab);
  }, [publications, tab]);

  function refresh() {
    setPublications(db.listPublicationsByAuthor(user.id));
  }

  function handleSubmitForValidation(pub) {
    db.updatePublication(pub.id, { statut: 'en_attente' });
    refresh();
    toast.success('Publication soumise pour validation.');
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    db.deletePublication(deleteTarget.id);
    refresh();
    toast.success('Brouillon supprimé.');
    setDeleteTarget(null);
  }

  return (
    <>
      <div className="page-title">
        <h1>Mes publications</h1>
        <p>Suivez le statut de vos travaux, de la rédaction à la publication.</p>
      </div>

      <div className="tabs" style={{ flexWrap: 'wrap', height: 'auto' }}>
        {TABS.map((t) => (
          <button key={t.key} className={`tab-btn ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            {t.label}
            {t.key !== 'toutes' && ` (${publications.filter((p) => p.statut === t.key).length})`}
          </button>
        ))}
      </div>

      <div className="panel-card" style={{ marginTop: 'var(--spacing-md)' }}>
        {filtered.length === 0 ? (
          <EmptyState
            icon="fa-file-circle-question"
            title="Aucune publication"
            message="Aucun élément dans cette catégorie pour le moment."
            action={
              <Link to="/chercheur/deposer" className="btn btn-primary btn-sm">
                <i className="fa-solid fa-file-circle-plus"></i> Déposer une publication
              </Link>
            }
          />
        ) : (
          <div className="table-wrap">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>Titre</th>
                  <th>Domaine</th>
                  <th>Statut</th>
                  <th>Mise à jour</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td style={{ maxWidth: 320 }}>
                      <div className="table-user-name">{p.titre}</div>
                      {p.commentaireValidation && (
                        <div className="table-user-email" style={{ color: 'var(--color-accent-dark)' }}>
                          <i className="fa-solid fa-comment-dots"></i> {p.commentaireValidation}
                        </div>
                      )}
                    </td>
                    <td>{p.domaine}</td>
                    <td>
                      <Badge tone={STATUTS_PUBLICATION[p.statut].tone}>{STATUTS_PUBLICATION[p.statut].label}</Badge>
                    </td>
                    <td>{p.dateMaj}</td>
                    <td>
                      <div className="row-actions">
                        {(p.statut === 'brouillon' || p.statut === 'corrections_demandees') && (
                          <button className="icon-btn" title="Modifier" onClick={() => navigate(`/chercheur/deposer?id=${p.id}`)}>
                            <i className="fa-solid fa-pen"></i>
                          </button>
                        )}
                        {p.statut === 'brouillon' && (
                          <button className="icon-btn" title="Soumettre pour validation" onClick={() => handleSubmitForValidation(p)}>
                            <i className="fa-solid fa-paper-plane"></i>
                          </button>
                        )}
                        {p.statut === 'corrections_demandees' && (
                          <button className="icon-btn" title="Resoumettre" onClick={() => handleSubmitForValidation(p)}>
                            <i className="fa-solid fa-paper-plane"></i>
                          </button>
                        )}
                        {p.statut === 'brouillon' && (
                          <button className="icon-btn icon-btn-danger" title="Supprimer" onClick={() => setDeleteTarget(p)}>
                            <i className="fa-solid fa-trash"></i>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Supprimer le brouillon"
        message={deleteTarget ? `Supprimer définitivement « ${deleteTarget.titre} » ?` : ''}
        confirmLabel="Supprimer"
        icon="fa-trash"
        danger
      />
    </>
  );
}
