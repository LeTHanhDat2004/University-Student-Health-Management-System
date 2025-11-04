import api from "./api";

export const getMessages = (receiverId) => api.get(`/chat/${receiverId}`);
export const sendMessage = (data) => api.post("/chat", data);
export const markAsRead = (messageId) => api.put(`/chat/${messageId}/read`);
