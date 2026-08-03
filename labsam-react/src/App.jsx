import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { ModalStackProvider } from './context/ModalStackContext';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';

import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

import Home from './pages/public/Home';
import About from './pages/public/About';
import HelpFaq from './pages/public/HelpFaq';
import Bibliotheque from './pages/public/Bibliotheque';
import DocumentDetail from './pages/public/DocumentDetail';
import Categories from './pages/public/Categories';
import ExplorerCollections from './pages/public/ExplorerCollections';
import ResultatsRecherche from './pages/public/ResultatsRecherche';
import ActualiteDetail from './pages/public/ActualiteDetail';
import AccessDenied from './pages/public/AccessDenied';
import NotFound from './pages/public/NotFound';
import ComingSoon from './pages/ComingSoon';

import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

import AdminDashboard from './pages/dashboard/AdminDashboard';
import ChercheurDashboard from './pages/dashboard/ChercheurDashboard';
import EtudiantDashboard from './pages/dashboard/EtudiantDashboard';
import BibliothecaireDashboard from './pages/dashboard/BibliothecaireDashboard';
import UserManagement from './pages/users/UserManagement';
import MyProfile from './pages/profile/MyProfile';
import Notifications from './pages/Notifications';
import Parametres from './pages/Parametres';
import MesPublications from './pages/chercheur/MesPublications';
import DeposerPublication from './pages/chercheur/DeposerPublication';
import ValidationPublications from './pages/bibliothecaire/ValidationPublications';
import GestionDocuments from './pages/admin/GestionDocuments';
import CollectionsManagement from './pages/admin/CollectionsManagement';
import CategoriesManagement from './pages/admin/CategoriesManagement';
import PermissionsManagement from './pages/admin/PermissionsManagement';
import Rapports from './pages/admin/Rapports';
import JournalAudit from './pages/admin/JournalAudit';
import Sauvegardes from './pages/admin/Sauvegardes';
import RolesOverview from './pages/admin/RolesOverview';
import RechercheGlobale from './pages/admin/RechercheGlobale';
import EtudiantCollections from './pages/etudiant/EtudiantCollections';
import ChercheurStatistiques from './pages/chercheur/ChercheurStatistiques';
import ChercheurFavoris from './pages/chercheur/ChercheurFavoris';
import RechercheDocuments from './pages/etudiant/RechercheDocuments';
import MesFavoris from './pages/etudiant/MesFavoris';
import MesTelechargements from './pages/etudiant/MesTelechargements';
import Historique from './pages/etudiant/Historique';

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
      <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <ModalStackProvider>
          <Routes>
            {/* ---------- Pages publiques ---------- */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/aide" element={<HelpFaq />} />
              <Route path="/bibliotheque" element={<Bibliotheque />} />
              <Route path="/bibliotheque/document/:id" element={<DocumentDetail />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/collections" element={<ExplorerCollections />} />
              <Route path="/recherche" element={<ResultatsRecherche />} />
              <Route path="/actualites/:slug" element={<ActualiteDetail />} />
            </Route>

            {/* ---------- Authentification ---------- */}
            <Route path="/connexion" element={<Login />} />
            <Route path="/mot-de-passe-oublie" element={<ForgotPassword />} />
            <Route path="/reinitialiser-mot-de-passe" element={<ResetPassword />} />

            {/* ---------- Page générique "à venir" (auto-adaptée au contexte) ---------- */}
            <Route path="/a-venir" element={<ComingSoon />} />

            {/* ---------- Accès refusé / 404 ---------- */}
            <Route path="/acces-refuse" element={<AccessDenied />} />

            {/* ---------- Espace connecté (toute page ici partage sidebar + topbar) ---------- */}
            <Route
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/profil" element={<MyProfile />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/parametres" element={<Parametres />} />

              <Route
                path="/dashboard/admin"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/utilisateurs"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <UserManagement />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/dashboard/chercheur"
                element={
                  <ProtectedRoute roles={['chercheur']}>
                    <ChercheurDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/chercheur/publications"
                element={
                  <ProtectedRoute roles={['chercheur']}>
                    <MesPublications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/chercheur/brouillons"
                element={
                  <ProtectedRoute roles={['chercheur']}>
                    <MesPublications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/chercheur/corrections"
                element={
                  <ProtectedRoute roles={['chercheur']}>
                    <MesPublications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/chercheur/deposer"
                element={
                  <ProtectedRoute roles={['chercheur']}>
                    <DeposerPublication />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/etudiant"
                element={
                  <ProtectedRoute roles={['etudiant']}>
                    <EtudiantDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/etudiant/recherche"
                element={
                  <ProtectedRoute roles={['etudiant']}>
                    <RechercheDocuments />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/etudiant/favoris"
                element={
                  <ProtectedRoute roles={['etudiant']}>
                    <MesFavoris />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/etudiant/telechargements"
                element={
                  <ProtectedRoute roles={['etudiant']}>
                    <MesTelechargements />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/etudiant/historique"
                element={
                  <ProtectedRoute roles={['etudiant']}>
                    <Historique />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/bibliothecaire"
                element={
                  <ProtectedRoute roles={['bibliothecaire']}>
                    <BibliothecaireDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/biblio/validation"
                element={
                  <ProtectedRoute roles={['bibliothecaire', 'administrateur']}>
                    <ValidationPublications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/documents"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <GestionDocuments />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/biblio/documents"
                element={
                  <ProtectedRoute roles={['bibliothecaire', 'administrateur']}>
                    <GestionDocuments />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/collections"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <CollectionsManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/biblio/collections"
                element={
                  <ProtectedRoute roles={['bibliothecaire', 'administrateur']}>
                    <CollectionsManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/categories"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <CategoriesManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/permissions"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <PermissionsManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/rapports"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <Rapports />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/journal-audit"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <JournalAudit />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/sauvegardes"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <Sauvegardes />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/roles"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <RolesOverview />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/recherche"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <RechercheGlobale />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/biblio/categories"
                element={
                  <ProtectedRoute roles={['bibliothecaire', 'administrateur']}>
                    <CategoriesManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/etudiant/collections"
                element={
                  <ProtectedRoute roles={['etudiant']}>
                    <EtudiantCollections />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/chercheur/statistiques"
                element={
                  <ProtectedRoute roles={['chercheur']}>
                    <ChercheurStatistiques />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/chercheur/favoris"
                element={
                  <ProtectedRoute roles={['chercheur']}>
                    <ChercheurFavoris />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/publications"
                element={
                  <ProtectedRoute roles={['administrateur']}>
                    <GestionDocuments title="Publications" subtitle="Vue éditoriale de toutes les publications, quel que soit leur statut." />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/biblio/recherche"
                element={
                  <ProtectedRoute roles={['bibliothecaire', 'administrateur']}>
                    <GestionDocuments title="Recherche documentaire" subtitle="Recherchez et filtrez l'ensemble du catalogue documentaire." />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/biblio/rapports"
                element={
                  <ProtectedRoute roles={['bibliothecaire', 'administrateur']}>
                    <Rapports />
                  </ProtectedRoute>
                }
              />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
          </ModalStackProvider>
        </ToastProvider>
      </AuthProvider>
      </ThemeProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
