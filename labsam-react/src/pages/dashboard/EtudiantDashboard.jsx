import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../data/db';
import KpiCard from '../../components/common/KpiCard';
import DonutChart from '../../components/common/DonutChart';

const DOMAIN_COLORS = {
  'Chimie alimentaire': 'var(--color-primary)',
  'Microbiologie': 'var(--color-secondary)',
  'Nutrition & Diététique': 'var(--color-accent)',
  'Toxicologie': 'var(--color-yellow)',
  'Biotechnologies': 'var(--color-green-dark)',
  'Agro-transformation': 'var(--color-blue-light)',
};

export default function EtudiantDashboard() {
  const { user } = useAuth();
  const validatedDocs = db.listPublications().filter((p) => p.statut === 'valide');
  const favoris = db.listFavoriteIds(user.id);
  const history = db.listHistory(user.id);
  const telechargements = history.filter((h) => h.type === 'telechargement').length;

  const consultationsByDomain = {};
  history
    .map((h) => db.findPublicationById(h.pubId))
    .filter(Boolean)
    .forEach((p) => {
      consultationsByDomain[p.domaine] = (consultationsByDomain[p.domaine] || 0) + 1;
    });
  const donutSegments = Object.entries(consultationsByDomain).map(([label, value]) => ({
    label,
    value,
    color: DOMAIN_COLORS[label] || 'var(--color-gray)',
  }));

  return (
    <>
      <div className="page-title">
        <h1>Bonjour, {user.prenom} 🎓</h1>
        <p>Votre espace documentaire personnel.</p>
      </div>

      <section className="kpi-grid">
        <KpiCard icon="fa-star" number={favoris.length} label="Documents favoris" trend="neutral" />
        <KpiCard icon="fa-download" number={telechargements} label="Téléchargements" trend={telechargements > 0 ? 'up' : 'neutral'} />
        <KpiCard icon="fa-clock-rotate-left" number={history.length} label="Consultés récemment" trend="neutral" />
        <KpiCard icon="fa-file-lines" number={validatedDocs.length} label="Documents disponibles" trend="up" />
      </section>

      <section className="charts-grid">
        <div className="panel-card">
          <div className="chart-card-header">
            <h3>Répartition de vos consultations</h3>
          </div>
          {donutSegments.length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)', fontSize: 13 }}>
              Aucune consultation pour le moment — explorez la recherche documentaire pour commencer.
            </p>
          ) : (
            <DonutChart segments={donutSegments} />
          )}
        </div>
        <div className="panel-card">
          <div className="chart-card-header">
            <h3>Actions rapides</h3>
          </div>
          <div className="quick-actions">
            <Link to="/etudiant/recherche" className="quick-action">
              <i className="fa-solid fa-magnifying-glass"></i>
              <span>Rechercher un document</span>
            </Link>
            <Link to="/etudiant/favoris" className="quick-action">
              <i className="fa-solid fa-star"></i>
              <span>Voir mes favoris</span>
            </Link>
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
