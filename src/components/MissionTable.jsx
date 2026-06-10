import { StatusBadge } from "./ui/Statusbadge";

export function ApplicationTable({applications, user}) {

  const role = user.role;

  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Date de postulation</th>
          <th scope="col">Id de mission</th>
          <th scope="col">Id du freelancer</th>
          <th scope="col">message</th>
          <th scope="col">status </th>
        </tr>
      </thead>
      <tbody>
        {/* {console.log("appli", applications)} */}
        {applications.map((app, index) => (
          <tr key={app.id}>
            <td>{app.appliedAt}</td>
            <td>{app.missionId}</td>
            <td>{app.freelancerId}</td>
            <td>{app.message}</td>
            <td><StatusBadge status={app.status}/></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
