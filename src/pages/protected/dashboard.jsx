import logo from "../../assets/logo.svg";
import { useAuth } from "../../context/AuthContext.jsx";
import "../../chart.css";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);


export default function Dashboard() {
  const { user, login } = useAuth();

  const data = user.role == "freelance" ? {
    labels: [
      'En attentes',
      'Refusés',
      'Abandonnées',
      'Validées',
    ],
    datasets: [{
      label: 'Activité candidatures',
      data: [300, 100, 17, 50],
      backgroundColor: [
        'rgb(255, 226, 73)',
        'rgb(199, 51, 51)',
        'rgb(176, 176, 176)',
        'rgb(55, 184, 41)'
      ],
      hoverOffset: 10
    }]
  } : {
    labels: [
      'En attentes de votre validation',
      'Refusés',
      'Abandonnées par candidats',
      'Validées',
    ],
    datasets: [{
      label: 'Activité candidatures',
      data: [100, 1000, 177, 50],
      backgroundColor: [
        'rgb(255, 226, 73)',
        'rgb(199, 51, 51)',
        'rgb(176, 176, 176)',
        'rgb(55, 184, 41)'
      ],
      hoverOffset: 10
    }]
  }

  return (
    <main
      className="dashboard-page"
      aria-label="Dashboard FreelanceConnect"
    >
      <div className="chart">
        <p>accueil dashboard</p>
        <Doughnut data={data}/>
      </div>

    </main>
  );
}

