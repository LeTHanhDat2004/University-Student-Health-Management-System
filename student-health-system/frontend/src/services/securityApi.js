import api from "./api";

// Danh sách token đã bị thu hồi
export const getRevokedTokens = () => api.get("/admin/security/revoked-tokens");

// Thu hồi một token
export const revokeToken = (token) => api.post("/admin/security/revoke", { token });
