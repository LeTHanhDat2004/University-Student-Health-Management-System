const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const studentController = require('../controllers/studentController');

//  Các route dành cho STUDENT
router.get('/me', protect, authorize('student'), studentController.getMyFullInfo);
router.put('/profile', protect, authorize('student'), studentController.updateProfile);
router.delete('/appointments/:id', protect, authorize('student'), studentController.cancelAppointment);
router.post('/health-declaration', protect, authorize('student'), studentController.createHealthDeclaration);
router.post('/sos', protect, authorize('student'), studentController.sendSOS);

//  Các route dành cho ADMIN (ví dụ: lấy danh sách sinh viên)
router.get('/', protect, authorize('admin', 'staff'), studentController.getAllStudents);

module.exports = router;
