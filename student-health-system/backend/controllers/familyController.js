
const {
  User,
  MedicalRecord,
  VaccinationRecord,
  Appointment,
  Notification,
  UserProfile,
} = require("../models");

exports.getLinkedStudents = async (req, res) => {
  try {
    const familyId = req.user.id;

    const familyProfile = await UserProfile.findOne({
      where: { user_id: familyId },
    });

    if (!familyProfile || !familyProfile.linked_student_id) {
      return res.status(404).json({
        message: "Phụ huynh chưa được liên kết với sinh viên nào.",
      });
    }
    const student = await User.findOne({
      where: { id: familyProfile.linked_student_id, role: "student" },
      include: [
        {
          model: UserProfile,
          attributes: ["full_name", "phone_number", "date_of_birth", "blood_type"],
        },
      ],
    });

    if (!student) {
      return res.status(404).json({ message: "Không tìm thấy sinh viên." });
    }

    res.json(student);
  } catch (err) {
    console.error("❌ Lỗi getLinkedStudents:", err);
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};

exports.getStudentMedicalRecords = async (req, res) => {
  try {
    const familyProfile = await UserProfile.findOne({
      where: { user_id: req.user.id },
    });

    if (!familyProfile || familyProfile.linked_student_id !== req.params.studentId) {
      return res.status(403).json({
        message: "Bạn không có quyền truy cập hồ sơ của sinh viên này.",
      });
    }

    const records = await MedicalRecord.findAll({
      where: { student_id: req.params.studentId },
      include: [
        {
          model: User,
          as: "creator",
          attributes: ["email"],
        },
      ],
      order: [["record_date", "DESC"]],
    });

    res.json(records);
  } catch (err) {
    console.error("❌ Lỗi getStudentMedicalRecords:", err);
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};

exports.getStudentVaccinations = async (req, res) => {
  try {
    const familyProfile = await UserProfile.findOne({
      where: { user_id: req.user.id },
    });

    if (!familyProfile || familyProfile.linked_student_id !== req.params.studentId) {
      return res.status(403).json({
        message: "Bạn không có quyền truy cập dữ liệu tiêm chủng của sinh viên này.",
      });
    }

    const vaccinations = await VaccinationRecord.findAll({
      where: { student_id: req.params.studentId },
      order: [["date_administered", "DESC"]],
    });

    res.json(vaccinations);
  } catch (err) {
    console.error("❌ Lỗi getStudentVaccinations:", err);
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};

exports.getStudentAppointments = async (req, res) => {
  try {
    const familyProfile = await UserProfile.findOne({
      where: { user_id: req.user.id },
    });

    if (!familyProfile || familyProfile.linked_student_id !== req.params.studentId) {
      return res.status(403).json({
        message: "Bạn không có quyền truy cập lịch khám của sinh viên này.",
      });
    }

    const appointments = await Appointment.findAll({
      where: { student_id: req.params.studentId },
      order: [["appointment_time", "DESC"]],
    });

    res.json(appointments);
  } catch (err) {
    console.error("❌ Lỗi getStudentAppointments:", err);
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};

exports.getFamilyNotifications = async (req, res) => {
  try {
    const notifications = await Notification.findAll({
      where: { user_id: req.user.id },
      order: [["createdAt", "DESC"]],
      limit: 50,
    });

    res.json(notifications);
  } catch (err) {
    console.error("❌ Lỗi getFamilyNotifications:", err);
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
