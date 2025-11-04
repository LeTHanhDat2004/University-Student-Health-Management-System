const { User, UserProfile, Appointment, VaccinationRecord, Notification } = require('../models');

exports.getMyFullInfo = async (req, res) => {
  try {
    const profile = await UserProfile.findOne({ where: { user_id: req.user.id } });
    const vaccinations = await VaccinationRecord.findAll({ where: { student_id: req.user.id } });
    const appointments = await Appointment.findAll({ where: { student_id: req.user.id } });

    res.json({
      user: req.user,
      profile,
      vaccinations,
      appointments
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lấy thông tin', error: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const profile = await UserProfile.findOne({ where: { user_id: req.user.id } });
    if (!profile) return res.status(404).json({ message: 'Không tìm thấy hồ sơ' });

    await profile.update(req.body);
    res.json({ message: 'Cập nhật hồ sơ thành công', profile });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi cập nhật hồ sơ', error: error.message });
  }
};

exports.cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({ where: { id: req.params.id, student_id: req.user.id } });
    if (!appointment) return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' });

    appointment.status = 'cancelled';
    await appointment.save();
    res.json({ message: 'Hủy lịch khám thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi hủy lịch khám', error: error.message });
  }
};

exports.createHealthDeclaration = async (req, res) => {
  try {
    const { bmi, temperature, symptoms } = req.body;
    res.json({ message: 'Khai báo y tế đã được gửi', data: { bmi, temperature, symptoms } });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi gửi khai báo', error: error.message });
  }
};

exports.sendSOS = async (req, res) => {
  try {
    await Notification.create({
      user_id: req.user.id,
      message: `🚨 SOS từ sinh viên ${req.user.email} - yêu cầu hỗ trợ y tế khẩn cấp.`,
    });
    res.json({ message: 'Tín hiệu SOS đã được gửi' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi gửi SOS', error: error.message });
  }
};

exports.getAllStudents = async (req, res) => {
  const students = await User.findAll({
    where: { role: "student" },
    include: [UserProfile]
  });
  res.json(students);
};

