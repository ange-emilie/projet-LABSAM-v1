// Référentiel des rôles de l'application.
// Ajouter un rôle ici suffit pour qu'il apparaisse dans le formulaire de
// connexion et que la gestion des accès en tienne compte.

export const ROLES = {
  administrateur: {
    key: 'administrateur',
    label: 'Administrateur',
    icon: 'fa-user-shield',
    color: 'var(--color-blue)',
    dashboardPath: '/dashboard/admin',
    demoEmail: 'admin@labsam.org',
  },
  bibliothecaire: {
    key: 'bibliothecaire',
    label: 'Bibliothécaire',
    icon: 'fa-book',
    color: 'var(--color-green)',
    dashboardPath: '/dashboard/bibliothecaire',
    demoEmail: 'biblio@labsam.org',
  },
  chercheur: {
    key: 'chercheur',
    label: 'Chercheur',
    icon: 'fa-microscope',
    color: 'var(--color-orange)',
    dashboardPath: '/dashboard/chercheur',
    demoEmail: 'chercheur@labsam.org',
  },
  etudiant: {
    key: 'etudiant',
    label: 'Étudiant',
    icon: 'fa-graduation-cap',
    color: 'var(--color-yellow)',
    dashboardPath: '/dashboard/etudiant',
    demoEmail: 'etudiant@labsam.org',
  },
};

export const ROLE_LIST = Object.values(ROLES);

export function roleLabel(roleKey) {
  return ROLES[roleKey]?.label || roleKey;
}

export function dashboardPathForRole(roleKey) {
  return ROLES[roleKey]?.dashboardPath || '/connexion';
}

export function initialsFor(prenom, nom) {
  return `${(prenom || '?')[0] || ''}${(nom || '?')[0] || ''}`.toUpperCase();
}
