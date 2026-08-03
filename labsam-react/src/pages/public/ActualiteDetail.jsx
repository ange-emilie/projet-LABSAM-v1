import { Link, useParams } from 'react-router-dom';
import { findNewsBySlug } from '../../data/newsData';

export default function ActualiteDetail() {
  const { slug } = useParams();
  const news = findNewsBySlug(slug);

  if (!news) {
    return (
      <div className="status-page">
        <div className="status-icon">
          <i className="fa-solid fa-newspaper"></i>
        </div>
        <h1>Actualité introuvable</h1>
        <p>Cette actualité n'existe pas ou a été retirée.</p>
        <div className="status-actions">
          <Link to="/" className="btn btn-primary">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="section-block">
      <div className="container narrow">
        <Link to="/#actualites" className="btn btn-outline btn-sm" style={{ marginBottom: 'var(--spacing-lg)' }}>
          <i className="fa-solid fa-arrow-left"></i> Retour aux actualités
        </Link>

        <div className="prose-card">
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
            <span className="news-category" style={{ background: 'var(--color-primary)' }}>
              {news.category}
            </span>
            <span className="news-date">
              <i className="fa-regular fa-calendar"></i> {news.date}
            </span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 28, marginBottom: 16 }}>{news.title}</h2>
          <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>{news.body}</p>
        </div>
      </div>
    </section>
  );
}
