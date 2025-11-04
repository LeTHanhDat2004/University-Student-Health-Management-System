const { Appointment, MedicalRecord, VaccinationRecord, User, Notification } = require("../models");
const { Op } = require("sequelize");

exports.updateAppointmentStatus = async (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;

  try {
    const appointment = await Appointment.findByPk(id);
    if (!appointment) return res.status(404).json({ message: "Không tìm thấy lịch hẹn" });

    appointment.status = status || appointment.status;
    appointment.notes = notes || appointment.notes;
    appointment.staff_id = req.user.id;

    await appointment.save();

    // Gửi thông báo cho sinh viên
    await Notification.create({
      user_id: appointment.student_id,
      message: `📅 Lịch khám của bạn đã được ${status === "completed" ? "hoàn tất" : status}.`,
    });

    res.json({ message: "✅ Cập nhật lịch khám thành công", appointment });
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};

exports.createOrUpdateMedicalRecord = async (req, res) => {
  const { student_id, diagnosis, treatment, appointment_id } = req.body;

  try {
    const record = await MedicalRecord.create({
      student_id,
      diagnosis,
      treatment,
      appointment_id,
      staff_id: req.user.id,
    });

    await Notification.create({
      user_id: student_id,
      message: `🩺 Hồ sơ khám mới đã được cập nhật: ${diagnosis}`,
    });

    res.status(201).json({ message: "✅ Tạo hồ sơ khám thành công", record });
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
exports.addVaccinationRecord = async (req, res) => {
  const { student_id, vaccine_name, date_administered, administered_by } = req.body;

  try {
    const vaccination = await VaccinationRecord.create({
      student_id,
      vaccine_name,
      date_administered,
      administered_by,
    });

    await Notification.create({
      user_id: student_id,
      message: `💉 Bạn đã được tiêm: ${vaccine_name} vào ngày ${date_administered}`,
    });

    res.status(201).json({ message: "✅ Ghi nhận tiêm chủng thành công", vaccination });
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};

exports.getHealthAlerts = async (req, res) => {
  try {
    const riskyRecords = await MedicalRecord.findAll({
      where: {
        diagnosis: {
          [Op.iLike]: "%sốt%"
        }
      },
      include: [{ model: User, as: "student", attributes: ["email"] }],
    });

    res.json({ count: riskyRecords.length, riskyRecords });
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};

exports.getStaffOverview = async (req, res) => {
  try {
    const totalAppointments = await Appointment.count();
    const completedAppointments = await Appointment.count({ where: { status: "completed" } });
    const totalRecords = await MedicalRecord.count();
    const totalVaccines = await VaccinationRecord.count();

    res.json({
      totalAppointments,
      completedAppointments,
      totalRecords,
      totalVaccines,
      completionRate: ((completedAppointments / totalAppointments) * 100).toFixed(1) + "%",
    });
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
