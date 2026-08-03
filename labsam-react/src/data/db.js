// Couche "base de données" simulée : aucune requête réseau n'est faite.
// Tout est persisté dans localStorage afin que les créations/éditions/
// suppressions survivent au rechargement de la page (contrainte du sujet :
// "aucune donnée statique lorsque cela peut être évité").

import { ensureSeeded, writeJSON, readJSON } from '../utils/storage';
import { seedUsers } from './seedUsers';
import { seedPublications } from './seedPublications';

const USERS_KEY = 'users';
const ACTIVITY_KEY = 'activity';
const STATS_KEY = 'systemStats';
const PUBLICATIONS_KEY = 'publications';
const FAVORITES_KEY = 'favorites';
const HISTORY_KEY = 'history';
const NOTIFICATIONS_KEY = 'notifications';
const CATEGORIES_KEY = 'categories';
const COLLECTIONS_KEY = 'collections';
const PERMISSIONS_KEY = 'permissions';
const FOLLOWED_COLLECTIONS_KEY = 'followedCollections';

// Fonctionnalités que l'administrateur peut activer/désactiver par rôle.
// Toute autre route (tableau de bord, profil, notifications, paramètres)
// reste toujours accessible et n'apparaît pas ici.
export const TOGGLABLE_FEATURES = {
  chercheur: [
    { path: '/chercheur/publications', label: 'Mes publications' },
    { path: '/chercheur/deposer', label: 'Déposer une publication' },
    { path: '/chercheur/brouillons', label: 'Brouillons' },
    { path: '/chercheur/corrections', label: 'Corrections' },
    { path: '/chercheur/statistiques', label: 'Statistiques personnelles' },
    { path: '/chercheur/favoris', label: 'Favoris' },
  ],
  etudiant: [
    { path: '/etudiant/recherche', label: 'Rechercher' },
    { path: '/etudiant/favoris', label: 'Mes favoris' },
    { path: '/etudiant/telechargements', label: 'Mes téléchargements' },
    { path: '/etudiant/historique', label: 'Historique' },
    { path: '/etudiant/collections', label: 'Collections suivies' },
  ],
  bibliothecaire: [
    { path: '/biblio/validation', label: 'Publications à valider' },
    { path: '/biblio/documents', label: 'Gestion des documents' },
    { path: '/biblio/collections', label: 'Collections' },
    { path: '/biblio/categories', label: 'Catégories' },
    { path: '/biblio/recherche', label: 'Recherche documentaire' },
    { path: '/biblio/rapports', label: 'Rapports' },
  ],
};

function seedPermissions() {
  const all = {};
  Object.entries(TOGGLABLE_FEATURES).forEach(([role, items]) => {
    all[role] = {};
    items.forEach((item) => {
      all[role][item.path] = true;
    });
  });
  return all;
}

function seedStats() {
  return {
    documents: 12480,
    downloads: 125430,
    views: 456210,
    publicationsByMonth: [
      { label: 'Fév', value: 62 },
      { label: 'Mar', value: 78 },
      { label: 'Avr', value: 54 },
      { label: 'Mai', value: 91 },
      { label: 'Juin', value: 84 },
      { label: 'Juil', value: 103 },
    ],
  };
}

function seedActivity() {
  return [
    { id: 'act-1', date: '2026-07-25T09:12:00', icon: 'fa-user-plus', text: "Nouveau compte créé pour Bruno Fotso (Bibliothécaire)" },
    { id: 'act-2', date: '2026-07-24T16:40:00', icon: 'fa-file-circle-check', text: 'Publication « Analyse des mycotoxines dans le maïs » validée' },
    { id: 'act-3', date: '2026-07-24T11:05:00', icon: 'fa-triangle-exclamation', text: 'Compte de Nadège Essomba désactivé' },
    { id: 'act-4', date: '2026-07-23T14:22:00', icon: 'fa-file-import', text: '12 nouveaux documents importés dans la collection Chimie' },
    { id: 'act-5', date: '2026-07-22T08:50:00', icon: 'fa-key', text: 'Mot de passe réinitialisé pour Paul Tchoumi' },
  ];
}

function getPublicationsRaw() {
  return ensureSeeded(PUBLICATIONS_KEY, seedPublications);
}

function savePublications(list) {
  writeJSON(PUBLICATIONS_KEY, list);
}

function getFavoritesRaw() {
  return ensureSeeded(FAVORITES_KEY, () => ({}));
}

function getFollowedCollectionsRaw() {
  return ensureSeeded(FOLLOWED_COLLECTIONS_KEY, () => ({}));
}

