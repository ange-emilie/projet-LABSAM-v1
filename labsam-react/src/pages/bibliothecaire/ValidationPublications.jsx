import { useMemo, useState } from 'react';
import { db } from '../../data/db';
import { useToast } from '../../context/ToastContext';
import { STATUTS_PUBLICATION } from '../../data/seedPublications';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { initialsFor } from '../../utils/roles';

const TABS = [
  { key: 'en_attente', label: 'En attente' },
  { key: 'valide', label: 'Publiées' },
  { key: 'corrections_demandees', label: 'Corrections demandées' },
  { key: 'rejete', label: 'Rejetées' },
];

export default function ValidationPublications() {
  const toast = useToast();
  const [tab, setTab] = useState('en_attente');
  const [publications, setPublications] = useState(() => db.listPublications());
  const [reviewing, setReviewing] = useState(null);
  const [actionModal, setActionModal] = useState(null); // { type: 'reject'|'corrections', pub }
  const [comment, setComment] = useState('');
  const [approveTarget, setApproveTarget] = useState(null);

  const filtered = useMemo(() => publications.filter((p) => p.statut === tab), [publications, tab]);

  function refresh() {
    setPublications(db.listPublications());
  }

  function authorName(id) {
    const u = db.findUserById(id);
    return u ? `${u.prenom} ${u.nom}` : 'Auteur inconnu';
  }

  function confirmApprove() {
    if (!approveTarget) return;
    db.validatePublication(approveTarget.id);
    refresh();
    toast.success('Publication validée et publiée.');
    setApproveTarget(null);
    setReviewing(null);
  }

  function submitActionModal(e) {
    e.preventDefault();
    if (!actionModal) return;
    if (!comment.trim()) {
      toast.warning('Merci de préciser un motif ou des instructions.');
      return;
    }
    if (actionModal.type === 'reject') {
      db.rejectPublication(actionModal.pub.id, comment.trim());
      toast.success('Publication rejetée.');
    } else {
      db.requestCorrections(actionModal.pub.id, comment.trim());
      toast.success('Corrections demandées à l’auteur.');
    }
    setComment('');
    setActionModal(null);
    setReviewing(null);
    refresh();
  }

  return (
    <>
      <div className="page-title">
        <h1>Publications à valider</h1>
        <p>Examinez les dépôts des chercheurs et étudiants avant leur mise en ligne.</p>
      </div>

      <div className="tabs" style={{ flexWrap: 'wrap', height: 'auto' }}>
        {TABS.map((t) => (
          <button key={t.key} className={`tab-btn ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            {t.label} ({publications.filter((p) => p.statut === t.key).length})
          </button>
        ))}
      </div>

      <div className="panel-card" style={{ marginTop: 'var(--spacing-md)' }}>
        {filtered.length === 0 ? (
          <EmptyState icon="fa-inbox" title="File vide" message="Aucune publication dans cette catégorie pour le moment." />
        ) : (
          <div className="table-wrap">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>Publication</th>
                  <th>Auteur</th>
                  <th>Domaine</th>
                  <th>Déposé le</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td style={{ maxWidth: 300 }}>
                      <div className="table-user-name">{p.titre}</div>
                    </td>
                    <td>
                      <div className="table-user">
                        <div className="avatar avatar-sm">{initialsFor(...authorName(p.auteurId).split(' '))}</div>
                        <span>{authorName(p.auteurId)}</span>
                      </div>
                    </td>
                    <td>{p.domaine}</td>
                    <td>{p.dateDepot}</td>
                    <td>
                      <div className="row-actions">
                        <button className="icon-btn" title="Examiner" onClick={() => setReviewing(p)}>
                          <i className="fa-solid fa-eye"></i>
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

      <Modal open={!!reviewing} onClose={() => setReviewing(null)} title="Examen de la publication" width={620}>
        {reviewing && (
          <>
            <h3 style={{ marginBottom: 6 }}>{reviewing.titre}</h3>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center' }}>
              <Badge tone={STATUTS_PUBLICATION[reviewing.statut].tone}>{STATUTS_PUBLICATION[reviewing.statut].label}</Badge>
              <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                Par {authorName(reviewing.auteurId)} — {reviewing.domaine}
              </span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 14 }}>{reviewing.resume}</p>
            {reviewing.motsCles?.length > 0 && (
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                {reviewing.motsCles.map((m) => (
                  <Badge key={m} tone="neutral">
                    {m}
                  </Badge>
                ))}
              </div>
            )}
            {reviewing.fichierNom && (
              <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 14 }}>
                <i className="fa-solid fa-paperclip"></i> {reviewing.fichierNom}
              </p>
            )}
            {reviewing.commentaireValidation && (
              <div className="form-banner">
                <i className="fa-solid fa-comment-dots"></i>
                <span>{reviewing.commentaireValidation}</span>
              </div>
            )}
          </>
        )}
        {reviewing?.statut === 'en_attente' && (
          <div className="ui-modal-footer" style={{ padding: 0, borderTop: 'none', marginTop: 'var(--spacing-lg)' }}>
            <button className="btn btn-outline" onClick={() => setActionModal({ type: 'corrections', pub: reviewing })}>
              <i className="fa-solid fa-pen-to-square"></i> Demander des corrections
            </button>
            <button className="btn btn-danger" onClick={() => setActionModal({ type: 'reject', pub: reviewing })}>
              <i className="fa-solid fa-xmark"></i> Rejeter
            </button>
            <button className="btn btn-primary" onClick={() => setApproveTarget(reviewing)}>
              <i className="fa-solid fa-check"></i> Valider
            </button>
          </div>
        )}
      </Modal>

      <Modal
        open={!!actionModal}
        onClose={() => { setActionModal(null); setComment(''); }}
        title={actionModal?.type === 'reject' ? 'Motif du rejet' : 'Corrections demandées'}
        width={480}
      >
        <form onSubmit={submitActionModal}>
          <div className="field">
            <label>{actionModal?.type === 'reject' ? 'Expliquez pourquoi cette publication est rejetée' : 'Précisez les corrections attendues'}</label>
            <div className="field-control">
              <textarea
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                autoFocus
                style={{ width: '100%', padding: 12, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', background: 'var(--color-bg)', color: 'var(--color-text)', fontFamily: 'inherit', fontSize: 14, resize: 'vertical' }}
              />
            </div>
          </div>
          <div className="ui-modal-footer" style={{ padding: 0, borderTop: 'none', marginTop: 'var(--spacing-md)' }}>
            <button type="button" className="btn btn-outline" onClick={() => { setActionModal(null); setComment(''); }}>
              Annuler
            </button>
            <button type="submit" className={`btn ${actionModal?.type === 'reject' ? 'btn-danger' : 'btn-primary'}`}>
              Confirmer
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        open={!!approveTarget}
        onClose={() => setApproveTarget(null)}
        onConfirm={confirmApprove}
        title="Valider la publication"
        message={approveTarget ? `Publier « ${approveTarget.titre} » sur la plateforme ?` : ''}
        confirmLabel="Valider"
        icon="fa-check"
      />
    </>
  );
}
