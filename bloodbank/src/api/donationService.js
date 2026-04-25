import client from "./client";

export const donationService = {
  // POST /api/donations/login  — donor identifies by phone
  donorLogin: (phone) =>
    client.post("/donations/login", { phone }).then((r) => r.data),

  // POST /api/donations/schedule
  schedule: (data) =>
    client.post("/donations/schedule", data).then((r) => r.data),

  // PUT /api/donations/:id/cancel
  cancel: (id) =>
    client.put(`/donations/${id}/cancel`).then((r) => r.data),

  // PUT /api/donations/:id/complete  (admin)
  complete: (id) =>
    client.put(`/donations/${id}/complete`).then((r) => r.data),

  // GET /api/donations/donor/:donorId
  getDonorHistory: (donorId) =>
    client.get(`/donations/donor/${donorId}`).then((r) => r.data),

  // GET /api/donations  (admin)
  getAll: (params = {}) =>
    client.get("/donations", { params }).then((r) => r.data),
};