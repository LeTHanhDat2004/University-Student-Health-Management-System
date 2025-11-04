const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, authorize('student'), appointmentController.createAppointment)
  .get(protect, authorize('student', 'staff', 'admin'), appointmentController.getAppointments);

router.route('/:id')
  .put(protect, authorize('staff', 'admin'), appointmentController.updateAppointment);

module.exports = router;