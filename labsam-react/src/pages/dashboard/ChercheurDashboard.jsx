import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../data/db';
import KpiCard from '../../components/common/KpiCard';
import BarChart from '../../components/common/BarChart';
import ActivityFeed from '../../components/common/ActivityFeed';

export default function ChercheurDashboard() {
  const { user } = useAuth();
  const stats = db.getStats();
  const activity = db.listActivity();
  const mine = db.listPublicationsByAuthor(user.id);

  const counts = {
    total: mine.length,
    enAttente: mine.filter((p) => p.statut === 'en_attente').length,
    valide: mine.filter((p) => p.statut === 'valide').length,
    corrections: mine.filter((p) => p.statut === 'corrections_demandees').length,
  };
  const totalTelechargements = mine.reduce((sum, p) => sum + (p.telechargements || 0), 0);

  return (
    <>
      <div className="page-title">
        <h1>Bonjour, {user.prenom} 🔬</h1>
        <p>Aperçu de votre activité de recherche.</p>
      </div>

      <section className="kpi-grid">
        <KpiCard icon="fa-file-pen" number={counts.total} label="Mes publications" trend="neutral" />
        <KpiCard icon="fa-hourglass-half" number={counts.enAttente} label="En attente de validation" trend="neutral" accent="var(--color-orange)" />
        <KpiCard icon="fa-pen-to-square" number={counts.corrections} label="Corrections demandées" trend="neutral" accent="var(--color-orange)" />
        <KpiCard icon="fa-download" number={totalTelechargements} label="Téléchargements reçus" trend="up" />
      </section>

      <section className="charts-grid">
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Publications de la plateforme par mois</h3>
          </div>
          <BarChart data={stats.publicationsByMonth} color="var(--color-secondary)" />
        </div>
        <div className="panel-card">
          <div className="chart-card-header">
            <h3>Actions rapides</h3>
          </div>
          <div className="quick-actions">
            <Link to="/chercheur/deposer" className="quick-action">
              <i className="fa-solid fa-file-circle-plus"></i>
              <span>Déposer une publication</span>
            </Link>
            <Link to="/chercheur/publications" className="quick-action">
              <i className="fa-solid fa-file-pen"></i>
              <span>Voir mes publications</span>
            </Link>
            <Link to="/profil" className="quick-action">
              <i className="fa-solid fa-id-badge"></i>
              <span>Mon profil</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="panel-card">
        <div className="chart-card-header">
          <h3>Activité récente de la plateforme</h3>
        </div>
        <ActivityFeed items={activity.slice(0, 5)} />
      </section>
    </>
  );
}
