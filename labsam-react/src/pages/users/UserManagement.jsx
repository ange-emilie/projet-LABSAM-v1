import { useMemo, useState } from 'react';
import { db } from '../../data/db';
import { useToast } from '../../context/ToastContext';
import { ROLE_LIST, roleLabel } from '../../utils/roles';
import Avatar from '../../components/common/Avatar';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';

const EMPTY_FORM = { prenom: '', nom: '', email: '', role: 'etudiant', departement: '', telephone: '', statut: 'actif' };

export default function UserManagement() {
  const toast = useToast();
  const [users, setUsers] = useState(() => db.listUsers());
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statutFilter, setStatutFilter] = useState('');

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      const matchesQuery =
        !q ||
        `${u.prenom} ${u.nom} ${u.email}`.toLowerCase().includes(q) ||
        (u.departement || '').toLowerCase().includes(q);
      const matchesRole = !roleFilter || u.role === roleFilter;
      const matchesStatut = !statutFilter || u.statut === statutFilter;
      return matchesQuery && matchesRole && matchesStatut;
    });
  }, [users, query, roleFilter, statutFilter]);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setFormOpen(true);
  }

  function openEdit(u) {
    setEditingId(u.id);
    setForm({ prenom: u.prenom, nom: u.nom, email: u.email, role: u.role, departement: u.departement || '', telephone: u.telephone || '', statut: u.statut });
    setFormError('');
    setFormOpen(true);
  }

  function handleFormChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    if (!form.prenom.trim() || !form.nom.trim() || !form.email.trim()) {
      setFormError('Le prénom, le nom et l’email sont obligatoires.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFormError('Veuillez saisir un email valide.');
      return;
    }
    try {
      if (editingId) {
        db.updateUser(editingId, form);
        toast.success('Utilisateur mis à jour.');
      } else {
        db.createUser(form);
        toast.success('Compte créé. Un mot de passe temporaire a été attribué.');
      }
      setUsers(db.listUsers());
      setFormOpen(false);
    } catch (err) {
      setFormError(err.message);
    }
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    db.deleteUser(deleteTarget.id);
    setUsers(db.listUsers());
    toast.success(`Compte de ${deleteTarget.prenom} ${deleteTarget.nom} supprimé.`);
    setDeleteTarget(null);
  }

  function handleToggleStatus(u) {
    db.toggleUserStatus(u.id);
    setUsers(db.listUsers());
    toast.info(`Compte ${u.statut === 'actif' ? 'désactivé' : 'réactivé'}.`);
  }

  return (
    <>
      <div className="page-title">
        <h1>Gestion des utilisateurs</h1>
        <p>Créez, modifiez et gérez les accès de tous les comptes de la plateforme.</p>
      </div>

      <div className="toolbar">
        <div className="toolbar-search">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder="Rechercher un utilisateur..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="">Tous les rôles</option>
          {ROLE_LIST.map((r) => (
            <option key={r.key} value={r.key}>
              {r.label}
            </option>
          ))}
        </select>
        <select value={statutFilter} onChange={(e) => setStatutFilter(e.target.value)}>
          <option value="">Tous les statuts</option>
          <option value="actif">Actif</option>
          <option value="inactif">Inactif</option>
        </select>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="fa-solid fa-user-plus"></i> Nouvel utilisateur
        </button>
      </div>

      <div className="panel-card">
        {filtered.length === 0 ? (
          <EmptyState icon="fa-users-slash" title="Aucun utilisateur" message="Aucun compte ne correspond à ces critères." />
        ) : (
          <div className="table-wrap">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>Utilisateur</th>
                  <th>Rôle</th>
                  <th>Département</th>
                  <th>Statut</th>
                  <th>Dernier accès</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <div className="table-user">
                        <Avatar user={u} size="sm" />
                        <div>
                          <div className="table-user-name">
                            {u.prenom} {u.nom}
                          </div>
                          <div className="table-user-email">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <Badge tone="info">{roleLabel(u.role)}</Badge>
                    </td>
                    <td>{u.departement || '—'}</td>
                    <td>
                      <Badge tone={u.statut === 'actif' ? 'success' : 'neutral'}>{u.statut === 'actif' ? 'Actif' : 'Inactif'}</Badge>
                      {u.mustChangePassword && (
                        <span className="mini-note" title="Doit changer son mot de passe">
                          <i className="fa-solid fa-key"></i>
                        </span>
                      )}
                    </td>
                    <td>{formatDate(u.dernierAcces)}</td>
                    <td>
                      <div className="row-actions">
                        <button className="icon-btn" title="Modifier" onClick={() => openEdit(u)}>
                          <i className="fa-solid fa-pen"></i>
                        </button>
                        <button
                          className="icon-btn"
                          title={u.statut === 'actif' ? 'Désactiver' : 'Réactiver'}
                          onClick={() => handleToggleStatus(u)}
                        >
                          <i className={`fa-solid ${u.statut === 'actif' ? 'fa-user-slash' : 'fa-user-check'}`}></i>
                        </button>
                        <button className="icon-btn icon-btn-danger" title="Supprimer" onClick={() => setDeleteTarget(u)}>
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

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editingId ? "Modifier l'utilisateur" : 'Nouvel utilisateur'} width={560}>
        <form onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className="form-banner" role="alert">
              <i className="fa-solid fa-circle-exclamation"></i>
              <span>{formError}</span>
            </div>
          )}
          <div className="form-grid-2">
            <div className="field">
              <label>Prénom</label>
              <div className="field-control">
                <input value={form.prenom} onChange={(e) => handleFormChange('prenom', e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label>Nom</label>
              <div className="field-control">
                <input value={form.nom} onChange={(e) => handleFormChange('nom', e.target.value)} />
              </div>
            </div>
          </div>
          <div className="field">
            <label>Email institutionnel</label>
            <div className="field-control">
              <input type="email" value={form.email} onChange={(e) => handleFormChange('email', e.target.value)} placeholder="prenom.nom@labsam.org" />
            </div>
          </div>
          <div className="form-grid-2">
            <div className="field">
              <label>Rôle</label>
              <div className="field-control">
                <select value={form.role} onChange={(e) => handleFormChange('role', e.target.value)}>
                  {ROLE_LIST.map((r) => (
                    <option key={r.key} value={r.key}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label>Statut</label>
              <div className="field-control">
                <select value={form.statut} onChange={(e) => handleFormChange('statut', e.target.value)}>
                  <option value="actif">Actif</option>
                  <option value="inactif">Inactif</option>
                </select>
              </div>
            </div>
          </div>
          <div className="form-grid-2">
            <div className="field">
              <label>Département / Filière</label>
              <div className="field-control">
                <input value={form.departement} onChange={(e) => handleFormChange('departement', e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label>Téléphone</label>
              <div className="field-control">
                <input value={form.telephone} onChange={(e) => handleFormChange('telephone', e.target.value)} />
              </div>
            </div>
          </div>
          {!editingId && (
            <p className="form-hint">
              <i className="fa-solid fa-circle-info"></i> Un mot de passe temporaire sera généré ; l'utilisateur devra le
              changer à sa première connexion.
            </p>
          )}
          <div className="ui-modal-footer">
            <button type="button" className="btn btn-outline" onClick={() => setFormOpen(false)}>
              Annuler
            </button>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Enregistrer' : 'Créer le compte'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Supprimer l'utilisateur"
        message={deleteTarget ? `Voulez-vous vraiment supprimer le compte de ${deleteTarget.prenom} ${deleteTarget.nom} ? Cette action est irréversible.` : ''}
        confirmLabel="Supprimer"
        icon="fa-trash"
        danger
      />
    </>
  );
}

function formatDate(value) {
  if (!value || value === '—') return '—';
  try {
    return new Date(value).toLocaleString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return value;
  }
}
