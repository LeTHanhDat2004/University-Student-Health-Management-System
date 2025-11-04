const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Appointment = sequelize.define('Appointment', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  student_id: { 
    type: DataTypes.UUID,
    allowNull: false,
  },
  staff_id: { 
    type: DataTypes.UUID,
    allowNull: true,
  },
  appointment_time: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  reason: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('scheduled', 'completed', 'cancelled'),
    defaultValue: 'scheduled',
  },
  notes: {
    type: DataTypes.TEXT,
  },
}, {
  tableName: 'appointments',
  timestamps: true,
});

module.exports = Appointment;