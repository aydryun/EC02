import { applications, missions, users } from "./mockData";


export function getApi(value) {
  switch (value) {
    case "applications":
      return applications
      break;

    default:
      return []
      break;
  }
}

export function getMissionForUserCompany(userId) {
  let userInfo = getUserById(userId);
  const data = missions.filter((f) => f.companyId === userInfo.companyId) ?? [];
  return data;
}

export function getUserById(userId) {
  const userEntry = users.find((u) => u.id === userId) ?? null;
  console.log(userEntry);
  return userEntry;
}

export function getApplicationsForUser(userId) {
  let userInfo = getUserById(userId);

  const data = applications.filter((f) => f.freelancerId === userInfo.freelancerId) ?? [];
  return data;
}

export function getApplicationForEnterpriseUser(userId) {

  let userInfo = getUserById(userId);
  if (userInfo.role != "entreprise") return [];

  const missions = getMissionForUserCompany(userId);
  let mission_ids = [];

  missions.forEach(mission => {
    mission_ids.push(mission.id)
  });

  const data = applications.filter((f) => mission_ids.includes(f.missionId)) ?? [];
  return data;
}

