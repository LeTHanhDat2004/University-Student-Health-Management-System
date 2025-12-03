import api from "./api";

// Hồ sơ sinh viên
export const getMyFullInfo = () => api.get("/students/me");
export const updateProfile = (data) => api.put("/students/profile", data);

// Khai báo y tế
export const createHealthDeclaration = (data) => api.post("/health-declarations", data);
export const getMyHealthDeclarations = () => api.get("/health-declarations/me");
export const getAllStudents = () => api.get("/admin/users?role=student");
