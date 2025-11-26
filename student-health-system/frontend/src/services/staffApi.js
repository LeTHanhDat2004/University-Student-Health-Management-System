
import api from "./api";

// Dashboard tổng quan
export const getStaffOverview = () => api.get("/staff/overview");

// Quản lý lịch khám
export const getAllAppointments = () => api.get("/appointments");
export const updateAppointmentStatus = (id, data) =>
  api.put(`/staff/appointments/${id}`, data);


// Hồ sơ y tế
export const getAllMedicalRecords = () => api.get("/staff/medical-records");
export const createMedicalRecord = (data) => api.post("/staff/medical-records", data);
export const updateMedicalRecord = (id, data) => api.put(`/staff/medical-records/${id}`, data);
export const deleteMedicalRecord = (id) => api.delete(`/staff/medical-records/${id}`);

// Tiêm chủng
export const getVaccinations = () => api.get("/staff/vaccinations");
export const getAllVaccinationRecords = () => api.get("/staff/vaccinations");
export const createVaccinationRecord = (data) => api.post("/staff/vaccinations", data);
export const updateVaccinationStatus = (id, data) => api.put(`/staff/vaccinations/${id}`, data);
export const deleteVaccinationRecord = (id) => api.delete(`/staff/vaccinations/${id}`);

//Cảnh báo & theo dõi sức khỏe
export const getHealthAlerts = () => api.get("/staff/alerts");

//Báo cáo
export const getHealthReports = () => api.get("/staff/reports");
export const getAllStudents = () => api.get("/students");


// Tư vấn & chat
export const getConversations = () => api.get("/staff/chat");
export const sendMessageToStudent = (studentId, message) =>
  api.post(`/staff/chat/${studentId}`, { message });
