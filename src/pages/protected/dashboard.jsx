import logo from "../../assets/logo.svg";
import { useAuth } from "../../context/AuthContext.jsx";
// import "../Login.css";
import { DashboardLayout } from '../../components/layout/DashboardLayout.jsx';

const IconUser = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
);

const IconBuilding = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="9" width="18" height="13" rx="2" />
    <path d="M3 9l9-6 9 6" />
    <rect x="9" y="14" width="3" height="3" rx="0.5" />
    <rect x="13" y="14" width="3" height="3" rx="0.5" />
  </svg>
);

export default function Dashboard() {
  const { login } = useAuth();

  return (
    <main
      className="dashboard-page"
      aria-label="Dashboard FreelanceConnect"
    >
      <div>
        <p>accueil dashboard</p>
      </div>
    </main>
  );
}

