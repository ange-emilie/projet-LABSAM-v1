import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { db } from '../../data/db';
import { useState } from 'react';
import KpiCard from '../../components/common/KpiCard';
import ActivityFeed from '../../components/common/ActivityFeed';

export default function BibliothecaireDashboard() {
  const { user } = useAuth();
  const toast = useToast();
  const [validation, setValidation] = useState(() => db.getValidationCounts());
  const [activity, setActivity] = useState(() => db.listActivity());

  function handleSimulate() {
    db.simulateNewSubmission();
    setValidation(db.getValidationCounts());
    setActivity(db.listActivity());
    toast.success('Un nouveau dépôt vient d’arriver dans la file de validation.');
  }

  return (
    <>
      <div className="page-title">
        <h1>Bonjour, {user.prenom} 📚</h1>
        <p>Suivi de la validation et de la gestion documentaire.</p>
      </div>

      <section className="kpi-grid">
        <KpiCard icon="fa-hourglass-half" number={validation.en_attente} label="À valider" trend="down" accent="var(--color-orange)" />
        <KpiCard icon="fa-pen-to-square" number={validation.corrections_demandees} label="Corrections demandées" trend="neutral" accent="var(--color-indigo)" />
        <KpiCard icon="fa-circle-check" number={validation.valide} label="Publiés" trend="up" accent="var(--color-green)" />
        <KpiCard icon="fa-circle-xmark" number={validation.rejete} label="Rejetés" trend="down" accent="var(--color-danger)" />
      </section>
 
      <section className="dashboard-lower-grid">
        <div className="panel-card">
          <div className="chart-card-header">
            <h3>Activité récente</h3>
          </div>
          <ActivityFeed items={activity.slice(0, 5)} />
        </div>
        <div className="panel-card">
          <div className="chart-card-header">
            <h3>Actions rapides</h3>
          </div>
          <div className="quick-actions">
            <Link to="/biblio/validation" className="quick-action">
              <i className="fa-solid fa-hourglass-half"></i>
              <span>Publications à valider ({validation.en_attente})</span>
            </Link>
            <button className="quick-action" onClick={handleSimulate}>
              <i className="fa-solid fa-inbox"></i>
              <span>Simuler un nouveau dépôt</span>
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
