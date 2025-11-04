const { HealthDeclaration, User } = require('../models');

exports.createHealthDeclaration = async (req, res) => {
  try {
    const { bmi, temperature, symptoms, mental_state } = req.body;

    const declaration = await HealthDeclaration.create({
      student_id: req.user.id,
      bmi,
      temperature,
      symptoms,
      mental_state,
    });

    res.status(201).json({
      message: '✅ Khai báo y tế đã được gửi thành công',
      declaration,
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

exports.getMyHealthDeclarations = async (req, res) => {
  try {
    const records = await HealthDeclaration.findAll({
      where: { student_id: req.user.id },
      order: [['declaration_date', 'DESC']],
    });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

exports.getStudentHealthDeclarations = async (req, res) => {
  try {
    const { student_id } = req.params;
    const records = await HealthDeclaration.findAll({
      where: { student_id },
      include: [{ model: User, as: 'student', attributes: ['id', 'email'] }],
      order: [['declaration_date', 'DESC']],
    });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};
