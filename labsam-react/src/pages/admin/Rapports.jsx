import { db } from '../../data/db';
import BarChart from '../../components/common/BarChart';
import DonutChart from '../../components/common/DonutChart';
import KpiCard from '../../components/common/KpiCard';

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

const ROLE_COLORS = {
  administrateur: 'var(--color-blue)',
  bibliothecaire: 'var(--color-green)',
  chercheur: 'var(--color-orange)',
  etudiant: 'var(--color-yellow)',
};

export default function Rapports() {
  const users = db.listUsers();
  const publications = db.listPublications();
  const stats = db.getStats();
  const categories = db.listCategories();

  const usersByRole = {};
  users.forEach((u) => {
    usersByRole[u.role] = (usersByRole[u.role] || 0) + 1;
  });
  const roleSegments = Object.entries(usersByRole).map(([role, value]) => ({
    label: role.charAt(0).toUpperCase() + role.slice(1),
    value,
    color: ROLE_COLORS[role] || 'var(--color-gray)',
  }));

  const statutCounts = {};
  publications.forEach((p) => {
    statutCounts[p.statut] = (statutCounts[p.statut] || 0) + 1;
  });
  const statutSegments = Object.entries(statutCounts).map(([statut, value]) => ({
    label: STATUT_LABELS[statut] || statut,
    value,
    color: STATUT_COLORS[statut] || 'var(--color-gray)',
  }));

  const domaineCounts = {};
  publications.forEach((p) => {
    domaineCounts[p.domaine] = (domaineCounts[p.domaine] || 0) + 1;
  });
  const domaineData = categories.map((c) => ({ label: c.nom.split(' ')[0], value: domaineCounts[c.nom] || 0 }));

  const topDocuments = [...publications]
    .filter((p) => p.statut === 'valide')
    .sort((a, b) => (b.telechargements || 0) - (a.telechargements || 0))
    .slice(0, 5);

  const totalTelechargements = publications.reduce((sum, p) => sum + (p.telechargements || 0), 0);
  const totalVues = publications.reduce((sum, p) => sum + (p.vues || 0), 0);

  return (
    <>
      <div className="page-title">
        <h1>Rapports &amp; Statistiques</h1>
        <p>Vue d'ensemble de l'activité de la plateforme, calculée en direct sur les données réelles.</p>
      </div>

      <section className="kpi-grid">
        <KpiCard icon="fa-user" number={users.length} label="Utilisateurs" trend="neutral" />
        <KpiCard icon="fa-file-lines" number={publications.length} label="Publications (tous statuts)" trend="neutral" />
        <KpiCard icon="fa-eye" number={totalVues} label="Consultations cumulées" trend="up" />
        <KpiCard icon="fa-download" number={totalTelechargements} label="Téléchargements cumulés" trend="up" />
      </section>

      <section className="charts-grid">
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Publications par domaine</h3>
          </div>
          <BarChart data={domaineData} color="var(--color-secondary)" />
        </div>
        <div className="panel-card">
          <div className="chart-card-header">
            <h3>Utilisateurs par rôle</h3>
          </div>
          <DonutChart segments={roleSegments} />
        </div>
      </section>

      <section className="charts-grid">
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Tendance mensuelle (plateforme)</h3>
          </div>
          <BarChart data={stats.publicationsByMonth} />
        </div>
        <div className="panel-card">
          <div className="chart-card-header">
            <h3>Publications par statut</h3>
          </div>
          <DonutChart segments={statutSegments} />
        </div>
      </section>

      <section className="panel-card">
        <div className="chart-card-header">
          <h3>Documents les plus téléchargés</h3>
        </div>
        {topDocuments.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>Aucun document publié pour le moment.</p>
        ) : (
          <div className="table-wrap">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>Titre</th>
                  <th>Domaine</th>
                  <th>Vues</th>
                  <th>Téléchargements</th>
                </tr>
              </thead>
              <tbody>
                {topDocuments.map((p) => (
                  <tr key={p.id}>
                    <td>{p.titre}</td>
                    <td>{p.domaine}</td>
                    <td>{p.vues}</td>
                    <td>{p.telechargements}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
