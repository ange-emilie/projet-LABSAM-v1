import { useRef, useState } from 'react';
import { exportAll, importAll } from '../../utils/storage';
import { resetDemoData } from '../../data/db';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/common/ConfirmModal';

export default function Sauvegardes() {
  const toast = useToast();
  const fileInputRef = useRef(null);
  const [resetOpen, setResetOpen] = useState(false);

  function handleExport() {
    const data = exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `labsam-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast.success('Sauvegarde téléchargée.');
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        importAll(data);
        toast.success('Sauvegarde restaurée. Rechargement...');
        window.setTimeout(() => window.location.reload(), 800);
      } catch (err) {
        toast.error('Fichier de sauvegarde invalide.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function confirmReset() {
    resetDemoData();
    setResetOpen(false);
    toast.success('Données de démonstration restaurées. Rechargement...');
    window.setTimeout(() => window.location.reload(), 800);
  }

  return (
    <>
      <div className="page-title">
        <h1>Sauvegardes</h1>
        <p>Exportez ou restaurez l'intégralité des données de la plateforme (stockées localement dans ce navigateur).</p>
      </div>

      <div className="panel-card" style={{ maxWidth: 640, marginBottom: 'var(--spacing-md)' }}>
        <div className="chart-card-header">
          <h3>Exporter une sauvegarde</h3>
        </div>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 12 }}>
          Téléchargez un fichier JSON contenant tous les comptes, publications, collections et paramètres actuels.
        </p>
        <button className="btn btn-primary" onClick={handleExport}>
          <i className="fa-solid fa-download"></i> Télécharger la sauvegarde
        </button>
      </div>

      <div className="panel-card" style={{ maxWidth: 640, marginBottom: 'var(--spacing-md)' }}>
        <div className="chart-card-header">
          <h3>Restaurer une sauvegarde</h3>
        </div>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 12 }}>
          Importez un fichier JSON précédemment exporté. Les données actuelles seront remplacées.
        </p>
        <input ref={fileInputRef} type="file" accept="application/json" onChange={handleFileChange} style={{ display: 'none' }} />
        <button className="btn btn-outline" onClick={handleImportClick}>
          <i className="fa-solid fa-upload"></i> Importer un fichier
        </button>
      </div>

      <div className="panel-card" style={{ maxWidth: 640 }}>
        <div className="chart-card-header">
          <h3>Réinitialiser les données de démonstration</h3>
        </div>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 12 }}>
          Remet la plateforme dans son état de démonstration initial. Toutes les modifications seront perdues.
        </p>
        <button className="btn btn-danger" onClick={() => setResetOpen(true)}>
          <i className="fa-solid fa-rotate-left"></i> Réinitialiser
        </button>
      </div>

      <ConfirmModal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={confirmReset}
        title="Réinitialiser les données"
        message="Toutes les données actuelles (comptes créés, publications, favoris...) seront remplacées par les données de démonstration d'origine. Cette action est irréversible."
        confirmLabel="Réinitialiser"
        icon="fa-rotate-left"
        danger
      />
    </>
  );
}
