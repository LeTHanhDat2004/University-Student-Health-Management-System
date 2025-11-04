const express = require('express');
const router = express.Router();
const vaccinationRecordController = require('../controllers/vaccinationRecordController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, authorize('staff', 'admin'), vaccinationRecordController.createVaccinationRecord)
  .get(protect, authorize('student', 'staff', 'admin'), vaccinationRecordController.getVaccinationRecords);

router.route('/:id')
    .delete(protect, authorize('staff', 'admin'), vaccinationRecordController.deleteVaccinationRecord);

module.exports = router;