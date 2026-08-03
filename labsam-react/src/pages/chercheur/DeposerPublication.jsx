import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { db } from '../../data/db';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function DeposerPublication() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const editId = params.get('id');
  const categories = db.listCategories();

  const [form, setForm] = useState({ titre: '', resume: '', domaine: categories[0]?.nom || '', motsCles: '', fichierNom: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [existing, setExisting] = useState(null);

  useEffect(() => {
    if (!editId) return;
    const pub = db.findPublicationById(editId);
    if (pub && pub.auteurId === user.id) {
      setExisting(pub);
      setForm({
        titre: pub.titre,
        resume: pub.resume,
        domaine: pub.domaine,
        motsCles: (pub.motsCles || []).join(', '),
        fichierNom: pub.fichierNom || '',
      });
    }
  }, [editId, user.id]);

  function change(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function validate() {
    if (!form.titre.trim()) return 'Le titre est obligatoire.';
    if (!form.resume.trim() || form.resume.trim().length < 30) return 'Le résumé doit contenir au moins 30 caractères.';
    return '';
  }

  function buildPayload() {
    return {
      titre: form.titre.trim(),
      resume: form.resume.trim(),
      domaine: form.domaine,
      motsCles: form.motsCles.split(',').map((m) => m.trim()).filter(Boolean),
      fichierNom: form.fichierNom,
      auteurId: user.id,
    };
  }

  function handleSave(statut) {
    setError('');
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      try {
        if (existing) {
          db.updatePublication(existing.id, { ...buildPayload(), statut });
        } else {
          db.createPublication({ ...buildPayload(), statut });
        }
        setSaving(false);
        toast.success(statut === 'en_attente' ? 'Publication soumise pour validation.' : 'Brouillon enregistré.');
        navigate(statut === 'en_attente' ? '/chercheur/publications' : '/chercheur/brouillons');
      } catch (e) {
        setSaving(false);
        setError(e.message);
      }
    }, 350);
  }

  return (
    <>
      <div className="page-title">
        <h1>{existing ? 'Modifier la publication' : 'Déposer une publication'}</h1>
        <p>Renseignez les informations de votre travail. Vous pouvez l'enregistrer en brouillon ou le soumettre directement.</p>
      </div>

      {existing?.commentaireValidation && (
        <div className="welcome-banner">
          <i className="fa-solid fa-comment-dots"></i>
          <span>
            <strong>Commentaire du bibliothécaire :</strong> {existing.commentaireValidation}
          </span>
        </div>
      )}

      <div className="panel-card" style={{ maxWidth: 720 }}>
        {error && (
          <div className="form-banner" role="alert">
            <i className="fa-solid fa-circle-exclamation"></i>
            <span>{error}</span>
          </div>
        )}

        <div className="field">
          <label>Titre de la publication</label>
          <div className="field-control">
            <input value={form.titre} onChange={(e) => change('titre', e.target.value)} placeholder="Ex : Analyse des mycotoxines dans le maïs..." />
          </div>
        </div>

        <div className="field">
          <label>Résumé</label>
          <div className="field-control">
            <textarea
              rows={5}
              value={form.resume}
              onChange={(e) => change('resume', e.target.value)}
              placeholder="Décrivez le contexte, la méthodologie et les résultats principaux..."
              style={{ width: '100%', padding: 12, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', background: 'var(--color-bg)', color: 'var(--color-text)', fontFamily: 'inherit', fontSize: 14, resize: 'vertical' }}
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field">
            <label>Domaine</label>
            <div className="field-control">
              <select value={form.domaine} onChange={(e) => change('domaine', e.target.value)}>
                {categories.map((d) => (
                  <option key={d.id} value={d.nom}>
                    {d.nom}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="field">
            <label>Mots-clés (séparés par des virgules)</label>
            <div className="field-control">
              <input value={form.motsCles} onChange={(e) => change('motsCles', e.target.value)} placeholder="ex : mycotoxines, sécurité alimentaire" />
            </div>
          </div>
        </div>

        <div className="field">
          <label>Document (PDF)</label>
          <div className="field-control">
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => change('fichierNom', e.target.files?.[0]?.name || '')}
            />
          </div>
          {form.fichierNom && (
            <span className="form-hint" style={{ marginTop: 6 }}>
              <i className="fa-solid fa-paperclip"></i> {form.fichierNom}
            </span>
          )}
        </div>

        <div className="ui-modal-footer" style={{ padding: 0, borderTop: 'none', marginTop: 'var(--spacing-lg)' }}>
          <button type="button" className="btn btn-outline" onClick={() => handleSave('brouillon')} disabled={saving}>
            <i className="fa-solid fa-floppy-disk"></i> Enregistrer en brouillon
          </button>
          <button type="button" className="btn btn-primary" onClick={() => handleSave('en_attente')} disabled={saving}>
            {saving ? <span className="ui-spinner" /> : <><i className="fa-solid fa-paper-plane"></i> Soumettre pour validation</>}
          </button>
        </div>
      </div>
    </>
  );
}
