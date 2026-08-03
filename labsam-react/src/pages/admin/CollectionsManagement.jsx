import { useState } from 'react';
import { db } from '../../data/db';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import EmptyState from '../../components/common/EmptyState';

const ICONS = ['fa-book', 'fa-shield-halved', 'fa-leaf', 'fa-flask-vial', 'fa-microscope', 'fa-dna', 'fa-seedling', 'fa-vial'];
const EMPTY_FORM = { nom: '', description: '', icone: 'fa-book' };

export default function CollectionsManagement() {
  const toast = useToast();
  const [collections, setCollections] = useState(() => db.listCollections());
  const [validated] = useState(() => db.listPublications().filter((p) => p.statut === 'valide'));

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [managingId, setManagingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  function refresh() {
    setCollections(db.listCollections());
  }

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormOpen(true);
  }

  function openEdit(c) {
    setEditingId(c.id);
    setForm({ nom: c.nom, description: c.description, icone: c.icone });
    setFormOpen(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nom.trim()) return;
    if (editingId) {
      db.updateCollection(editingId, form);
      toast.success('Collection mise à jour.');
    } else {
      db.createCollection(form);
      toast.success('Collection créée.');
    }
    refresh();
    setFormOpen(false);
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    db.deleteCollection(deleteTarget.id);
    refresh();
    toast.success('Collection supprimée.');
    setDeleteTarget(null);
  }

  function toggleDoc(pubId) {
    db.toggleDocumentInCollection(managingId, pubId);
    refresh();
  }

  const managing = collections.find((c) => c.id === managingId);

  return (
    <>
      <div className="page-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h1>Collections</h1>
          <p>Regroupez des publications validées par thématique pour faciliter leur découverte.</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="fa-solid fa-plus"></i> Nouvelle collection
        </button>
      </div>

      {collections.length === 0 ? (
        <EmptyState icon="fa-book" title="Aucune collection" />
      ) : (
        <div className="doc-grid">
          {collections.map((c) => (
            <div className="doc-card" key={c.id}>
              <div className="doc-card-top">
                <span className="doc-card-title">
                  <i className={`fa-solid ${c.icone}`} style={{ marginRight: 8, color: 'var(--color-primary)' }}></i>
                  {c.nom}
                </span>
              </div>
              <p className="doc-card-excerpt">{c.description}</p>
              <div className="doc-card-meta">
                <span>{c.documentIds.length} document(s)</span>
                <div className="row-actions">
                  <button className="icon-btn" title="Gérer les documents" onClick={() => setManagingId(c.id)}>
                    <i className="fa-solid fa-list-check"></i>
                  </button>
                  <button className="icon-btn" title="Modifier" onClick={() => openEdit(c)}>
                    <i className="fa-solid fa-pen"></i>
                  </button>
                  <button className="icon-btn icon-btn-danger" title="Supprimer" onClick={() => setDeleteTarget(c)}>
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editingId ? 'Modifier la collection' : 'Nouvelle collection'} width={520}>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Nom</label>
            <div className="field-control">
              <input value={form.nom} onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))} />
            </div>
          </div>
          <div className="field">
            <label>Description</label>
            <div className="field-control">
              <input value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
            </div>
          </div>
          <div className="field">
            <label>Icône</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {ICONS.map((icon) => (
                <button
                  type="button"
                  key={icon}
                  onClick={() => setForm((f) => ({ ...f, icone: icon }))}
                  className="icon-btn"
                  style={form.icone === icon ? { borderColor: 'var(--color-primary)', color: 'var(--color-primary)' } : undefined}
                >
                  <i className={`fa-solid ${icon}`}></i>
                </button>
              ))}
            </div>
          </div>
          <div className="ui-modal-footer" style={{ padding: 0, borderTop: 'none', marginTop: 'var(--spacing-md)' }}>
            <button type="button" className="btn btn-outline" onClick={() => setFormOpen(false)}>
              Annuler
            </button>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Enregistrer' : 'Créer'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal open={!!managingId} onClose={() => setManagingId(null)} title={managing ? `Documents — ${managing.nom}` : 'Documents'} width={560}>
        {validated.length === 0 ? (
          <EmptyState icon="fa-file-circle-question" title="Aucun document publié" message="Aucune publication validée n'est encore disponible." />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 400, overflowY: 'auto' }}>
            {validated.map((p) => (
              <label key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 4px', borderBottom: '1px solid var(--color-border)', cursor: 'pointer' }}>
                <input type="checkbox" checked={managing?.documentIds.includes(p.id) || false} onChange={() => toggleDoc(p.id)} />
                <div>
                  <div className="table-user-name">{p.titre}</div>
                  <div className="table-user-email">{p.domaine}</div>
                </div>
              </label>
            ))}
          </div>
        )}
      </Modal>

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Supprimer la collection"
        message={deleteTarget ? `Supprimer « ${deleteTarget.nom} » ? Les documents qu'elle contient ne seront pas supprimés.` : ''}
        confirmLabel="Supprimer"
        icon="fa-trash"
        danger
      />
    </>
  );
}
