const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/authMiddleware");
const familyController = require("../controllers/familyController");

//  Yêu cầu đăng nhập và vai trò là family
router.use(protect, authorize("family"));

//  Danh sách sinh viên liên kết
router.get("/students", familyController.getLinkedStudents);

//  Hồ sơ chi tiết từng sinh viên
router.get("/students/:studentId/medical-records", familyController.getStudentMedicalRecords);
router.get("/students/:studentId/vaccinations", familyController.getStudentVaccinations);
router.get("/students/:studentId/appointments", familyController.getStudentAppointments);

//  Thông báo khẩn cấp
router.get("/notifications", familyController.getFamilyNotifications);

module.exports = router;
