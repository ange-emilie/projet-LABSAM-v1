import { db } from '../../data/db';
import { useAuth } from '../../context/AuthContext';
import KpiCard from '../../components/common/KpiCard';
import DonutChart from '../../components/common/DonutChart';
import EmptyState from '../../components/common/EmptyState';

const STATUT_COLORS = {
  valide: 'var(--color-green)',
  en_attente: 'var(--color-orange)',
  rejete: 'var(--color-red)',
  corrections_demandees: 'var(--color-yellow)',
  brouillon: 'var(--color-gray)',
};
const STATUT_LABELS = {
  valide: 'Publiées',
  en_attente: 'En attente',
  rejete: 'Rejetées',
  corrections_demandees: 'Corrections',
  brouillon: 'Brouillons',
};

export default function ChercheurStatistiques() {
  const { user } = useAuth();
  const mine = db.listPublications().filter((p) => p.auteurId === user.id);

  const totalVues = mine.reduce((sum, p) => sum + (p.vues || 0), 0);
  const totalTelechargements = mine.reduce((sum, p) => sum + (p.telechargements || 0), 0);
  const published = mine.filter((p) => p.statut === 'valide');

  const statutCounts = {};
  mine.forEach((p) => {
    statutCounts[p.statut] = (statutCounts[p.statut] || 0) + 1;
  });
  const segments = Object.entries(statutCounts).map(([statut, value]) => ({
    label: STATUT_LABELS[statut] || statut,
    value,
    color: STATUT_COLORS[statut] || 'var(--color-gray)',
  }));

  const topPublication = [...published].sort((a, b) => (b.telechargements || 0) - (a.telechargements || 0))[0];

  if (mine.length === 0) {
    return (
      <>
        <div className="page-title">
          <h1>Mes statistiques</h1>
          <p>Aperçu de l'impact de vos publications.</p>
        </div>
        <EmptyState icon="fa-chart-line" title="Aucune publication" message="Déposez votre première publication pour voir apparaître vos statistiques ici." />
      </>
    );
  }

  return (
    <>
      <div className="page-title">
        <h1>Mes statistiques</h1>
        <p>Aperçu de l'impact de vos publications.</p>
      </div>

      <section className="kpi-grid">
        <KpiCard icon="fa-file-pen" number={mine.length} label="Publications totales" trend="neutral" />
        <KpiCard icon="fa-circle-check" number={published.length} label="Publiées" trend="up" accent="var(--color-green)" />
        <KpiCard icon="fa-eye" number={totalVues} label="Consultations cumulées" trend="up" />
        <KpiCard icon="fa-download" number={totalTelechargements} label="Téléchargements cumulés" trend="up" />
      </section>

      <section className="charts-grid">
        <div className="panel-card">
          <div className="chart-card-header">
            <h3>Répartition par statut</h3>
          </div>
          <DonutChart segments={segments} />
        </div>
        <div className="panel-card">
          <div className="chart-card-header">
            <h3>Publication la plus consultée</h3>
          </div>
          {topPublication ? (
            <div>
              <div className="table-user-name" style={{ marginBottom: 6 }}>{topPublication.titre}</div>
              <div className="table-user-email" style={{ marginBottom: 12 }}>{topPublication.domaine}</div>
              <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'var(--color-text-secondary)' }}>
                <span><i className="fa-solid fa-eye"></i> {topPublication.vues} vues</span>
                <span><i className="fa-solid fa-download"></i> {topPublication.telechargements} téléchargements</span>
              </div>
            </div>
          ) : (
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>Aucune publication publiée pour le moment.</p>
          )}
        </div>
      </section>
    </>
  );
}
