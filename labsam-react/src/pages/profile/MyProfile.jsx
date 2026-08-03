import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { roleLabel } from '../../utils/roles';
import { readAndResizeImage } from '../../utils/imageResize';
import Avatar from '../../components/common/Avatar';

export default function MyProfile() {
  const { user, updateProfile, changePassword } = useAuth();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const showWelcome = params.get('bienvenue') === '1' && user.mustChangePassword;
  const isAdmin = user.role === 'administrateur';
  const [tab, setTab] = useState(isAdmin ? 'infos' : 'photo');
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    prenom: user.prenom,
    nom: user.nom,
    telephone: user.telephone || '',
    departement: user.departement || '',
  });
  const [savingInfo, setSavingInfo] = useState(false);

  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [pwError, setPwError] = useState('');
  const [savingPw, setSavingPw] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  function dismissWelcome() {
    params.delete('bienvenue');
    setParams(params, { replace: true });
  }

  function handleInfoSubmit(e) {
    e.preventDefault();
    setSavingInfo(true);
    window.setTimeout(() => {
      updateProfile(form);
      setSavingInfo(false);
      toast.success('Profil mis à jour.');
    }, 300);
  }

  async function handlePhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const dataUrl = await readAndResizeImage(file, 240);
      updateProfile({ photoDataUrl: dataUrl });
      toast.success('Photo de profil mise à jour.');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  }

  function handleRemovePhoto() {
    updateProfile({ photoDataUrl: '' });
    toast.info('Photo de profil retirée.');
  }

  function handlePasswordSubmit(e) {
    e.preventDefault();
    setPwError('');
    if (pwForm.next.length < 8) {
      setPwError('Le nouveau mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    if (pwForm.next !== pwForm.confirm) {
      setPwError('Les deux mots de passe ne correspondent pas.');
      return;
    }
    setSavingPw(true);
    window.setTimeout(() => {
      try {
        changePassword(pwForm.current, pwForm.next);
        setPwForm({ current: '', next: '', confirm: '' });
        setSavingPw(false);
        toast.success('Mot de passe modifié avec succès.');
        if (showWelcome) dismissWelcome();
      } catch (err) {
        setSavingPw(false);
        setPwError(err.message);
      }
    }, 300);
  }

  return (
    <>
      <div className="page-title">
        <h1>Mon profil</h1>
        <p>Consultez vos informations personnelles.</p>
      </div>

      {showWelcome && (
        <div className="welcome-banner">
          <i className="fa-solid fa-triangle-exclamation"></i>
          <span>
            Bienvenue ! Pour la sécurité de votre compte, nous vous recommandons de changer votre mot de passe temporaire
            dès maintenant, dans l'onglet « Sécurité ».
          </span>
        </div>
      )}

      <div className="profile-grid">
        <div className="profile-card">
          <Avatar user={user} size="lg" className="avatar-lg" />
          <h3>
            {user.prenom} {user.nom}
          </h3>
          <div className="role-tag">{roleLabel(user.role)}</div>
          <div className="profile-meta">
            <div>
              <span>Email</span>
              <strong>{user.email}</strong>
            </div>
            {user.telephone && (
              <div>
                <span>Téléphone</span>
                <strong>{user.telephone}</strong>
              </div>
            )}
            {user.departement && (
              <div>
                <span>{user.role === 'etudiant' ? 'Filière' : 'Département'}</span>
                <strong>{user.departement}</strong>
              </div>
            )}
            <div>
              <span>Statut</span>
              <strong>{user.statut === 'actif' ? 'Actif' : 'Inactif'}</strong>
            </div>
            <div>
              <span>Membre depuis</span>
              <strong>{user.dateCreation}</strong>
            </div>
          </div>
        </div>

        <div>
          <div className="tabs">
            {isAdmin && (
              <button className={`tab-btn ${tab === 'infos' ? 'active' : ''}`} onClick={() => setTab('infos')}>
                Informations
              </button>
            )}
            <button className={`tab-btn ${tab === 'photo' ? 'active' : ''}`} onClick={() => setTab('photo')}>
              Photo de profil
            </button>
            <button className={`tab-btn ${tab === 'securite' ? 'active' : ''}`} onClick={() => setTab('securite')}>
              Sécurité
            </button>
          </div>

          {tab === 'infos' && isAdmin && (
            <div className="panel-card">
              <form onSubmit={handleInfoSubmit} noValidate>
                <div className="form-grid-2">
                  <div className="field">
                    <label>Prénom</label>
                    <div className="field-control">
                      <input value={form.prenom} onChange={(e) => setForm((f) => ({ ...f, prenom: e.target.value }))} />
                    </div>
                  </div>
                  <div className="field">
                    <label>Nom</label>
                    <div className="field-control">
                      <input value={form.nom} onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))} />
                    </div>
                  </div>
                </div>
                <div className="field">
                  <label>Email institutionnel</label>
                  <div className="field-control">
                    <input value={user.email} disabled title="L'email ne peut pas être modifié" />
                  </div>
                </div>
                <div className="form-grid-2">
                  <div className="field">
                    <label>Téléphone</label>
                    <div className="field-control">
                      <input value={form.telephone} onChange={(e) => setForm((f) => ({ ...f, telephone: e.target.value }))} />
                    </div>
                  </div>
                  <div className="field">
                    <label>Département</label>
                    <div className="field-control">
                      <input value={form.departement} onChange={(e) => setForm((f) => ({ ...f, departement: e.target.value }))} />
                    </div>
                  </div>
                </div>
                <button className="btn btn-primary" type="submit" disabled={savingInfo}>
                  {savingInfo ? <span className="ui-spinner" /> : 'Enregistrer les modifications'}
                </button>
              </form>
            </div>
          )}

          {tab === 'photo' && (
            <div className="panel-card">
              {!isAdmin && (
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
                  <i className="fa-solid fa-circle-info"></i> Seuls votre mot de passe et votre photo de profil sont modifiables.
                  Pour toute autre information, contactez un administrateur.
                </p>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
                <Avatar user={user} size="lg" className="avatar-lg" style={{ margin: 0 }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    style={{ display: 'none' }}
                  />
                  <button className="btn btn-primary btn-sm" onClick={() => fileInputRef.current?.click()} disabled={uploadingPhoto} type="button">
                    {uploadingPhoto ? <span className="ui-spinner" /> : <><i className="fa-solid fa-camera"></i> Choisir une photo</>}
                  </button>
                  {user.photoDataUrl && (
                    <button className="btn btn-outline btn-sm" onClick={handleRemovePhoto} type="button">
                      <i className="fa-solid fa-trash"></i> Retirer la photo
                    </button>
                  )}
                  <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>JPG, PNG — redimensionnée automatiquement.</span>
                </div>
              </div>
            </div>
          )}

          {tab === 'securite' && (
            <div className="panel-card">
              <form onSubmit={handlePasswordSubmit} noValidate>
                {pwError && (
                  <div className="form-banner" role="alert">
                    <i className="fa-solid fa-circle-exclamation"></i>
                    <span>{pwError}</span>
                  </div>
                )}
                <div className="field">
                  <label>Mot de passe actuel</label>
                  <div className="field-control">
                    <input type="password" value={pwForm.current} onChange={(e) => setPwForm((f) => ({ ...f, current: e.target.value }))} />
                  </div>
                </div>
                <div className="form-grid-2">
                  <div className="field">
                    <label>Nouveau mot de passe</label>
                    <div className="field-control">
                      <input type="password" value={pwForm.next} onChange={(e) => setPwForm((f) => ({ ...f, next: e.target.value }))} placeholder="8 caractères minimum" />
                    </div>
                  </div>
                  <div className="field">
                    <label>Confirmer</label>
                    <div className="field-control">
                      <input type="password" value={pwForm.confirm} onChange={(e) => setPwForm((f) => ({ ...f, confirm: e.target.value }))} />
                    </div>
                  </div>
                </div>
                <button className="btn btn-primary" type="submit" disabled={savingPw}>
                  {savingPw ? <span className="ui-spinner" /> : 'Changer le mot de passe'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
