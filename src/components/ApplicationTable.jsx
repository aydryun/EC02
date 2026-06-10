import { StatusBadge } from "./ui/Statusbadge";

function ApplicationTableHead({ role }) {
  if (role == "freelance") {
    return (
      <thead>
        <tr>
          <th scope="col">Date de postulation</th>
          <th scope="col">Id de mission</th>
          <th scope="col">status </th>
        </tr>
      </thead>
    );
  } //else
  return (
    <thead>
      <tr>
        <th scope="col">Date de postulation</th>
        <th scope="col">Id de mission</th>
        <th scope="col">message</th>
        <th scope="col">Id du freelancer</th>
        <th scope="col">status</th>
      </tr>
    </thead>
  );
}

function ApplicationTableRow({ app , role }) {
  if (role == "freelance") {
    return (
      <tr key={app.id}>
        <td>{app.appliedAt}</td>
        <td>{app.missionId}</td>
        <td><StatusBadge status={app.status}/></td>
      </tr>
    );
  } //else
  console.log("enter")
  return (
    <tr key={app.id}>
      <td>{app.appliedAt}</td>
      <td>{app.missionId}</td>
      <td >{app.message}</td>
      <td >{app.freelancerId}</td>
      <td><StatusBadge status={app.status}/></td>
    </tr>
  );
}


export function ApplicationTable({applications, user}) {

  const role = user.role;

  return (
    <table className="table table-bordered table-light">
      <ApplicationTableHead role={role} />
      <tbody>
        {/* {console.log("appli", applications)} */}
        {applications.map((app, index) => (
          <ApplicationTableRow role={role} app={app} />
        ))}
      </tbody>
    </table>
  );
}
