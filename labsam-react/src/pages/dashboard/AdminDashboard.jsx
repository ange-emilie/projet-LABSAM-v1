import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { db } from '../../data/db';
import KpiCard from '../../components/common/KpiCard';
import BarChart from '../../components/common/BarChart';
import DonutChart from '../../components/common/DonutChart';
import ActivityFeed from '../../components/common/ActivityFeed';

export default function AdminDashboard() {
  const { user } = useAuth();
  const toast = useToast();
  const [users, setUsers] = useState(() => db.listUsers());
  const [stats, setStats] = useState(() => db.getStats());
  const [validation, setValidation] = useState(() => db.getValidationCounts());
  const [activity, setActivity] = useState(() => db.listActivity());

  const counts = useMemo(() => {
    const byRole = { administrateur: 0, chercheur: 0, etudiant: 0, bibliothecaire: 0 };
    let actifs = 0;
    users.forEach((u) => {
      byRole[u.role] = (byRole[u.role] || 0) + 1;
      if (u.statut === 'actif') actifs += 1;
    });
    return { byRole, total: users.length, actifs };
  }, [users]);

  function handleSimulate() {
    setStats(db.simulateNewSubmission());
    setValidation(db.getValidationCounts());
    setActivity(db.listActivity());
    toast.success('Nouvelle publication simulée et journalisée.');
  }

  return (
    <>
      <div className="page-title">
        <h1>👋 Bonjour, {user.prenom}</h1>
        <p>Voici l'activité de la plateforme.</p>
      </div>

      <section className="kpi-grid">
        <KpiCard icon="fa-user" number={counts.total} label="Utilisateurs" change={`${counts.actifs} actifs`} trend="up" />
        <KpiCard icon="fa-microscope" number={counts.byRole.chercheur} label="Chercheurs" trend="neutral" />
        <KpiCard icon="fa-graduation-cap" number={counts.byRole.etudiant} label="Étudiants" trend="neutral" />
        <KpiCard icon="fa-book" number={counts.byRole.bibliothecaire} label="Bibliothécaires" change="Stable" trend="neutral" />
        <KpiCard icon="fa-file-lines" number={stats.documents.toLocaleString('fr-FR')} label="Documents" trend="up" change="5% ce mois" />
        <KpiCard icon="fa-hourglass-half" number={validation.en_attente} label="En attente" trend="down" change="À valider" accent="var(--color-orange)" />
        <KpiCard icon="fa-circle-check" number={validation.valide} label="Validés" trend="up" change="5%" accent="var(--color-green)" />
        <KpiCard icon="fa-circle-xmark" number={validation.rejete} label="Rejetés" trend="down" change="2%" accent="var(--color-danger, #EF4444)" />
        <KpiCard icon="fa-arrow-down" number={stats.downloads.toLocaleString('fr-FR')} label="Téléchargements" trend="up" change="23%" />
        <KpiCard icon="fa-eye" number={stats.views.toLocaleString('fr-FR')} label="Consultations" trend="up" change="18%" />
      </section>

      <section className="charts-grid">
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Publications par mois</h3>
          </div>
          <BarChart data={stats.publicationsByMonth} />
        </div>
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Statut des publications</h3>
          </div>
          <DonutChart
            segments={[
              { label: 'Validées', value: validation.valide, color: 'var(--color-green)' },
              { label: 'En attente', value: validation.en_attente, color: 'var(--color-orange)' },
              { label: 'Rejetées', value: validation.rejete, color: 'var(--color-red, #EF4444)' },
            ]}
          />
        </div>
      </section>

      <section className="dashboard-lower-grid">
        <div className="panel-card">
          <div className="chart-card-header">
            <h3>Activité récente</h3>
          </div>
          <ActivityFeed items={activity.slice(0, 6)} />
        </div>

        <div className="panel-card">
          <div className="chart-card-header">
            <h3>Actions rapides</h3>
          </div>
          <div className="quick-actions">
            <Link to="/admin/utilisateurs" className="quick-action">
              <i className="fa-solid fa-user-plus"></i>
              <span>Gérer les utilisateurs</span>
            </Link>
            <button className="quick-action" onClick={handleSimulate}>
              <i className="fa-solid fa-file-circle-plus"></i>
              <span>Simuler un dépôt</span>
            </button>
            <Link to="/profil" className="quick-action">
              <i className="fa-solid fa-id-badge"></i>
              <span>Mon profil</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
