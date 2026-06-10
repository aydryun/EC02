// App.jsx – FreelanceConnect – EC02
// Fichier fourni comme point de départ. À compléter.
//
// ─────────────────────────────────────────────
// VOTRE TRAVAIL COMMENCE ICI
// ─────────────────────────────────────────────
//
// Ce fichier contient le routing minimal pour que le projet démarre
// et affiche la page de connexion (Login.jsx).
//
// Structure cible à atteindre :
//
//   /login                       → Login (fourni)
//   /*  (RequireAuth)
//     DashboardLayout
//       /dashboard               → DashboardFreelance ou DashboardEntreprise
//       /my-applications         → MyApplications  (profil freelance)
//       /received-applications   → ReceivedApplications  (profil entreprise)
//       /*                       → redirection vers /dashboard
//
// ─────────────────────────────────────────────
// IMPORTANT : AuthProvider dépend de useNavigate.
// Il doit être placé à l'intérieur de <BrowserRouter> (dans main.jsx),
// pas en dehors. La structure actuelle est correcte, ne pas déplacer
// AuthProvider hors de ce fichier.
// ─────────────────────────────────────────────

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import Login from "./pages/Login.jsx";
import { DashboardLayout } from "./components/layout/DashboardLayout.jsx";
import Dashboard from "./pages/protected/dashboard.jsx";
import RequireAuth from './components/layout/RequireAuth';
import MyApplications from "./pages/protected/dashboard/MyApplications.jsx";
import ReceivedApplications from './pages/protected/dashboard/ReceivedApplications';
import Missions from './pages/protected/Missions.jsx';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Page de connexion — publique */}
        <Route path="/login" element={<Login />} />

        {/* Redirection par défaut vers /login */}
        <Route path="*" element={<Navigate to="/login" replace />} />

        {/* ── Ajoutez vos routes protégées ici ── */}
        {/* <Route path="dashboard" element={<Dashboard />} /> */}
        <Route element={<RequireAuth><DashboardLayout /></RequireAuth>}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="/my-applications" element={<MyApplications />} />
          <Route path="/received-applications" element={<ReceivedApplications />} />
          <Route path="/missions" element={<Missions/>} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
