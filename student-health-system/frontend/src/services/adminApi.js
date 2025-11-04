import api from "./api";

export const getAdminOverview = () => api.get("/dashboard/overview");
export const getAllUsers = () => api.get("/admin/users");
export const createUser = (data) => api.post("/admin/users", data);
export const deleteUser = (id) => api.delete(`/admin/users/${id}`);
// Lấy toàn bộ nhật ký hoạt động
export const getAdminLogs = () => api.get("/admin/logs");
