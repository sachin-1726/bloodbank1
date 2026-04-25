import client from "./client";

export const requestService = {
  // POST /api/requests
  create: (data) =>
    client.post("/requests/request", data).then((r) => r.data),

  // GET /api/requests  (admin only)
  getAll: (params = {}) =>
    client.get("/requests/requests", { params }).then((r) => r.data),

  // GET /api/requests/:id
  getById: (id) =>
    client.get(`/requests/requests/${id}`).then((r) => r.data),

  // PUT /api/requests/:id/status  (admin only)
  updateStatus: (id, status, notes = "") =>
    client.put(`/requests/requests/${id}/status`, { status, notes }).then((r) => r.data),

  // DELETE /api/requests/:id  (admin only)
  delete: (id) =>
    client.delete(`/requests/requests/${id}`).then((r) => r.data),
};