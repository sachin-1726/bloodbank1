import client from "./client";

export const adminService = {
  // POST /api/admin/login
  login: (email, password) =>
    client.post("/admin/login", { email, password }).then((r) => r.data),

  // GET /api/admin/dashboard
  getDashboard: () =>
    client.get("/admin/dashboard").then((r) => r.data),

  // GET /api/admin/profile
  getProfile: () =>
    client.get("/admin/profile").then((r) => r.data),
};