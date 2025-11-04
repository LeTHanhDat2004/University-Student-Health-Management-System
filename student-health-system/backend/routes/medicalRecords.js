const express = require('express');
const router = express.Router();
const medicalRecordController = require('../controllers/medicalRecordController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, authorize('staff', 'admin'), medicalRecordController.createMedicalRecord)
  .get(protect, authorize('student', 'staff', 'admin'), medicalRecordController.getMedicalRecords);

module.exports = router;