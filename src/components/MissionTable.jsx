import { StatusBadge } from "./ui/Statusbadge";

export function MissionTable({missions , user}) {

  const role = user.role;

  return (
    <table>
      <thead className="table table-bordered table-light">
        <tr>
          <th scope="col">Id de la mission</th>
          <th scope="col">Id de l'entreprise</th>
          <th scope="col">Titre</th>
          <th scope="col">description</th>
          <th scope="col">Skills</th>
          <th scope="col">Durée</th>
          <th scope="col">Salaire</th>
          <th scope="col">status</th>
          <th scope="col">Date de publication</th>
        </tr>
      </thead>
      <tbody>
        {/* {console.log("appli", applications)} */}
        {missions.map((mission, index) => (
          <tr key={mission.id}>
            <td>{mission.id}</td>
            <td>{mission.companyId}</td>
            <td>{mission.title}</td>
            <td>{mission.description}</td>
            <td>{mission.skills}</td>
            <td>{mission.duration}</td>
            <td>{mission.rate}</td>
            <td><StatusBadge status={mission.status}/></td>
            <td>{mission.postedAt}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
