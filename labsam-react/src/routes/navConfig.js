// Configuration du menu latéral par rôle.
// `implemented: true`  -> la page est réellement construite (phase 1).
// `implemented: false` -> le lien fonctionne et mène à une page "à venir"
//                         cohérente plutôt qu'à un lien mort ou une erreur.
//
// C'est la SEULE source de vérité pour la navigation : ajouter une entrée
// ici l'ajoute automatiquement au menu ET crée sa route protégée.

export const NAV_CONFIG = {
  administrateur: [
    {
      section: 'Général',
      items: [{ label: 'Tableau de bord', icon: 'fa-chart-column', path: '/dashboard/admin', implemented: true }],
    },
    {
      section: 'Gestion des utilisateurs',
      items: [
        { label: 'Utilisateurs', icon: 'fa-user', path: '/admin/utilisateurs', implemented: true, badgeFrom: 'usersCount' },
        { label: 'Rôles', icon: 'fa-bullseye', path: '/admin/roles', implemented: true },
        { label: 'Permissions', icon: 'fa-key', path: '/admin/permissions', implemented: true },
      ],
    },
    {
      section: 'Gestion documentaire',
      items: [
        { label: 'Documents', icon: 'fa-file-lines', path: '/admin/documents', implemented: true },
        { label: 'Publications', icon: 'fa-file-pen', path: '/admin/publications', implemented: true },
        { label: 'Validation', icon: 'fa-hourglass-half', path: '/biblio/validation', implemented: true, badgeFrom: 'pendingValidation' },
        { label: 'Collections', icon: 'fa-book', path: '/admin/collections', implemented: true },
        { label: 'Catégories', icon: 'fa-tag', path: '/admin/categories', implemented: true },
      ],
    },
    {
      section: 'Analyse',
      items: [
        { label: 'Rapports & Statistiques', icon: 'fa-chart-line', path: '/admin/rapports', implemented: true },
        { label: 'Recherche', icon: 'fa-magnifying-glass', path: '/admin/recherche', implemented: true },
      ],
    },
    {
      section: 'Système',
      items: [
        { label: 'Notifications', icon: 'fa-bell', path: '/notifications', implemented: true, badgeFrom: 'unreadNotifications' },
        { label: "Journal d'audit", icon: 'fa-clipboard-list', path: '/admin/journal-audit', implemented: true },
        { label: 'Logs système', icon: 'fa-terminal', path: '/admin/logs', implemented: false },
        { label: 'Paramètres', icon: 'fa-gear', path: '/parametres', implemented: true },
        { label: 'Sauvegardes', icon: 'fa-floppy-disk', path: '/admin/sauvegardes', implemented: true },
      ],
    },
  ],

  chercheur: [
    {
      section: 'Général',
      items: [{ label: 'Tableau de bord', icon: 'fa-chart-column', path: '/dashboard/chercheur', implemented: true }],
    },
    {
      section: 'Publications',
      items: [
        { label: 'Mes publications', icon: 'fa-file-pen', path: '/chercheur/publications', implemented: true },
        { label: 'Déposer', icon: 'fa-file-circle-plus', path: '/chercheur/deposer', implemented: true },
        { label: 'Brouillons', icon: 'fa-file-lines', path: '/chercheur/brouillons', implemented: true },
        { label: 'Corrections', icon: 'fa-pen-to-square', path: '/chercheur/corrections', implemented: true },
      ],
    },
    {
      section: 'Espace personnel',
      items: [
        { label: 'Favoris', icon: 'fa-star', path: '/chercheur/favoris', implemented: true },
        { label: 'Statistiques', icon: 'fa-chart-line', path: '/chercheur/statistiques', implemented: true },
        { label: 'Notifications', icon: 'fa-bell', path: '/notifications', implemented: true, badgeFrom: 'unreadNotifications' },
      ],
    },
    {
      section: 'Compte',
      items: [
        { label: 'Mon profil', icon: 'fa-id-badge', path: '/profil', implemented: true },
        { label: 'Paramètres', icon: 'fa-gear', path: '/parametres', implemented: true },
      ],
    },
  ],

  etudiant: [
    {
      section: 'Général',
      items: [{ label: 'Tableau de bord', icon: 'fa-chart-column', path: '/dashboard/etudiant', implemented: true }],
    },
    {
      section: 'Recherche',
      items: [{ label: 'Rechercher', icon: 'fa-magnifying-glass', path: '/etudiant/recherche', implemented: true }],
    },
    {
      section: 'Ma bibliothèque',
      items: [
        { label: 'Mes favoris', icon: 'fa-star', path: '/etudiant/favoris', implemented: true },
        { label: 'Mes téléchargements', icon: 'fa-download', path: '/etudiant/telechargements', implemented: true },
        { label: 'Historique', icon: 'fa-clock-rotate-left', path: '/etudiant/historique', implemented: true },
        { label: 'Collections suivies', icon: 'fa-book', path: '/etudiant/collections', implemented: true },
      ],
    },
    {
      section: 'Personnel',
      items: [
        { label: 'Notifications', icon: 'fa-bell', path: '/notifications', implemented: true, badgeFrom: 'unreadNotifications' },
        { label: 'Mon profil', icon: 'fa-id-badge', path: '/profil', implemented: true },
        { label: 'Paramètres', icon: 'fa-gear', path: '/parametres', implemented: true },
      ],
    },
  ],

  bibliothecaire: [
    {
      section: 'Général',
      items: [{ label: 'Tableau de bord', icon: 'fa-chart-column', path: '/dashboard/bibliothecaire', implemented: true }],
    },
    {
      section: 'Gestion',
      items: [
        { label: 'Publications à valider', icon: 'fa-hourglass-half', path: '/biblio/validation', implemented: true, badgeFrom: 'pendingValidation' },
        { label: 'Gestion des documents', icon: 'fa-file-lines', path: '/biblio/documents', implemented: true },
        { label: 'Collections', icon: 'fa-book', path: '/biblio/collections', implemented: true },
        { label: 'Catégories', icon: 'fa-tag', path: '/biblio/categories', implemented: true },
      ],
    },
    {
      section: 'Outils',
      items: [
        { label: 'Recherche documentaire', icon: 'fa-magnifying-glass', path: '/biblio/recherche', implemented: true },
        { label: 'Rapports', icon: 'fa-chart-line', path: '/biblio/rapports', implemented: true },
      ],
    },
    {
      section: 'Personnel',
      items: [
        { label: 'Notifications', icon: 'fa-bell', path: '/notifications', implemented: true, badgeFrom: 'unreadNotifications' },
        { label: 'Mon profil', icon: 'fa-id-badge', path: '/profil', implemented: true },
        { label: 'Paramètres', icon: 'fa-gear', path: '/parametres', implemented: true },
      ],
    },
  ],
};

export function flattenNav(roleKey) {
  return (NAV_CONFIG[roleKey] || []).flatMap((section) => section.items);
}
