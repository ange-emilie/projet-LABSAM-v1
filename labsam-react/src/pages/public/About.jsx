export default function About() {
  return (
    <section className="section-block">
      <div className="container narrow">
        <div className="section-header">
          <h2>À propos du LABSAM</h2>
          <p>Laboratoire d'Analyse des Substances Alimentaires — Bibliothèque numérique scientifique.</p>
        </div>
        <div className="prose-card">
          <p>
            Le LABSAM centralise les publications, thèses et rapports produits par les chercheurs, étudiants et
            bibliothécaires du laboratoire, afin de faciliter la recherche, la validation et la diffusion des
            travaux scientifiques.
          </p>
          <p>
            La plateforme met à disposition des espaces dédiés à chaque profil : administration des comptes et des
            accès, dépôt et validation des publications, gestion des collections documentaires et suivi des
            ressources consultées.
          </p>
        </div>

        <div id="confidentialite" className="prose-card">
          <h3>Confidentialité</h3>
          <p>
            Les données des utilisateurs sont utilisées uniquement dans le cadre du fonctionnement de la
            plateforme et ne sont jamais partagées avec des tiers sans consentement.
          </p>
        </div>

        <div id="mentions-legales" className="prose-card">
          <h3>Mentions légales</h3>
          <p>LABSAM — Plateforme de gestion documentaire scientifique. Version 2.0.1 — © 2026.</p>
        </div>
      </div>
    </section>
  );
}
