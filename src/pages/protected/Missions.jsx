
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { missions } from './../../mockData.js';
import { MissionTable } from './../../components/MissionTable.jsx';

export default function Missions() {

  const { user } = useAuth();
  const [retreivedMissions, setRetreivedMissions] = useState([]);

  useEffect(() => {
    let mock_missions = missions;
    setRetreivedMissions(mock_missions);
  }, [])

  return (
    <main
      className="dashboard-page"
      aria-label="Listes des missions"
    >
      <div>
        { console.log(retreivedMissions) }
        {retreivedMissions.length == 0 ?

          (<p>Aucune Missions disponibles</p>)
          :
          (<MissionTable missions={retreivedMissions} user={user} />)
        }
      </div>
    </main>
  );
}

