const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const HealthDeclaration = sequelize.define('HealthDeclaration', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  student_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  bmi: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  temperature: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  symptoms: {
    type: DataTypes.TEXT, // mô tả triệu chứng nếu có
  },
  mental_state: {
    type: DataTypes.STRING, // ví dụ: 'good', 'anxious', 'depressed'
  },
  declaration_date: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'health_declarations',
  timestamps: true,
});

module.exports = HealthDeclaration;
