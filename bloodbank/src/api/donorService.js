import client from "./client";

export const donorService = {
  // POST /api/donors/register
  register: (data) =>
    client.post("/donors/register", data).then((r) => r.data),

  // GET /api/donors?bloodGroup=A+&city=Delhi&page=1&limit=10
  getAll: (params = {}) =>
    client.get("/donors", { params }).then((r) => r.data),

  // GET /api/donors/:id
  getById: (id) =>
    client.get(`/donors/${id}`).then((r) => r.data),

  // PUT /api/donors/:id  (admin only)
  update: (id, data) =>
    client.put(`/donors/${id}`, data).then((r) => r.data),

  // DELETE /api/donors/:id  (admin only)
  delete: (id) =>
    client.delete(`/donors/${id}`).then((r) => r.data),
};