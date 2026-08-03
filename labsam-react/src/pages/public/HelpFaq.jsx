import { useMemo, useState } from 'react';
import EmptyState from '../../components/common/EmptyState';

const FAQS = [
  {
    q: 'Comment obtenir un compte LABSAM ?',
    a: "Les comptes sont créés exclusivement par un administrateur. Contactez l'administration de votre établissement pour en faire la demande.",
  },
  {
    q: 'J’ai oublié mon mot de passe, que faire ?',
    a: 'Utilisez le lien « Mot de passe oublié ? » sur la page de connexion pour recevoir les instructions de réinitialisation.',
  },
  {
    q: 'Comment déposer une publication ?',
    a: 'Les chercheurs peuvent déposer une publication depuis leur tableau de bord, dans la section Publications.',
  },
  {
    q: 'Qui valide les publications déposées ?',
    a: 'Les bibliothécaires et administrateurs valident les publications avant leur diffusion sur la plateforme.',
  },
  {
    q: 'Comment modifier les informations de mon profil ?',
    a: 'Rendez-vous dans « Mon profil » depuis le menu de votre tableau de bord pour modifier vos informations autorisées.',
  },
];

export default function HelpFaq() {
  const [query, setQuery] = useState('');
  const [openIndex, setOpenIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [query]);

  return (
    <section className="section-block">
      <div className="container narrow">
        <div className="section-header">
          <h2>Aide &amp; FAQ</h2>
          <p>Questions fréquentes sur l'utilisation de la plateforme LABSAM.</p>
        </div>

        <div className="faq-search">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            placeholder="Rechercher une question..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon="fa-circle-question" title="Aucun résultat" message={`Aucune question ne correspond à « ${query} ».`} />
        ) : (
          <div className="faq-list">
            {filtered.map((f, i) => (
              <div className={`faq-item ${openIndex === i ? 'open' : ''}`} key={f.q}>
                <button className="faq-question" onClick={() => setOpenIndex(openIndex === i ? -1 : i)}>
                  <span>{f.q}</span>
                  <i className={`fa-solid ${openIndex === i ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                </button>
                {openIndex === i && <div className="faq-answer">{f.a}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
