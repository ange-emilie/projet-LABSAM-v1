// Jeu de données initial. Ce fichier ne sert qu'à amorcer localStorage
// la toute première fois — toutes les modifications ultérieures (créations,
// éditions, suppressions) vivent ensuite uniquement dans localStorage.

let counter = 100;
function nextId() {
  counter += 1;
  return `usr-${counter}`;
}

export function seedUsers() {
  const base = [
    {
      prenom: 'Fokou',
      nom: 'Elie',
      email: 'admin@labsam.org',
      role: 'administrateur',
      departement: 'Direction générale',
      telephone: '+237 690 00 00 01',
      statut: 'actif',
      mustChangePassword: false,
    },
    {
      prenom: 'Adèle',
      nom: 'Mballa',
      email: 'biblio@labsam.org',
      role: 'bibliothecaire',
      departement: 'Bibliothèque centrale',
      telephone: '+237 690 00 00 02',
      statut: 'actif',
      mustChangePassword: false,
    },
    {
      prenom: 'Serge',
      nom: 'Ngono',
      email: 'chercheur@labsam.org',
      role: 'chercheur',
      departement: 'Chimie alimentaire',
      telephone: '+237 690 00 00 03',
      statut: 'actif',
      mustChangePassword: false,
    },
    {
      prenom: 'Aïcha',
      nom: 'Bello',
      email: 'etudiant@labsam.org',
      role: 'etudiant',
      departement: 'Master 2 — Biotechnologies',
      telephone: '+237 690 00 00 04',
      statut: 'actif',
      mustChangePassword: false,
    },
    {
      prenom: 'Paul',
      nom: 'Tchoumi',
      email: 'paul.tchoumi@labsam.org',
      role: 'chercheur',
      departement: 'Microbiologie',
      telephone: '+237 690 00 00 05',
      statut: 'actif',
      mustChangePassword: true,
    },
    {
      prenom: 'Nadège',
      nom: 'Essomba',
      email: 'nadege.essomba@labsam.org',
      role: 'etudiant',
      departement: 'Licence 3 — Nutrition',
      telephone: '+237 690 00 00 06',
      statut: 'inactif',
      mustChangePassword: true,
    },
    {
      prenom: 'Bruno',
      nom: 'Fotso',
      email: 'bruno.fotso@labsam.org',
      role: 'bibliothecaire',
      departement: 'Bibliothèque centrale',
      telephone: '+237 690 00 00 07',
      statut: 'actif',
      mustChangePassword: true,
    },
  ];

  return base.map((u) => ({
    id: nextId(),
    dateCreation: '2026-01-14',
    dernierAcces: '2026-07-24',
    password: 'labsam2026',
    ...u,
  }));
}
