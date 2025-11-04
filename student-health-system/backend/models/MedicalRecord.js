const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const MedicalRecord = sequelize.define('MedicalRecord', {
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
    allowNull: false,
  },
  appointment_id: {
    type: DataTypes.UUID,
    allowNull: true,
  },
  record_date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  diagnosis: { // Chẩn đoán
    type: DataTypes.TEXT,
    allowNull: false,
  },
  treatment: { // Phương pháp điều trị, thuốc men
    type: DataTypes.TEXT,
  },
}, {
  tableName: 'medical_records',
  timestamps: true,
});

module.exports = MedicalRecord;