import api from "./api";

export const getMedicalRecords = () => api.get("/medical-records");
export const createMedicalRecord = (data) => api.post("/medical-records", data);
