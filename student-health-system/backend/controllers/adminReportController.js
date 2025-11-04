const { Appointment, MedicalRecord, VaccinationRecord } = require("../models");

exports.getSystemStats = async (req, res) => {
  try {
    const totalAppointments = await Appointment.count();
    const completedAppointments = await Appointment.count({ where: { status: "completed" } });
    const totalRecords = await MedicalRecord.count();
    const totalVaccinations = await VaccinationRecord.count();

    res.json({
      totalAppointments,
      completedAppointments,
      totalRecords,
      totalVaccinations,
      completionRate: totalAppointments
        ? ((completedAppointments / totalAppointments) * 100).toFixed(1) + "%"
        : "0%",
    });
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
