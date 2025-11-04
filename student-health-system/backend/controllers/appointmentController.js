const { Appointment, User } = require('../models');


exports.createAppointment = async (req, res) => {
  const { appointment_time, reason } = req.body;
  try {
    const appointment = await Appointment.create({
      student_id: req.user.id,
      appointment_time,
      reason,
    });
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

exports.getAppointments = async (req, res) => {
  try {
    let appointments;
    const queryOptions = {
      include: [
        { model: User, as: 'student', attributes: ['id', 'email'] },
        { model: User, as: 'staff', attributes: ['id', 'email'] }
      ]
    };

    if (req.user.role === 'student') {
      // Sinh viên chỉ thấy lịch hẹn của mình
      appointments = await Appointment.findAll({ where: { student_id: req.user.id }, ...queryOptions });
    } else {
      // Nhân viên và Admin thấy tất cả
      appointments = await Appointment.findAll(queryOptions);
    }
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

exports.updateAppointment = async (req, res) => {
    const { id } = req.params;
    const { status, notes, staff_id } = req.body;
    try {
        const appointment = await Appointment.findByPk(id);
        if (!appointment) {
            return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' });
        }
        
        appointment.status = status || appointment.status;
        appointment.notes = notes || appointment.notes;
        appointment.staff_id = staff_id || req.user.id;
        
        await appointment.save();
        res.json(appointment);

    } catch (error) {
        res.status(500).json({ message: 'Lỗi server', error: error.message });
    }
};