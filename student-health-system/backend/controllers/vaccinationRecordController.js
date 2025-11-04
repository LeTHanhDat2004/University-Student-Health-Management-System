const { VaccinationRecord, User } = require('../models');

exports.createVaccinationRecord = async (req, res) => {
  const { student_id, vaccine_name, date_administered, administered_by } = req.body;

  try {
    const record = await VaccinationRecord.create({
      student_id,
      vaccine_name,
      date_administered,
      administered_by,
    });
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

exports.getVaccinationRecords = async (req, res) => {
  try {
    let records;
    if (req.user.role === 'student') {
    
      records = await VaccinationRecord.findAll({ where: { student_id: req.user.id } });
    } else {
      const whereClause = req.query.student_id ? { student_id: req.query.student_id } : {};
      records = await VaccinationRecord.findAll({ 
        where: whereClause,
        include: [{ model: User, as: 'student', attributes: ['id', 'email'] }]
      });
    }
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

exports.deleteVaccinationRecord = async (req, res) => {
    try {
        const record = await VaccinationRecord.findByPk(req.params.id);
        if (!record) {
            return res.status(404).json({ message: 'Không tìm thấy hồ sơ' });
        }
        await record.destroy();
        res.json({ message: 'Xóa hồ sơ thành công' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server', error: error.message });
    }
};