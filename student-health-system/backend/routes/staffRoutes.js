const express = require("express");
const router = express.Router();
const staffController = require("../controllers/staffController");
const { protect, authorize } = require("../middleware/authMiddleware");

//  Tất cả API staff yêu cầu đăng nhập và vai trò staff
router.use(protect, authorize("staff", "admin"));

//  Quản lý lịch khám
router.put("/appointments/:id", staffController.updateAppointmentStatus);

//  Quản lý hồ sơ khám
router.post("/medical-records", staffController.createOrUpdateMedicalRecord);

//  Ghi nhận tiêm chủng
router.post("/vaccination-records", staffController.addVaccinationRecord);

//  Theo dõi sinh viên có nguy cơ cao
router.get("/alerts", staffController.getHealthAlerts);

//  Thống kê tổng quan
router.get("/overview", staffController.getStaffOverview);

module.exports = router;
