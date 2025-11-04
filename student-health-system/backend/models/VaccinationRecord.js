const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const VaccinationRecord = sequelize.define('VaccinationRecord', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  student_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  vaccine_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  date_administered: { // Ngày tiêm
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  administered_by: { // Người/cơ sở tiêm
    type: DataTypes.STRING,
  },
}, {
  tableName: 'vaccination_records',
  timestamps: true,
});

module.exports = VaccinationRecord;