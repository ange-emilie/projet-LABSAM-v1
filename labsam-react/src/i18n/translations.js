// Système de traduction léger : chaque clé est la chaîne française
// d'origine, ce qui permet d'appeler t('Se connecter') directement à
// l'endroit où le texte est affiché, sans réorganiser les composants.
// En français, t() renvoie simplement la chaîne telle quelle.

export const TRANSLATIONS = {
  en: {
    // Navigation publique
    'Accueil': 'Home',
    'Bibliothèque': 'Library',
    'À propos': 'About',
    'Aide & FAQ': 'Help & FAQ',
    'Se connecter': 'Sign in',
    'Mon espace': 'My space',

    // Page d'accueil
    'Bibliothèque numérique scientifique': 'Digital science library',
    'Explorez les connaissances du': 'Explore the knowledge of',
    "Accédez à une collection de publications scientifiques, mémoires, thèses, articles et rapports spécialisés en sciences alimentaires. Une plateforme dédiée aux chercheurs, enseignants et étudiants.":
      'Access a collection of scientific publications, dissertations, theses, articles and specialized reports in food science. A platform dedicated to researchers, teachers and students.',
    'Rechercher un document, un auteur ou un sujet...': 'Search a document, an author or a topic...',
    'Rechercher': 'Search',
    'Explorer les collections': 'Explore collections',
    'Articles': 'Articles',
    'Thèses': 'Theses',
    'Mémoires': 'Dissertations',
    'Rapports': 'Reports',
    'Documents': 'Documents',
    'Chercheurs': 'Researchers',
    'Laboratoires partenaires': 'Partner labs',
    'La bibliothèque en chiffres': 'The library in numbers',
    "Une plateforme scientifique en constante évolution au service de la recherche, de l'enseignement et de l'innovation.":
      'A constantly evolving scientific platform serving research, teaching and innovation.',
    'Collections': 'Collections',
    'Explorez nos collections scientifiques': 'Explore our scientific collections',
    'Découvrez les ressources documentaires organisées par domaine de recherche afin de faciliter vos travaux scientifiques.':
      'Discover documentary resources organized by research field to facilitate your scientific work.',
    'Explorer': 'Explore',
    'Expertise': 'Expertise',
    'Nos domaines de recherche': 'Our research fields',
    'Le LABSAM développe des travaux scientifiques dans plusieurs disciplines liées à la qualité, à la sécurité et à la transformation des aliments.':
      'LABSAM develops scientific work across several disciplines related to food quality, safety and processing.',
    'Découvrir': 'Discover',
    'Pourquoi nous ?': 'Why us?',
    'Pourquoi choisir': 'Why choose',
    'Une plateforme moderne pensée pour accompagner les chercheurs, enseignants et étudiants dans leurs activités scientifiques.':
      'A modern platform designed to support researchers, teachers and students in their scientific activities.',
    'Actualités': 'News',
    'Les dernières publications': 'Latest publications',
    'Restez informé des nouveautés scientifiques et des événements du laboratoire.':
      'Stay informed about scientific news and laboratory events.',
    "Lire l'article": 'Read article',
    'Rejoignez la communauté': 'Join the community',
    'Prêt à contribuer à la': 'Ready to contribute to',
    'recherche scientifique': 'scientific research',
    "Rejoignez l'espace personnel du LABSAM pour déposer vos travaux, consulter les ressources et collaborer avec des chercheurs du monde entier.":
      "Join the LABSAM personal space to submit your work, browse resources and collaborate with researchers worldwide.",
    'Découvrir la bibliothèque': 'Discover the library',

    // Page d'accueil — cartes statistiques
    'Ressources scientifiques': 'Scientific resources',
    'Publications évaluées': 'Peer-reviewed publications',
    'Travaux de recherche': 'Research work',
    'Auteurs': 'Authors',
    'Chercheurs contributeurs': 'Contributing researchers',

    // Page d'accueil — collections
    'Chimie alimentaire': 'Food chemistry',
    'Composition, analyse et sécurité des aliments': 'Food composition, analysis and safety',
    'Microbiologie': 'Microbiology',
    'Étude des micro-organismes alimentaires': 'Study of food micro-organisms',
    'Nutrition & Diététique': 'Nutrition & Dietetics',
    'Alimentation saine et équilibrée': 'Healthy and balanced eating',
    'Toxicologie': 'Toxicology',
    'Analyse des contaminants et résidus': 'Analysis of contaminants and residues',

    // Page d'accueil — domaines de recherche
    'Sécurité sanitaire des aliments': 'Food safety',
    'Contrôle qualité et prévention des risques alimentaires': 'Quality control and food risk prevention',
    'Biotechnologies alimentaires': 'Food biotechnologies',
    'Innovations pour une production durable': 'Innovations for sustainable production',
    'Agro-transformation': 'Agro-processing',
    'Valorisation des produits agricoles': 'Enhancement of agricultural products',
    'Analyse des contaminants': 'Contaminant analysis',
    'Détection de résidus et polluants': 'Detection of residues and pollutants',

    // Page d'accueil — pourquoi choisir LABSAM
    'Accès rapide aux publications': 'Fast access to publications',
    'Trouvez instantanément les ressources dont vous avez besoin grâce à notre moteur de recherche optimisé.':
      'Instantly find the resources you need thanks to our optimized search engine.',
    'Recherche avancée': 'Advanced search',
    'Filtrez par auteur, date, domaine et mots-clés pour des résultats précis et pertinents.':
      'Filter by author, date, field and keywords for precise, relevant results.',
    'Dépôt de travaux scientifiques': 'Submission of scientific work',
    "Partagez vos recherches et contribuez à l'enrichissement de la bibliothèque numérique.":
      'Share your research and contribute to enriching the digital library.',
    'Collaboration entre chercheurs': 'Collaboration between researchers',
    'Échangez, discutez et collaborez avec des experts de votre domaine.':
      'Exchange, discuss and collaborate with experts in your field.',

    // Page d'accueil — actualités
    'Nouvelle collection sur les mycotoxines': 'New collection on mycotoxins',
    'Plus de 120 documents ajoutés sur la détection des mycotoxines dans les céréales.':
      'More than 120 documents added on mycotoxin detection in cereals.',
    'Colloque annuel LABSAM 2026': 'LABSAM 2026 annual symposium',
    'Retour sur les communications présentées lors du colloque scientifique.':
      'A look back at the papers presented at the scientific symposium.',
    'Nouveau partenariat régional': 'New regional partnership',
    'Le LABSAM renforce sa collaboration avec les laboratoires partenaires.':
      'LABSAM strengthens its collaboration with partner laboratories.',
    'Événement': 'Event',
    'Partenariat': 'Partnership',

    // Header / footer
    'Navigation': 'Navigation',
    'Liens utiles': 'Useful links',
    'Confidentialité': 'Privacy',
    'Mentions légales': 'Legal notice',
    'Connexion': 'Sign in',
    'Suivez-nous': 'Follow us',
    'Tous droits réservés': 'All rights reserved',

    // Connexion
    'Rôle': 'Role',
    'Sélectionnez votre rôle': 'Select your role',
    'Email institutionnel': 'Institutional email',
    'Mot de passe': 'Password',
    'Se souvenir de moi': 'Remember me',
    'Mot de passe oublié ?': 'Forgot password?',
    'Comptes de démonstration (mot de passe : labsam2026)': 'Demo accounts (password: labsam2026)',
    'Pas de compte ? Les comptes LABSAM sont créés uniquement par un administrateur.':
      'No account? LABSAM accounts are created only by an administrator.',
    'Accédez à votre espace de recherche et de documentation scientifique.':
      'Access your scientific research and documentation space.',

    // Actions communes
    'Annuler': 'Cancel',
    'Confirmer': 'Confirm',
    'Fermer': 'Close',
    'Enregistrer': 'Save',
    'Supprimer': 'Delete',
    'Modifier': 'Edit',
    'Créer': 'Create',
    'Valider': 'Approve',
    'Rejeter': 'Reject',
    'Voir': 'View',
    'Déconnexion': 'Sign out',
    'Se déconnecter': 'Sign out',
    'Vous avez été déconnecté.': 'You have been signed out.',
    'Êtes-vous sûr de vouloir vous déconnecter ?': 'Are you sure you want to sign out?',
    'Notifications': 'Notifications',
    'Paramètres': 'Settings',
    'Mon profil': 'My profile',
    'Recherche globale...': 'Global search...',
    'Tableau de bord': 'Dashboard',

    // Paramètres
    'Personnalisez votre expérience LABSAM.': 'Customize your LABSAM experience.',
    'Apparence': 'Appearance',
    "Choisissez le thème d'affichage de l'application.": "Choose the app's display theme.",
    'Clair': 'Light',
    'Sombre': 'Dark',
    "Langue & région": 'Language & region',
    "Langue de l'interface": 'Interface language',
    'Sécurité du compte': 'Account security',
    'Notifications par email activées.': 'Email notifications enabled.',
    'Notifications par email désactivées.': 'Email notifications disabled.',
    'Notifications par email': 'Email notifications',
    "Recevoir un résumé par email en plus des notifications dans l'application.":
      'Receive an email summary in addition to in-app notifications.',
    'Le changement de mot de passe et la mise à jour de vos informations personnelles se trouvent dans votre profil.':
      'Password changes and personal information updates are found in your profile.',
    'Aller à mon profil': 'Go to my profile',

    // Sidebar — sections
    'Général': 'General',
    'Gestion des utilisateurs': 'User management',
    'Gestion documentaire': 'Document management',
    'Analyse': 'Analytics',
    'Système': 'System',
    'Espace personnel': 'Personal space',
    'Compte': 'Account',
    'Ma bibliothèque': 'My library',
    'Personnel': 'Personal',
    'Gestion': 'Management',
    'Outils': 'Tools',

    // Sidebar — éléments de menu
    'Utilisateurs': 'Users',
    'Rôles': 'Roles',
    'Permissions': 'Permissions',
    'Validation': 'Validation',
    'Catégories': 'Categories',
    'Rapports & Statistiques': 'Reports & Statistics',
    "Journal d'audit": 'Audit log',
    'Logs système': 'System logs',
    'Sauvegardes': 'Backups',
    'Mes publications': 'My publications',
    'Déposer': 'Submit',
    'Brouillons': 'Drafts',
    'Corrections': 'Corrections',
    'Favoris': 'Favorites',
    'Statistiques': 'Statistics',
    'Mes favoris': 'My favorites',
    'Mes téléchargements': 'My downloads',
    'Historique': 'History',
    'Collections suivies': 'Followed collections',
    'Publications à valider': 'Publications to review',
    'Gestion des documents': 'Document management',
    'Recherche documentaire': 'Document search',
    'Recherche globale': 'Global search',

    // Sidebar — divers
    'Rechercher dans le menu...': 'Search the menu...',
    'Aucun résultat pour': 'No results for',
    'Bientôt disponible': 'Coming soon',
    'Réduire / agrandir le menu': 'Collapse / expand menu',

    // Rôles (affichés dans le profil / topbar)
    'Administrateur': 'Administrator',
    'Chercheur': 'Researcher',
    'Étudiant': 'Student',
    'Bibliothécaire': 'Librarian',

    // Connexion — validation & divers
    'Veuillez sélectionner votre rôle.': 'Please select your role.',
    'Ce champ est obligatoire.': 'This field is required.',
    'Veuillez saisir une adresse email valide.': 'Please enter a valid email address.',
    'Le mot de passe est obligatoire.': 'Password is required.',
    'Afficher le mot de passe': 'Show password',
    'Bienvenue': 'Welcome',
  },
};

export function translate(lang, text) {
  if (lang === 'fr' || !text) return text;
  return TRANSLATIONS[lang]?.[text] ?? text;
}
