import { useNavigate } from 'react-router-dom';
import { db } from '../../data/db';

const ICONS = {
  'Chimie alimentaire': 'fa-wheat-awn',
  'Microbiologie': 'fa-bacterium',
  'Nutrition & Diététique': 'fa-leaf',
  'Toxicologie': 'fa-flask-vial',
  'Biotechnologies': 'fa-dna',
  'Agro-transformation': 'fa-seedling',
};

export default function Categories() {
  const navigate = useNavigate();
  const categories = db.listCategories();
  const publications = db.listPublications().filter((p) => p.statut === 'valide');

  function countFor(nom) {
    return publications.filter((p) => p.domaine === nom).length;
  }

  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Catégories</span>
          <h2>Parcourir par domaine scientifique</h2>
          <p>Choisissez une catégorie pour voir les publications correspondantes dans la bibliothèque.</p>
        </div>

        <div className="cards-grid-4">
          {categories.map((c) => (
            <article className="info-card" key={c.id}>
              <div className="info-card-icon">
                <i className={`fa-solid ${ICONS[c.nom] || 'fa-tag'}`}></i>
              </div>
              <h4>{c.nom}</h4>
              <p>{countFor(c.nom)} document{countFor(c.nom) !== 1 ? 's' : ''}</p>
              <div style={{ marginTop: 14 }}>
                <button className="btn btn-outline btn-sm" onClick={() => navigate(`/bibliotheque?categorie=${encodeURIComponent(c.nom)}`)}>
                  Parcourir <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
