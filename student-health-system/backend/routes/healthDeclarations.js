const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const controller = require('../controllers/healthDeclarationController');

//  Sinh viên gửi khai báo
router.post('/', protect, authorize('student'), controller.createHealthDeclaration);

//  Sinh viên xem lịch sử khai báo của chính mình
router.get('/me', protect, authorize('student'), controller.getMyHealthDeclarations);

//  Nhân viên hoặc admin xem khai báo của sinh viên cụ thể
router.get('/student/:student_id', protect, authorize('staff', 'admin'), controller.getStudentHealthDeclarations);

module.exports = router;
