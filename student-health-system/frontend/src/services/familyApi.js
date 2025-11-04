import api from "./api";

// Danh sách sinh viên liên kết
export const getLinkedStudents = () => api.get("/family/students");

// Hồ sơ y tế
export const getMedicalRecords = (studentId) =>
  api.get(`/family/students/${studentId}/medical-records`);

// Lịch tiêm chủng
export const getVaccinations = (studentId) =>
  api.get(`/family/students/${studentId}/vaccinations`);

// Lịch khám
export const getAppointments = (studentId) =>
  api.get(`/family/students/${studentId}/appointments`);

// Thông báo khẩn cấp
export const getFamilyNotifications = () =>
  api.get("/family/notifications");
