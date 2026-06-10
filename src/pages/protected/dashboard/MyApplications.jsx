import { useState, useEffect } from "react";
import { getApplicationsForUser } from "../../../api.js";
import { ApplicationTable } from "../../../components/ApplicationTable.jsx";
import { useAuth } from "../../../context/AuthContext.jsx";


export default function MyApplications() {

  const { user, login, logout } = useAuth();
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    // let applies = getApi("applications");
    let applies = getApplicationsForUser(user.id);
    setApplications(applies);
  }, [])

  return (
    <main
      className="dashboard-page"
      aria-label="Dashboard FreelanceConnect"
    >
      <div>
        {applications.length == 0 ?
          (<p>Aucune Candiatures</p>)
          :
          (<ApplicationTable applications={applications} user={user} />)
        }
      </div>
    </main>
  );
}