function getHistoryRaw() {
  return ensureSeeded(HISTORY_KEY, () => []);
}

function seedNotifications() {
  return [
    { id: 'notif-1', userId: 'usr-103', icon: 'fa-file-circle-check', title: 'Publication validée', body: 'Votre publication « Analyse des mycotoxines dans le maïs stocké en zone tropicale » est désormais publiée.', date: '2026-06-10T09:00:00', read: true, link: '/chercheur/publications' },
    { id: 'notif-2', userId: 'usr-105', icon: 'fa-pen-to-square', title: 'Corrections demandées', body: 'Le bibliothécaire a demandé des corrections sur « Détection rapide de Salmonella spp. dans les produits laitiers ».', date: '2026-07-18T10:30:00', read: false, link: '/chercheur/corrections' },
    { id: 'notif-3', userId: 'usr-102', icon: 'fa-hourglass-half', title: 'Nouvelle publication à valider', body: 'Serge Ngono a déposé « Impact de la fermentation sur la valeur nutritionnelle du manioc ».', date: '2026-07-20T08:15:00', read: false, link: '/biblio/validation' },
    { id: 'notif-4', userId: 'usr-101', icon: 'fa-user-plus', title: 'Nouveau compte créé', body: 'Le compte de Bruno Fotso (Bibliothécaire) a été créé avec succès.', date: '2026-07-25T09:12:00', read: true, link: '/admin/utilisateurs' },
  ];
}

function seedCategories() {
  return [
    { id: 'cat-1', nom: 'Chimie alimentaire' },
    { id: 'cat-2', nom: 'Microbiologie' },
    { id: 'cat-3', nom: 'Nutrition & Diététique' },
    { id: 'cat-4', nom: 'Toxicologie' },
    { id: 'cat-5', nom: 'Biotechnologies' },
    { id: 'cat-6', nom: 'Agro-transformation' },
  ];
}

function seedCollections() {
  return [
    { id: 'col-1', nom: 'Sécurité sanitaire des aliments', description: 'Travaux sur la contamination, la détection et la prévention des risques alimentaires.', icone: 'fa-shield-halved', documentIds: [] },
    { id: 'col-2', nom: 'Nutrition & santé publique', description: 'Études sur la valeur nutritionnelle et les habitudes alimentaires locales.', icone: 'fa-leaf', documentIds: [] },
  ];
}

function getUsersRaw() {
  return ensureSeeded(USERS_KEY, seedUsers);
}

function saveUsers(users) {
  writeJSON(USERS_KEY, users);
}

function pushActivity(entry) {
  const list = ensureSeeded(ACTIVITY_KEY, seedActivity);
  const updated = [{ id: `act-${Date.now()}`, date: new Date().toISOString(), ...entry }, ...list].slice(0, 30);
  writeJSON(ACTIVITY_KEY, updated);
  return updated;
}

function pushNotification(userId, entry) {
  if (!userId) return;
  const list = ensureSeeded(NOTIFICATIONS_KEY, seedNotifications);
  const updated = [{ id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, userId, date: new Date().toISOString(), read: false, ...entry }, ...list];
  writeJSON(NOTIFICATIONS_KEY, updated);
  return updated;
}

