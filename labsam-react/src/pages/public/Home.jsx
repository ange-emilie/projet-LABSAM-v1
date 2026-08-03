import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { NEWS } from '../../data/newsData';

const STATS = [
  {
    number: "12 847",
    label: "Documents",
    icon: "fa-book-open",
    description: "Ressources scientifiques",
    color: "#fa114c",
  },
  {
    number: "6 230",
    label: "Articles",
    icon: "fa-newspaper",
    description: "Publications évaluées",
    color: "#2563EB",
  },
  {
    number: "1 420",
    label: "Thèses",
    icon: "fa-graduation-cap",
    description: "Travaux de recherche",
    color: "#9333EA",
  },
  {
    number: "3 450",
    label: "Auteurs",
    icon: "fa-user-graduate",
    description: "Chercheurs contributeurs",
    color: "#f66618",
  },
];

const COLLECTIONS = [
  { 
    icon: 'fa-wheat-awn', 
    title: 'Chimie alimentaire', 
    count: 1284,
    description: 'Composition, analyse et sécurité des aliments'
  },
  { 
    icon: 'fa-bacterium', 
    title: 'Microbiologie', 
    count: 862,
    description: 'Étude des micro-organismes alimentaires'
  },
  { 
    icon: 'fa-leaf', 
    title: 'Nutrition & Diététique', 
    count: 940,
    description: 'Alimentation saine et équilibrée'
  },
  { 
    icon: 'fa-flask-vial', 
    title: 'Toxicologie', 
    count: 511,
    description: 'Analyse des contaminants et résidus'
  },
];

const DOMAINS = [
  { 
    icon: 'fa-microscope', 
    title: 'Sécurité sanitaire des aliments',
    description: 'Contrôle qualité et prévention des risques alimentaires'
  },
  { 
    icon: 'fa-dna', 
    title: 'Biotechnologies alimentaires',
    description: 'Innovations pour une production durable'
  },
  { 
    icon: 'fa-seedling', 
    title: 'Agro-transformation',
    description: 'Valorisation des produits agricoles'
  },
  { 
    icon: 'fa-vial', 
    title: 'Analyse des contaminants',
    description: 'Détection de résidus et polluants'
  },
];

const WHY_CHOOSE = [
  { icon: 'fa-bolt', title: 'Accès rapide aux publications', description: 'Trouvez instantanément les ressources dont vous avez besoin grâce à notre moteur de recherche optimisé.' },
  { icon: 'fa-magnifying-glass-plus', title: 'Recherche avancée', description: 'Filtrez par auteur, date, domaine et mots-clés pour des résultats précis et pertinents.' },
  { icon: 'fa-upload', title: 'Dépôt de travaux scientifiques', description: 'Partagez vos recherches et contribuez à l\'enrichissement de la bibliothèque numérique.' },
  { icon: 'fa-handshake', title: 'Collaboration entre chercheurs', description: 'Échangez, discutez et collaborez avec des experts de votre domaine.' },
];

