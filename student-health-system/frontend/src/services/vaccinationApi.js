import api from "./api";

export const getVaccinationRecords = () => api.get("/vaccination-records");
export const createVaccinationRecord = (data) => api.post("/vaccination-records", data);
export const deleteVaccinationRecord = (id) => api.delete(`/vaccination-records/${id}`);
