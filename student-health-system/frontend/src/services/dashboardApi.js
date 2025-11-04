
import api from "./api";

// Lấy dữ liệu tổng quan dashboard (chỉ admin dùng được)
export const getOverview = () => {
  return api.get("/dashboard/overview");
};
