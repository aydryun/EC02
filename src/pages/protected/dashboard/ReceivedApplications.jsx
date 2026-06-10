import { useState, useEffect } from "react";
import { getApplicationForEnterpriseUser } from "../../../api.js";
import { useAuth } from "../../../context/AuthContext.jsx";
import { ApplicationTable } from './../../../components/ApplicationTable.jsx';

export default function MyApplications() {

  const { user } = useAuth();
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    let applies = getApplicationForEnterpriseUser(user.id);
    setApplications(applies);
  }, [])

  return (
    <main
      className="dashboard-page"
      aria-label="Candidatures recues"
    >
      <div>
        {applications.length == 0 ?
          (<p>Aucune Candiatures reçues</p>)
          :
          (<ApplicationTable applications={applications} user={user} />)
        }
      </div>
    </main>
  );
}

