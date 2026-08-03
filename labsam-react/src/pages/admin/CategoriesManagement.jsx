import { useState } from 'react';
import { db } from '../../data/db';
import { useToast } from '../../context/ToastContext';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';

export default function CategoriesManagement() {
  const toast = useToast();
  const [categories, setCategories] = useState(() => db.listCategories());
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [error, setError] = useState('');

  function refresh() {
    setCategories(db.listCategories());
  }

  function countUsage(nom) {
    return db.listPublications().filter((p) => p.domaine === nom).length;
  }

  function handleCreate(e) {
    e.preventDefault();
    setError('');
    if (!newName.trim()) return;
    try {
      db.createCategory(newName);
      setNewName('');
      refresh();
      toast.success('Catégorie ajoutée.');
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(cat) {
    setEditingId(cat.id);
    setEditingValue(cat.nom);
  }

  function saveEdit(id) {
    if (!editingValue.trim()) return;
    db.renameCategory(id, editingValue);
    setEditingId(null);
    refresh();
    toast.success('Catégorie renommée.');
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    try {
      db.deleteCategory(deleteTarget.id);
      refresh();
      toast.success('Catégorie supprimée.');
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message);
      setDeleteTarget(null);
    }
  }

  return (
    <>
      <div className="page-title">
        <h1>Catégories</h1>
        <p>Gérez les domaines scientifiques utilisés pour classer les publications.</p>
      </div>

      <div className="panel-card" style={{ maxWidth: 640, marginBottom: 'var(--spacing-md)' }}>
        <form onSubmit={handleCreate} style={{ display: 'flex', gap: 10 }}>
          <div className="field-control" style={{ flex: 1 }}>
            <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Nouvelle catégorie..." />
          </div>
          <button className="btn btn-primary" type="submit">
            <i className="fa-solid fa-plus"></i> Ajouter
          </button>
        </form>
        {error && (
          <div className="form-banner" role="alert" style={{ marginTop: 10 }}>
            <i className="fa-solid fa-circle-exclamation"></i>
            <span>{error}</span>
          </div>
        )}
      </div>

      <div className="panel-card" style={{ maxWidth: 640 }}>
        {categories.length === 0 ? (
          <EmptyState icon="fa-tag" title="Aucune catégorie" />
        ) : (
          categories.map((cat) => (
            <div key={cat.id} className="history-item">
              <div className="history-item-left" style={{ flex: 1 }}>
                <span className="history-type-icon">
                  <i className="fa-solid fa-tag"></i>
                </span>
                {editingId === cat.id ? (
                  <input
                    autoFocus
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && saveEdit(cat.id)}
                    style={{ padding: '6px 10px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', background: 'var(--color-bg)', color: 'var(--color-text)' }}
                  />
                ) : (
                  <div>
                    <div className="table-user-name">{cat.nom}</div>
                    <div className="table-user-email">{countUsage(cat.nom)} publication(s)</div>
                  </div>
                )}
              </div>
              <div className="row-actions">
                {editingId === cat.id ? (
                  <button className="icon-btn" title="Enregistrer" onClick={() => saveEdit(cat.id)}>
                    <i className="fa-solid fa-check"></i>
                  </button>
                ) : (
                  <button className="icon-btn" title="Renommer" onClick={() => startEdit(cat)}>
                    <i className="fa-solid fa-pen"></i>
                  </button>
                )}
                <button className="icon-btn icon-btn-danger" title="Supprimer" onClick={() => setDeleteTarget(cat)}>
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Supprimer la catégorie"
        message={deleteTarget ? `Supprimer « ${deleteTarget.nom} » ? Cette action est impossible si des publications l'utilisent encore.` : ''}
        confirmLabel="Supprimer"
        icon="fa-trash"
        danger
      />
    </>
  );
}
