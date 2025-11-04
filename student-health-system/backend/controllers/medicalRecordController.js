const { MedicalRecord, User } = require('../models');

exports.createMedicalRecord = async (req, res) => {
  const { student_id, diagnosis, treatment, appointment_id } = req.body;
  try {
    const record = await MedicalRecord.create({
      student_id,
      diagnosis,
      treatment,
      appointment_id,
      staff_id: req.user.id,
    });
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

exports.getMedicalRecords = async (req, res) => {
  try {
    let records;
    if (req.user.role === 'student') {

      records = await MedicalRecord.findAll({ 
          where: { student_id: req.user.id },
          include: [{ model: User, as: 'creator', attributes: ['id', 'email'] }]
        });
    } else {
      const whereClause = req.query.student_id ? { student_id: req.query.student_id } : {};
      records = await MedicalRecord.findAll({ 
          where: whereClause,
          include: [
            { model: User, as: 'student', attributes: ['id', 'email'] },
            { model: User, as: 'creator', attributes: ['id', 'email'] }
          ]
      });
    }
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};