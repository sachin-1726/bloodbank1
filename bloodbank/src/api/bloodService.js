import client from "./client";

export const bloodService = {
  // GET /api/blood/availability?group=A+
  getAvailability: (group = "") =>
    client.get("/blood/availability", { params: group ? { group } : {} }).then((r) => r.data),

  // GET /api/blood/donors?group=A+&city=Delhi
  findDonors: (group, city = "") =>
    client.get("/blood/donors", { params: { group, city } }).then((r) => r.data),

  // PUT /api/blood/stock/:group  (admin only)
  updateStock: (group, units) =>
    client.put(`/blood/stock/${group}`, { units }).then((r) => r.data),
};