export const db = {
  // ---------- Utilisateurs ----------
  listUsers() {
    return getUsersRaw();
  },
  findUserByEmail(email) {
    return getUsersRaw().find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  },
  findUserById(id) {
    return getUsersRaw().find((u) => u.id === id);
  },
  createUser(data) {
    const users = getUsersRaw();
    if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
      throw new Error('Un compte existe déjà avec cet email.');
    }
    const newUser = {
      id: `usr-${Date.now()}`,
      dateCreation: new Date().toISOString().slice(0, 10),
      dernierAcces: '—',
      statut: 'actif',
      mustChangePassword: true,
      password: data.password || 'labsam2026',
      ...data,
    };
    const updated = [newUser, ...users];
    saveUsers(updated);
    pushActivity({ icon: 'fa-user-plus', text: `Nouveau compte créé pour ${newUser.prenom} ${newUser.nom} (${newUser.role})` });
    return newUser;
  },
  updateUser(id, patch) {
    const users = getUsersRaw();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) throw new Error('Utilisateur introuvable.');
    const updated = { ...users[idx], ...patch };
    const list = [...users];
    list[idx] = updated;
    saveUsers(list);
    return updated;
  },
  deleteUser(id) {
    const users = getUsersRaw();
    const target = users.find((u) => u.id === id);
    const list = users.filter((u) => u.id !== id);
    saveUsers(list);
    if (target) {
      pushActivity({ icon: 'fa-user-xmark', text: `Compte supprimé : ${target.prenom} ${target.nom}` });
    }
    return list;
  },
  toggleUserStatus(id) {
    const user = this.findUserById(id);
    if (!user) throw new Error('Utilisateur introuvable.');
    const statut = user.statut === 'actif' ? 'inactif' : 'actif';
    const updated = this.updateUser(id, { statut });
    pushActivity({ icon: statut === 'actif' ? 'fa-user-check' : 'fa-user-slash', text: `Compte ${statut === 'actif' ? 'réactivé' : 'désactivé'} : ${user.prenom} ${user.nom}` });
    return updated;
  },

  // ---------- Publications ----------
  listPublications() {
    return getPublicationsRaw();
  },
  listPublicationsByAuthor(authorId) {
    return getPublicationsRaw().filter((p) => p.auteurId === authorId);
  },
  findPublicationById(id) {
    return getPublicationsRaw().find((p) => p.id === id);
  },
  createPublication(data) {
    const list = getPublicationsRaw();
    const now = new Date().toISOString().slice(0, 10);
    const newPub = {
      id: `pub-${Date.now()}`,
      dateDepot: now,
      dateMaj: now,
      telechargements: 0,
      vues: 0,
      commentaireValidation: '',
      statut: 'brouillon',
      ...data,
    };
    savePublications([newPub, ...list]);
    if (newPub.statut === 'en_attente') {
      const author = this.findUserById(newPub.auteurId);
      pushActivity({ icon: 'fa-file-circle-plus', text: `Nouvelle publication déposée${author ? ` par ${author.prenom} ${author.nom}` : ''} : « ${newPub.titre} »` });
      this.notifyValidators(newPub, author);
    }
    return newPub;
  },
  updatePublication(id, patch) {
    const list = getPublicationsRaw();
    const idx = list.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error('Publication introuvable.');
    const wasPending = list[idx].statut === 'en_attente';
    const updated = { ...list[idx], ...patch, dateMaj: new Date().toISOString().slice(0, 10) };
    const next = [...list];
    next[idx] = updated;
    savePublications(next);
    if (!wasPending && updated.statut === 'en_attente') {
      const author = this.findUserById(updated.auteurId);
      pushActivity({ icon: 'fa-file-circle-plus', text: `Nouvelle publication déposée${author ? ` par ${author.prenom} ${author.nom}` : ''} : « ${updated.titre} »` });
      this.notifyValidators(updated, author);
    }
    return updated;
  },
  deletePublication(id) {
    const list = getPublicationsRaw();
    const next = list.filter((p) => p.id !== id);
    savePublications(next);
    return next;
  },
  notifyValidators(pub, author) {
    const validators = this.listUsers().filter((u) => (u.role === 'bibliothecaire' || u.role === 'administrateur') && u.statut === 'actif');
    validators.forEach((v) => {
      pushNotification(v.id, {
        icon: 'fa-hourglass-half',
        title: 'Nouvelle publication à valider',
        body: `${author ? `${author.prenom} ${author.nom}` : 'Un auteur'} a déposé « ${pub.titre} ».`,
        link: '/biblio/validation',
      });
    });
  },
  validatePublication(id) {
    const pub = this.findPublicationById(id);
    const updated = this.updatePublication(id, { statut: 'valide', commentaireValidation: '' });
    if (pub) {
      pushActivity({ icon: 'fa-file-circle-check', text: `Publication validée : « ${pub.titre} »` });
      pushNotification(pub.auteurId, { icon: 'fa-file-circle-check', title: 'Publication validée', body: `Votre publication « ${pub.titre} » est désormais publiée.`, link: '/chercheur/publications' });
    }
    return updated;
  },
  rejectPublication(id, comment) {
    const pub = this.findPublicationById(id);
    const updated = this.updatePublication(id, { statut: 'rejete', commentaireValidation: comment || '' });
    if (pub) {
      pushActivity({ icon: 'fa-file-circle-xmark', text: `Publication rejetée : « ${pub.titre} »` });
      pushNotification(pub.auteurId, { icon: 'fa-file-circle-xmark', title: 'Publication rejetée', body: `« ${pub.titre} » a été rejetée. ${comment || ''}`, link: '/chercheur/publications' });
    }
    return updated;
  },
  requestCorrections(id, comment) {
    const pub = this.findPublicationById(id);
    const updated = this.updatePublication(id, { statut: 'corrections_demandees', commentaireValidation: comment || '' });
    if (pub) {
      pushActivity({ icon: 'fa-pen-to-square', text: `Corrections demandées pour : « ${pub.titre} »` });
      pushNotification(pub.auteurId, { icon: 'fa-pen-to-square', title: 'Corrections demandées', body: `Des corrections sont demandées sur « ${pub.titre} ».`, link: '/chercheur/corrections' });
    }
    return updated;
  },
  getValidationCounts() {
    const list = getPublicationsRaw();
    return {
      total: list.length,
      valide: list.filter((p) => p.statut === 'valide').length,
      en_attente: list.filter((p) => p.statut === 'en_attente').length,
      rejete: list.filter((p) => p.statut === 'rejete').length,
      corrections_demandees: list.filter((p) => p.statut === 'corrections_demandees').length,
      brouillon: list.filter((p) => p.statut === 'brouillon').length,
    };
  },

  // ---------- Catégories ----------
  listCategories() {
    return ensureSeeded(CATEGORIES_KEY, seedCategories);
  },
  createCategory(nom) {
    const list = this.listCategories();
    if (list.some((c) => c.nom.toLowerCase() === nom.trim().toLowerCase())) {
      throw new Error('Cette catégorie existe déjà.');
    }
    const next = [...list, { id: `cat-${Date.now()}`, nom: nom.trim() }];
    writeJSON(CATEGORIES_KEY, next);
    return next;
  },
  renameCategory(id, nom) {
    const list = this.listCategories();
    const oldCat = list.find((c) => c.id === id);
    const next = list.map((c) => (c.id === id ? { ...c, nom: nom.trim() } : c));
    writeJSON(CATEGORIES_KEY, next);
    if (oldCat && oldCat.nom !== nom.trim()) {
      const pubs = getPublicationsRaw().map((p) => (p.domaine === oldCat.nom ? { ...p, domaine: nom.trim() } : p));
      savePublications(pubs);
    }
    return next;
  },
  deleteCategory(id) {
    const list = this.listCategories();
    const cat = list.find((c) => c.id === id);
    const inUse = cat && getPublicationsRaw().some((p) => p.domaine === cat.nom);
    if (inUse) throw new Error('Impossible de supprimer : des publications utilisent encore cette catégorie.');
    const next = list.filter((c) => c.id !== id);
    writeJSON(CATEGORIES_KEY, next);
    return next;
  },

  // ---------- Collections ----------
  listCollections() {
    return ensureSeeded(COLLECTIONS_KEY, seedCollections);
  },
  findCollectionById(id) {
    return this.listCollections().find((c) => c.id === id);
  },
  createCollection(data) {
    const list = this.listCollections();
    const next = [{ id: `col-${Date.now()}`, documentIds: [], ...data }, ...list];
    writeJSON(COLLECTIONS_KEY, next);
    return next;
  },
  updateCollection(id, patch) {
    const list = this.listCollections();
    const next = list.map((c) => (c.id === id ? { ...c, ...patch } : c));
    writeJSON(COLLECTIONS_KEY, next);
    return next;
  },
  deleteCollection(id) {
    const next = this.listCollections().filter((c) => c.id !== id);
    writeJSON(COLLECTIONS_KEY, next);
    return next;
  },
  toggleDocumentInCollection(collectionId, pubId) {
    const list = this.listCollections();
    const next = list.map((c) => {
      if (c.id !== collectionId) return c;
      const has = c.documentIds.includes(pubId);
      return { ...c, documentIds: has ? c.documentIds.filter((id) => id !== pubId) : [...c.documentIds, pubId] };
    });
    writeJSON(COLLECTIONS_KEY, next);
    return next;
  },

  // ---------- Permissions ----------
  getPermissions() {
    return ensureSeeded(PERMISSIONS_KEY, seedPermissions);
  },
  isAllowed(role, path) {
    if (role === 'administrateur') return true;
    const perms = this.getPermissions();
    if (!perms[role] || !(path in perms[role])) return true; // route non togglable -> toujours autorisée
    return perms[role][path];
  },
  setPermission(role, path, enabled) {
    const perms = this.getPermissions();
    const next = { ...perms, [role]: { ...perms[role], [path]: enabled } };
    writeJSON(PERMISSIONS_KEY, next);
    return next;
  },

  // ---------- Collections suivies (par étudiant) ----------
  listFollowedCollectionIds(userId) {
    return getFollowedCollectionsRaw()[userId] || [];
  },
  isFollowingCollection(userId, collectionId) {
    return this.listFollowedCollectionIds(userId).includes(collectionId);
  },
  toggleFollowCollection(userId, collectionId) {
    const all = getFollowedCollectionsRaw();
    const current = all[userId] || [];
    const next = current.includes(collectionId) ? current.filter((id) => id !== collectionId) : [collectionId, ...current];
    const updated = { ...all, [userId]: next };
    writeJSON(FOLLOWED_COLLECTIONS_KEY, updated);
    return next.includes(collectionId);
  },

  // ---------- Favoris (par utilisateur) ----------
  listFavoriteIds(userId) {
    return getFavoritesRaw()[userId] || [];
  },
  isFavorite(userId, pubId) {
    return this.listFavoriteIds(userId).includes(pubId);
  },
  toggleFavorite(userId, pubId) {
    const all = getFavoritesRaw();
    const current = all[userId] || [];
    const next = current.includes(pubId) ? current.filter((id) => id !== pubId) : [pubId, ...current];
    const updated = { ...all, [userId]: next };
    writeJSON(FAVORITES_KEY, updated);
    return next.includes(pubId);
  },

  // ---------- Historique (consultations & téléchargements) ----------
  listHistory(userId) {
    return getHistoryRaw()
      .filter((h) => h.userId === userId)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  },
  recordConsultation(userId, pubId) {
    const history = getHistoryRaw();
    writeJSON(HISTORY_KEY, [{ id: `hist-${Date.now()}`, userId, pubId, type: 'consultation', date: new Date().toISOString() }, ...history]);
    const pub = this.findPublicationById(pubId);
    if (pub) this.updatePublication(pubId, { vues: (pub.vues || 0) + 1 });
  },
  recordDownload(userId, pubId) {
    const history = getHistoryRaw();
    writeJSON(HISTORY_KEY, [{ id: `hist-${Date.now()}`, userId, pubId, type: 'telechargement', date: new Date().toISOString() }, ...history]);
    const pub = this.findPublicationById(pubId);
    if (pub) this.updatePublication(pubId, { telechargements: (pub.telechargements || 0) + 1 });
  },

  // ---------- Notifications ----------
  listNotifications(userId) {
    return ensureSeeded(NOTIFICATIONS_KEY, seedNotifications)
      .filter((n) => n.userId === userId)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  },
  unreadNotificationsCount(userId) {
    return this.listNotifications(userId).filter((n) => !n.read).length;
  },
  markNotificationRead(id) {
    const list = ensureSeeded(NOTIFICATIONS_KEY, seedNotifications);
    const next = list.map((n) => (n.id === id ? { ...n, read: true } : n));
    writeJSON(NOTIFICATIONS_KEY, next);
    return next;
  },
  markAllNotificationsRead(userId) {
    const list = ensureSeeded(NOTIFICATIONS_KEY, seedNotifications);
    const next = list.map((n) => (n.userId === userId ? { ...n, read: true } : n));
    writeJSON(NOTIFICATIONS_KEY, next);
    return next;
  },

  // ---------- Activité ----------
  listActivity() {
    return ensureSeeded(ACTIVITY_KEY, seedActivity);
  },
  logActivity(entry) {
    return pushActivity(entry);
  },

  // ---------- Statistiques système ----------
  getStats() {
    return ensureSeeded(STATS_KEY, seedStats);
  },
  simulateNewSubmission() {
    const stats = this.getStats();
    const updated = { ...stats, documents: stats.documents + 1 };
    writeJSON(STATS_KEY, updated);
    this.createPublication({
      titre: 'Étude préliminaire — dépôt de démonstration',
      resume: 'Publication générée automatiquement pour démontrer le flux de validation en temps réel.',
      domaine: 'Chimie alimentaire',
      motsCles: ['démonstration'],
      auteurId: 'usr-103',
      statut: 'en_attente',
      fichierNom: 'demo-depot.pdf',
    });
    return updated;
  },
};

export function resetDemoData() {
  writeJSON(USERS_KEY, seedUsers());
  writeJSON(ACTIVITY_KEY, seedActivity());
  writeJSON(STATS_KEY, seedStats());
  writeJSON(PUBLICATIONS_KEY, seedPublications());
  writeJSON(FAVORITES_KEY, {});
  writeJSON(HISTORY_KEY, []);
  writeJSON(NOTIFICATIONS_KEY, seedNotifications());
  writeJSON(CATEGORIES_KEY, seedCategories());
  writeJSON(COLLECTIONS_KEY, seedCollections());
  writeJSON(PERMISSIONS_KEY, seedPermissions());
  writeJSON(FOLLOWED_COLLECTIONS_KEY, {});
}
