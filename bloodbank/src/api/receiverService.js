import client from "./client";

export const receiverService = {
  // POST /api/receivers/request
  submitRequest: (data) =>
    client.post("/receivers/request", data).then((r) => r.data),

  // GET /api/receivers/track?requestId=BBR-xxx  OR  ?phone=9876...
  track: (params) =>
    client.get("/receivers/track", { params }).then((r) => r.data),

  // GET /api/receivers  (admin)
  getAll: (params = {}) =>
    client.get("/receivers", { params }).then((r) => r.data),

  // PUT /api/receivers/:id/status  (admin)
  updateStatus: (id, status, adminNotes = "") =>
    client.put(`/receivers/${id}/status`, { status, adminNotes }).then((r) => r.data),
};