export default function Home() {
  const [query, setQuery] = useState('');
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);
  const navigate = useNavigate();
  const { t } = useLanguage();
  const toast = useToast();

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = 'fr-FR';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      navigate(`/recherche?q=${encodeURIComponent(transcript)}`);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    navigate(`/recherche?q=${encodeURIComponent(query.trim())}`);
  }

  function handleMicClick() {
    if (!recognitionRef.current) {
      toast.warning("La recherche vocale n'est pas prise en charge par ce navigateur. Essayez avec Chrome.");
      return;
    }
    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }
    try {
      recognitionRef.current.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  }

  function handleExplore() {
    navigate('/collections');
  }

  function handleCollectionExplore(collection) {
    navigate(`/bibliotheque?categorie=${encodeURIComponent(collection.title)}`);
  }

  function handleDomainDiscover(domain) {
    navigate(`/recherche?q=${encodeURIComponent(domain.title)}`);
  }

  return (
    <>
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="hero hero-premium">
        <div className="hero-grid">
          <div className="hero-content">
            <span className="hero-badge">
              <i className="fa-solid fa-flask"></i>
              {t('Bibliothèque numérique scientifique')}
            </span>

            <h1>
              {t('Explorez les connaissances du')} <span className="highlight">LABSAM</span>
            </h1>

            <p className="hero-description">
              {t("Accédez à une collection de publications scientifiques, mémoires, thèses, articles et rapports spécialisés en sciences alimentaires. Une plateforme dédiée aux chercheurs, enseignants et étudiants.")}
            </p>

            <form className="hero-search" onSubmit={handleSearch}>
              <input
                type="text"
                aria-label="Recherche documentaire"
                placeholder={t('Rechercher un document, un auteur ou un sujet...')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className={`hero-search-mic ${listening ? 'listening' : ''}`}
                onClick={handleMicClick}
                aria-label="Recherche vocale"
                title="Recherche vocale"
              >
                <i className={`fa-solid ${listening ? 'fa-microphone-lines' : 'fa-microphone'}`}></i>
              </button>
              <button type="submit">
                <i className="fa-solid fa-magnifying-glass"></i>
                {t('Rechercher')}
              </button>
            </form>

            <div className="hero-actions">
              <button className="btn btn-outline-light" onClick={handleExplore}>
                <i className="fa-solid fa-layer-group"></i>
                {t('Explorer les collections')}
              </button>
            </div>

            <div className="hero-tags">
              <span>
                <i className="fa-solid fa-book-open"></i>
                {t('Articles')}
              </span>

              <span>
                <i className="fa-solid fa-graduation-cap"></i>
                {t('Thèses')}
              </span>

              <span>
                <i className="fa-solid fa-file-lines"></i>
                {t('Mémoires')}
              </span>

              <span>
                <i className="fa-solid fa-file-circle-check"></i>
                {t('Rapports')}
              </span>
            </div>

            <div className="hero-trust">
              <div>
                <strong>12 847+</strong>
                <span>{t('Documents')}</span>
              </div>

              <div>
                <strong>3 450+</strong>
                <span>{t('Chercheurs')}</span>
              </div>

              <div>
                <strong>25+</strong>
                <span>{t('Laboratoires partenaires')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          STATISTIQUES
          ============================================ */}
      <section className="stats stats-premium">
        <div className="container">
          <div className="section-header">
            <h2>{t('La bibliothèque en chiffres')}</h2>
            <p>
              {t("Une plateforme scientifique en constante évolution au service de la recherche, de l'enseignement et de l'innovation.")}
            </p>
          </div>

          <div className="stats-grid">
            {STATS.map((item) => (
              <article className="stat-card" key={item.label}>
                <div className="stat-icon" style={{ color: item.color }}>
                  <i className={`fa-solid ${item.icon}`}></i>
                </div>

                <h3 className="stat-number">{item.number}</h3>

                <h4 className="stat-title">{t(item.label)}</h4>

                <p className="stat-description">{t(item.description)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          COLLECTIONS
          ============================================ */}
      <section className="section-block" id="collections">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">{t('Collections')}</span>
            <h2>{t('Explorez nos collections scientifiques')}</h2>
            <p>
              {t('Découvrez les ressources documentaires organisées par domaine de recherche afin de faciliter vos travaux scientifiques.')}
            </p>
          </div>

          <div className="cards-grid-4">
            {COLLECTIONS.map((collection) => (
              <article className="collection-card info-card" key={collection.title}>
                <div className="collection-top">
                  <div className="info-card-icon">
                    <i className={`fa-solid ${collection.icon}`}></i>
                  </div>
                  <span className="collection-count">
                    {collection.count} {t('Documents').toLowerCase()}
                  </span>
                </div>

                <h4>{t(collection.title)}</h4>
                <p>{t(collection.description)}</p>

                <div className="collection-footer">
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => handleCollectionExplore(collection)}
                  >
                    {t('Explorer')}
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--spacing-xl)' }}>
            <button className="btn btn-outline" onClick={() => navigate('/categories')}>
              Voir toutes les catégories <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </section>

      {/* ============================================
          DOMAINES DE RECHERCHE
          ============================================ */}
      <section className="section-block alt" id="domaines">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">{t('Expertise')}</span>
            <h2>{t('Nos domaines de recherche')}</h2>
            <p>
              {t('Le LABSAM développe des travaux scientifiques dans plusieurs disciplines liées à la qualité, à la sécurité et à la transformation des aliments.')}
            </p>
          </div>

          <div className="cards-grid-4">
            {DOMAINS.map((domain) => (
              <article className="domain-card info-card" key={domain.title}>
                <div className="info-card-icon accent">
                  <i className={`fa-solid ${domain.icon}`}></i>
                </div>

                <h4>{t(domain.title)}</h4>
                <p>{t(domain.description)}</p>

                <div className="domain-footer">
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => handleDomainDiscover(domain)}
                  >
                    {t('Découvrir')}
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          POURQUOI CHOISIR LABSAM
          ============================================ */}
      <section className="section-block why-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">{t('Pourquoi nous ?')}</span>
            <h2>
              {t('Pourquoi choisir')} <span className="highlight">LABSAM</span>
            </h2>
            <p>
              {t('Une plateforme moderne pensée pour accompagner les chercheurs, enseignants et étudiants dans leurs activités scientifiques.')}
            </p>
          </div>

          <div className="cards-grid-4">
            {WHY_CHOOSE.map((item) => (
              <article className="feature-card info-card" key={item.title}>
                <div className="why-card-icon">
                  <i className={`fa-solid ${item.icon}`}></i>
                </div>
                <h4>{t(item.title)}</h4>
                <p>{t(item.description)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          ACTUALITÉS
          ============================================ */}
      <section className="section-block alt" id="actualites">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">{t('Actualités')}</span>
            <h2>{t('Les dernières publications')}</h2>
            <p>
              {t('Restez informé des nouveautés scientifiques et des événements du laboratoire.')}
            </p>
          </div>

          <div className="news-grid">
            {NEWS.map((news) => (
              <article className="news-card" key={news.slug}>
                <div className="news-header">
                  <span className="news-category">{t(news.category)}</span>
                  <span className="news-date">
                    <i className="fa-regular fa-calendar"></i>
                    {news.date}
                  </span>
                </div>

                <h4>{t(news.title)}</h4>
                <p>{t(news.excerpt)}</p>

                <button className="btn btn-outline btn-sm" onClick={() => navigate(`/actualites/${news.slug}`)}>
                  {t("Lire l'article")}
                  <i className="fa-solid fa-arrow-right"></i>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          CTA FINAL - AMÉLIORÉ ET DYNAMIQUE
          ============================================ */}
      <section className="cta cta-premium">
        <div className="container">
          <div className="cta-content">
            <div className="cta-badge">
              <i className="fa-solid fa-rocket"></i>
              <span>{t('Rejoignez la communauté')}</span>
            </div>

            <h2>
              {t('Prêt à contribuer à la')} <br />
              <span className="cta-highlight">{t('recherche scientifique')}</span>
            </h2>

            <p className="cta-description">
              {t("Rejoignez l'espace personnel du LABSAM pour déposer vos travaux, consulter les ressources et collaborer avec des chercheurs du monde entier.")}
            </p>

            <div className="cta-actions">
              <button className="btn btn-primary btn-lg cta-btn-primary" onClick={() => navigate('/connexion')}>
                <i className="fa-solid fa-right-to-bracket"></i> {t('Se connecter')}
              </button>
              <button className="btn btn-outline-light btn-lg cta-btn-secondary" onClick={() => navigate('/bibliotheque')}>
                <i className="fa-solid fa-book-open"></i> {t('Découvrir la bibliothèque')}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
